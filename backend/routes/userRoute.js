import express from "express"
import { adminlogin,registerUser,loginUser } from "../controllers/userController.js"

const userRouter=express.Router();

userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.post('/admin',adminlogin)

export default userRouter