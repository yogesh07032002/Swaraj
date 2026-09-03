import React from 'react'
import AboutHero from '../components/About/AboutHero'
import AboutSection from '../components/About/AboutSection'
import StatsSection from '../components/About/StatsSection'
import VisionSection from '../components/About/VisionSection'
import MissionSection from '../components/About/MissionSection'
import WhyChooseSection from '../components/About/WhyChooseSection'
import ExperienceSection from '../components/About/ExperienceSection'
import ServicesGrid from '../components/About/ServicesGrid'

const About = () => {
  return (
    <div>
      <AboutHero/>
      <AboutSection/>
      <VisionSection/>
      <MissionSection/>
      <StatsSection/>
      <WhyChooseSection/>
      <ExperienceSection/>
      <ServicesGrid/>
    </div>
  )
}

export default About
