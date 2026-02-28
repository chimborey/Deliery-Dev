import React from 'react'
import S1 from '../assets/s1.webp'
import S2 from '../assets/s2.png'
import S3 from '../assets/s3.avif'
const ServicesUs = () => {
  return (
    <section className='w-full overflow-hidden py-14 bg-blue-700'>
      <main className='mt-12 container'>
        {/* services */}
        <div className='flex justify-center flex-col items-center space-y-3'>
          <span className="span-group"  data-aos='fade-up' data-aos-delay='300'>our services</span>
          <h3 className="font-group"  data-aos='fade-up' data-aos-delay='600'>how does it work?</h3>
          <p className="font-desc" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas nam pariatur deleniti possimus dolores? Voluptate quis incidunt modi earum alias dolorem laboriosam repudiandae atque delectus sit dolore enim perspiciatis voluptatem, animi placeat magni iste ipsam eveniet laborum!</p>
        </div>
        {/* service-grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7'>
          {/* grid01 */}
          <div data-aos='fade-up' data-aos-delay='1200'>
            <div className='w-full overflow-hidden bg-white flex flex-col space-y-5 items-center rounded-lg shadow px-4 py-4 hover:scale-95 cursor-not-allowed duration-300 transition-all'>
              <img src={S1} alt="" className='w-24 flex justify-center items-center mx-auto h-24 hover:scale-110 duration-300 transition-all rounded-lg'/>
              <h3 className="span-group">easy to order</h3>
              <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, tempore. Quas, maiores molestiae. Modi asperiores minus nulla maiores non, omnis nobis dolorem iure saepe veniam deserunt vitae nesciunt inventore quis? Quod, distinctio quos accusamus voluptate, delectus quas fugiat possimus iste laboriosam dolorum id minima facilis quo enim, magni corporis.</p>
            </div>
          </div>
          {/* grid02 */}
          <div data-aos='fade-up' data-aos-delay='1500'>
            <div className='w-full overflow-hidden bg-white flex flex-col space-y-5 items-center rounded-lg shadow px-4 py-4 hover:scale-95 cursor-not-allowed duration-300 transition-all'>
              <img src={S2} alt="" className='w-24 flex justify-center items-center mx-auto h-24 hover:scale-110 duration-300 transition-all rounded-lg'/>
              <h3 className="span-group">fastest delivery</h3>
              <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, tempore. Quas, maiores molestiae. Modi asperiores minus nulla maiores non, omnis nobis dolorem iure saepe veniam deserunt vitae nesciunt inventore quis? Quod, distinctio quos accusamus voluptate, delectus quas fugiat possimus iste laboriosam dolorum id minima facilis quo enim, magni corporis.</p>
            </div>
          </div>
          {/* grid03 */}
          <div data-aos='fade-up' data-aos-delay='1800'>
            <div className='w-full overflow-hidden bg-white flex flex-col space-y-5 items-center rounded-lg shadow px-4 py-4 hover:scale-95 cursor-not-allowed duration-300 transition-all'>
              <img src={S3} alt="" className='w-24 flex justify-center items-center mx-auto h-24 hover:scale-110 duration-300 transition-all rounded-lg'/>
              <h3 className="span-group">best quantity</h3>
              <p className="font-desc">Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique, tempore. Quas, maiores molestiae. Modi asperiores minus nulla maiores non, omnis nobis dolorem iure saepe veniam deserunt vitae nesciunt inventore quis? Quod, distinctio quos accusamus voluptate, delectus quas fugiat possimus iste laboriosam dolorum id minima facilis quo enim, magni corporis.</p>
            </div>
          </div>
        </div>
      </main>
    </section>
  )
}

export default ServicesUs