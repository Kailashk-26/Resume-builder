import User from "../models/user";
import bcrpyt from "bcryptjs";
import jwt from "jsonwebtoken"

const generateToken=(userId)=>{
    const token=jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:'7d'})
    return token;
}

// /api/users/register
export const regUser = async(req,res)=>{
    try{
        const {name,email,password}=req.body;

        if (!name || !email || !password){
            return res.status(400).json({message:"All fields are required"})
        }
        const user = await User.findOne({email});
        if(user){
            return res.status(400).json({message:"User already exists"})
        }
        const hashPassword=await bcrpyt.hash(password,10);
        const newUser=await User.create({name,email,password:hashPassword});

        const token=generateToken(newUser._id);
        newUser.password=undefined;

        return res.status(201).json({message:"User Registered successfully",token,user:newUser})

    }catch(err){
        res.status(400).json({message:err.message})
    }
}