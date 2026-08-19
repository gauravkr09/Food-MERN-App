const userrmodel = require("../model/userrmodel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken");    
const validator = require("validator")



//login user
const loginuser = async (req,res)=>{

    const {email, password}= req.body;
    try{
        const user = await userrmodel.findOne({email:email});
        if(!user){
            return res.json({success:false,message:"user doesnt exists"})
    }

    const isMatch = await bcrypt.compare(password,user.password)

    if(!isMatch){
        return res.json({success:false, message:"Invalid credentials"})
    }

    const token = jwt.sign( {_id: user._id,user} , process.env.JWT_SECRET, {
        expiresIn: '1d',
      })
    res.json({success:true,token})

} 
catch(error){
    console.log(error);
    res.json({success:true, message:"error"})
    

}
}




// const createToken = (userId) => {
//     const token = jwt.sign( userId , "fjkdskjfjkd", {
//       expiresIn: '1h',
//     });
// }



//regitseruser
const registeruser = async (req,res) =>{
    const {name,email,password} = req.body;
    try{
        const exits = await userrmodel.findOne({email});
        if(exits) {
            return res.json ({success:false, message:"user already exists"})
        }

        //validating email & strong password
        if(!validator.isEmail(email)){
            return res.json ({success:false, message:"please enter an valid email"})
        }
        if(password.length<8){
            return res.json({success:false, message:"please enter strong password"})
        }
        //hasing useer passsword
        const salt  = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt);


        const newUser = await userrmodel.create({
            name:name,
            email:email,
            password:hashedPassword

        })
        await newUser.save()
        const token = jwt.sign( {_id: newUser._id} , process.env.JWT_SECRET, {
            expiresIn: '1d',
          })
        res.json({success:true, message:"user created successfully",token: token,newUser})

    }
    catch(error){
         console.log(error);
         res.json({success:false, message:"error in creating user"})

    }



}


module.exports={
    registeruser,
    loginuser,
 
}