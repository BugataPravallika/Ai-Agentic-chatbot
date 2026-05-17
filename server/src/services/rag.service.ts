import dns from "node:dns";
import path from "node:path";
import { fileURLToPath } from "node:url";

dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

/** Must match Atlas Vector Search index name on edureach_db.knowledge_docs */
const VECTOR_INDEX_NAME = process.env.MONGODB_VECTOR_INDEX || "edureachvectorindex";
import { MongoClient } from "mongodb";
import { createAgent, tool } from "langchain";
import {
  ChatGoogleGenerativeAI,
  GoogleGenerativeAIEmbeddings,
} from "@langchain/google-genai";
import { MongoDBAtlasVectorSearch } from "@langchain/mongodb";
import { TextLoader } from "@langchain/classic/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { z } from "zod";
// --- MongoDB Native Client (for LangChain vector operations) ---
// ---- __dirname for ESM ----
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ---- MongoDB native client ----
let mongoClient: MongoClient | null = null;

const getMongoClient = async (): Promise<MongoClient> => {
  if (!mongoClient) {
    mongoClient = new MongoClient(process.env.MONGODB_URI || "");
    await mongoClient.connect();
  }
  return mongoClient;
};
// ---- Google GenAI Embeddings ----
// gemini-embedding-001 → default 3072 dimensions (FREE, same API key as Gemini chat)
const getEmbeddings = () => {
  if (!process.env.GOOGLE_API_KEY) {
    throw new Error("GOOGLE_API_KEY is not set in .env!");
  }
  return new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-embedding-001",
  });
};
// ---- Vector Store ----
const getVectorStore = async () => {
  const client = await getMongoClient();
  const collection = client.db("edureach_db").collection("knowledge_docs");

  return new MongoDBAtlasVectorSearch(getEmbeddings(), {
    collection: collection as any,
    indexName: VECTOR_INDEX_NAME,
    textKey: "text",
    embeddingKey: "embedding",
  });
};
// --- Initialize Knowledge Base ---
// A) INDEXING — runs ONCE at server startup
// ============================================
export const initializeKnowledgeBase = async (): Promise<void> => {
  const client = await getMongoClient();
  const collection = client.db("edureach_db").collection("knowledge_docs");

  // Check if docs exist WITH valid (non-empty) embeddings
  const docWithEmbedding = await collection.findOne({
    embedding: { $exists: true, $not: { $size: 0 } },
  });

  if (docWithEmbedding) {
    const count = await collection.countDocuments();
    console.log(` Knowledge base ready (${count} chunks with embeddings)`);
    return;
  }

  // If docs exist but embeddings are empty → delete and re-index
  const existingCount = await collection.countDocuments();
  if (existingCount > 0) {
    console.log(` Found ${existingCount} chunks with EMPTY embeddings — deleting & re-indexing...`);
    await collection.deleteMany({});
  }

  console.log(" Indexing knowledge base...");

  // Verify API key FIRST with a test embedding
  const embeddings = getEmbeddings();
  try {
    const testResult = await embeddings.embedQuery("test");
    console.log(` API key OK — embedding dimensions: ${testResult.length}`);
  } catch (error: any) {
    console.error(" Embedding test failed!");
    console.error("   Error:", error.message || error);
    console.error("   Get key from: https://aistudio.google.com/apikey");
    throw error;
  }

  // LOAD
  const filePath = path.join(__dirname, "../../knowledge-base/edureach-knowledge.txt");
  const loader = new TextLoader(filePath);
  const docs = await loader.load();
  if (docs.length === 0) {
    throw new Error("No documents found in knowledge base file");
  }
  const totalCharacters = docs.reduce((sum, doc) => sum + doc.pageContent.length, 0);
  console.log(`    Loaded ${totalCharacters} characters`);

  // SPLIT
  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 1000,
    chunkOverlap: 200,
  });
  const allSplits = await splitter.splitDocuments(docs);
  console.log(`    Split into ${allSplits.length} chunks`);

  // EMBED + STORE
  const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
    collection: collection as any,
    indexName: VECTOR_INDEX_NAME,
    textKey: "text",
    embeddingKey: "embedding",
  });

  await vectorStore.addDocuments(allSplits);

  // VERIFY
  const verifyDoc = await collection.findOne({
    embedding: { $exists: true, $not: { $size: 0 } },
  });

  if (verifyDoc && Array.isArray(verifyDoc.embedding) && verifyDoc.embedding.length > 0) {
    console.log(`    ${allSplits.length} chunks stored (${verifyDoc.embedding.length}D embeddings)`);
    console.log(
      `     Atlas Vector Search: edureach_db.knowledge_docs → index "edureachvectorindex" (${verifyDoc.embedding.length} dimensions, path: embedding)`
    );
  } else {
    await collection.deleteMany({});
    throw new Error(" Embeddings are empty! Google API returned no vectors.");
  }
};
const cosineSimilarity = (a: number[], b: number[]): number => {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i]! * b[i]!;
    normA += a[i]! * a[i]!;
    normB += b[i]! * b[i]!;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
};

