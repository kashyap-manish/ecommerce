import React from 'react'

import HeroSection from '../Component/HeroSection'
import About from '../Component/About'
import Features from '../Component/Features'
import Testimonials from '../Component/Testimonials'


export default function AboutUsPage() {
    return (
        <>
            <HeroSection title="About" />
            <About />
            <Features />
            <Testimonials />
        </>
    )
}
