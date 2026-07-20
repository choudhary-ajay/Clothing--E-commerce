import React, { useContext, useState } from 'react'
import {assets} from "../assets/frontend_assets/assets"
import {Link, NavLink} from "react-router-dom"
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
    const [visible,setvisible]=useState(false);
    const {setshowsearch,getcartcount,token,navigate,settoken,setcartItems}=useContext(ShopContext);

     const logout=()=>{
        localStorage.removeItem("token")
        navigate("/login")
        settoken("")
        setcartItems({})
        
     }
  return (
    <div className='flex justify-between items-center py-5 font-medium'>
        <Link to={'/'}><img src={assets.logo} className='w-36'></img></Link>
        <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
            <NavLink className="flex flex-col gap-1 items-center" to='/'>
            <p className=''>HOME</p>
            <hr className='w-2/4 hidden border-none h-[1.5px] bg-gray-700 '></hr>
            </NavLink>
             <NavLink className="flex flex-col gap-1 items-center" to='/collection'>
            <p className=''>COLLECTION</p>
            <hr className='w-2/4 hidden border-none h-[1.5px] bg-gray-700 '></hr>
            </NavLink>
            <NavLink className="flex flex-col gap-1 items-center" to='/about'>
            <p className=''>ABOUT</p>
            <hr className='w-2/4 hidden border-none h-[1.5px] bg-gray-700 '></hr>
            </NavLink>
            <NavLink className="flex flex-col gap-1 items-center" to='/contact'>
            <p className=''>CONTACT</p>
            <hr className='w-2/4 hidden border-none h-[1.5px] bg-gray-700 '></hr>
            </NavLink>
        </ul>
        <div className='flex items-center gap-6'>
            <img className='w-5 cursor-pointer' onClick={()=>{setshowsearch(true)}} src={assets.search_icon} alt="" />
              <div className='group relative'>
            <Link to={'/login'}><img src={assets.profile_icon} className='w-5 cursor-pointer' alt="" /></Link>
            {/* dropdown menu */}
              {token && <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4 '>
                    <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                        <p className='cursor-pointer hover:text-black'>My Profile</p>
                        <p onClick={()=>{navigate("/orders")}} className='cursor-pointer hover:text-black'>Orders</p>
                        <p onClick={logout} className='cursor-pointer hover:text-black'>Log out</p>
                    </div>
                </div>}
            </div>
            <Link to={'/cart'} className='relative'>
            <img src={assets.cart_icon} className='cursor-pointer w-5 min-w-5' alt="" />
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black aspect-square rounded-full text-white text-[8px]'>{getcartcount()}</p>
            </Link>
            <img src={assets.menu_icon} onClick={()=>{setvisible(true)}} className='cursor-pointer w-5 sm:hidden' alt="" />
        </div>
        <div className={`absolute top-0 bottom-0 right-0 overflow-hidden bg-white transition-all ${visible?'w-full':'w-0'}`}>
            <div className='flex flex-col text-gray-600'>
                <div onClick={()=>{setvisible(false)}} className='flex gap-4 p-3 items-center cursor-pointer'>
                    <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
                    <p>Back</p>
                </div>
                    <NavLink onClick={()=>{setvisible(false)}} className='py-2 pl-6 border' to='/'>HOME</NavLink>
                    <NavLink onClick={()=>{setvisible(false)}} className='py-2 pl-6 border' to='/collection'>COLLEXTION</NavLink>
                    <NavLink onClick={()=>{setvisible(false)}} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
                    <NavLink onClick={()=>{setvisible(false)}} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
            </div>
        </div>
    </div>
  )
}

export default Navbar