import React from 'react'
import HeroSection from '../components/HeroSection'
import NigerianBusinessCredibility from '../components/NigerianBusinessCredibility'
import ResultsMetrics from '../components/ResultsMetrics'
import ServicesPreviewCards from '../components/ServicesPreviewCards'
import TestimonialsCarousel from '../components/TestimonialsCarousel'
import FinalCTA from '../components/FinalCTA'

export default function Home() {
  return (
    <div className="bg-white">
      <HeroSection />
      <NigerianBusinessCredibility />
      <ResultsMetrics />
      <ServicesPreviewCards />
      <TestimonialsCarousel />
      <FinalCTA />
    </div>
  )
}
