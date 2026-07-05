require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");

const app = express();

// Routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const documentRoutes = require("./routes/documentRoutes");
const shareRoutes = require("./routes/shareRoutes");
const versionRoutes = require("./routes/versionRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes"); 
const sharedRoutes = require("./routes/sharedRoutes");
const auditRoutes = require("./routes/auditRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// Static Uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/share", shareRoutes);
app.use("/api/versions", versionRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/shared", sharedRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/profile", profileRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to DocVault API 🚀",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});