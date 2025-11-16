import User from "../models/User.js";
import Game from "../models/Game.js";
import Score from "../models/Score.js";

// Get Dashboard Stats
export const getAdminStats = async (req, res) => {
  try {
    const [users, admins, players, games, scores] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "admin" }),
      User.countDocuments({ role: "player" }),
      Game.countDocuments(),
      Score.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      stats: { users, admins, players, games, scores },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// ===================== GET ALL USERS ===================== //
export const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "", sort = "createdAt", order = "desc" } = req.query;
    const skip = (page - 1) * limit;

    const query = search
      ? {
          $or: [
            { name: { $regex: search, $options: "i" } },
            { email: { $regex: search, $options: "i" } },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      User.find(query)
        .select("-password")
        .sort({ [sort]: order === "asc" ? 1 : -1 })
        .skip(skip)
        .limit(Number(limit)),
      User.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit),
      users,
    });
  } catch (err) {
    console.error("Get Users Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ===================== GET USER DETAILS ===================== //
export const getUserStats = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select(
      "name email score level achievements role createdAt"
    );

    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });

    res.status(200).json({ success: true, user });
  } catch (err) {
    console.error("Get User Stats Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ===================== DELETE USER ===================== //
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });

    if (user.role === "admin")
      return res
        .status(403)
        .json({ success: false, message: "Cannot delete another admin" });

    await user.deleteOne();
    res.status(200).json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    console.error("Delete User Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ===================== UPDATE USER ROLE ===================== //
export const updateUserRole = async (req, res) => {
  const { role } = req.body; // "player" or "admin"

  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({ success: false, message: "User not found" });

    user.role = role;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User role updated to ${role}`,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Update User Role Error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
