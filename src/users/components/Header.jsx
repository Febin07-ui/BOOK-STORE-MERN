import React, { useState } from 'react'
import { FaBars, FaFacebook, FaInstagram, FaTwitter, FaUser } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Header() {
    const [listStatus,setListStatus] = useState(false)
    const menuBtnClick=()=>{
        setListStatus(!listStatus)
    }
  return (
    <>
        {/* upper part - title & login*/}
        <div className='grid grid-cols-3 p-3 '>
        {/* logo with title */}
        <div className="flex items-center">
            <img className='w-20 h-18' src="https://img.freepik.com/premium-vector/book-line-art-logo-design-vector-art-illustration_761413-35162.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
            <h1 className='text-2xl font-bold ms-1 md:hidden'>BOOKSTORE</h1>
        </div>
        {/* title */}
        <div className="md:flex justify-center items-center hidden">
            <h1 className='text-3xl font-bold'>BOOKSTORE</h1>
        </div>
        {/* login */}
        <div className="md:flex justify-end items-center hidden gap-2">
            {/* insta,  */}
            <FaFacebook/>
            <FaInstagram/>
            <FaTwitter/>

            <Link to={'/login'} className='ms-4 border-2 rounded px-2 py-1 hover:bg-neutral-900  hover:text-white flex items-center'>
                <FaUser className='me-1'/> LOGIN
            </Link>

            {/* login */}
        </div>

        </div>
        {/* lower part */}
        <nav className='w-full p-2 bg-neutral-900  text-white md:flex justify-center items-center'>
            {/* menu bar & login btn */}
            <div className="flex justify-between items-center  md:hidden">
                {/* menu bar */}
                <button onClick={menuBtnClick}><FaBars/></button>
                {/* login btn */}
                <Link to={'/login'} className='ms-4 border rounded px-2 py-1 hover:bg-white hover:text-neutral-900 flex items-center'>
                <FaUser className='me-1'/> LOGIN
                </Link>
            </div>
            {/* ul for links */}
            <ul className={listStatus ? 'flex flex-col justify-center items-center':'md:flex justify-center items-center gap-3 hidden'}>
                <li><Link to={'/'}>HOME</Link></li>
                <li><Link to={'/books'}>BOOKS</Link></li>
                <li><Link to={'/contact'}>CONTACT</Link></li>
                
            </ul>


        </nav>
    </>
  )
}

export default Header