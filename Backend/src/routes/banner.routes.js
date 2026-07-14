const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");


const {

    createBanner,

    getBanners,

    updateBanner,

    deleteBanner

} = require("../controller/banner.controller");





// Create Banner (Admin Only)

router.post(

    "/",

    authMiddleware,

    createBanner

);





// Get All Banners (Public)

router.get(

    "/",

    getBanners

);





// Update Banner (Admin Only)

router.put(

    "/:id",

    authMiddleware,

    updateBanner

);





// Delete Banner (Admin Only)

router.delete(

    "/:id",

    authMiddleware,

    deleteBanner

);





module.exports = router;