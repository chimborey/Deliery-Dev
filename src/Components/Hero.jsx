import React from 'react'
import H1 from '../assets/h1.webp'
import { MdFastfood } from "react-icons/md";
import { CiShoppingCart } from "react-icons/ci";
import { MdDeliveryDining } from "react-icons/md";
import { GiThreeLeaves } from "react-icons/gi";
import { IoLocation } from "react-icons/io5";
const Hero = () => {
  return (
    <section className='w-full overflow-hidden py-14 bg-slate-700'>
      <main className='mt-12 container'>
        {/* hero */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* hero-left-text */}
          <div className='flex justify-center items-center flex-col space-y-5'>
            <div className='flex justify-start items-start mr-auto space-x-2' data-aos='fade-up' data-aos-delay='300'>
              <GiThreeLeaves size={15} className='text-yellow-500' />
              <span className='span-group'>people trust us</span>
            </div>
            <h3 className="font-group items-start mr-auto" data-aos='fade-up' data-aos-delay='600'>most <span className='text-yellow-500'>fastest</span> food <span className='text-yellow-500'>delivery</span> services</h3>
            <p className="font-desc items-start mr-auto" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae recusandae id molestiae obcaecati possimus error distinctio pariatur dolore quidem consequatur. Voluptates aliquid itaque amet nemo facere dolorum. Libero facilis repellendus impedit suscipit unde totam quas consequuntur dolor officiis officia fuga esse voluptatibus alias, voluptatum perspiciatis quia blanditiis.</p>
            <p className="font-desc items-start mr-auto" data-aos='fade-up' data-aos-delay='1200'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae recusandae id molestiae obcaecati possimus error distinctio pariatur dolore quidem consequatur. Voluptates aliquid itaque amet nemo facere dolorum. Libero facilis repellendus impedit suscipit unde totam quas consequuntur dolor officiis officia fuga esse voluptatibus alias, voluptatum perspiciatis quia blanditiis.</p>
            <p className="font-desc items-start mr-auto" data-aos='fade-up' data-aos-delay='1500'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae recusandae id molestiae obcaecati possimus error distinctio pariatur dolore quidem consequatur. Voluptates aliquid itaque amet nemo facere dolorum. Libero facilis repellendus impedit suscipit unde totam quas consequuntur dolor officiis officia fuga esse voluptatibus alias, voluptatum perspiciatis quia blanditiis.</p>
            <div className='flex justify-between items-center space-x-9 mr-auto' data-aos='fade-up' data-aos-delay='1800'>
              <div className='flex justify-between items-center'>
                <IoLocation size={15} className='text-yellow-500' />
                <p className="font-desc">phnom penh, cambodia.</p>
              </div>
              <button className='btn'>find food</button>
            </div>
          </div>
          {/* hero-right-text */}
          <div data-aos='fade-up' data-aos-delay='600'>
            <div className='hero-animation'>
              <div className='relative hover:scale-95 duration-300 transition-all flex justify-center items-center'>
                <img src={H1} alt="" className='w-72 h-72 flex justify-center items-center md:w-[300px] md:h-[300px] lg:w-[490px] lg:h-[490px] rounded-full cursor-not-allowed shadow' />

                <div className='w-44 absolute top-7 -right-3 md:top-9 md:-right-5 lg:top-12 lg:-right-14 px-4 overflow-hidden flex justify-center items-center gap-1 bg-white shadow-md shadow-gray-400 backdrop-blur-md rounded-full'>
                  <MdFastfood size={13} className='text-yellow-500' />
                  <h3 className='span-group'>quantiry food</h3>
                </div>

                <div className='w-44 absolute bottom-7 left-1 md:bottom-7 md:-left-4 lg:bottom-7 lg:-left-6 px-4 overflow-hidden flex justify-center items-center gap-1 bg-white shadow-md shadow-gray-400 backdrop-blur-md rounded-full'>
                  <CiShoppingCart size={13} className='text-yellow-500' />
                  <h3 className='span-group'>easy to order</h3>
                </div>

                <div className=' absolute bottom-24 -right-3 md:bottom-7 md:-right-5 w-44 lg:bottom-7 gap-1  px-4 overflow-hidden lg:-right-4 flex justify-center items-center bg-white shadow-md shadow-gray-400 backdrop-blur-md rounded-full'>
                  <MdDeliveryDining size={13} className='text-yellow-500' />
                  <h3 className='span-group'>fastest delivery</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default Hero