import dns from "node:dns";
import mongoose from "mongoose";

// Use public DNS — Windows/local resolvers often fail SRV lookups for MongoDB Atlas
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);

const connectDB = async (): Promise<void> => {
  const maxRetries = 5;
  let attempt = 0;

  const attemptConnection = async (): Promise<void> => {
    try {
      const mongoURI = process.env.MONGODB_URI;

      if (!mongoURI) {
        throw new Error("MONGODB_URI is not defined in environment variables");
      }

      console.log(`🔄 Connecting to MongoDB (Attempt ${attempt + 1}/${maxRetries})...`);
      console.log(`📍 URI: ${mongoURI.substring(0, 60)}...`);

      // Extract hostname for DNS check
      const hostMatch = mongoURI.match(/@([^/?]+)/);
      if (hostMatch) {
        const host = hostMatch[1];
        console.log(`🔍 Checking DNS resolution for: ${host}`);
      }

      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 15000,
        retryWrites: true,
        w: "majority",
        maxPoolSize: 10,
        minPoolSize: 2,
      });

      console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
      console.log(`✅ MongoDB Database Name: ${conn.connection.name}`);
    } catch (error) {
      attempt++;

      if (error instanceof Error) {
        console.error(`\n❌ Connection Error (Attempt ${attempt}/${maxRetries})`);
        console.error(`📋 Error: ${error.message}`);

        // Detailed diagnostics based on error type
        if (error.message.includes("ECONNREFUSED")) {
          console.error("\n🔴 ECONNREFUSED - Cannot establish TCP connection");
          console.error("Possible causes:");
          console.error("  1. ⚠️  Network/Firewall Issue:");
          console.error("     - Your ISP or local firewall may be blocking MongoDB ports");
          console.error("     - Try connecting from a different network (hotspot/mobile)");
          console.error("  2. ⚠️  DNS Issue:");
          console.error("     - MongoDB SRV record not resolving");
          console.error("     - Try adding 'dns=false' to connection string");
          console.error("  3. ⚠️  MongoDB Atlas Issue:");
          console.error("     - Cluster temporarily unavailable (check Atlas dashboard)");
          console.error("     - Security group firewall on cluster");
        } else if (error.message.includes("ENOTFOUND")) {
          console.error("\n🔴 ENOTFOUND - Cannot resolve hostname");
          console.error("Causes:");
          console.error("  - DNS not working (check internet connection)");
          console.error("  - ISP blocking DNS queries");
          console.error("  - Try: ipconfig /flushdns (Windows)");
        } else if (error.message.includes("authentication failed")) {
          console.error("\n🔴 Authentication failed");
          console.error("  - Check username/password in .env");
          console.error("  - Verify credentials in MongoDB Atlas → Database Access");
        } else if (error.message.includes("EHOSTUNREACH")) {
          console.error("\n🔴 EHOSTUNREACH - Host unreachable");
          console.error("  - Network routing issue");
          console.error("  - Try: ping 8.8.8.8 (test internet)");
        } else if (error.message.includes("timeout")) {
          console.error("\n🔴 Connection timeout");
          console.error("  - MongoDB not responding in time");
          console.error("  - Network latency or cluster overload");
        }
      } else {
        console.error(`❌ Error connecting to MongoDB: ${error}`);
      }

      if (attempt < maxRetries) {
        const waitTime = Math.min(1000 * Math.pow(2, attempt), 15000);
        console.log(
          `\n⏳ Retrying in ${waitTime / 1000}s... (${attempt}/${maxRetries})\n`
        );
        await new Promise((resolve) => setTimeout(resolve, waitTime));
        return attemptConnection();
      } else {
        console.error("\n" + "=".repeat(60));
        console.error("❌ FAILED TO CONNECT AFTER 5 ATTEMPTS");
        console.error("=".repeat(60));
        console.error("\n🔧 NEXT STEPS TO DEBUG:");
        console.error("1. Check internet connection: ping google.com");
        console.error("2. Test DNS: ping cluster0.qwolhzh.mongodb.net");
        console.error("3. Check MongoDB Atlas status (see if cluster is green)");
        console.error("4. Try from a different network (mobile hotspot)");
        console.error("5. Contact MongoDB Atlas support if cluster issues persist");
        console.error("=".repeat(60) + "\n");
        process.exit(1);
      }
    }
  };

  return attemptConnection();
};

export default connectDB;