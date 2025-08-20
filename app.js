const { MongoClient } = require("mongodb");

// MongoDB Connection URL (default for local MongoDB)
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database name
const dbName = "mydb";   // you can change to your Compass DB name

async function run() {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await client.connect();
    console.log("✅ Connected successfully!");

    const db = client.db(dbName);
    const books = db.collection("books");

    // Insert a document
    const insertResult = await books.insertOne({ title: "React Guide", author: "Admin" });
    console.log("📚 Document inserted with ID:", insertResult.insertedId);

    // Fetch documents
    const findResult = await books.find({}).toArray();
    console.log("🔍 Found documents:", findResult);

  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
    console.log("🔒 Connection closed.");
  }
}

run();
