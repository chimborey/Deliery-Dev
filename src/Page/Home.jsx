
import React from 'react'
import Hero from '../Components/Hero'
import ServicesUs from '../Components/ServicesUs'

import OffersUs from '../Components/OffersUs'
import ApplicationUs from '../Components/ApplicationUs'
import ReviewsUs from '../Components/ReviewsUs'
import Product from '../Components/Product'

const Home = () => {
  return (
    <main>
      <Hero />
      <ServicesUs />
      <Product />
      <OffersUs />
      <ApplicationUs />
      <ReviewsUs />
    </main>
  )
}

export default Home