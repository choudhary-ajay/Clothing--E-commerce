import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import CartTotal from '../components/CartTotal'

const Cart = () => {
  const {products,currency,cartItems,updatequantity,getcarttotal,navigate}=useContext(ShopContext)
  const [cartdata,setcartdata]=useState([])

  useEffect(()=>{
    if(products.length>0){
 let tempdata=[]
    for(const items in cartItems){
      for(const item in cartItems[items]){
        if(cartItems[items][item]>0){
          tempdata.push({
            _id:items,
            size:item,
            quantity:cartItems[items][item]
          })
        }
      }
    }
    
    setcartdata(tempdata);
    }
   
  },[cartItems,products])

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Title text1={'YOUR'} text2={'CART'}/>
      </div>
      <div>
        {
          cartdata.length>0 ?(
          cartdata.map((item,index)=>{
            const productdata=products.find((product)=>product._id===item._id)

            return (
              <div key={index} className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex items-start gap-6'>
                  <img src={productdata.image[0]} className='w-16 sm:w-20' alt="" />
                  <div>
                    <p className='text-xs sm:text-lg font-medium'>{productdata.name}</p>
                    <div className='flex gap-5 items-center mt-2'>
                      <p>{currency}{productdata.price}</p>
                      <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50 '>{item.size}</p>
                    </div>
                  </div>
                </div>
                <input onChange={(e)=>{e.target.value==='' || e.target.value==='0' ? null :updatequantity(item._id,item.size,Number(e.target.value))}} type="number" min={1} defaultValue={item.quantity} className='border max-w-10 sm:max-w-20 py-1 px-1 sm:px-2' />
                <img  onClick={()=>{updatequantity(item._id,item.size,0)}} src={assets.bin_icon} className='w-4 mr-4 sm:w-5 cursor-pointer' alt="" />
                
              </div>
            )
          })
        ) :(
          <div className='p-2 text-xl font-semibold'>Your cart is Empty</div>
        )
        }
      </div>
      <div className="flex justify-end my-20">
        <div className='w-full sm:w-[450px]'>
          <CartTotal/>
          <div className='w-full text-end'>
            <button onClick={()=>{navigate("/place-order")}} className='bg-black cursor-pointer text-white px-8 py-3 text-sm my-8'>PROCEED TO CHECKOUT</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart