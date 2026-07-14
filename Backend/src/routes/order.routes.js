const express = require("express");

const router = express.Router();


const authMiddleware = require("../middleware/auth.middleware");


const {

    createOrder,

    getOrders,

    getSingleOrder,

    updateOrderStatus,

    cancelOrder,

    updatePaymentStatus,

    updateTracking


} = require("../controller/order.controller");






// =================================
// CUSTOMER
// Guest Checkout
// Create New Order
// =================================

router.post(

    "/",

    createOrder

);









// =================================
// CUSTOMER
// Track Single Order
// Order Success Page
// =================================

router.get(

    "/track/:id",

    getSingleOrder

);











// =================================
// ADMIN
// Get All Orders
// Dashboard
// =================================

router.get(

    "/admin/all",

    authMiddleware,

    getOrders

);











// =================================
// ADMIN
// Update Order Status
// Pending
// Confirmed
// Packed
// Shipped
// Delivered
// Cancelled
// =================================

router.put(

    "/admin/:id/status",

    authMiddleware,

    updateOrderStatus

);











// =================================
// ADMIN
// Cancel Order
// =================================

router.put(

    "/admin/:id/cancel",

    authMiddleware,

    cancelOrder

);











// =================================
// ADMIN
// Update Payment Status
// Razorpay / Stripe Future
// =================================

router.put(

    "/admin/:id/payment",

    authMiddleware,

    updatePaymentStatus

);









// =================================
// ADMIN
// Add Courier Tracking Details
// =================================

router.put(

    "/admin/:id/tracking",

    authMiddleware,

    updateTracking

);







module.exports = router;