const jwt = require("jsonwebtoken")

exports.login = (req,res)=>{

const {username,password} = req.body

if(username === "Jane Doe" && password === "password321"){

const token = jwt.sign({username},"SECRET",{expiresIn:"1h"})

return res.json({token,username})

}

res.status(401).json({msg:"Invalid login"})

}