import React from 'react'
import R1 from '../assets/r1.webp'
import R2 from '../assets/r2.jpg'
import R3 from '../assets/r3.jpeg'
import R4 from '../assets/r4.avif'
import R5 from '../assets/r5.jpg'
import R6 from '../assets/r6.avif'
// core version + navigation, pagination modules:
// import Swiper core and required modules
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// import Swiper and modules styles
import 'swiper/css';
import 'swiper/css/navigation';
import { IoStar } from "react-icons/io5";
import 'swiper/css/pagination';
const ReviewsUs = () => {
  return (
    <section className='w-full overflow-hidden py-14 bg-slate-700'>
      <main className='mt-12 container'>
        {/* hero */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* hero-left-img */}
          <div data-aos='fade-up' data-aos-delay='1200'>
            <div className='hero-animation'>
              <div className='relative hover:scale-95 duration-300 transition-all flex justify-center items-center'>
                <img src={R1} alt="" className='w-72 h-72 flex justify-center items-center md:w-[300px] md:h-[300px] lg:w-[490px] lg:h-[490px] rounded-full cursor-not-allowed shadow' />
              </div>
            </div>
          </div>
          {/* hero-right-text */}
          <div className='flex justify-center w-full overflow-hidden items-center flex-col space-y-5'>
            <span className='span-group mr-auto'>our reviews</span>
            <h3 className="font-group items-start mr-auto" data-aos='fade-up' data-aos-delay='300'>what they say?</h3>
            <p className="font-desc items-start mr-auto" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quae recusandae id molestiae obcaecati possimus error distinctio pariatur dolore quidem consequatur. Voluptates aliquid itaque amet nemo facere dolorum. Libero facilis repellendus impedit suscipit unde totam quas consequuntur dolor officiis officia fuga esse voluptatibus alias, voluptatum perspiciatis quia blanditiis.</p>
            <Swiper
            width= {450}
              data-aos={'fade-up'}
              data-aos-delay={900}
              spaceBetween={50}
              slidesPerView={1}
              onSlideChange={() => console.log('slide change')}
              onSwiper={(swiper) => console.log(swiper)}
            >
              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R2} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>mark smith</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R3} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>Dom</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R4} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>Rosse chess</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R5} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>mark dev</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R6} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>john dev</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className='w-full overflow-hidden relative bg-white rounded-md border-2 hover:scale-95 duration-300 transition-all cursor-not-allowed px-4 py-4 flex flex-col items-start justify-start space-y-4 shadow-gray-500 shadow-md'>
                  <p className="font-desc">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae officiis veniam quae consequuntur ex in soluta animi vitae, quisquam, vel debitis obcaecati doloribus facere! Minus incidunt magni similique atque cumque corporis ullam iure, laborum sapiente. Temporibus iusto quas quaerat.</p>
                  <div className='flex justify-between items-start gap-2'>
                    <img src={R1} alt="" className='w-12 h-12 rounded-full' />
                    <div className='flex flex-col space-y-1'>
                      <span className='span-group'>say</span>
                      <div className='flex items-center gap-2'>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      <IoStar size={13} className='text-yellow-500'/>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </Swiper>

          </div>
        </div>
      </main>
    </section>
  )
}

export default ReviewsUs