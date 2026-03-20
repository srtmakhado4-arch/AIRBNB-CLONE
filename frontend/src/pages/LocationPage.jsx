import { useParams } from "react-router-dom"
import listings from "../data/listings"

function LocationPage(){

const {city} = useParams()

const filtered = listings.filter(l=>l.location===city)

return(

<div>

<h1>{city} Listings</h1>

{filtered.map(l=>(
<div key={l.id}>
<h3>{l.title}</h3>
<p>${l.price}</p>
</div>
))}

</div>

)

}

export default LocationPage