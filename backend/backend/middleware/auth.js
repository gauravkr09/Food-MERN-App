const jwt = require("jsonwebtoken");   

const authmiddleware = async (req,res,next) =>{
    const {token} = req.headers;
    if(!token){
        return res.json({message:"Please login to access this resource"})
    } 
    try{
        const token_decode = jwt.verify(token,process.env.JWT_SECRET)
        req.body.userId = token_decode.id;
        next();
    }
    catch (error){
        console.log(error);
        
        return res.json({ success:false,   message:"Invalid token"})

    }

}


module.exports = authmiddleware