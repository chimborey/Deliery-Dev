import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import "aos/dist/aos.css"
import Home from './Page/Home'
import Services from './Page/Services'
import Food from './Page/Food'
import Application from './Page/Application'
import Offers from './Page/Offers'
import Header from './Page/Header'
import Footer from './Page/Footer'
import Reviews from './Page/Reviews'
import ProductDetail from './Page/ProductDetail'
import Cart from './Page/Cart'
import { ToastContainer } from 'react-toastify'
const App = () => {
  // AOS
  useEffect(() => {
    AOS.init(
      {
        duration: 1000,
        offset: 100,
        once: false
      }
    )
  }, [])
  return (
    <BrowserRouter>
    <ToastContainer />
    <Header />
      <Routes>
        <Route path='/' element = {<Home />}></Route>
        <Route path='/services' element = {<Services />}></Route>
        <Route path='/food' element = {<Food />}></Route>
        <Route path='/application' element = {<Application />}></Route>
        <Route path='/offers' element = {<Offers />}></Route>
        <Route path='/reviews' element = {<Reviews />}></Route>
        <Route path='/food/:id' element = {<ProductDetail />}></Route>
        <Route path='/cart' element = {<Cart />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App