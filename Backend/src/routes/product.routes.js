const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");


const {
    createProduct,
    getProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct
} = require("../controller/product.controller");





// POST Product (Admin Only)

router.post(

    "/",

    authMiddleware,

    createProduct

);







// GET All Products (Public)

router.get(

    "/",

    getProducts

);







// GET Single Product (Public)

router.get(

    "/:id",

    getSingleProduct

);







// UPDATE Product (Admin Only)

router.put(

    "/:id",

    authMiddleware,

    updateProduct

);







// DELETE Product (Admin Only)

router.delete(

    "/:id",

    authMiddleware,

    deleteProduct

);





module.exports = router;