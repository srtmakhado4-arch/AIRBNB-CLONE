import express from "express"
import jwt from "jsonwebtoken"

const router = express.Router()

// Example user
const user = {
  username: "admin",
  password: "123456"
}

router.post("/login",(req,res)=>{

const {username,password} = req.body

if(username === user.username && password === user.password){

const token = jwt.sign({username}, "secretkey", {expiresIn:"1h"})

res.json({token})

}else{

res.status(401).json({message:"Invalid login"})

}

})

export default router