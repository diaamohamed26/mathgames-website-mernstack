import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    // -------------------- Connect to MongoDB --------------------
    await connectDB();

    // -------------------- Check if admin already exists --------------------
    const existingAdmin = await User.findOne({ email: "diaamazize98@gmail.com" });
    if (existingAdmin) {
      console.log("✅ Admin already exists:", existingAdmin.email);
      process.exit();
    }

    // -------------------- Create admin --------------------
    const admin = await User.create({
      name: "Admin",
      email: "diaamazize98@gmail.com",
      password: "diaa123", // Will be hashed automatically by your User model
      role: "admin",
    });

    console.log("🚀 Admin created successfully:", admin.email);
    process.exit();
  } catch (err) {
    console.error("❌ Seeder error:", err);
    process.exit(1);
  }
};

seedAdmin();
