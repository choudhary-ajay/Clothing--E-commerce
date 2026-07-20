import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/frontend_assets/assets'
import Newsletterbox from '../components/Newsletterbox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} className='w-full md:max-w-[450px]' alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur ipsam dignissimos nihil rerum sit in aspernatur voluptates harum tempora, reprehenderit nemo facere iusto ratione. Reiciendis, magni! Facere ad expedita quaerat itaque maiores harum non voluptatem corrupti nulla rem, doloribus dignissimos qui culpa accusamus id consequatur laborum? Quas suscipit tempora quibusdam.</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magni minima dicta facilis? Quibusdam provident distinctio eveniet ducimus repellendus eligendi cumque harum unde maxime nobis vitae dolore aut architecto illo laborum, illum ipsam aspernatur! Pariatur, sit.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid suscipit provident recusandae ipsam quia. Culpa beatae cum adipisci est quam non facilis quibusdam quas ducimus.</p>
        </div>

      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance</b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos fugiat vel tempora numquam possimus! Modi mollitia dolores iure consequatur doloribus?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience</b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos fugiat vel tempora numquam possimus! Modi mollitia dolores iure consequatur doloribus?</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Serrvice </b>
          <p className='text-gray-600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos fugiat vel tempora numquam possimus! Modi mollitia dolores iure consequatur doloribus?</p>
        </div>
      </div>
      <Newsletterbox/>
    </div>
  )
}

export default About