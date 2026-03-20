import { useParams } from "react-router-dom"
import { useState } from "react"
import listings from "../data/listings"

function LocationDetails(){

const {id} = useParams()

const listing = listings.find(l=>l.id == id)

const [nights,setNights] = useState(1)

const cleaningFee = 50
const serviceFee = 50
const tax = 30

const total = listing.price*nights + cleaningFee + serviceFee + tax

return(

<div style={{padding:"40px"}}>

<h1>{listing.title}</h1>

<img src={listing.image} width="500"/>

<p>{listing.location}</p>

<h2>Cost Calculator</h2>

<input
type="number"
value={nights}
onChange={(e)=>setNights(e.target.value)}
/>

<h3>Total: ${total}</h3>

<button>Reserve</button>

</div>

)

}

export default LocationDetails