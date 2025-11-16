import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true, // Use this for TimeTraveler game
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // optional for now
      required: false,
    },
    game: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Game", // optional for now
      required: false,
    },
    score: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const Score = mongoose.model("Score", scoreSchema);
export default Score;
