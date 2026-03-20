import express from "express";
import Reservation from "../models/Reservation.js";
import { verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

// Get all reservations (admin)
router.get("/", verifyAdmin, async (req, res) => {
  const reservations = await Reservation.find().populate("listingId");
  res.json(reservations);
});

export default router;