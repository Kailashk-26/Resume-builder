import express from "express";
import { getUserbyId, getUserResumes, LoginUser, regUser } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";


const userRouter=express.Router();

userRouter.post("/reg",regUser);
userRouter.post("/login",LoginUser);
userRouter.get("/data",protect,getUserbyId);
userRouter.get('/resumes',protect,getUserResumes);

export default userRouter;

