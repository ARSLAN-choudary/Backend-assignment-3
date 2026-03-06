require('dotenv').config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/errorHandler");
const bookRoutes = require("./routes/bookRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(logger);

// Serve static HTML
app.use(express.static(path.join(__dirname, "public")));

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/books", bookRoutes);

// Error Middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));