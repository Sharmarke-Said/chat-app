import "dotenv/config";
import http from "http";
import app, { io } from "./app.js";
import { connectDB } from "./config/db.js";

const server = http.createServer(app);

// Attach Socket.IO to the HTTP server
io.attach(server);

// Connect to DB
connectDB();

// Start server
const port = process.env.PORT || 5000;
server.listen(port, () =>
  console.log(`Server running at http://localhost:${port}`)
);
