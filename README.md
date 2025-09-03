# 💬 Chat App

A modern real-time chat application built with the **MERN stack** and **Socket.IO**.  
It provides a smooth messaging experience with support for text, images, and user profiles.

---

## 🚀 Tech Stack

- **Frontend:** React + Tailwind CSS  
- **Backend:** Node.js + Express.js  
- **Database:** MongoDB + Mongoose  
- **Authentication:** JWT (JSON Web Tokens)  
- **Real-time Communication:** Socket.IO  
- **File Storage:** Cloudinary (for images)  

---

## ✨ Features

- 🔑 **Authentication** – Signup, Login, Profile update  
- 🏠 **Nice Landing Page** – Clean UI/UX design  
- 💬 **Real-time Messaging** – Send and receive text messages instantly  
- 🖼 **Image Sharing** – Upload and share pictures in chat  
- 🟢 **Online/Offline Status** – See who is active  
- 📱 **Responsive Design** – Works across desktop and mobile  


---

## ⚡ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/your-username/chat-app.git
cd chat-app

cd ../client
pnpm install
pnpm run dev


**Backend**
cd server
pnpm install

.env:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx

Run:
pnpm run start


