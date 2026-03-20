// backend/routes/reservationRoutes.js
import express from "express";
const router = express.Router();

// Example reservation endpoints
router.get("/", (req, res) => {
  res.send("All reservations");
});

router.post("/", (req, res) => {
  res.send("Create reservation");
});

export default router;