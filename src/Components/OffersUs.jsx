import React from 'react'

const OffersUs = () => {
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container bg-amber-100 rounded-lg'>
        {/* offers-center */}
        <div className='flex flex-col justify-center items-center space-y-5 h-full py-24 w-full'>
          <span className='span-group' data-aos='fade-up' data-aos-delay='300'>newsletter</span>
          <h3 className="font-group"  data-aos='fade-up' data-aos-delay='600'>get the latest updates</h3>
          <p className="font-edsc"  data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Distinctio, pariatur minima maiores error suscipit velit harum porro impedit illum repellat? Neque vitae quis, magnam doloribus doloremque nemo numquam consectetur eum asperiores quas, unde pariatur omnis delectus eligendi laborum perspiciatis ullam suscipit, harum corrupti ea eveniet hic dolores.</p>
          <div className='flex items-center justify-between space-x-2'  data-aos='fade-up' data-aos-delay='1200'>
            <input type="text" name="" id="" placeholder='enter your email' className='input md:w-[470px] w-full'/>
            <button className='btn'>submit</button>
          </div>
        </div>
      </main>
    </section>
  )
}

export default OffersUs