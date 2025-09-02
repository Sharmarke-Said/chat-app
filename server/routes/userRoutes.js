import express from "express";
import {
  getCurrentUser,
  login,
  signup,
  updateUserProfile,
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const userRouter = express.Router();

// Auth routes
userRouter.post("/signup", signup);
userRouter.post("/login", login);

// User routes
userRouter.get("/me", protect, getCurrentUser); // get logged-in user
userRouter.patch("/profile", protect, updateUserProfile); // update logged-in user profile

export default userRouter;
