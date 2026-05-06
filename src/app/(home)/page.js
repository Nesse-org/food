import Baner from '@/components/Baner/Baner'
import Banner from '@/components/Banner/Banner'
import Cards from '@/components/Cards/Cards'
import DailyBestSells from '@/components/DailyBestSells/DailyBestSells'
import DealsSection from '@/components/DealCard/DealCard'
import Footer from '@/components/Footer/Footer'
import Nav from '@/components/Nav/Nav'
import PopularProducts from '@/components/PopularProducts/PopularProducts'
import React from 'react'

const Home = () => {
  return (
    <div>
      <Nav />
      <Banner />
      <Cards />
      <Baner />
      <PopularProducts />
      <DailyBestSells />
      <DealsSection />
      <PopularProducts />
      <Banner />
      <Footer />


    </div>
  )
}

export default Home