import { Route, Routes } from "react-router-dom"
import Home from "./users/pages/Home"
import Books from "./users/pages/Books"
import Contact from "./users/pages/Contact"
import Profile from "./users/pages/Profile"
import View from "./users/pages/View"
import AdminHome from "./admin/pages/AdminHome"
import AdminCollections from "./admin/pages/AdminCollections"
import AdminProfile from "./admin/pages/AdminProfile"
import Auth from "./assets/pages/Auth"
import Pnf from "./assets/pages/Pnf"
import { useState } from "react"
import Preloader from "./assets/components/Preloader"

function App() {
    const [loading,setLoading] =useState(true)
    setTimeout(()=>{
      setLoading(false)
    },4000)
  return (
    <>
     <Routes>
      {/* user */}
      <Route path="/" element={loading?<Preloader/>:<Home/>}/>
      <Route path='/login' element={<Auth/>}/>
      <Route path='/register' element={<Auth insideRegister={true}/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/books' element={<Books/>}/>
      {/* user login */}
      <Route path='/user/profile' element={<Profile/>}/>
      <Route path='/books/:id/view' element={<View/>}/>
      {/* Admin */}
      <Route path='/admin/home' element={<AdminHome/>}/>
      <Route path='/admin/profile' element={<AdminProfile/>}/>
      <Route path='/admin/resources' element={<AdminCollections/>}/>
      
      <Route path='/*' element={<Pnf/>}/>
     </Routes>
    </>
  )
}

export default App
