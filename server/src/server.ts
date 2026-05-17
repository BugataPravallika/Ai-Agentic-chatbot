import app from "./app.ts";
import connectDB from "./config/database.config.ts";
import { initializeKnowledgeBase } from "./services/rag.service.ts";

const PORT = process.env.PORT || 5000;

const start = async (): Promise<void> => {
  try {
    // 1. Connect Mongoose (required for auth)
    await connectDB();

    // 2. Start API immediately — do not block login/signup on RAG indexing
    app.listen(PORT, () => {
      console.log(` EduReach Server is running!`);
      console.log(` URL: http://localhost:${PORT}`);
      console.log(` Auth: POST /api/auth/register, /api/auth/login`);
      console.log(` Node: ${process.version}`);
      console.log(` Press Ctrl+C to stop`);
    });

    // 3. Knowledge base in background (chat only)
    initializeKnowledgeBase().catch((err) => {
      console.error(" Knowledge base init failed (AI chat may be limited):", err);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

start();

