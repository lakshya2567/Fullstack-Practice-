const mongoose = require("mongoose");



const orderSchema = new mongoose.Schema(

{

    orderNumber:{

        type:String,

        unique:true,

        default:()=>{

            return `ORD-${Date.now()}-${Math.floor(Math.random()*1000)}`;

        }

    },





    // =========================
    // Customer Details
    // =========================

    customer:{


        name:{

            type:String,

            required:true,

            trim:true

        },


        email:{

            type:String,

            required:true,

            lowercase:true,

            trim:true

        },


        phone:{

            type:String,

            required:true,

            trim:true

        },


        address:{

            type:String,

            required:true,

            trim:true

        },


        city:String,


        state:String,


        pincode:String


    },







    // =========================
    // Products Snapshot
    // =========================


    products:[


        {


            productId:{


                type:mongoose.Schema.Types.ObjectId,

                ref:"Product"

            },


            name:{


                type:String,

                required:true

            },


            image:String,


            price:{


                type:Number,

                required:true

            },


            quantity:{


                type:Number,

                required:true,

                default:1

            }


        }


    ],







    // =========================
    // Price Details
    // =========================


    priceDetails:{


        subtotal:{

            type:Number,

            required:true

        },


        tax:{

            type:Number,

            default:0

        },


        shippingCharge:{

            type:Number,

            default:0

        },


        discountAmount:{

            type:Number,

            default:0

        },


        totalAmount:{

            type:Number,

            required:true

        }


    },








    // =========================
    // Coupon
    // =========================


    coupon:{


        code:String,


        discountType:{

            type:String,

            enum:[

                "percentage",

                "flat"

            ]

        },


        discountValue:Number


    },









    // =========================
    // Payment
    // =========================


    payment:{


        method:{


            type:String,

            enum:[

                "COD",

                "ONLINE"

            ],

            default:"COD"


        },


        status:{


            type:String,

            enum:[

                "Pending",

                "Paid",

                "Failed",

                "Refunded"

            ],

            default:"Pending"


        },


        transactionId:String,


        gateway:String


    },









    // =========================
    // Order Status
    // =========================


    orderStatus:{


        type:String,


        enum:[

            "Pending",

            "Confirmed",

            "Packed",

            "Shipped",

            "Out For Delivery",

            "Delivered",

            "Cancelled",

            "Returned"

        ],


        default:"Pending"


    },









    // =========================
    // Status Timeline
    // =========================


    statusHistory:[


        {


            status:String,


            message:String,


            changedAt:{


                type:Date,

                default:Date.now

            }


        }


    ],









    // =========================
    // Shipping Details
    // =========================


    shipping:{


        courierName:String,


        trackingId:String,


        trackingUrl:String,


        estimatedDelivery:Date,


        deliveredAt:Date


    },









    // =========================
    // Refund
    // =========================


    refund:{


        status:{


            type:String,


            enum:[

                "Not Requested",

                "Requested",

                "Approved",

                "Rejected",

                "Completed"

            ],


            default:"Not Requested"


        },


        amount:Number,


        reason:String


    },









    customerNote:String,






    orderSource:{


        type:String,


        default:"Website"

    },







    userId:{


        type:mongoose.Schema.Types.ObjectId,


        ref:"User",


        default:null


    },







    isDeleted:{


        type:Boolean,


        default:false


    }



},


{

    timestamps:true

}

);









// =========================
// Database Indexes
// =========================


// Customer order search

orderSchema.index({

    "customer.email":1

});



// Admin dashboard sorting

orderSchema.index({

    createdAt:-1

});



// Status filter

orderSchema.index({

    orderStatus:1

});




// Order number search

orderSchema.index({

    orderNumber:1

});







module.exports = mongoose.model(

    "Order",

    orderSchema

);