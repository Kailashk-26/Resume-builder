import express from "express";
import { createResume, delResume, getPublicResume, getResumeById, updateResume } from "../controllers/resumeController.js";
import protect from '../middleware/authMiddleware.js'
import upload from "../configs/multer.js";

const resumeRouter=express.Router();

resumeRouter.post("/create", protect,createResume)
resumeRouter.delete("/del/:resumeId", protect, delResume)
resumeRouter.put("/update", upload.single('image'), protect, updateResume)
resumeRouter.get("/get/:resumeId", protect, getResumeById)
resumeRouter.get("/public/:resumeId",getPublicResume)

export default resumeRouter
