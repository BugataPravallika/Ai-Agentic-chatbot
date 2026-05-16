import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const testConnection = async () => {
  console.log("🔍 Testing MongoDB Connection...\n");
  console.log(
    `📍 Connection String: ${process.env.MONGODB_URI?.substring(0, 50)}...`
  );
  console.log(`⏱️  Timeout: 10 seconds\n`);

  const startTime = Date.now();

  try {

    const conn = await mongoose.connect(process.env.MONGODB_URI || "", {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 10000,
    });

    const endTime = Date.now();

    console.log("\n✅ SUCCESS! MongoDB Connection Established!");
    console.log(`⚡ Connected in ${endTime - startTime}ms`);
    console.log(`🏠 Host: ${conn.connection.host}`);
    console.log(`📚 Database: ${conn.connection.name}`);
    console.log(`🔌 Port: ${conn.connection.port}`);

    await mongoose.disconnect();
    console.log("\n✅ Disconnected cleanly");
    process.exit(0);
  } catch (error) {
    const endTime = Date.now();

    console.error("\n❌ CONNECTION FAILED!");
    if (error instanceof Error) {
      console.error(`\n📋 Error Message: ${error.message}`);
      console.error(`⏱️  Time elapsed: ${endTime - startTime}ms`);

      if (error.message.includes("ECONNREFUSED")) {
        console.error("\n🔴 Issue: Cannot reach MongoDB server");
        console.error("\n🛠️  Possible Causes:");
        console.error("   1. MongoDB cluster is not running");
        console.error("   2. Your IP is not whitelisted in MongoDB Atlas");
        console.error("   3. Network connectivity issue");
        console.error("   4. Incorrect connection string");
      } else if (error.message.includes("authentication failed")) {
        console.error("\n🔴 Issue: Authentication failed");
        console.error("   Check your username/password in .env");
      } else if (error.message.includes("ENOTFOUND")) {
        console.error("\n🔴 Issue: Cannot resolve MongoDB hostname");
        console.error("   Check your internet connection");
      } else if (error.message.includes("timeout")) {
        console.error("\n🔴 Issue: Connection timeout");
        console.error("   MongoDB is not responding within 10 seconds");
      }
    } else {
      console.error(error);
    }

    process.exit(1);
  }
};

testConnection();
