import { useEffect, useState } from 'react'

export default function Hero() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { setTimeout(() => setVisible(true), 100) }, [])

  return (
    <div style={{
      opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s ease', width: '100%', display: 'flex', justifyContent: 'center'
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '20px',
        padding: '48px 60px',
        textAlign: 'center',
        maxWidth: '520px',
        width: '100%',
        boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
      }}>
        {/* Photo */}
        <div style={{
          width: '130px', height: '130px', borderRadius: '50%',
          overflow: 'hidden', margin: '0 auto 24px',
          border: '3px solid rgba(255,255,255,0.3)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
        }}>
          <img
            src="/rishit.jpeg"
            alt="Rishit Nautiyal"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
          />
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2rem', fontWeight: 700, color: '#fff',
          marginBottom: '8px', letterSpacing: '0.01em'
        }}>Rishit Nautiyal</h1>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '1rem', fontWeight: 600,
          color: 'rgba(255,255,255,0.85)', marginBottom: '16px'
        }}>Full Stack Developer</p>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)',
          lineHeight: 1.6, maxWidth: '360px', margin: '0 auto'
        }}>
          Building scalable web, mobile &amp; real-time systems using React, Flutter &amp; .NET technologies.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '28px' }}>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: '#48b4a0', border: 'none', borderRadius: '8px',
              color: '#fff', padding: '10px 24px', fontFamily: "'DM Sans', sans-serif",
              fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.target.style.background = '#3a9e8c'}
            onMouseLeave={e => e.target.style.background = '#48b4a0'}
          >Contact Me</button>
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)',
              borderRadius: '8px', color: '#fff', padding: '10px 24px',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: '0.9rem',
              cursor: 'pointer', transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.12)'}
          >View Portfolio</button>
        </div>
      </div>
    </div>
  )
}
