import React from 'react'
import Hero from '../Home/Hero'
import Services from '../Home/Services'
import FeatureEvent from '../Home/FeatureEvent'
import Portfolio from '../Home/Portfolio'
import About from '../Home/About'
import Advertise from '../Home/Advertise'
import Contact from '../Home/Contact'
import Footer from './Footer'


export default function Home() {
  return (
    <main className="bg-[#f8fafc]" >
        <Hero/>
        <Services/>
        <FeatureEvent/>
        <Portfolio/>
        <About/>
        <Advertise/>
        <Contact/>
        <Footer/>

    </main>
  )
}
