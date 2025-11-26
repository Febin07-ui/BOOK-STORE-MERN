import React from 'react'
import { FaArrowRight, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <>
    <div className='grid grid-cols-1 md:grid-cols-3 bg-stone-900 text-white p-10 gap-3'>
      <div className='mb-7'>
        <h4 className='mb-3'>ABOUT US</h4>
        
        <p>Affordable second-hand books in great condition. Helping students and 
        readers save money while supporting reuse and sustainability. Read more, spend less, 
        and save the planet—one book at a time. 🌍✨</p>
      </div>
      <div className='mb-7 '>
        <h4>NEWS LETTER</h4>
        <p className='mt-2'>Stay updated with our latest trends </p>
        <div className='flex mt-2'>
          <input type="text" placeholder='EMAIL ID' className='w-50 h-10 bg-white'/>
          <button className='bg-yellow-500 h-10 w-10 flex justify-center items-center'><FaArrowRight/></button>
        </div>
        
      </div>
      <div className='mb-7'>
        <h4 className='mb-2'>FOLLOW US</h4>
        <p className='mb-3'>Let us be social</p>
        <div className='flex text-2xl gap-2'>
          <FaInstagram/>
          <FaFacebook/>
          <FaTwitter/>
          <FaLinkedin/>
        </div>
      </div>
      
    </div>
    <div className='bg-neutral-900  text-white text-center'>
        <p>Copyright © 2025 ReBooks. Read more. Spend less. 🌍</p>
    </div>
    </>
  )
}

export default Footer