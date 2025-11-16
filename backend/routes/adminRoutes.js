import express from "express";
import {
  getUsers,
  getUserStats,
  deleteUser,
  updateUserRole,
  getAdminStats,
} from "../controllers/adminController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// -------------------- Apply auth & admin middleware globally --------------------
router.use(protect, admin);

// ===================== DASHBOARD =====================
router.get("/stats", getAdminStats);

// ===================== USER MANAGEMENT =====================
router.get("/users", getUsers);
router.get("/users/:id", getUserStats);
router.delete("/users/:id", deleteUser);
router.put("/users/:id/role", updateUserRole);

export default router;
