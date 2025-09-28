import React from 'react'
import { useNavigate } from 'react-router-dom';
import roomB from '../assets/room3.png'
import roomC from '../assets/room.png'
import roomA from '../assets/room1.png'

const sampleRooms = [
  { id: 1, title: 'Hotel Bedroom Suites', price: 'Rs. 8,90,000', img: roomA },
  { id: 2, title: 'Hotel Bedroom Suites', price: 'Rs. 7,50,000', img: roomB },
  { id: 3, title: 'Hotel Bedroom Suites', price: 'Rs. 5,50,000', img: roomC },
]

export default function RoomsSection() {
  const navigate = useNavigate();
  return (
    <section className="section container" id="rooms" aria-labelledby="rooms-heading">
      <h2 id="rooms-heading" style={{ textAlign: 'center', marginBottom: 20 }}>Explore our signature rooms</h2>
      <div className="rooms-grid">
        {sampleRooms.map(r => (
          <article key={r.id} className="room-card" role="article" aria-label={r.title}>
            <img src={r.img} alt={r.title} />
            <div className="room-info">
              <div>
                <div className="room-title">{r.title}</div>
                <div style={{ color: '#888', fontSize: 13 }}>Spacious • Free Wi-Fi</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="room-price">{r.price}</div>
                <button
                  style={{ marginTop: 8, padding: '8px 12px', borderRadius: 9, border: '0', background: '#111', color: '#fff', cursor: 'pointer' }}
                  onClick={() => navigate(`/books?roomId=${r.id}`)}
                >
                  Book
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
