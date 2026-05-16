import mongoose from "mongoose";
import dotenv from "dotenv";
import dns from "dns";

dotenv.config();

console.log("\n" + "=".repeat(70));
console.log("🔍 COMPREHENSIVE MONGODB CONNECTION DEBUGGING");
console.log("=".repeat(70) + "\n");

// ====================
// 1. CHECK ENV LOADING
// ====================
console.log("📋 STEP 1: Checking .env file loading...");
const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  console.error("❌ MONGODB_URI not found in .env");
  process.exit(1);
}
console.log("✅ MONGODB_URI loaded from .env");
console.log(`   Full URI: ${mongoUri}\n`);

// ====================
// 2. PARSE CONNECTION STRING
// ====================
console.log("📋 STEP 2: Parsing connection string...");
try {
  const url = new URL(mongoUri);
  console.log("✅ Valid MongoDB URI format");
  console.log(`   Protocol: ${url.protocol}`);
  console.log(`   Username: ${url.username}`);
  console.log(`   Password: ${url.password ? "***" + url.password.slice(-4) : "NONE"}`);
  console.log(`   Host: ${url.hostname}`);
  console.log(`   Database: ${url.pathname.replace(/^\//, "") || "default"}\n`);
} catch (err) {
  console.error("❌ Invalid MongoDB URI format:", err.message);
  process.exit(1);
}

// ====================
// 3. CHECK NODE VERSION
// ====================
console.log("📋 STEP 3: Checking Node.js version...");
console.log(`✅ Node.js Version: ${process.version}`);
console.log(`   (MongoDB requires Node 14+, you have: ${process.version})\n`);

// ====================
// 4. CHECK MONGOOSE VERSION
// ====================
console.log("📋 STEP 4: Checking Mongoose version...");
console.log(`✅ Mongoose Version: ${mongoose.version}\n`);

// ====================
// 5. TEST DNS RESOLUTION
// ====================
console.log("📋 STEP 5: Testing DNS resolution...");
const host = "cluster0.qwolhzh.mongodb.net";
console.log(`   Testing DNS for: ${host}`);

dns.resolve4(host, (err, addresses) => {
  if (err) {
    console.error(`❌ DNS Resolution FAILED: ${err.code}`);
    console.error(`   This could be a Windows Firewall or Antivirus issue`);
    console.error(`   Error: ${err.message}\n`);
  } else {
    console.log(`✅ DNS Resolution SUCCESS`);
    console.log(`   Resolved to: ${addresses.join(", ")}\n`);
  }

  // ====================
  // 6. TEST SRV RECORDS
  // ====================
  console.log("📋 STEP 6: Testing MongoDB SRV records...");
  dns.resolveSrv(`_mongodb._tcp.${host}`, (err, records) => {
    if (err) {
      console.error(`❌ SRV Resolution FAILED: ${err.code}`);
      console.error(`   Error: ${err.message}`);
      console.warn("\n   ⚠️  SOLUTION: Use direct connection without SRV");
      console.warn("   Change connection string from mongodb+srv:// to mongodb://\n");
    } else {
      console.log(`✅ SRV Records found: ${records.length}`);
      records.forEach((record) => {
        console.log(`   - ${record.name}:${record.port} (priority: ${record.priority})`);
      });
      console.log();
    }

    // ====================
    // 7. TEST MONGOOSE CONNECTION
    // ====================
    console.log("📋 STEP 7: Testing Mongoose connection...");
    const startTime = Date.now();

    mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 15000,
        maxPoolSize: 5,
        minPoolSize: 1,
      })
      .then((conn) => {
        const elapsed = Date.now() - startTime;
        console.log(`✅ CONNECTION SUCCESSFUL in ${elapsed}ms!`);
        console.log(`   Host: ${conn.connection.host}`);
        console.log(`   Database: ${conn.connection.name}`);
        console.log(`   Port: ${conn.connection.port}\n`);
        mongoose.disconnect();
        console.log("📋 STEP 8: Testing alternative connection string...");
        testAlternativeConnection();
      })
      .catch((err) => {
        const elapsed = Date.now() - startTime;
        console.error(`❌ CONNECTION FAILED after ${elapsed}ms`);
        console.error(`   Error: ${err.message}\n`);
        console.log("📋 STEP 8: Trying alternative connection string (direct)...");
        testAlternativeConnection();
      });
  });
});

// ====================
// 8. TEST ALTERNATIVE CONNECTION
// ====================
async function testAlternativeConnection() {
  try {
    // Try with directConnection: true
    const altUri =
      mongoUri.replace("mongodb+srv://", "mongodb://") +
      (mongoUri.includes("?") ? "&" : "?") +
      "directConnection=true";

    console.log("   Trying: Direct connection (non-SRV)...");
    await mongoose.connect(altUri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`✅ DIRECT CONNECTION SUCCESSFUL!`);
    console.log("   This means SRV records are the issue");
    console.log("   Use this connection string instead:\n");
    console.log(`   ${altUri}\n`);
    await mongoose.disconnect();
  } catch (err) {
    console.log(`❌ Direct connection also failed: ${err.message}`);
    console.log("\n🔧 TROUBLESHOOTING STEPS:\n");
    console.log("1. CHECK WINDOWS FIREWALL:");
    console.log("   - Open Windows Defender Firewall");
    console.log("   - Check 'Allow an app through firewall'");
    console.log("   - Add Node.js\n");

    console.log("2. CHECK ANTIVIRUS:");
    console.log("   - Temporarily disable antivirus");
    console.log("   - Try connection again\n");

    console.log("3. VERIFY MONGODB ATLAS:");
    console.log("   - Go to MongoDB Atlas dashboard");
    console.log("   - Check cluster status (green?)\n");

    console.log("4. VERIFY NETWORK ACCESS:");
    console.log("   - Go to Security > Network Access");
    console.log("   - Confirm 0.0.0.0/0 is listed\n");

    console.log("5. TEST FROM DIFFERENT NETWORK:");
    console.log("   - Try mobile hotspot");
    console.log("   - Try different WiFi network\n");

    console.log("6. VERIFY CREDENTIALS:");
    console.log("   - Go to Database Access in MongoDB Atlas");
    console.log("   - Confirm user exists and password is correct\n");
  }

  process.exit(0);
}
