import React from 'react'
import ServicesHero from '../components/Services/ServicesHero'
import ServicesGrid from '../components/Services/ServicesGrid'
import IndustriesSection from '../components/Services/IndustriesSection'
import CTASection from '../components/Services/CTASection'
import LuxurySection from '../components/Services/LuxurySection'

const Services = () => {
  return (
    <div>
      <ServicesHero/>
      <ServicesGrid/>
      <IndustriesSection/>
      <LuxurySection/>
      <CTASection/>
    </div>
  )
}

export default Services
