// ===================================
// LOAD ENVIRONMENT VARIABLES FIRST
// ===================================

require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");

// ===================================
// CREATE EXPRESS APPLICATION
// ===================================

const app = express();


// ===================================
// MIDDLEWARE
// ===================================

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Parse JSON requests
app.use(express.json());


// ===================================
// API ROUTES
// ===================================

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);

// ===================================
// HOME ROUTE
// ===================================

app.get("/", (req, res) => {
  res.status(200).send("Welcome to Stitchora API!");
});


// ===================================
// HEALTH CHECK
// ===================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Stitchora Backend is Running!",
  });
});


// ===================================
// 404 HANDLER
// ===================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});


// ===================================
// START SERVER AFTER DB CONNECTION
// ===================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env file.");
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log("--------------------------------");
      console.log("Stitchora Backend Started!");
      console.log(`Server: http://localhost:${PORT}`);
      console.log("MongoDB: Connected");
      console.log("--------------------------------");
    });

  } catch (error) {
    console.error("Failed to start Stitchora:", error.message);
    process.exit(1);
  }
};

startServer();