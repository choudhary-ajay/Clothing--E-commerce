import userModel from "../models/usermodel.js"
const addtocart=async (req,res)=>{
    try{
        const {userId,itemId,size}=req.body
        const userdata=await userModel.findById(userId)
        const cartdata= await userdata.cartdata;
        console.log(userId)

        if(cartdata[itemId]){
            if(cartdata[itemId][size]){
                cartdata[itemId][size]+=1
            }
            else{
                cartdata[itemId][size]=1
            }
        }
        else{
            cartdata[itemId]={}
            cartdata[itemId][size]=1
        }
        await userModel.findByIdAndUpdate(userId,{cartdata})
        res.json({success:true,message:"added to cart"})

    }catch(error){
        console.log(error.message)
        res.json({success:false,message:error})

    }
}

const updatecart =async ()=>{
    try{
        const {userId,itemId,size,quantity}=req.body

        const  userdata=await userModel.findById(userId)
        let  cartdata=await userdata.cartdata

        cartdata[itemId][size]=quantity

        await userModel.findByIdAndUpdate(userId,{cartdata})
        res.json({success:true,message:"Cart updated"})
    } catch(error){

    }
}

const getcart=async (req,res)=>{

    try{
        
    const {userId}=req.body
     const  userdata=await userModel.findById(userId)
     let  cartdata=await userdata.cartdata

     res.json({success:true,cartdata})
    }catch(error){
        res.json({success:false,message:error.message})
    }


}

export {getcart,addtocart,updatecart}