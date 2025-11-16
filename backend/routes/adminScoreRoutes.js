import express from "express";
import {
  getScores,
  getScoreById,
  createScore,
  updateScore,
  deleteScore,
} from "../controllers/adminScoreController.js";
import Score from "../models/Score.js";

const router = express.Router();

// -----------------------------
// Get all scores (admin view)
// -----------------------------
router.get("/", getScores);

// -----------------------------
// Get top 10 scores
// -----------------------------
router.get("/top", async (req, res) => {
  try {
    const topScores = await Score.find()
      .sort({ score: -1 })
      .limit(10)
      .populate({ path: "user", select: "name email", strictPopulate: false })
      .populate({ path: "game", select: "title", strictPopulate: false });
    res.json(topScores);
  } catch (err) {
    console.error("🔥 Error fetching top scores:", err);
    res.status(500).json({ message: "Failed to fetch top scores", error: err.message });
  }
});

// -----------------------------
// Get a single score by ID
// -----------------------------
router.get("/:id", getScoreById);

// -----------------------------
// Create a new score (admin or game submission)
// -----------------------------
router.post("/", createScore);

// -----------------------------
// Update a score by ID (admin)
// -----------------------------
router.put("/:id", updateScore);

// -----------------------------
// Delete a score by ID (admin)
// -----------------------------
router.delete("/:id", deleteScore);

export default router;
