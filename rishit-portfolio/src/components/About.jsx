const traits = [
  { icon: '⚙️', label: 'Problem-driven engineering mindset' },
  { icon: '💻', label: 'Strong real-world implementation focus' },
  { icon: '🏗️', label: 'Build + Teach approach' },
  { icon: '👤', label: 'Full stack system design experience' },
]

const tags = ['React', 'Flutter', '.NET', 'DevOps', 'AI/ML']

export default function About() {
  return (
    <div style={{ width: '100%', maxWidth: '760px' }}>
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '20px',
        padding: '48px 52px',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '20px'
        }}>About Me</h2>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '1rem', color: 'rgba(255,255,255,0.8)',
          lineHeight: 1.7, maxWidth: '540px', margin: '0 auto 32px'
        }}>
          I am a Full Stack Developer and Technical Trainer focused on building end-to-end
          scalable systems and teaching practical software development.
        </p>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '14px', marginBottom: '28px'
        }}>
          {traits.map((t, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '10px', padding: '14px 18px',
              display: 'flex', alignItems: 'center', gap: '10px',
              textAlign: 'left',
              transition: 'background 0.2s',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.14)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
            >
              <span style={{ fontSize: '1.1rem' }}>{t.icon}</span>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)', fontWeight: 500
              }}>{t.label}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {tags.map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '20px', padding: '6px 16px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.85rem', color: '#fff', fontWeight: 500
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
