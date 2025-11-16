import express from "express";
import {
  getGames,
  getFeaturedGames,
  getTopSellers,
  getPremiumGames,
  getGameById,
} from "../controllers/gameController.js";

const router = express.Router();

// -------------------- Public Routes --------------------
router.get("/", getGames);               // Get all games
router.get("/featured", getFeaturedGames);  // Get featured games
router.get("/top-sellers", getTopSellers);  // Get top sellers
router.get("/premium", getPremiumGames);    // Get premium games
router.get("/:id", getGameById);            // Get single game by ID

export default router;
