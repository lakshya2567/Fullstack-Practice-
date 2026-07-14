const Admin = require("../models/admin.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



// Register

const registerAdmin = async(req,res)=>{

    try{

        const {name,email,password}=req.body;


        const hashPassword = await bcrypt.hash(password,10);


        const admin = await Admin.create({
            name,
            email,
            password:hashPassword
        });


        res.status(201).json({
            message:"Admin created",
            admin
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

}



// Login

const loginAdmin = async(req,res)=>{

    try{

        const {email,password}=req.body;


        const admin = await Admin.findOne({email});


        if(!admin){
            return res.status(404).json({
                message:"Admin not found"
            });
        }



        const match = await bcrypt.compare(
            password,
            admin.password
        );


        if(!match){

            return res.status(401).json({
                message:"Invalid password"
            });

        }



        const token = jwt.sign(
            {
                id:admin._id
            },
            process.env.JWT_SECRET
        );


        res.json({
            message:"Login successful",
            token
        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

}



module.exports={
    registerAdmin,
    loginAdmin
}