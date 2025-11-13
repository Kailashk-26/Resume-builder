import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import Resume from "../models/resume.js";

const generateToken=(userId)=>{
    const token=jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:'7d'})
    return token;
}

// /api/users/reg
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
        const hashPassword=await bcrypt.hash(password,10);
        const newUser=await User.create({name,email,password:hashPassword});

        const token=generateToken(newUser._id);
        newUser.password=undefined;

        return res.status(201).json({message:"User Registered successfully",token,user:newUser})

    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// /api/users/login
export const LoginUser = async(req,res)=>{
    try{
        const {email,password}=req.body;

        if (!email || !password){
            return res.status(400).json({message:"All fields are required"})
        }
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"User does not exists"})
        }

        if (!user.comparePassword(password)){
            return res.status(404).json({message:'Invalid credentials'})
        }

        const token=generateToken(user._id);
        user.password=undefined;

        return res.status(200).json({message:"User Logged In successfully",token,user:user})

    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// getting user by user._id
// /api/users/data
export const getUserbyId = async(req,res)=>{
    try{
        const userId=req.userId;
        const user = await User.findById(userId).select('-password');
        if (!user){
            return res.status(404).json({message:"User not found"})
        }

        return res.status(200).json({user})

    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// /api/users/resumes
export const getUserResumes=async(req,res)=>{
    try{
        const userId=req.userId;
        
        const resumes =await Resume.find({userId})

        return res.status(200).json({resumes})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}