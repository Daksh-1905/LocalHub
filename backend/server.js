const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const { Server } = require("socket.io");
const http = require("http");

dotenv.config();
const app = express();
const server = http.createServer(app);

const allowedOrigins = [process.env.FRONTEND_URL, "http://localhost:5173"];
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (like Postman or server-to-server)
      if (!origin) return callback(null, true);
      // console.log(origin);
      if (allowedOrigins.indexOf(origin) === -1) {
        const msg = `The CORS policy for this site does not allow access from the specified Origin ${origin}.`;
        return callback(new Error(msg), false);
      }
      return callback(null, true);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);

app.use(express.json());
app.use(cookieParser());

app.use("/api", require("./routes/AuthRoutes"));
app.use("/api", require("./routes/ListingRoutes"));
app.use("/api", require("./routes/ChatRoutes"));

const connectedUsers = {};
io.on("connection", (socket) => {
  console.log(`A user connected: ${socket.id}`);

  // Example: When a user logs in or joins, store their ID
  socket.on("user:join", (userId) => {
    connectedUsers[userId] = socket.id;
    console.log(`User ${userId} joined with socket ID ${socket.id}`);
  });

  // Handle messages intended for a specific recipient
  socket.on("private message", (data) => {
    // 'data' might look like: { recipientId: 'user123', message: 'Hello!' }
    const recipientSocketId = connectedUsers[data.recipientId];

    if (recipientSocketId) {
      console.log(
        `Sending private message to ${data.recipientId} (${recipientSocketId})`
      );

      // *** Use io.to() or socket.to() to target a specific socket ID ***
      io.to(recipientSocketId).emit("private message received", {
        from: socket.id, // Or the sender's userId
        text: data.message,
      });
    } else {
      console.log(`Recipient ${data.recipientId} not found or offline.`);
      // Optionally, emit an error back to the sender
      socket.emit("error", "Recipient not found");
    }
  });

  // Handle disconnection
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
    // Clean up connectedUsers map when someone leaves
    for (const userId in connectedUsers) {
      if (connectedUsers[userId] === socket.id) {
        delete connectedUsers[userId];
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  });
