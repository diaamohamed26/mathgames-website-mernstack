import express from "express";
import Score from "../models/Score.js";

const router = express.Router();

// -----------------------------
// Save a new score
// -----------------------------
router.post("/", async (req, res) => {
  try {
    const { username, score } = req.body;
    if (!username || score === undefined)
      return res.status(400).json({ message: "Username and score required" });

    // ⚡ Save only username and score for now, ignore user/game
    const newScore = new Score({
      username,
      score,
      // Optional: default values for required fields
      user: null,
      game: null,
    });

    await newScore.save();
    res.status(201).json(newScore);
  } catch (err) {
    console.error("Error saving score:", err);
    res.status(500).json({ message: "Server error while saving score", error: err.message });
  }
});

// -----------------------------
// Get all scores
// -----------------------------
router.get("/", async (req, res) => {
  try {
    const scores = await Score.find().sort({ score: -1 });
    res.json(scores);
  } catch (err) {
    console.error("Error fetching scores:", err);
    res.status(500).json({ message: "Server error while fetching scores" });
  }
});

// -----------------------------
// Get top 10 scores
// -----------------------------
router.get("/top", async (req, res) => {
  try {
    const topScores = await Score.find().sort({ score: -1 }).limit(10);
    res.json(topScores);
  } catch (err) {
    console.error("Error fetching top scores:", err);
    res.status(500).json({ message: "Server error while fetching top scores" });
  }
});

export default router;
