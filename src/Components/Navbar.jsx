import React, { useContext, useEffect, useState } from 'react'
import { CiMenuFries } from "react-icons/ci";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";
import { Link } from 'react-router-dom';
import { FaCartArrowDown } from "react-icons/fa";
import { ShopContext } from './ShopContext';
const Navbar = () => {
      // cart
      const {cart} = useContext (ShopContext)
      // scrolled
      const [scrolled, setscrolled] = useState(false)
      useEffect(() => {
            const handleScroll = () => {
                  setscrolled(window.scrollY > 50)
            }
            window.addEventListener('scroll', handleScroll)
            return () => {
                  window.removeEventListener('scroll', handleScroll)
            }
      }, []);
      // active nav
      const [isActiveNav, setIsActiveNav] = useState('home');
      // click menu 
      const [isOpenClick, setIsOpenClick] = useState(false)
      return (
            <section className={` w-full top-0 left-0 z-50 fixed shadow-md backdrop-blur-3xl shadow-gray-600 ${scrolled ? '' : 'bg-transparent'}`}>
                  <nav className='flex justify-between items-center container h-14' data-aos='fade-down' data-aos-delay='600'>
                        {/* logo */}
                        <Link to={'/'} className='flex items-center gap-2'>
                              <TbTruckDelivery size={35} className='text-orange-600' />
                              <h3 className="font-title">deliv<span className='text-yellow-500'>ery</span> <span className='text-blue-500'>dev</span></h3>
                        </Link>
                        {/* menu */}
                        <div className='py-14 hidden lg:block'>
                              <div className='flex justify-between items-center gap-7'>
                                    <Link to={'/'} className='font-text' onClick={() => setIsActiveNav('home')}>{isActiveNav === 'home' ? <hr /> : <></>} home </Link>
                                    <Link to={'/services'} className='font-text' onClick={() => setIsActiveNav('services')}>{isActiveNav === 'services' ? <hr /> : <></>} services </Link>
                                    <Link to={'/food'} className='font-text' onClick={() => setIsActiveNav('food')}>{isActiveNav === 'food' ? <hr /> : <></>} food </Link>
                                    <Link to={'/offers'} className='font-text' onClick={() => setIsActiveNav('offers')}>{isActiveNav === 'offers' ? <hr /> : <></>} offers </Link>
                                    <Link to={'/application'} className='font-text' onClick={() => setIsActiveNav('application')}>{isActiveNav === 'application' ? <hr /> : <></>} application </Link>
                                    <Link to={'/reviews'} className='font-text' onClick={() => setIsActiveNav('reviews')}>{isActiveNav === 'reviews' ? <hr /> : <></>} reviews </Link>
                              </div>
                        </div>
                        {/* click menu */}
                        <div className='py-14 flex justify-between items-center space-x-3'>
                              <Link to={'/cart'} className='py-4 relative'>
                                    <FaCartArrowDown size={25} className='text-orange-500'/>
                                    <span className='absolute -top-1 -right-2 text-2xl text-black'>{cart.length}</span>
                              </Link >
                              <button className='btn'>regidter now</button>
                              <button className='lg:hidden sm:block'>
                                    {
                                          isOpenClick ?
                                                <MdOutlineCloseFullscreen size={25} className='text-orange-500' onClick={() => setIsOpenClick(!isOpenClick)} />
                                                :
                                                <CiMenuFries size={25} className='text-orange-500' onClick={() => setIsOpenClick(!isOpenClick)} />
                                    }
                              </button>
                        </div>
                  </nav>
                  {/* click menu on mobile */}
                  <div className={` w-full lg:hidden absolute left-0 transition-all duration-300 bg-red-800 shadow-md shadow-gray-600 backdrop-blur-md py-14 ${isOpenClick ? 'top-14' : '-top-[440px]'}`}>
                        <div className='flex flex-col justify-center items-center space-y-4'>
                              <Link to={'/'} className='font-text' onClick={() => setIsActiveNav('home')}>{isActiveNav === 'home' ? <hr /> : <></>} home </Link>
                              <Link to={'/services'} className='font-text' onClick={() => setIsActiveNav('services')}>{isActiveNav === 'services' ? <hr /> : <></>} services </Link>
                              <Link to={'/food'} className='font-text' onClick={() => setIsActiveNav('food')}>{isActiveNav === 'food' ? <hr /> : <></>} food </Link>
                              <Link to={'/offers'} className='font-text' onClick={() => setIsActiveNav('offers')}>{isActiveNav === 'offers' ? <hr /> : <></>} offers </Link>
                              <Link to={'/application'} className='font-text' onClick={() => setIsActiveNav('application')}>{isActiveNav === 'application' ? <hr /> : <></>} application </Link>
                              <Link to={'/reviews'} className='font-text' onClick={() => setIsActiveNav('reviews')}>{isActiveNav === 'reviews' ? <hr /> : <></>} reviews </Link>
                        </div>
                  </div>
            </section>
      )
}

export default Navbar