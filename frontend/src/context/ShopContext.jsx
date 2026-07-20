import { createContext, useEffect, useState } from "react";
// import { products } from "../assets/frontend_assets/assets";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios"

export const ShopContext=createContext();

const ShopContextProvider=(props)=>{
    const currency="$"
    const delivery_fee=10;
    const backendurl=import.meta.env.VITE_BACKEND_URL
    const [search,setsearch]=useState('');
    const [showsearch,setshowsearch]=useState(true);
    const [cartItems,setcartItems]=useState({})
    const navigate=useNavigate()
    const [products,setproducts]=useState([])

    const [token,settoken]=useState("")

    const getproductsdata=async ()=>{
        try{
            
        const response=await axios.get(backendurl+"/api/product/list")
        if(response.data.success){
            await setproducts(response.data.products)
        }
        else{
            toast.error(response.data.message)
        }
        }catch(error){
            console.log(error)
            toast.error(error.message)
        }
    } 
     
    useEffect(()=>{
        getproductsdata()
    },[])

    useEffect(()=>{
        if(!token && localStorage.getItem("token")){
            settoken(localStorage.getItem("token"))
            getusercart(localStorage.getItem("token"))
        }
    },[])
    const addtocart=async (itemId,size)=>{
        let cartdata=structuredClone(cartItems);

        if(!size){
            toast.error("please select size first")
            return;
        }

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
            cartdata[itemId][size]=1;
        }
        setcartItems(cartdata);

    if(token){
        try{
            const response= await axios.post(backendurl+"/api/cart/add",{itemId,size},{headers:{token}})
            console.log(response.data)
        
            toast.success("Added to cart")
    }catch(error){
        console.log(error)
        toast.error(error.message)
    }
    }

        
    }
   const getcartcount=()=>{
    let totalcount=0;
    for(const items in cartItems){
        for(const item in cartItems[items]){
            try{
                if(cartItems[items][item]>0){
                    totalcount+=cartItems[items][item]
                }
            }catch(error){
                console.log(error)
            }
        }
    }
    return totalcount
   }

   const getcarttotal=()=>{
    let totalamount=0;
    for(const items in cartItems){
        let iteminfo=products.find((product)=>product._id===items)

        for(const item in cartItems[items]){
            try{
                if(cartItems[items][item]>0){
                    totalamount+=iteminfo.price * cartItems[items][item]
                }
            }catch(error){

            }
        }
    }
    return totalamount
   }
   
    const updatequantity =async (itemId,size,quantity)=>{
        let cartdata=structuredClone(cartItems)
        
        cartdata[itemId][size]=quantity;

        setcartItems(cartdata)
        
        if(token){
            try{
                const response=await axios.post(backendurl+"/api/cart/update",{itemId,size,quantity},{headers:{token}})
            }catch(error){
                console.log(error)
                toast.error(error.message)
            }
        }
    }

    const getusercart=async (token)=>{
        try{
            const response=await axios.post(backendurl+"/api/cart/get",{},{headers:{token}})
            if(response.data.success){
                setcartItems(response.data.cartdata)
            }
        }catch(error){
            console.log(error)
            toast.error(error.message)
        }
    }
    const value={
        products,currency,delivery_fee,
        search,setsearch,showsearch,setshowsearch,
        cartItems, setcartItems,addtocart,getcartcount,updatequantity,getcarttotal,navigate,backendurl,token,settoken

    }
    return(
        <ShopContext.Provider value={value}>
            {props.children}
            </ShopContext.Provider>
    )
}
export default ShopContextProvider;