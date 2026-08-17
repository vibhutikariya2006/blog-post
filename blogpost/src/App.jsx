import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Navbar from './Component/Navbar/Navbar'
import Blogdata from './Pages/Home/Blogdata'
import Blogdetails from './Pages/Blogdetails/Blogdetails'
import Addblog from './Pages/Addblog/Addblog'
import Editblog from './Pages/Editblog/Editblog'
import Footer from './Component/Footer/Footer'

function App() {


  return (
   <>
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/" element={<Blogdata/>}/>
    <Route path='/blogdetails/:id' element={<Blogdetails/>}/>
    <Route path='/add' element={<Addblog/>}/>
    <Route path="/editblog/:id" element={<Editblog />} />
   </Routes>
   <ToastContainer/>
   <Footer/>
   </BrowserRouter>
   </>
  )
}

export default App
