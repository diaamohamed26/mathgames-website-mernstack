import Game from "../models/Game.js";

// ===================== Public Game Controllers ===================== //

// ---- Get All Games (with optional filters & search) ---- //
export const getGames = async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    const filter = {};

    if (category) filter.category = category.toLowerCase();
    if (difficulty) filter.difficulty = difficulty.toLowerCase();
    if (search) filter.title = { $regex: search, $options: "i" };

    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.status(200).json(games || []);
  } catch (err) {
    console.error("Error fetching games:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---- Featured / Top Seller / Premium Games ---- //
export const getFeaturedGames = async (req, res) => {
  await fetchSpecialGames({ featured: true }, res);
};
export const getTopSellers = async (req, res) => {
  await fetchSpecialGames({ topSeller: true }, res);
};
export const getPremiumGames = async (req, res) => {
  await fetchSpecialGames({ premium: true }, res);
};

const fetchSpecialGames = async (filter, res) => {
  try {
    const games = await Game.find(filter).sort({ createdAt: -1 });
    res.status(200).json(games || []);
  } catch (err) {
    console.error("Error fetching special games:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---- Get Single Game by ID ---- //
export const getGameById = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) return res.status(404).json({ message: "Game not found" });
    res.status(200).json(game);
  } catch (err) {
    console.error("Error fetching game:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
