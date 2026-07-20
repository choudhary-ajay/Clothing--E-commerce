import mongoose from "mongoose";
import { v2 as cloudinary } from "cloudinary";
import productModel from "../models/productmodel.js";
import { json } from "express";

// add product
const addProduct=async (req,res)=>{
    try{

        const {name,description,category,subCategory,sizes,bestseller,price}=req.body;
        const image1 = req.files.image1 && req.files.image1[0]
        const image2 = req.files.image2 && req.files.image2[0]
        const image3 = req.files.image3 && req.files.image3[0]
        const image4 = req.files.image4 && req.files.image4[0]


    const images=[image1,image2,image3,image4].filter((item)=>item!==undefined);
    let imagesurl=await Promise.all(    
   images.map(async (item)=>{
        let result = await cloudinary.uploader.upload(item.path,{resource_type:'image'});
        return result.secure_url
    })
    )

    const newproduct=new productModel({
        name,description,category,subCategory,price,
        bestseller:bestseller==="true"?true :false,
        price:Number(price),
        sizes:JSON.parse(sizes),
        image:imagesurl,
        date:Date.now()
    })
    const product=await newproduct.save()

    res.json({success:true,message:"product added"})

    } catch(error){
        console.log(error)
        return res.json({success:false,message:error.message})
    }

}

//listproduct
const listProduct=async (req,res)=>{
    try{
        const products=await productModel.find({})
        
        res.json({success:true,products})
    } catch(error){
        console.log(error)
        res.json({success:false,message:error.message})

    }
}

// remove product
const removeProduct=async (req,res)=>{
    try{
        await productModel.findByIdAndDelete(req.body.id)
        res.json({success:true,message:"Product Removed"})

    } catch(error){
         console.log(error)
        res.json({success:false,message:error.message})
    }

}

const singleProduct= async (req,res)=>{
    try{
    const {productid}=req.body;
    const product = await productModel.findById(productid)
    console.log(product)
    res.json({success:true,product})
    } catch(error){
         console.log(error)
        res.json({success:false,message:error.message})
    }

}

export {addProduct,removeProduct,singleProduct,listProduct}