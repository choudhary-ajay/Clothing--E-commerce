import express from "express";
import { allOrders,placeOrder,placeOrderRazorpay,placeOrderStripe,userOrders,verifypayment ,updatestatus } from "../controllers/orderController.js";
//need to include verifyrazorpay in import 
import authuser from "../middleware/auth.js";
import adminAuth from "../middleware/adminAuth.js"

const orderRouter=express.Router()

// admin featurs
orderRouter.post("/list",adminAuth,allOrders)
orderRouter.post("/status",adminAuth,updatestatus)

orderRouter.post("/place",authuser,placeOrder)
orderRouter.post("/stripe",authuser,placeOrderStripe)
orderRouter.post("/razorpay",authuser,placeOrderRazorpay)

orderRouter.post("/verify",authuser,verifypayment)
// orderRouter.post("/verifyrazorpay",authuser,verifyrazorpay)


orderRouter.post("/userorders",authuser,userOrders)

export default orderRouter;

