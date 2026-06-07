const User = require('../models/User.js')
const bcrypt = require('bcrypt');


const registerUser = async(req,res)=>{
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if(existingUser){
          return  res.status(400).json({
                message:'user already exists'
            })
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const user = new User({
            name,
            email,
            password: hashedPassword
        });
        await user.save();
        res.status(201).json({
            message:'user registered successfully'
        });

    } catch (error) {
        res.status(500).json({
            message:error.message
        });
    }
} ;
module.exports = {
    registerUser
};