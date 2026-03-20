import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  title: String,
  location: String,
  price: Number,
  image: String,
});

export default mongoose.model("Listing", listingSchema);