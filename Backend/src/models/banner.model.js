const mongoose = require("mongoose");


const bannerSchema = new mongoose.Schema({

    title:String,

    image:String,

    link:String


},{timestamps:true});



const Banner = mongoose.model(
    "Banner",
    bannerSchema
);


module.exports = Banner;