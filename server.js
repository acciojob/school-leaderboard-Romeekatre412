const express = require("express");
const mongoose = require("mongoose");

const app = express();

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/leaderboardDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Model
const Leaderboard = require("./model");

// API
app.get("/topRankings", async (req, res) => {
  try {
    let limit = parseInt(req.query.limit) || 20;
    let offset = parseInt(req.query.offset) || 0;

    const result = await Leaderboard.find()
  .sort({ global_rank: 1 })
  .skip(offset)
  .limit(limit);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});