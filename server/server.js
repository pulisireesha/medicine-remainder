
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const medicineRoutes = require("./routes/medicineRoutes");

const app = express();

// Connect to MongoDB Atlas
connectDB();

// Allowed frontend URLs
const allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    process.env.CLIENT_URL
].filter(Boolean);

// Middleware
app.use(
    cors({
        origin: allowedOrigins,
        credentials: false,
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

app.use(express.json());

// Health check route
app.get("/", (req, res) => {
    res.json({
        message: "Medicine Reminder API is running"
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/medicines", medicineRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found."
    });
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
