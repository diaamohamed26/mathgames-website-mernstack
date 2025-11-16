import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// -------------------- User Schema --------------------
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // Prevent sending password in queries by default
    },

    role: {
      type: String,
      enum: ["player", "admin"],
      default: "player",
    },

    premium: { type: Boolean, default: false },

    purchasedPlans: [
      {
        planName: String,
        paymentId: String,
        amount: Number,
        purchasedAt: { type: Date, default: Date.now },
      },
    ],

    score: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    achievements: { type: [String], default: [] },
  },
  { timestamps: true }
);

// =========================================
// 🔐 Pre-save: Hash password automatically
// =========================================
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// =========================================
// 🔑 Method: Compare password for login
// =========================================
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
