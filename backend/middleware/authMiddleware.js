import jwt from "jsonwebtoken";
import User from "../models/User.js";

// -------------------- Protect Routes --------------------
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Access denied: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "Access denied: User not found" });

    req.user = user; // attach user to request
    next();
  } catch (err) {
    console.error("❌ Auth error:", err.message);
    res.status(401).json({ message: "Access denied: Invalid token" });
  }
};

// -------------------- Admin Middleware --------------------
export const admin = (req, res, next) => {
  // Check role instead of isAdmin
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};
