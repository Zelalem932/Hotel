import React from 'react'

export default function Footer(){
  return (
    <footer aria-label="Footer">
      <div className="container" style={{display:'flex', flexDirection:'column', gap:8, alignItems:'center'}}>
        <div style={{fontWeight:700}}>Hotel</div>
        <div style={{fontSize:14, color:'#888'}}>© 2025 Hotel — All rights reserved</div>
        <div style={{fontSize:13, color:'#888'}}>Contact: info@hotele.com — +251 123 456 789</div>
      </div>
    </footer>
  )
}