/** Search knowledge chunks — Atlas vector index if available, else in-memory similarity */
const searchKnowledgeBase = async (query: string, k = 4): Promise<string[]> => {
  const client = await getMongoClient();
  const collection = client.db("edureach_db").collection("knowledge_docs");

  const stored = await collection
    .find({ embedding: { $exists: true, $not: { $size: 0 } } })
    .toArray();

  if (stored.length === 0) {
    console.warn(" No knowledge chunks found in edureach_db.knowledge_docs");
    return [];
  }

  // Try Atlas Vector Search first (index: edureachvectorindex on edureach_db.knowledge_docs)
  try {
    const vectorStore = await getVectorStore();
    const atlasDocs = await vectorStore.similaritySearch(query, k);
    if (atlasDocs.length > 0) {
      return atlasDocs.map((doc) => doc.pageContent);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(` Atlas vector search unavailable (${msg}) — using embedding fallback`);
  }

  // Fallback: cosine similarity over stored embeddings (works without Atlas Search index)
  const embeddings = getEmbeddings();
  const queryVector = await embeddings.embedQuery(query);

  const ranked = stored
    .map((doc) => ({
      text: typeof doc.text === "string" ? doc.text : "",
      score: cosineSimilarity(queryVector, doc.embedding as number[]),
    }))
    .filter((item) => item.text.length > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);

  return ranked.map((item) => item.text);
};

const createRetrieveTool = (searchFn: (query: string) => Promise<string[]>) => {
  return tool(
    async ({ query }: { query: string }) => {
      const chunks = await searchFn(query);
      if (chunks.length === 0) {
        return "No matching documents found in the knowledge base.";
      }
      return chunks.map((text, i) => `[${i + 1}] ${text}`).join("\n\n");
    },
    {
      name: "retrieve",
      description:
        "Retrieve information from the EduReach College knowledge base. " +
        "Use this for any questions about courses, fees, admissions, mentors, campus, placements.",
      schema: z.object({ query: z.string() }),
    }
  );
};

// --- Get RAG Response ---
export const getRAGResponse = async (question: string): Promise<string> => {
  try {
    const contextChunks = await searchKnowledgeBase(question, 4);
    const context = contextChunks.join("\n\n");

    const model = new ChatGoogleGenerativeAI({
      model: "gemini-2.5-flash",
      temperature: 0.3,
    });

    // Direct RAG when we have context (faster and more reliable than agent-only)
    if (context.trim()) {
      const direct = await model.invoke(
        `You are EduReach Bot, an AI counselor for EduReach College, Hyderabad.\n` +
          `Answer ONLY using the knowledge base context below. Be concise and friendly.\n` +
          `If the context contains the answer, give specific numbers and details.\n` +
          `If the context does not contain the answer, reply exactly:\n` +
          `"I don't have that information right now. Click Talk to Us to speak with a counselor."\n\n` +
          `Knowledge base context:\n${context}\n\n` +
          `Student question: ${question}`
      );

      const directText =
        typeof direct.content === "string"
          ? direct.content
          : JSON.stringify(direct.content);

      if (
        directText &&
        !directText.includes("I don't have that information right now")
      ) {
        return directText;
      }
    }

    // Agent path with improved retrieve tool (fallback)
    const retrieve = createRetrieveTool((q) => searchKnowledgeBase(q, 4));

    const agent = createAgent({
      model,
      tools: [retrieve],
      systemPrompt:
        "You are EduReach Bot, a helpful AI counselor for EduReach College, Hyderabad. " +
        "ALWAYS call the retrieve tool before answering. " +
        "Use retrieved text to answer with specific fees, dates, and facts. " +
        "Only if retrieve returns nothing useful, say: " +
        "'I don't have that information right now. Click Talk to Us to speak with a counselor.'",
    });

    const result = await agent.invoke({
      messages: [{ role: "user", content: question }],
    });

    const messages = result.messages;
    const lastMessage = messages[messages.length - 1];

    if (!lastMessage) {
      return "I couldn't generate a response. Please try again.";
    }

    return typeof lastMessage.content === "string"
      ? lastMessage.content
      : JSON.stringify(lastMessage.content);
  } catch (error) {
    console.error(" RAG Agent Error:", error);
    return "I'm having trouble right now. Please try again or click 'Talk to Us'.";
  }
};
