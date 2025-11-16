// routes/leaderboard.js
import express from "express";
import Leaderboard from "../models/Leaderboard.js";

const router = express.Router();

// GET top 10 scores
router.get("/top", async (req, res) => {
  try {
    const topScores = await Leaderboard.find().sort({ score: -1 }).limit(10);
    res.json(topScores);
  } catch (err) {
    console.error("Error fetching leaderboard:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// POST new score
router.post("/", async (req, res) => {
  try {
    const entry = new Leaderboard(req.body);
    await entry.save();
    res.json(entry);
  } catch (err) {
    console.error("Error saving leaderboard entry:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ This is required for ESM default import
export default router;
