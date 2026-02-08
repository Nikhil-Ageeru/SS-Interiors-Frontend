import React from 'react'
import AboutSection from './AboutSection'
import Testimonials from './Testimonials'
import Slider from './Slider'
import ServicesSection from './ServicesSection'
import ProjectSection from './ProjectSection'
import CustomerSatisfaction from './CustomerSatisfaction'
import Clients from './Clients'
import AchivementsSection from '../../components/AchivementsSection'

const Home = () => {
  return (
    <>
      <Slider />

      <div className="site-main">
        <AboutSection />
        <ServicesSection />
        <ProjectSection />
        {/* <Clients /> */}
        <CustomerSatisfaction />
        <Testimonials />
        <AchivementsSection />
      </div>
    </>
  )
}

export default Home
