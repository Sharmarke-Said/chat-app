import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () =>
      console.log("✅ Database connection successful")
    );

    await mongoose.connect(`${process.env.MONGO_URI}/chat-app`);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1); // exit if DB connection fails
  }
};
