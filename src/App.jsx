import React,{useState,useEffect} from 'react'
import './App.css'
import {Route,Routes} from 'react-router-dom'
import Preloader from './components/Preloader'
import Home from './pages/Home'
import Products from './pages/Products'
import View from './pages/View'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'

import About from './pages/About'
import Pnf from './pages/Pnf'
import {ToastContainer} from 'react-toastify'

function App() {

  const [loading,setloading]=useState(true)

  useEffect(()=>{
    const timer=setTimeout(()=>{
      setloading(false)
    },3000)
    return ()=>clearTimeout(timer)
  },[])

  return (
    <>
      <Routes>
        <Route path='/' element={loading?<Preloader/>:<Home/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/product/:id' element={<View/>}/>
        <Route path='/wishlist' element={<Wishlist/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <ToastContainer position='top-center' autoClose={2000} theme='colored'/>
    </>
  )
}

export default App