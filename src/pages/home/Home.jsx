import React from 'react'
import HeroSection from '../../components/hero/Hero'
import ServicesSection from '../../components/seccionservicio/SeccionServicio'
import BenefitsSection from '../../components/seccionbeneficio/SeccionBeneficio'
import TestimonialsSection from '../../components/testimonios/Testimonios'

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <TestimonialsSection />
    </div>
  )
}
