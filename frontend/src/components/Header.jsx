import { Link } from "react-router-dom"

function Header(){

return(

<header style={{display:"flex",justifyContent:"space-between",padding:"20px",borderBottom:"1px solid #ddd"}}>

<h2>Airbnb</h2>

<nav>

<Link to="/">Home</Link>

<Link to="/login" style={{marginLeft:"20px"}}>Login</Link>

</nav>

</header>

)

}

export default Header