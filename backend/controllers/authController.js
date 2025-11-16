import User from "../models/User.js";
import Game from "../models/Game.js";
import Score from "../models/Score.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// =====================================================
// 🔹 Helper: Generate JWT Token
// =====================================================
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// =====================================================
// 🔹 REGISTER
// =====================================================
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing)
      return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password.trim(), 10);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: role || "player",
      photo: req.file ? `/uploads/users/${req.file.filename}` : undefined,
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        photo: user.photo,
      },
      token,
    });
  } catch (err) {
    console.error("❌ Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================================================
// 🔹 LOGIN (FIXED VERSION)
// =====================================================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email & password required" });

    const normalizedEmail = email.trim().toLowerCase();

    // 👉 FIX: MUST select password because in model: select:false
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+password"
    );

    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    // compare hashed passwords
    const isMatch = await bcrypt.compare(password.trim(), user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = generateToken(user._id, user.role);

    // hide password before sending
    user.password = undefined;

    res.json({
      message: "Login successful",
      user,
      token,
    });
  } catch (err) {
    console.error("❌ Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================================================
// 🔹 GET PROFILE
// =====================================================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("❌ Profile Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================================================
// 🔹 UPDATE PROFILE (WITH PHOTO UPLOAD)
// =====================================================
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("+password");

    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.file) {
      user.photo = `/uploads/users/${req.file.filename}`;
    }

    // if password updated → auto hashed in pre-save
    if (req.body.password) user.password = req.body.password;

    await user.save();
    user.password = undefined;

    res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("❌ Update Profile Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================================================
// 🔹 ADMIN ONLY: GET ALL USERS
// =====================================================
export const getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const users = await User.find().select("-password");

    res.json(users);
  } catch (err) {
    console.error("❌ Get Users Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// =====================================================
// 🔹 ADMIN DASHBOARD STATS
// =====================================================
export const getAdminStats = async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Access denied" });

    const totalUsers = await User.countDocuments();
    const totalGames = await Game.countDocuments();
    const totalScores = await Score.countDocuments();
    const premiumUsers = await User.countDocuments({ premium: true });

    res.json({
      totalUsers,
      totalGames,
      totalScores,
      premiumUsers,
    });
  } catch (err) {
    console.error("❌ Admin Stats Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
