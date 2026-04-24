import express from "express";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";
import {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
} from "../controllers/userController.js";

const router = express.Router();

// Protected Routes
router.get("/profile", verifyToken, getUserProfile);
router.put("/profile", verifyToken, updateUserProfile);

// Admin Only Routes
router.get("/", verifyToken, verifyAdmin, getAllUsers);
router.get("/:id", verifyToken, verifyAdmin, getUserById);

export default router;
