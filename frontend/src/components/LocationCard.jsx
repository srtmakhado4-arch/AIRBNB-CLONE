import { Link } from "react-router-dom"

function LocationCard({listing}){

return(

<div style={{width:"300px",margin:"20px"}}>

<img src={listing.image} width="300"/>

<h3>{listing.title}</h3>

<p>{listing.location}</p>

<p>${listing.price} / night</p>

<p>⭐ {listing.rating} ({listing.reviews})</p>

<Link to={`/listing/${listing.id}`}>View</Link>

</div>

)

}

export default LocationCard