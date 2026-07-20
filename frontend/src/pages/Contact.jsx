import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import Newsletterbox from '../components/Newsletterbox'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img src={assets.contact_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 item-center'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>5470 tower chouk  <br />Ujjain</p>
          <p className='text-gray-500'>Tel: (424) 5567786688 <br />Email:forever@gmail.com</p>
          <p className='font-semibold text-xl text-gray-600'>Careers at forever</p>
          <p className='text-gray-500'>Learn more about our teams and job openings</p>
          <button className='border border-black px-8 w-fit py-4 text-sm hover:bg-black cursor-pointer hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <Newsletterbox/>
    </div>
  )
}

export default Contact