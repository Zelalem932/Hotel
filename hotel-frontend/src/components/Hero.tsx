
import React from 'react'
import hero from '../assets/room2.png'

export default function Hero(){
  return (
    <section className="hero" id="home" aria-label="Hero">
      <div className="bg" style={{backgroundImage:`url(${hero})`}} />
      <div className="overlay container">
        <h1>Welcome to Hotel</h1>
        <p>Experience comfort, luxury, and unforgettable memories</p>

        <div className="booking-bar" role="search" aria-label="Find rooms">
          <label style={{display:'none'}}>Check-in</label>
          <input type="date" aria-label="Check-in" />
          <label style={{display:'none'}}>Check-out</label>
          <input type="date" aria-label="Check-out" />
          <label style={{display:'none'}}>Guests</label>
          <select aria-label="Guests">
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
          </select>
          <button className="search">Check Availability</button>
        </div>
      </div>
    </section>
  )
}
