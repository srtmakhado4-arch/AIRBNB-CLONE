const Reservation = require("../models/Reservation")

exports.createReservation = async(req,res)=>{

const reservation = await Reservation.create(req.body)

res.json(reservation)

}

exports.getUserReservations = async(req,res)=>{

const reservations = await Reservation.find({userId:req.user.id})

res.json(reservations)

}

exports.deleteReservation = async(req,res)=>{

await Reservation.findByIdAndDelete(req.params.id)

res.json({msg:"Deleted"})

}