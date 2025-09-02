import Message from "../models/messageModel.js";
import User from "../models/userModel.js";
import cloudinary from "../config/cloudinary.js";
import { io, userSocketMap } from "../app.js";

//  Get all users except the logged-in user + unseen messages count
export const getUsersWithUnseenMessages = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const users = await User.find({
      _id: { $ne: loggedInUserId },
    }).select("-password");

    const unseenMessages = {};
    const promises = users.map(async (user) => {
      const messages = await Message.find({
        senderId: user._id,
        receiverId: loggedInUserId,
        seen: false,
      });

      if (messages.length > 0) {
        unseenMessages[user._id] = messages.length;
      }
    });

    await Promise.all(promises);

    res.json({
      status: true,
      users,
      unseenMessages,
    });
  } catch (error) {
    console.error(
      "Error in getUsersWithUnseenMessages:",
      error.message
    );
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// Get chat messages between logged-in user and selected user
export const getConversation = async (req, res) => {
  try {
    const { id: otherUserId } = req.params;
    const loggedInUserId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: loggedInUserId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: loggedInUserId },
      ],
    }).sort({ createdAt: 1 }); // ✅ chronological order

    // Mark received messages as seen
    await Message.updateMany(
      { senderId: otherUserId, receiverId: loggedInUserId },
      { seen: true }
    );

    res.json({
      status: true,
      messages,
    });
  } catch (error) {
    console.error("Error in getConversation:", error.message);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

//  Mark a single message as read
export const markMessageAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    await Message.findByIdAndUpdate(id, { seen: true });

    res.json({ status: true, message: "Message marked as read" });
  } catch (error) {
    console.error("Error in markMessageAsRead:", error.message);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

//  Send a new message (text or image)
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      const uploadRes = await cloudinary.uploader.upload(image);
      imageUrl = uploadRes.secure_url;
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    // Real-time socket emit
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.json({ status: true, message: newMessage });
  } catch (error) {
    console.error("Error in sendMessage:", error.message);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
