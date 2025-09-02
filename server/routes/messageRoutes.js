import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getUsersWithUnseenMessages,
  getConversation,
  markMessageAsRead,
  sendMessage,
} from "../controllers/messageController.js";

const messageRouter = express.Router();

// Send a message to a specific user
messageRouter.post("/:id", protect, sendMessage);

// Get all users (except logged-in) + unseen messages
messageRouter.get("/users", protect, getUsersWithUnseenMessages);

// Get conversation with a specific user
messageRouter.get("/:id/conversation", protect, getConversation);

// Mark a single message as read
messageRouter.patch("/:id/read", protect, markMessageAsRead);

export default messageRouter;
