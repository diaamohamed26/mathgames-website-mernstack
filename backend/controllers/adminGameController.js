import Game from "../models/Game.js";

// Get all games for admin
export const getAllGamesAdmin = async (req, res) => {
  try {
    const games = await Game.find().sort({ createdAt: -1 });
    res.json({ success: true, games });
  } catch (err) {
    console.error("❌ Admin get games error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Create new game
export const createGame = async (req, res) => {
  try {
    const { title, slug, description, category, difficulty, link, featured, topSeller, premium, price } = req.body;
    const image = req.file ? `/uploads/games/${req.file.filename}` : "";

    const game = new Game({
      title,
      slug,
      description,
      category,
      difficulty,
      link,
      featured,
      topSeller,
      premium,
      price,
      image,
    });

    await game.save();
    res.status(201).json({ success: true, game });
  } catch (err) {
    console.error("❌ Create game error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update game
export const updateGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ success: false, message: "Game not found" });

    Object.assign(game, req.body);

    if (req.file) game.image = `/uploads/games/${req.file.filename}`;

    await game.save();
    res.json({ success: true, game });
  } catch (err) {
    console.error("❌ Update game error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Delete game
export const deleteGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ success: false, message: "Game not found" });

    await game.deleteOne();
    res.json({ success: true, message: "Game deleted" });
  } catch (err) {
    console.error("❌ Delete game error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
