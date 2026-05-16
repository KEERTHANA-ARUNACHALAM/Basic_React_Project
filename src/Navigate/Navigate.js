import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup1 from '../Signup/Signup1'
import Login1 from '../Login/Login1'
import Home from '../Home/Home'
import Contact1 from '../Home/Contact1'
import Render from '../Render/Render'
import Home1 from '../Home/Home1'
import About from '../Home/About'
import { Service1 } from '../Home/Service1'
import Service2 from '../Home/Service2'
import { Finish } from '../Home/Finish'

const Navigate = () => {
  return (
    <>
     <BrowserRouter>
     <Routes>
        <Route path="/" element={<Login1/>}></Route>
        <Route path='/signup' element={<Signup1/>}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/home1' element={<Home1/>}></Route>
        <Route path='/Contact1' element={<Contact1/>}></Route>
        <Route path='/Profile' element={<Render/>}></Route>
        <Route path='/About' element={<About/>}></Route>
        <Route path='/Service1' element={<Service1/>}></Route>
        <Route path='/Service2' element={<Service2/>}></Route>
        <Route path='/Finish' element={<Finish/>}></Route>
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default Navigate