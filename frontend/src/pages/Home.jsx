import React from 'react'
import HeroSection from '../components/Hero'
import AboutSection from '../components/AboutUs'
import TopSellersSection from '../components/TopSellers'
import FeaturedGamesSection from '../components/FeaturedGames'
import PremiumGames from "../components/PremiumGames";


function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <TopSellersSection />
      <FeaturedGamesSection />
      <PremiumGames />
    </div>
  )
}

export default Home
