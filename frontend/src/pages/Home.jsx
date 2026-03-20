import { useState } from "react"
import Header from "../components/Header"
import HeroBanner from "../components/HeroBanner"
import listings from "../data/listings"
import LocationCard from "../components/LocationCard"

function Home(){

const [search,setSearch] = useState("")

const filteredListings = listings.filter(listing =>
listing.location.toLowerCase().includes(search.toLowerCase())
)

return(

<div>

<Header/>

<HeroBanner/>

<h1 style={{textAlign:"center"}}>Inspiration for your next trip</h1>

{/* Filter Bar */}

<div style={{
display:"flex",
justifyContent:"center",
margin:"20px"
}}>

<input
type="text"
placeholder="Search location..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
padding:"10px",
width:"250px",
borderRadius:"8px",
border:"1px solid #ccc"
}}
/>

</div>

<div style={{
display:"flex",
justifyContent:"center",
flexWrap:"wrap"
}}>

{filteredListings.map(listing=>(

<LocationCard key={listing.id} listing={listing}/>

))}

</div>

</div>

)

}

export default Home