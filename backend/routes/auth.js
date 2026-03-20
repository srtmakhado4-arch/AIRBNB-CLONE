// backend/routes/authRoutes.js
import express from "express";
const router = express.Router();

// Login
router.post("/login", (req, res) => {
  // Add JWT login logic here
  res.send("Login endpoint");
});

// Register
router.post("/register", (req, res) => {
  res.send("Register endpoint");
});

export default router;