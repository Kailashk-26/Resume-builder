import imagekit from "../configs/imagekit.js";
import Resume from "../models/resume.js";
import fs from "fs"


// api/resumes/create
export const createResume=async(req,res)=>{
    try{
        const userId=req.userId;

        const {title}=req.body;
        const newResume=await Resume.create({userId,title})

        return res.status(201).json({message:'Resume created',resume:newResume})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// api/resume/del
export const delResume=async(req,res)=>{
    try{
        const userId=req.userId;

        const {resumeId}=req.params;
        
        await Resume.findOneAndDelete({userId,_id:resumeId})

        return res.status(200).json({message:'Resume deleted'})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// api/resumes/get
export const getResumeById =async(req,res)=>{
    try{
        const userId=req.userId;

        const {resumeId}=req.params;
        const resume=await Resume.findOne({userId,_id:resumeId})

        if(!resume){
            return res.status(404).json({message:'Resume not found'})
        }

        resume.__v=undefined;
        resume.createdAt=undefined;
        resume.updatedAt=undefined;

        return res.status(201).json({message:'Resume fetched',resume})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// api/resumes/public
export const getPublicResume=async(req,res)=>{
    try{
        const {resumeId}= req.params;
        const resume =await Resume.findOne({public:true,_id:resumeId})

        if(!resume){
            return res.status(404).json({message:'Resume not found'})
        }

        return res.status(201).json({message:'Resume fetched',resume})
    }catch(err){
        res.status(400).json({message:err.message})
    }
}

// api/resumes/update
export const updateResume =async(req,res)=>{
    try{
        const userId=req.userId;
        const {resumeId,resumeData,removeBackground}=req.body
        const image =req.file;

        let resumeDataCopy;
        if(typeof resumeData === 'string')
        {
            resumeDataCopy=await JSON.parse(resumeData)
        } else{
            resumeDataCopy=structuredClone(resumeData);
        } 
        

        if(image){

            const imageBufferData=fs.createReadStream(image.path)
            const response = await imagekit.files.upload({
                file: imageBufferData,
                fileName: 'resume.png',
                folder: 'user-resumes',
                transformation:{
                    pre:'w-300,h-300, fo-face, z-0.75' + (removeBackground? ",e-bgremove" : "")
                }
            });

            resumeDataCopy.personal_info.image=response.url
        }

        const resume=await Resume.findOneAndUpdate({userId,_id:resumeId},resumeDataCopy,{new:true})

        return res.status(200).json({message:"Resume saved",resume})
    }catch(err){
        return res.status(400).json({message:err.message})
    }
}