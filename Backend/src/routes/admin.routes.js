const express = require("express");

const router = express.Router();


const {
    registerAdmin,
    loginAdmin
} = require("../controller/admin.controller");



// Register Admin
router.post("/register", registerAdmin);


// Login Admin
router.post("/login", loginAdmin);



module.exports = router;