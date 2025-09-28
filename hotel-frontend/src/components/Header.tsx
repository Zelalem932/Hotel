import React from 'react'

export default function Header(){
  return (
    <header className="header container" role="banner">
      <div className="logo">Hotel <span style={{color:'#f4a300'}}></span></div>
      <nav className="nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#rooms">Suites</a>
        <a href="#dishes">Dishes</a>
        <a href="#amenities">Amenities</a>
      </nav>
      <button className="cta" aria-label="Book now">Book Now</button>
    </header>
  )
}