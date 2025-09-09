import React from 'react'
import Hero from '../components/Hero'
import Workcard from '../components/Workcard'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>
        <Hero/>
        <Workcard/>
        <Testimonial/> 
        <Newsletter/>
    </div>
  )
}

export default Home
