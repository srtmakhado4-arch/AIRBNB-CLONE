const mongoose = require("mongoose")

const schema = new mongoose.Schema({

title:String,
location:String,
description:String,
price:Number,
guests:Number,
bedrooms:Number,
bathrooms:Number,
amenities:[String],
images:[String],
weeklyDiscount:Number,
cleaningFee:Number,
serviceFee:Number,
occupancyTaxes:Number

})

module.exports = mongoose.model("Accommodation",schema)