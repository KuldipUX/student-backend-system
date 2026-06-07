const express = require('express');
const router = express.Router();
const Student = require('../models/Student.js')
const authMiddleware = require('../Middleware/authMiddleware.js')
router.get("/", authMiddleware, async(req,res)=>{
   try {

        const students = await Student.find();

        res.json(students);

   } catch (error) {

        res.status(500).json({
            message:error.message
        });

   }
})
router.post("/",authMiddleware,async(req,res)=>{
try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json(student);
} catch (error) {
     res.status(500).json({
            message:error.message
        });
}
})
module.exports = router;