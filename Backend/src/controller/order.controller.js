const Order = require("../models/order.model");




// =================================
// Create Order
// Guest Checkout / Customer
// =================================

const createOrder = async(req,res)=>{

    try{


        const order = await Order.create({

            ...req.body,


            userId:req.user?.id || null,



            payment:{


                method:req.body.payment?.method || "COD",


                status:"Pending"


            },



            orderStatus:"Pending",



            statusHistory:[


                {


                    status:"Pending",


                    message:"Order placed successfully"


                }


            ]


        });





        res.status(201).json({

            message:"Order placed successfully",

            order


        });



    }
    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Admin Get All Orders
// =================================


const getOrders = async(req,res)=>{


    try{


        const orders = await Order.find({

            isDeleted:false

        })


        .populate("products.productId")


        .sort({

            createdAt:-1

        });





        res.status(200).json(orders);



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Customer My Orders
// Future Login
// =================================


const getMyOrders = async(req,res)=>{


    try{


        const orders = await Order.find({

            userId:req.user.id,

            isDeleted:false

        })


        .sort({

            createdAt:-1

        });




        res.status(200).json(orders);



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Track Single Order
// Public
// =================================


const getSingleOrder = async(req,res)=>{


    try{


        const order = await Order.findOne({

            _id:req.params.id,

            isDeleted:false

        })

        .populate("products.productId");






        if(!order){


            return res.status(404).json({

                message:"Order not found"

            });


        }






        res.status(200).json(order);



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Update Order Status
// Admin
// =================================


const updateOrderStatus = async(req,res)=>{


    try{


        const {

            orderStatus

        } = req.body;





        const allowedStatus=[


            "Pending",

            "Confirmed",

            "Packed",

            "Shipped",

            "Out For Delivery",

            "Delivered",

            "Cancelled",

            "Returned"


        ];







        if(!allowedStatus.includes(orderStatus)){


            return res.status(400).json({

                message:"Invalid status"

            });


        }







        const order = await Order.findById(req.params.id);






        if(!order){


            return res.status(404).json({

                message:"Order not found"

            });


        }







        order.orderStatus = orderStatus;





        order.statusHistory.push({


            status:orderStatus,


            message:`Order ${orderStatus}`


        });





        if(orderStatus==="Delivered"){


            order.shipping.deliveredAt = new Date();


        }






        await order.save();





        res.status(200).json({

            message:"Order status updated",

            order

        });



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Cancel Order
// =================================


const cancelOrder = async(req,res)=>{


    try{


        const order = await Order.findById(req.params.id);





        if(!order){


            return res.status(404).json({

                message:"Order not found"

            });


        }







        if(order.orderStatus==="Delivered"){


            return res.status(400).json({

                message:"Delivered order cannot be cancelled"

            });


        }







        order.orderStatus="Cancelled";





        order.statusHistory.push({


            status:"Cancelled",


            message:"Order cancelled"


        });





        await order.save();






        res.status(200).json({


            message:"Order cancelled",


            order


        });



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Update Payment
// Razorpay Future
// =================================


const updatePaymentStatus = async(req,res)=>{


    try{


        const {

            status,

            transactionId,

            gateway


        } = req.body;






        const order = await Order.findById(req.params.id);





        if(!order){


            return res.status(404).json({

                message:"Order not found"

            });


        }






        order.payment.status = status;


        order.payment.transactionId = transactionId;


        order.payment.gateway = gateway;





        await order.save();






        res.status(200).json({

            message:"Payment updated",

            order

        });



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









// =================================
// Update Shipping Tracking
// =================================


const updateTracking = async(req,res)=>{


    try{


        const {


            courierName,

            trackingId,

            trackingUrl,

            estimatedDelivery


        } = req.body;






        const order = await Order.findById(req.params.id);






        if(!order){


            return res.status(404).json({

                message:"Order not found"

            });


        }







        order.shipping = {


            ...order.shipping,


            courierName,

            trackingId,

            trackingUrl,

            estimatedDelivery


        };





        await order.save();






        res.status(200).json({

            message:"Tracking updated",

            order


        });



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


};









module.exports={


    createOrder,


    getOrders,


    getMyOrders,


    getSingleOrder,


    updateOrderStatus,


    cancelOrder,


    updatePaymentStatus,


    updateTracking


};