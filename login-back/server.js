const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "loginData";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let collection; 


async function connectDB() {
  await client.connect();
  console.log("Connected to MongoDB");
  const db = client.db(dbName);
  collection = db.collection("local");
}
connectDB().catch(console.error);
app.post("/user", async (req, res) => {
  const { email, pass } = req.body;

  try {
    const user = await collection.findOne({ email, pass });

    if (user) {
      res.json({ success: true, message: "Login successful", user });
    } else {
      res.json({ success: false, message: "Invalid email or password" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});
