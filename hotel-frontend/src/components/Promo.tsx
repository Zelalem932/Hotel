import React from 'react'

export default function Promo(){
  return (
    <section className="section container">
      <div className="promo" role="region" aria-label="Inspired hospitality">
        <div className="left">
          <h3>Inspired Hospitality</h3>
          <p>Every detail is designed to enhance your experience. Reward yourself to luxury in every step of the way.</p>
        </div>
        <div className="right">
          <button className="cta">Discover More</button>
        </div>
      </div>
    </section>
  )
}