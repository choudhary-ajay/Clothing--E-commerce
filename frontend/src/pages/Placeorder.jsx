import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { assets } from '../assets/frontend_assets/assets'
import { ShopContext } from '../context/ShopContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Placeorder = () => {
  const {navigate,backendurl,token,cartItems,setcartItems,delivery_fee,getcarttotal,products}=useContext(ShopContext)
  const [method,setmethod]=useState("cod")

  const [formData,setformData]=useState({
    firstname:"",
    lastname:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onchangehandler=(event)=>{
    const name=event.target.name
    const value=event.target.value

    setformData(data=>({...data,[name]:value}))
  }

  const initpay=async(order)=>{
    const options={
      key:import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount:order.amount,
      currency:order.currency,
      name:"Order payment",
      description:"Order Payment",
      order_id:order.id,
      receipt:order.receipt,
      handler:async (response)=>{
        console.log(response)
        try{
          const {data}=await axios.post(backendurl+"/api/order/verifyrazorpay",response,{headers:{token}})
          if(data.success){
            navigate("/orders")
            setcartItems({})
          }
        }catch(error){
          console.log(error)
          toast.error(error.message)
        }
      }
    }
    const rzp=new window.Razorpay(options)
    rzp.open()
  }

  const onsubmithandler=async (e)=>{
    e.preventDefault()
    try{
      let orderitems=[]

      
      for(const items in cartItems){
        for(const item in cartItems[items]){
          if(cartItems[items][item]>0){
            const iteminfo=structuredClone(products.find(product=>product._id===items))
            if(iteminfo){
              iteminfo.size=item
              iteminfo.quantity=cartItems[items][item]
              orderitems.push(iteminfo)
            }
          }
        }
      }
      
      let orderdata={
        address:formData,
        items:orderitems,
        amount:getcarttotal()+delivery_fee
      }
      switch(method){
        case"cod":
          const response=await axios.post(backendurl+"/api/order/place",orderdata,{headers:{token}})
          console.log(response.data)
          if(response.data.success){
            setcartItems({})
            navigate("/orders")
          } else{
            toast.error(response.data.message)
          }
          break;

          case "stripe":
            const responseStripe=await axios.post(backendurl+"/api/order/stripe",orderdata,{headers:{token}})
            if(responseStripe.data.success){
              const {session_url}=responseStripe.data
              window.location.replace(session_url)
            }
            break

            case "razorpay":
              const responseRazorpay=await axios.post(backendurl+"/api/order/razorpay",orderdata,{headers:{token}})
              if(responseRazorpay.data.success){
                initpay(responseRazorpay.data.order)
              }
              break;
        default :
        break;
      }


    }catch(error){
      console.log(error)
      toast.error(error.message)

    }
  }

  return (
    <form onSubmit={onsubmithandler} className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]' >
        <div className='text-xl sm:text-2xl my-3'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'}/>
        </div>
        <div className='flex gap-3'>
          <input required onChange={onchangehandler} name='firstname' value={formData.firstname} type="text" placeholder='First Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
          <input required onChange={onchangehandler} name="lastname" value={formData.lastname} type="text" placeholder='Last Name' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
        </div>
          <input required onChange={onchangehandler} name="email" value={formData.email} type="email" placeholder='Email Address' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
          <input required onChange={onchangehandler} name="street" value={formData.street} type="text" placeholder='Street' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
          <div className='flex gap-3'>
          <input required onChange={onchangehandler} name="city" value={formData.city} type="text" placeholder='City' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
          <input required onChange={onchangehandler} name="state" value={formData.state} type="text" placeholder='State' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
        </div>
        <div className='flex gap-3'>
          <input required type="number" onChange={onchangehandler} name="zipcode" value={formData.zipcode} placeholder='Zipcode' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
          <input required type="text" onChange={onchangehandler} name="country" value={formData.country} placeholder='Country' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
        </div>
         <input required type="number" onChange={onchangehandler} name="phone" value={formData.phone} placeholder='Phone Number' className='border border-gray-300 rounded py-1.5 px-3.5 w-full'/>
      </div>
      {/* right side ------------------*/}
      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartTotal/>
        </div>
        <div className='mt-12'>
          <Title text1={'PAYMENT'} text2={'METHOD'}/>
          {/*--------------payment method selection----------- */}
          <div className='flex flex-col lg:flex-row gap-3'>
            <div  onClick={()=>{setmethod("stripe")}} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full  ${method==="stripe"?"bg-green-400":''} `}></p>
              <img src={assets.stripe_logo} className='h-5 mx-4' alt="" />
            </div>
             <div onClick={()=>{setmethod("razorpay")}} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full  ${method==="razorpay"?"bg-green-400":''}`}></p>
              <img src={assets.razorpay_logo} className='h-5 mx-4' alt="" />
            </div>
             <div onClick={()=>{setmethod("cod")}} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${method==="cod"?"bg-green-400":''} `}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='w-full text-end mt-8'>
            <button type='submit' className='bg-black text-white px-16 py-3 cursor-pointer text-sm'>PLACE ORDER</button>
          </div>

        </div>
      </div>
    </form>
  )
}

export default Placeorder