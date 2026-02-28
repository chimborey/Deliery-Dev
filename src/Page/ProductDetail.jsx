import React, { useContext } from 'react'
import { ShopContext } from '../Components/ShopContext'
import { useParams } from 'react-router-dom'
import { productData } from '../data'

const ProductDetail = () => {
      const {addToCart} = useContext (ShopContext)
      const {id} = useParams ()
      const product = productData.find((product)=> product.id === parseInt(id))
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                  <div data-aos='fade-right' data-aos-delay='600'>
                        <img src={product.img} alt="" className='w-full h-48 md:w-[390] md:h-[390px] rounded-lg hover:scale-95 duration-300 transition-all'/>
                  </div>
                  <div className='flex flex-col space-y-5 items-start'>
                        <h3 className="font-group"  data-aos='fade-left' data-aos-delay='900'>{product.title}</h3>
                        <p className="font-desc" data-aos='fade-left' data-aos-delay='1200'>{product.desc}</p>
                        <div className='flex justify-center items-center mr-auto space-x-3' data-aos='fade-left' data-aos-delay='1500'>
                              <h5 className="span-group mr-auto">${product.price}</h5>
                              <button className='btn' onClick={()=> addToCart(product, id)}>add to cart</button>
                        </div>
                  </div>
            </div>
      </main>
    </section>
  )
}

export default ProductDetail