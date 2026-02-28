import React from 'react'
import A1 from '../assets/a1.png'
const ApplicationUs = () => {
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
        {/* application */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* application-left-text */}
          <div className='flex items-start flex-col justify-center space-y-4'>
            <span className="span-group" data-aos='fade-up' data-aos-delay='300'>our application</span>
            <h3 className="font-group"  data-aos='fade-up' data-aos-delay='600'>simple way to order <br /> your food</h3>
            <p className="font-desc"  data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate expedita aperiam veniam repellendus iure? Eveniet libero delectus est nulla soluta dicta ea maxime distinctio dolorem voluptate aliquid porro, commodi repellendus unde ipsam debitis voluptas, nostrum magni. Mollitia velit nisi provident culpa voluptates a fugiat, voluptas tempore, ipsa laboriosam non blanditiis, commodi aut in vero iure. Assumenda, exercitationem.</p>
            <div>
              <button className='btn'  data-aos='fade-up' data-aos-delay='1200'>get to app</button>
            </div>
          </div>
          {/* application-right-img */}
          <div  data-aos='fade-up' data-aos-delay='900'>
            <img src={A1} alt="" className='hover:scale-95 duration-300 transition-all cursor-not-allowed hover:-translate-y-3 w-full h-48 md:w-[320px]  md:h-[290px] lg:w-[490px] lg:h-[490px]'/>
          </div>
        </div>
      </main>
    </section>
  )
}

export default ApplicationUs