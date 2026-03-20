import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
  listingId: { type: mongoose.Schema.Types.ObjectId, ref: "Listing" },
  userName: String,
  date: Date
});

export default mongoose.model("Reservation", reservationSchema);