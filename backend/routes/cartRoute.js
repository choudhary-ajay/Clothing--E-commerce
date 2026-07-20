import express from "express"
import {getcart,addtocart,updatecart} from "../controllers/cartController.js"
import authuser from "../middleware/auth.js"

const cartRouter=express.Router()

cartRouter.post("/get",authuser,getcart)
cartRouter.post("/update",authuser,updatecart)
cartRouter.post("/add",authuser,addtocart)

export default cartRouter