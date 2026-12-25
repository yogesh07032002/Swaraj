import React from 'react'
import Hero from '../components/Home/Hero'
import AboutSection from '../components/Home/AboutSection'
import ServicesHome from '../components/Home/ServicesHome'
import ProductsHome from '../components/Home/ProductsHome'
import WhyChooseUs from '../components/Home/WhyChooseUs'
import WorkProcess from '../components/Home/WorkProcess'
import LatestProjects from '../components/Home/LatestProjects'
import Testimonials from '../components/Home/Testimonials'
import ProjectCTA from '../components/Home/ProjectCTA'

const Home = () => {
  return (
    <div>
      <Hero/>
      <AboutSection/>
      <ServicesHome/>
      <ProductsHome/>
      <WhyChooseUs/>
      <WorkProcess/>
      <LatestProjects/>
      <Testimonials/>
      <ProjectCTA/>
    </div>
  )
}

export default Home
