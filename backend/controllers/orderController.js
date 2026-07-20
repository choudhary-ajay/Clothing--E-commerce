import orderModal from "../models/ordermodal.js";
import userModel from "../models/usermodel.js";
import Stripe from "stripe";
import razorpay from "razorpay"

//gateway initialize

const currency='inr'
const deliveryCharge=10

const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)

//razorpay instance

// const razorpayInstance=new razorpay({
//     key_id:process.env.RAZORPAY_KEY_ID,
//     key_secret:process.env.RAZORPAY_KEY_SECRET
// })

// order via cod
const placeOrder=async (req,res)=>{

    try{
        const {userId,items,address,amount,}=req.body;

        const orderdata={
            userId,
            items,
            address,
            amount,
            payment:false,
            paymentMethod:"cod",
            date:Date.now(),
        }
        const neworder= new orderModal(orderdata)
        await neworder.save()

        await userModel.findByIdAndUpdate(userId,{cartdata:{}})
        
        res.json({success:true,message:"Order Placed"})
    }catch(error){
        console.log(error.message)
        res.json({success:false,message:error.message})

    }

}
const placeOrderStripe=async (req,res)=>{
     try{
        const {userId,items,address,amount,}=req.body;
        const { origin }=req.headers

        const orderdata={
            userId,
            items,
            address,
            amount,
            payment:false,
            paymentMethod:"stripe",
            date:Date.now(),
        }
        const neworder= new orderModal(orderdata)
        await neworder.save()

        const line_items=items.map((item)=>({
            price_data:{
                currency:currency,
                product_data:{
                    name:item.name
                },
                unit_amount:item.price*100
            },
            quantity:item.quantity
        }))

        line_items.push({
            price_data:{
                currency:currency,
                product_data:{
                    name:'Delivery Charges'
                },
                unit_amount:deliveryCharge*100
            },
            quantity:1

        })

        const session=await stripe.checkout.sessions.create({
            success_url:`${origin}/verify?success=true&orderId=${neworder._id}`,
            cancel_url:`${origin}/verify?success=false&orderId=${neworder._id}`,
            line_items,
            mode:'payment',
        })

        res.json({success:true,session_url:session.url})
        
    }catch(error){
        console.log(error.message)
        res.json({success:false,message:error.message})

    }
    
}

const verifyrazorpay=async ()=>{
    try{
        const {userId,razorpay_order_id}=req.body
        const orderinfo=await razorpayInstance.orders.fetch(razorpay_order_id)
        if(orderinfo.status==="paid"){
            await orderModal.findByIdAndUpdate(orderinfo.recipt,{payment:true})
            await userModel.findByIdAndUpdate(userId,{cartdata:{}})
            res.json({success:true,message:"payment successfull"})
        }else{
            res.json({success:false,message:"payment failed"})
        }
    }catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

const verifypayment=async(req,res)=>{
    try{
        const {userId,success,orderId}=req.body

        if(success){
            await orderModal.findByIdAndUpdate(orderId,{payment:true})
            await userModel.findByIdAndUpdate(userId,{cartdata:{}})
            res.json({success:true})
        }else{
            await orderModal.findByIdAndDelete(orderId)
            res.json({success:false})
        }

    }catch(error){
        console.log(error)
        res.json({success:false,message:error.message})

    }
}
const placeOrderRazorpay=async (req,res)=>{
//     try{
//          const {userId,items,address,amount,}=req.body;

//         const orderdata={
//             userId,
//             items,
//             address,
//             amount,
//             payment:false,
//             paymentMethod:"razorpay",
//             date:Date.now(),
//         }
//         const neworder= new orderModal(orderdata)
//         await neworder.save()

//         const options={
//             amount:amount*100,
//             currency:currency.toUpperCase(),
//             receipt:neworder._id.toString()
//         }

//         await razorpayInstance.orders.create(options,(error,order)=>{
//             if(error){
//                 console.log(error)
//                 return res.json({success:false,message:error})
//             }
//             res.json({success:true,order})

//         })
//     }catch(error){
//         console.log(error)
//         res.json({success:false,message:error.message})

//     }
}

// All orders data for admin panel
const allOrders=async (req,res)=>{
    try{
        const orders=await orderModal.find({})
        res.json({success:true,orders})
    }catch(error){
        console.log(error)
    }
    
}

// user order data for frontend
const userOrders=async (req,res)=>{

    try{
        const {userId}=req.body

        const orders=await orderModal.find({userId})
        res.json({success:true,orders})


    }catch(error){
        console.log(error)
    }
    
}

// update order status
const updatestatus=async (req,res)=>{

    try{
        const {orderId,status}=req.body

        await orderModal.findByIdAndUpdate(orderId,{status})
        res.json({success:true,message:"order updated"})
    }catch(error){
        console.log(error.message)
        res.json({success:false,message:error.message})

    }
    
}

export {placeOrder,placeOrderRazorpay,verifypayment,placeOrderStripe,allOrders,userOrders,updatestatus}