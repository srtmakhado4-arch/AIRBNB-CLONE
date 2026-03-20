import { useState } from "react"
import axios from "axios"

function Login(){

const [username,setUsername] = useState("")
const [password,setPassword] = useState("")

const handleLogin = async(e)=>{
e.preventDefault()

try{

const res = await axios.post("http://localhost:5000/api/users/login",{
username,
password
})

localStorage.setItem("token",res.data.token)

alert("Login successful")

window.location.href="/admin"

}catch(err){

alert("Invalid login")

}

}

return(

<div style={{display:"flex",justifyContent:"center",marginTop:"100px"}}>

<form onSubmit={handleLogin} style={{width:"300px"}}>

<h2>Login</h2>

<input
type="text"
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{width:"100%",padding:"10px",marginBottom:"10px"}}
/>

<button
type="submit"
style={{
width:"100%",
padding:"10px",
background:"#ff385c",
color:"white",
border:"none"
}}
>
Login
</button>

</form>

</div>

)

}

export default Login