// MongoDB Atlas connection setup
import { MongoClient, ServerApiVersion } from 'mongodb';

const password = encodeURIComponent(process.env.MONGODB_PASSWORD || '');
const uri = `mongodb+srv://sudeys:${password}@database1.xzoa5qu.mongodb.net/?retryWrites=true&w=majority&appName=database1`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let db = null;
let isConnected = false;

export async function connectToMongoDB() {
  try {
    if (!isConnected) {
      console.log("🔗 Attempting to connect to MongoDB Atlas...");
      
      // Set a connection timeout
      const connectPromise = client.connect();
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Connection timeout')), 10000)
      );
      
      await Promise.race([connectPromise, timeoutPromise]);
      console.log("✓ Connected to MongoDB Atlas successfully!");
      
      // Send a ping to confirm a successful connection
      await client.db("admin").command({ ping: 1 });
      console.log("✓ MongoDB ping successful!");
      
      db = client.db("police_management_system");
      isConnected = true;
    }
    return db;
  } catch (error) {
    console.error("✗ MongoDB connection failed:", error);
    console.log("📋 MongoDB Connection Troubleshooting:");
    console.log("1. Check your MongoDB Atlas password is correct");
    console.log("2. Verify network access is allowed from anywhere (0.0.0.0/0)");
    console.log("3. Ensure your MongoDB cluster is running");
    console.log("4. Try connecting from your local machine first");
    console.log("⚠️  Server will continue with in-memory storage");
    throw error;
  }
}

export function getDatabase() {
  if (!db) {
    throw new Error("Database not connected. Call connectToMongoDB() first.");
  }
  return db;
}

export async function closeConnection() {
  if (isConnected) {
    await client.close();
    isConnected = false;
    db = null;
    console.log("MongoDB connection closed");
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  await closeConnection();
  process.exit(0);
});