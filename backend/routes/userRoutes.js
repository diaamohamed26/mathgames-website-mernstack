import express from "express";
import {
  getUsers,
  deleteUser,
  getUserProfile,
  updateUserProfile,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * @route   GET /api/users
 * @desc    Get all users (admin only) with optional pagination & search
 * @access  Private/Admin
 * @query   page, limit, search, role
 * Example: /api/users?page=1&limit=10&search=diaa&role=player
 */
router.get("/", protect, admin, getUsers);

/**
 * @route   DELETE /api/users/:id
 * @desc    Delete a user by ID (admin only)
 * @access  Private/Admin
 */
router.delete("/:id", protect, admin, deleteUser);

/**
 * @route   GET /api/users/profile
 * @desc    Get the profile of the logged-in user
 * @access  Private
 */
router.get("/profile", protect, getUserProfile);

/**
 * @route   PUT /api/users/profile
 * @desc    Update the profile of the logged-in user
 * @access  Private
 */
router.put("/profile", protect, updateUserProfile);

export default router;
