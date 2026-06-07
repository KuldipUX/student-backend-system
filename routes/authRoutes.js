const express = require("express");
const router = express.Router();
const {registerUser} = require('../Controllers/authController.js');
const {login} = require('../Controllers/loginController.js')
const authMiddleware = require('../Middleware/authMiddleware.js')
// router.get("/", (req,res)=>{
//     res.send("Auth Routes Working");
// });
router.post("/register", registerUser);
router.post("/login", login);

module.exports = router;