import express from "express";
import Listing from "../models/Listing.js";
import { verifyAdmin } from "../middleware/auth.js";

const router = express.Router();

// Create
router.post("/", verifyAdmin, async (req, res) => {
  const listing = new Listing(req.body);
  await listing.save();
  res.json(listing);
});

// Read all
router.get("/", async (req, res) => {
  const listings = await Listing.find();
  res.json(listings);
});

// Update
router.put("/:id", verifyAdmin, async (req, res) => {
  const updated = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// Delete
router.delete("/:id", verifyAdmin, async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;