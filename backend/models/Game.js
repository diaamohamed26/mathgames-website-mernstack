import mongoose from "mongoose";

// -------------------- Level Schema --------------------
const levelSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctOption: { type: String, required: true },
  timeLimit: { type: Number, default: 10 }, // seconds per question
});

// -------------------- Top Score Schema --------------------
const topScoreSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  username: { type: String },
  score: { type: Number, default: 0 },
  achievedAt: { type: Date, default: Date.now },
});

// -------------------- Game Schema --------------------
const gameSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true }, // friendly URL
    description: { type: String },
    image: { type: String }, // path to uploaded image
    category: { type: String, default: "math" },
    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },
    link: { type: String }, // URL or embedded link
    featured: { type: Boolean, default: false },
    topSeller: { type: Boolean, default: false },
    premium: { type: Boolean, default: false },
    price: { type: Number, default: 4.99 },
    players: { type: Number, default: 0 },
    levels: [levelSchema], // embedded questions
    topScores: [topScoreSchema], // embedded top scores
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // admin who added
  },
  { timestamps: true }
);

// -------------------- Indexes --------------------
gameSchema.index({ slug: 1 });
gameSchema.index({ title: "text", category: "text", description: "text" }); // for search

export default mongoose.model("Game", gameSchema);
