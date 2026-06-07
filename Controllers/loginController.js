const User = require('../models/User.js')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async(req,res)=>{
    try {
       const {email,password} = req.body;
       const existingUser  = await User.findOne({email});
      if (!existingUser){
        return res.status(401).json({
            message:'user not found'
        })
       
     };
     const isMatch = await bcrypt.compare(password,existingUser.password)
         if (!isMatch){
       return res.status(401).json({
            message:'Invalid credentials'
        })
        
      };
      const token = jwt.sign(
        {
            userId: existingUser._id

        },
        process.env.JWT_SECRET,
        {
        expiresIn: "1d"
        }

     )
      res.status(200).json({
            message: "Login successful",
            token
        });
     
     
   
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
};
module.exports = {
    login
};