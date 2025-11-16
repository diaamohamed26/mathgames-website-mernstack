import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: "uploads/users/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/png", "image/jpg", "image/jpeg"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only .png, .jpg, .jpeg allowed"));
};

export const uploadUserPhoto = multer({
  storage,
  fileFilter,
});
