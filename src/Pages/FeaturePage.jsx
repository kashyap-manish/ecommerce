import React from 'react'
import HeroSection from '../Component/HeroSection'
import Features from '../Component/Features'
import About from '../Component/About'
import Testimonials from '../Component/Testimonials'

export default function FeaturePage() {
  return (
    <>
    <HeroSection title = "Features"/>
    <Features/>
    <About/>
    <Testimonials/>
    </>
  )
}
