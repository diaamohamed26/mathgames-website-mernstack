import express from "express";
import multer from "multer";
import path from "path";
import { protect, admin } from "../middleware/authMiddleware.js";
import {
  createGame,
  updateGame,
  deleteGame,
  getAllGamesAdmin,
} from "../controllers/adminGameController.js";

const router = express.Router();

// -------------------- Multer Config --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads/games"),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif/;
  const ext = path.extname(file.originalname).toLowerCase();
  allowed.test(ext) ? cb(null, true) : cb(new Error("Only images allowed"));
};

const upload = multer({ storage, fileFilter });

// -------------------- Admin Routes --------------------
router.get("/", protect, admin, getAllGamesAdmin);
router.post("/", protect, admin, upload.single("image"), createGame);
router.put("/:id", protect, admin, upload.single("image"), updateGame);
router.delete("/:id", protect, admin, deleteGame);

export default router;
