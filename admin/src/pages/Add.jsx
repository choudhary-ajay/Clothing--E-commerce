import React, { useState } from 'react'
import { assets } from '../assets/admin_assets/assets'
import axios from "axios"
import {backendurl} from "../App"
import { toast } from 'react-toastify'

const Add = ({token}) => {
    const [image1,setimage1]=useState(false)
    const [image2,setimage2]=useState(false)
    const [image3,setimage3]=useState(false)
    const [image4,setimage4]=useState(false)

    const [name,setname]=useState("")
    const [description,setdescription]=useState("")
    const [category,setcategory]=useState("Men")
    const [subCategory,setsubcategory]=useState("Topwear")
    const [price,setprice]=useState("")
    const [sizes,setsizes]=useState([])
    const [bestseller,setbestseller]=useState(false)

    const onsubmithandler=async (e)=>{
        e.preventDefault()
        try{
            const formdata=new FormData()

            formdata.append("name",name)
            formdata.append("description",description)
            formdata.append("price",price)
            formdata.append("category",category)
            formdata.append("subCategory",subCategory)
            formdata.append("bestseller",bestseller)
            formdata.append("sizes",JSON.stringify(sizes))

            image1 && formdata.append("image1",image1)
            image2 && formdata.append("image2",image2)
            image3 && formdata.append("image3",image3)
            image4 && formdata.append("image4",image4)

            const response=await axios.post(backendurl+"/api/product/add",formdata,{headers:{token}})

            if(response.data.success){
            toast.success(response.data.message)
            
            setname("")
            setdescription("")
            setprice("")
            setsizes([])

            setimage1(false)
            setimage2(false)
            setimage3(false)
            setimage4(false)
            }
            else{
                toast.error(response.data.message)
            }

        } catch(error){
            console.log(error)
            toast.error(error.message)
        }
    }
  return (
    <form onSubmit={onsubmithandler} className='flex flex-col w-full items-start gap-3'>
        <div>
            <p className='mb-2 '>Upload Image</p>
            <div className='flex gap-2'>
                <label htmlFor="image1">
                    <img className='w-20' src={image1 ? URL.createObjectURL(image1) :assets.upload_area} alt="" />
                    <input  onChange={(e)=>{setimage1(e.target.files[0])}} type="file" id='image1' hidden />
                </label>
                 <label htmlFor="image2">
                    <img className='w-20' src={image2 ? URL.createObjectURL(image2) :assets.upload_area} alt="" />
                    <input onChange={(e)=>{setimage2(e.target.files[0])}} type="file" id='image2' hidden />
                </label>
                 <label htmlFor="image3">
                    <img className='w-20' src={image3 ? URL.createObjectURL(image3) :assets.upload_area} alt="" />
                    <input onChange={(e)=>{setimage3(e.target.files[0])}} type="file" id='image3' hidden />
                </label>
                 <label htmlFor="image4">
                    <img className='w-20' src={image4 ? URL.createObjectURL(image4) :assets.upload_area} alt="" />
                    <input onChange={(e)=>{setimage4(e.target.files[0])}} type="file" id='image4' hidden />
                </label>
            </div>
        </div>
        <div className='w-full'>
            <p className='mb-2'>Product Name</p>
            <input value={name} onChange={(e)=>{setname(e.target.value)}} className='w-full max-w-[500px] px-3 py-2' type="text" required placeholder='Type here'/>
        </div>
        <div className='w-full'>
            <p className='mb-2'>Product Description</p>
            <textarea value={description} onChange={(e)=>{setdescription(e.target.value)}} className='w-full max-w-[500px] px-3 py-2' type="text" required placeholder='Write Description here'/>
        </div>
        <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
            <div>
                <p className='mb-2'>Product Category</p>
                <select onChange={(e)=>{setcategory(e.target.value)}} className='px-3 py-2 w-full'>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="kids">Kids</option>
                </select>
            </div>
            <div>
                <p className='mb-2'>Sub Category</p>
                <select onChange={(e)=>{setsubcategory(e.target.value)}} className='w-full px-3 py-2'>
                    <option value="Topwear">Topwear</option>
                    <option value="Bottomwear">Bottomwear</option>
                    <option value="Winterwear">Winterwear</option>
                </select>
            </div>
            <div>
                <p className='mb-2'>Product Price</p>
                <input value={price} onChange={(e)=>{setprice(e.target.value)}} className='px-3 py-2 w-full sm:w-[120px]' type="number" placeholder='25' />
            </div>
        </div>
        <div>
            <p className='mb-2'>Product Size</p>
            <div className='flex gap-3'>
                <div>
                    <p onClick={()=>setsizes(prev=>prev.includes("S")? prev.filter(item=> item!=="S"):[...prev,"S"])} className={`bg-slate-200  border ${sizes.includes("S") ? " border-orange-400":"border-slate-200"} px-3 py-1 cursor-pointer`}>S</p>
                </div>
                <div>
                    <p onClick={()=>setsizes(prev=>prev.includes("M")? prev.filter(item=> item!=="M"):[...prev,"M"])} className={`bg-slate-200  border ${sizes.includes("M") ? " border-orange-400":"border-slate-200"} px-3 py-1 cursor-pointer`}>M</p>
                </div>
                <div>
                    <p onClick={()=>setsizes(prev=>prev.includes("L")? prev.filter(item=> item!=="L"):[...prev,"L"])} className={`bg-slate-200   border ${sizes.includes("L") ? " border-orange-400":"border-slate-200"} px-3 py-1 cursor-pointer`}>L</p>
                </div>
                <div>
                    <p onClick={()=>setsizes(prev=>prev.includes("XL")? prev.filter(item=> item!=="XL"):[...prev,"XL"])} className={`bg-slate-200  border ${sizes.includes("XL") ? " border-orange-400":"border-slate-200"} px-3 py-1 cursor-pointer`}>XL</p>
                </div>
                <div>
                    <p onClick={()=>setsizes(prev=>prev.includes("XXL")? prev.filter(item=> item!=="XXL"):[...prev,"XXL"])} className={`bg-slate-200 border  ${sizes.includes("XXL") ? " border-orange-400":"border-slate-200"} px-3 py-1 cursor-pointer`}>XXL</p>
                </div>
            </div>
        </div>
        <div className='flex gap-2 mt-2'>
            <input onChange={()=>{setbestseller(prev=>!prev)}} checked={bestseller} type="checkbox" id='bestseller' />
            <label className='cursor-pointer' htmlFor="bestseller">Add to bestseller</label>
        </div>
        <button type='submit' className='w-28 cursor-pointer bg-black text-white py-3 mt-4'>ADD</button>
    </form>
  )
}

export default Add