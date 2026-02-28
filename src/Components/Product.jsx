import React, { useContext } from 'react'
import { ShopContext } from './ShopContext'
import { FaShoppingCart } from "react-icons/fa";
import { Link } from 'react-router-dom';
const Product = () => {
  const { products,addToCart } = useContext(ShopContext)
  return (
    <section className='w-full py-14 overflow-hidden'>
      <main className='mt-12 container'>
        {/* product-center */}
        <div className="flex flex-col items-center space-y-4">
          <span className="span-group" data-aos='fade-up' data-aos-delay='300'>our menu</span>
          <h3 className="font-group" data-aos='fade-up' data-aos-delay='600'>top poicks for you</h3>
          <p className="font-desc" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Totam molestias sunt sit, itaque hic nihil quia est dolorum voluptatem inventore provident impedit delectus, omnis ab reprehenderit? Cum.</p>
        </div>
        {/* product-grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7'>
          {
            products.map((product) => {
              const { id, img, title, desc, price, dis } = product
              return (
                <div data-aos='fade-up' data-aos-delay='1200'>
                  <div key={id} className='w-full relative overflow-hidden bg-slate-200 hover:bg-orange-500 rounded-lg shadow hover:-translate-y-3 duration-300 transition-all cursor-pointer'>
                    <Link to={`/food/${product.id}`}>
                      <img src={img} alt="" className='w-full h-48 rounded-lg hover:scale-105 duration-300 transition-all' />
                    </Link>
                    <div className='flex justify-center flex-col items-center mb-5 space-y-4 px-2 py-2'>
                      <h3 className='font-group'>{title}</h3>
                      <p className='font-desc'>{desc}</p>
                      <h5 className='span-group'>${price}</h5>
                    </div>
                    <div className='w-16 bg-red-400 mx-auto rounded-lg py-1 absolute left-0 top-0'>
                      <span className='mx-auto flex justify-center items-center'>{dis}</span>
                    </div>
                    <div className='w-16 bg-blue-400 mx-auto rounded-lg py-1 absolute right-0 top-0'>
                      <FaShoppingCart size={25} onClick={()=> addToCart(product, id)} className='text-black text-center mx-auto' />
                    </div>
                  </div>
                </div>

              )
            })
          }
        </div>
      </main>
    </section>
  )
}

export default Product