import Score from "../models/Score.js";

// -----------------------------
// Get all scores
// -----------------------------
export const getScores = async (req, res) => {
  try {
    const scores = await Score.find()
      .populate({ path: "user", select: "name email", strictPopulate: false })   // optional
      .populate({ path: "game", select: "title", strictPopulate: false });      // optional

    res.json(scores);
  } catch (error) {
    console.log("🔥 Admin Score Error:", error);
    res.status(500).json({ message: "Failed to fetch scores", error: error.message });
  }
};

// -----------------------------
// Get score by ID
// -----------------------------
export const getScoreById = async (req, res) => {
  try {
    const score = await Score.findById(req.params.id)
      .populate({ path: "user", select: "name email", strictPopulate: false })
      .populate({ path: "game", select: "title", strictPopulate: false });

    if (!score) return res.status(404).json({ message: "Score not found" });

    res.json(score);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch score", error: error.message });
  }
};

// -----------------------------
// Create score
// -----------------------------
export const createScore = async (req, res) => {
  try {
    const { username, score, user, game } = req.body;

    if (!username && !user)
      return res.status(400).json({ message: "Username or user ID required" });
    if (score === undefined)
      return res.status(400).json({ message: "Score is required" });

    const newScore = await Score.create({
      username: username || undefined,
      score,
      user: user || undefined,
      game: game || undefined,
    });

    res.status(201).json(newScore);
  } catch (error) {
    console.error("🔥 Error creating score:", error);
    res.status(500).json({ message: "Failed to create score", error: error.message });
  }
};

// -----------------------------
// Update score
// -----------------------------
export const updateScore = async (req, res) => {
  try {
    const updated = await Score.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) return res.status(404).json({ message: "Score not found" });

    res.json(updated);
  } catch (error) {
    console.error("🔥 Error updating score:", error);
    res.status(500).json({ message: "Failed to update score", error: error.message });
  }
};

// -----------------------------
// Delete score
// -----------------------------
export const deleteScore = async (req, res) => {
  try {
    const deleted = await Score.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ message: "Score not found" });

    res.json({ message: "Score deleted successfully" });
  } catch (error) {
    console.error("🔥 Error deleting score:", error);
    res.status(500).json({ message: "Failed to delete score", error: error.message });
  }
};
