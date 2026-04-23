import { useState } from 'react'

const cards = [
  {
    icon: '👤',
    title: 'Role',
    content: null,
    list: ['Full Stack Development (B.Tech students)'],
    type: 'list'
  },
  {
    icon: '💻',
    title: 'Skills',
    content: null,
    list: ['JavaScript', 'React JS', 'Java', 'Flutter', '.NET', 'DevOps'],
    type: 'list'
  },
  {
    icon: '🏆',
    title: 'Impact',
    content: 'Recognized for delivering hands-on, practical training in Full Stack Development, DevOps, and AI/ML for engineering students.',
    type: 'text',
    highlight: true
  }
]

export default function Portfolio() {
  const [hovered, setHovered] = useState(null)

  return (
    <div style={{ width: '100%', maxWidth: '1000px' }}>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '2rem', fontWeight: 700, color: '#fff',
        textAlign: 'center', marginBottom: '40px'
      }}>Portfolio</h2>

      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
      }}>
        {cards.map((card, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: card.highlight
                ? 'rgba(72,180,160,0.35)'
                : hovered === i ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
              border: card.highlight
                ? '1px solid rgba(72,180,160,0.5)'
                : '1px solid rgba(255,255,255,0.15)',
              borderRadius: '16px',
              padding: '28px 24px',
              transition: 'all 0.25s ease',
              transform: hovered === i ? 'translateY(-4px)' : 'translateY(0)',
              boxShadow: hovered === i ? '0 8px 30px rgba(0,0,0,0.2)' : 'none',
              backdropFilter: 'blur(8px)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span style={{ fontSize: '1.2rem' }}>{card.icon}</span>
              <h3 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700, fontSize: '1rem', color: '#fff'
              }}>{card.title}</h3>
            </div>

            {card.type === 'list' && (
              <ul style={{ listStyle: 'disc', paddingLeft: '18px' }}>
                {card.list.map((item, j) => (
                  <li key={j} style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)',
                    marginBottom: '4px', lineHeight: 1.5
                  }}>{item}</li>
                ))}
              </ul>
            )}

            {card.type === 'text' && (
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.6
              }}>{card.content}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
