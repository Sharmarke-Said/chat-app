import cloudinary from "../config/cloudinary.js";
import { generateToken } from "../utils/jwt.js";
import User from "../models/userModel.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
  const { fullName, email, password, bio } = req.body;
  try {
    if (!fullName || !email || !password || !bio) {
      return res.json({
        status: false,
        message: "Missing required fields",
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.json({
        status: false,
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      bio,
    });
    const token = generateToken(newUser._id);

    res.json({
      status: true,
      user: newUser,
      token,
      message: "User created successfully",
    });
  } catch (error) {
    res.json({
      status: false,
      message: error.message,
    });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ status: false, message: "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );
    if (!isPasswordCorrect) {
      return res.json({
        status: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(user._id);

    res.json({
      status: true,
      token,
      user,
      message: "Logged in successfully!",
    });
  } catch (error) {
    res.json({
      status: false,
      message: error.message,
    });
  }
};

export const getCurrentUser = async (req, res) => {
  res.json({ status: true, user: req.user });
};

export const updateUserProfile = async (req, res) => {
  try {
    const { profilePic, fullName, bio } = req.body;
    const userId = req.user._id;
    let updatedUser;

    if (!profilePic) {
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { fullName, bio },
        { new: true }
      );
    } else {
      const upload = await cloudinary.uploader.upload(profilePic);
      updatedUser = await User.findByIdAndUpdate(
        userId,
        { profilePic: upload.secure_url, bio, fullName },
        { new: true }
      );
    }

    res.json({ status: true, user: updatedUser });
  } catch (error) {
    res.json({
      status: false,
      message: error.message,
    });
  }
};
