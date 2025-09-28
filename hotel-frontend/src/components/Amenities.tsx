import React from 'react'
import diningImg from '../assets/Pool.png' // Use your actual image file

const items = [
  { title: 'Lounge', desc: 'Breakfast, Lunch, Dinner' },
  { title: 'Spa', desc: 'Sauna, Massages' },
  { title: 'Fitness', desc: 'Open 24/7' },
  { title: 'Infinity Pool', desc: 'City skyline view' },
]

export default function Amenities() {
  return (
    <section className="section container" id="amenities" aria-labelledby="amenities-heading">
      <h2 id="amenities-heading" style={{ textAlign: 'left', marginBottom: 20 }}>Fine Dining & Exceptional Amenities</h2>
      <div className="amenities-layout" style={{ display: 'flex', gap: 22 }}>
        <div className="amenities-grid" style={{ flex: 2, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
          {items.map((it) => (
            <div className="amenity" key={it.title} style={{ padding: 20, background: '#e3e3e3ff', borderRadius: 12 }}>
              <div style={{ fontWeight: 600, fontSize: 20 }}>{it.title}</div>
              <div style={{ color: '#888', marginTop: 8 }}>{it.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16, justifyContent: 'center' }}>
          <div style={{ color: '#444', fontSize: 15 }}>
            Choose from our seasonal offers, exclusive escapes, and early bird discounts available all year round.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{
              display: 'inline-block',
              background: '#ffce00',
              borderRadius: '50%',
              width: 36,
              height: 36,
              textAlign: 'center',
              lineHeight: '36px',
              fontSize: 22,
              fontWeight: 700
            }}>→</span>
            <img src={diningImg} alt="Dining" style={{ width: 360, height: 150, borderRadius: 12, objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  )
}