const Accommodation = require("../models/Accommodation")

exports.createListing = async(req,res)=>{

const listing = await Accommodation.create(req.body)

res.json(listing)

}

exports.getListings = async(req,res)=>{

const listings = await Accommodation.find()
res.json(listings)

}

exports.deleteListing = async(req,res)=>{

await Accommodation.findByIdAndDelete(req.params.id)

res.json({msg:"Deleted"})

}