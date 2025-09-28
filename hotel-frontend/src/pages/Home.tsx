import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import RoomsSection from '../components/RoomsSection'
import Amenities from '../components/Amenities'
import Promo from '../components/Promo'
import Footer from '../components/Footer'
import Dishes from '../components/Dishes'

export default function Home(){
  return (
    <>
      <Header />
      <main>
        <Hero />
        <RoomsSection />
        <Dishes />
        <Amenities />
        <Promo />
      </main>
      <Footer />
    </>
  )
}