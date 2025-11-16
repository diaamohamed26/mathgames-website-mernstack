import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

// -------------------- Load Environment Variables --------------------
dotenv.config();

// -------------------- Connect to MongoDB --------------------
connectDB();

// -------------------- Import Routes --------------------
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import leaderboardRoutes from "./routes/leaderboard.js";
import scoresRoutes from "./routes/scoreRoutes.js";
import adminGamesRoutes from "./routes/adminGameRoutes.js";
import adminScoreRoutes from "./routes/adminScoreRoutes.js";
import adminUserRoutes from "./routes/adminUserRoutes.js";



// -------------------- Initialize Express --------------------
const app = express();

// -------------------- Middleware --------------------
// Parse JSON and URL-encoded bodies (skip for Stripe webhook)
app.use((req, res, next) => {
  if (req.originalUrl === "/api/payments/webhook") return next();
  express.json()(req, res, next);
});
app.use(express.urlencoded({ extended: true }));

// Enable CORS
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

// -------------------- Static Files Setup --------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure upload directories exist
const uploadDirs = ["public/uploads", "public/uploads/games", "assets/games"];
uploadDirs.forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Serve uploaded files (e.g., /uploads/games/game-image.jpg)
app.use("/uploads", express.static(path.join(__dirname, "public/uploads")));

// Serve static game assets (e.g., /assets/games/math-runner.html)
app.use("/assets/games", express.static(path.join(__dirname, "assets/games")));

// -------------------- Root Route --------------------
app.get("/", (req, res) => res.send("✅ MathGames API is running..."));

// -------------------- API Routes --------------------
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/games", gameRoutes);
app.use("/api/admingames", adminGamesRoutes);
app.use("/api/admin/scores", adminScoreRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/scores", scoresRoutes);
app.use("/api/admin/users", adminUserRoutes);


// -------------------- 404 Handler --------------------
app.use((req, res) => {
  res.status(404).json({ message: "⚠️ Route not found" });
});

// -------------------- Global Error Handler --------------------
app.use((err, req, res, next) => {
  console.error("❌ Global error:", err.stack || err);
  res.status(500).json({
    message: "Server error",
    error: err.message || "Unknown error",
  });
});

// -------------------- Start Server --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
