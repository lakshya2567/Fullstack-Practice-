const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const productRoutes = require("./routes/product.routes");

const bannerRoutes = require("./routes/banner.routes");

const adminRoutes = require("./routes/admin.routes");

const orderRoutes = require("./routes/order.routes");


const app = express();


connectDB();


app.use(cors());
app.use(express.json());



app.use("/api/products", productRoutes);

app.use("/api/banners", bannerRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/orders", orderRoutes);



app.get("/",(req,res)=>{
    res.send("API Running");
});



module.exports = app;


// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNGUzODYwNzM1NzM5NmY1MjM5NDk0YiIsImlhdCI6MTc4MzUxMTE3N30.K43ZdsUE6itlV2dHm4f7pbxKsM7RHt3iRNyURSfSm1A