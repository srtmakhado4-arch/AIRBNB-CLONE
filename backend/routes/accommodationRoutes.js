// backend/routes/accommodationRoutes.js
import express from "express";
const router = express.Router();

// Example routes
router.get("/", (req, res) => {
  res.send("All accommodations");
});

router.post("/", (req, res) => {
  res.send("Create new accommodation");
});

router.get("/:id", (req, res) => {
  res.send(`Accommodation details for ID: ${req.params.id}`);
});

router.put("/:id", (req, res) => {
  res.send(`Update accommodation ID: ${req.params.id}`);
});

router.delete("/:id", (req, res) => {
  res.send(`Delete accommodation ID: ${req.params.id}`);
});

export default router; // ✅ default export