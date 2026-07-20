import React, { use, useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/frontend_assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {
  const { products ,search,showsearch} = useContext(ShopContext);
  const [showfilter, setshowfilter] = useState(true);
  const [filterproducts, setfilterproducts] = useState([]);
  const [category,setcategory]=useState([])
  const [subcategory,setsubcategory]=useState([])
  const [sorttype,setsorttype]=useState("relevent")

  const togglecategory=(e)=>{

    if(category.includes(e.target.value)){
      setcategory(prev=>prev.filter(item=>item!==e.target.value))
    }
    else{
      setcategory(prev=>[...prev,e.target.value])
    }
  }
  const togglesubcategory=(e)=>{
    if(subcategory.includes(e.target.value)){
      setsubcategory(prev=>prev.filter(item=> item!==e.target.value))
    }
    else{
      setsubcategory(prev=>[...prev,e.target.value])
    }
  }

  const applyfilter=()=>{
    let productcopy=products.slice();
     if(showsearch,search){
      productcopy=products.filter(item=>item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if(category.length>0){
      productcopy=productcopy.filter(item=> category.includes(item.category))
    }
    
    if(subcategory.length>0){
      productcopy=productcopy.filter(item=> subcategory.includes(item.subCategory))
    }
    setfilterproducts(productcopy);
  }

  const sortproduct=()=>{
    let filtercopy=filterproducts.slice();
     switch(sorttype){
      case 'low-high':
        setfilterproducts(filtercopy.sort((a,b)=>(a.price-b.price)));
        break;
      
      case 'high-low':
        setfilterproducts(filtercopy.sort((a,b)=>(b.price-a.price)));
        break;
      
      default:
        applyfilter();
        break;
     }

  }

  useEffect(()=>{
    applyfilter();
  },[category,subcategory,search,showsearch,products])

  useEffect(()=>{
    sortproduct();
  },[sorttype])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      { /* filter option */}
      <div className='min-w-60'>
        <p className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img src={assets.dropdown_icon} onClick={() => { setshowfilter(!showfilter) }} alt="" className={`h-3 sm:hidden ${showfilter ? 'rotate-90' : ""} `} />
        </p>

        {/*category filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showfilter ? '' : "hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700 font-light'>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Men'} id="" onClick={togglecategory} />Men
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Women'} id="" onClick={togglecategory} />Women
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Kids'} id="" onClick={togglecategory} />Kids
            </p>
          </div>
        </div>
        <div className={`border border-gray-300 pl-5 py-3 my-5 ${showfilter ? '' : "hidden"} sm:block`}>
          <p className='mb-3 text-sm font-medium'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm text-gray-700 font-light'>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Topwear'} id="" onClick={togglesubcategory}/>Topwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Bottomwear'} id="" onClick={togglesubcategory}/>Bottomwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" name="" value={'Winterwear'} id="" onClick={togglesubcategory}/>Winterwear
            </p>
          </div>
        </div>
      </div>
      {/*right side */}
      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'ALL'} text2={'COLLECTION'} />
          {/* product sort*/}
          <select onClick={(e)=>{setsorttype(e.target.value)}} className='border-2 border-gray-300 text-sm px-2' name="" id="">
            <option value="relevent">Sort by: Relevent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>
        {/* mapping all products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filterproducts.map((item, index) => (
            <ProductItem key={index} price={item.price} id={item._id} name={item.name} image={item.image} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Collection