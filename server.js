const { config } = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentRoutes.js");
const authRoutes = require("./routes/authRoutes.js");
require("dotenv").config();
const app = express();


app.use(express.json());
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("Mongodb connected")
}).catch((err)=>{
    console.log(err);
})

app.use('/students',studentRoutes);//5000/students/--->>studentroutes chalega
app.get('/',(req,res)=>{
    res.send("server is running");
})
app.use('/auth',authRoutes);//5000/auth/register--authControllerchalega

app.listen(5000,()=>{
    console.log('server  started');
})