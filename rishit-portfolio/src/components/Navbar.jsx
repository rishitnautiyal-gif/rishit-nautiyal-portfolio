import { useState } from 'react'

const navStyle = {
  position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
  background: '#1a3a35',
  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  padding: '0 40px', height: '60px',
  boxShadow: '0 2px 20px rgba(0,0,0,0.3)',
}

const logoStyle = {
  fontFamily: "'Playfair Display', serif",
  fontWeight: 700, fontSize: '1.25rem', color: '#fff', letterSpacing: '0.02em'
}

export default function Navbar({ activeSection }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>My Portfolio</div>
      <div style={{ display: 'flex', gap: '36px' }}>
        {links.map(l => (
          <button
            key={l.id}
            onClick={() => scrollTo(l.id)}
            style={{
              background: 'none', border: 'none', color: activeSection === l.id ? '#48b4a0' : '#fff',
              fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', fontWeight: activeSection === l.id ? 600 : 400,
              cursor: 'pointer', padding: '4px 0',
              borderBottom: activeSection === l.id ? '2px solid #48b4a0' : '2px solid transparent',
              transition: 'all 0.2s'
            }}
          >{l.label}</button>
        ))}
      </div>
    </nav>
  )
}
