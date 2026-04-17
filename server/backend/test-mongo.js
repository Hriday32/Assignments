const mongoose = require('mongoose');

const uri = "mongodb+srv://itsmeramhriday_db_user:wVWZOrHFeTwAeOC7@interview.y5fqkkh.mongodb.net/?appName=interview";

async function run() {
  try {
    console.log("Attempting to connect to MongoDB with IPv4...");
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000, family: 4 });
    console.log("Connected successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Connection error:", err.message);
    process.exit(1);
  }
}

run();
