import React from 'react'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Pricing from '../components/Pricing'
import HowItWorks from '../components/HowItWorks'

const Home = () => {
  return (
    <div>
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
    </div>
  )
}

export default Home