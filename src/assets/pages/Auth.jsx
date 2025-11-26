import React, { useState } from 'react'
import { FaEye, FaEyeSlash, FaSlack } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Auth({insideRegister}) {

  const [viewPassword,setViewPassword] = useState(false)


  return (
    <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url(/login.jpg)] bg-cover bg-center '>
      <div className='p-10 rounded'>
        <h1 className='text-5xl font-bold text-white mb-4'>BOOK STORE</h1>
        <div className=' bg-stone-900 text-white rounded-2xl p-5 flex flex-col justify-center items-center'>
          <div>
            <img className='w-90 h-50' src="user.png" alt="" />
          </div>
        <h2 className='text-2xl'>{insideRegister? "Register":"Login"}</h2>
          <form className='my-5 w-full'>
            {
              insideRegister &&
              <input type="text" placeholder='UserName' className='bg-white text-stone-900 w-full p-2 rounded my-5'/>
            }
            {/* email */}
            <input type="text" placeholder='Email' className='bg-white text-stone-900 w-full p-2 rounded my-5 ' />
            {/* pass */}
            <div className="relative w-full my-5">
              <input type="password" placeholder="Password" 
                className="bg-white text-stone-900 w-full p-2 pr-10 rounded"
              />

              {
                viewPassword ?
                <FaEyeSlash onClick={()=>setViewPassword(!viewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
                :
                <FaEye onClick={()=>setViewPassword(!viewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
              }
              
              
            </div>

            
            {/* forgot pass */}
            {
              !insideRegister && 
              <div className='flex justify-between mb-5'>
                <p className='text-xs text-orange-800'>Never share your password with others</p>
                <button className='text-xs underline'>Forgot Password</button>
              </div>

            }
            {/* login btn */}
            <div className='text-center'>
              {
                insideRegister ? 
                <button type='button' className='bg-green-700 p-2 w-full rounded'>Register</button>
                :
                <button type='button' className='bg-green-700 p-2 w-full rounded'>Login</button>
              }
            </div>
            {/* google Authentication */}
            <div className='my-5 text-center '>
            {
              insideRegister ? 
              <p className='text-blue-600'>Already a User?
              <Link to={'/login'} className='underline ms-5'>Login</Link> </p>
              :
              <p className='text-blue-600'>Are you a new User ?
              <Link to={'/login'} className='underline ms-5'>Register</Link> </p>
            }
            </div>
          </form>
        </div>
      </div>

    </div>
  )
}

export default Auth