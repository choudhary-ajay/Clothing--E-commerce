import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/frontend_assets/assets';
import { useLocation } from 'react-router-dom';

const Searchbar = () => {
    const {search,setsearch,showsearch,setshowsearch}=useContext(ShopContext);
    const location=useLocation();
    const [visible,setvisible]=useState(false)

    useEffect(()=>{
        if(location.pathname.includes('collection')){
            setvisible(true);
        }
        else{
            setvisible(false)
        }
    },[location])

  return showsearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center'>
        <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded-full w-3/4 sm:1/2'>
        <input type="text" value={search} onChange={(e)=>{setsearch(e.target.value)}} className='flex-1 outline-none bg-inherit text-sm' placeholder='Search'/>
        <img className='w-4' src={assets.search_icon} alt="" />
        </div>
        <img src={assets.cross_icon} alt="" className='inline w-3 cursor-pointer' onClick={()=>{setshowsearch(false)}}/>
    </div>
  ):null
}

export default Searchbar