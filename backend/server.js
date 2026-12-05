const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// Database connection
const connectDB = require("./config/db");

// Create Express application
const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Test Schema
const TestSchema = new mongoose.Schema({
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Create Test Model
const Test = mongoose.models.Test || mongoose.model("Test", TestSchema);

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to CertiScan AI Backend API",
        status: "Server is running"
    });
});

// MongoDB Test API
app.post("/api/test-db", async (req, res) => {
    try {
        const record = await Test.create({
            message: "CertiScan AI MongoDB connection successful"
        });

        res.status(201).json({
            success: true,
            message: "Database and collection created successfully!",
            data: record
        });

    } catch (error) {
        console.error("MongoDB Test Error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// API routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/certificates", require("./routes/certificate"));
app.use("/api/admin", require("./routes/admin"));

// 404 route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error("Error:", err);

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

// Start server after MongoDB connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log("--------------------------------");
            console.log("CertiScan AI Backend Started");
            console.log(`Server running on port ${PORT}`);
            console.log("MongoDB connected successfully");
            console.log("--------------------------------");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();