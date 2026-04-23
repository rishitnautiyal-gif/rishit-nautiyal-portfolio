export default function Contact() {
  return (
    <div style={{ width: '100%', maxWidth: '420px' }}>
      <div style={{
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '20px',
        padding: '40px 44px',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.8rem', fontWeight: 700, color: '#fff', marginBottom: '24px'
        }}>Contact Me</h2>

        <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <span>✉️</span>
          <a href="mailto:your@email.com" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#48b4a0'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
          >your@email.com</a>
        </div>

        <div style={{ marginBottom: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
          <span>📞</span>
          <a href="tel:+91XXXXXXXXXX" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.95rem', color: 'rgba(255,255,255,0.85)',
            transition: 'color 0.2s',
          }}
            onMouseEnter={e => e.target.style.color = '#48b4a0'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.85)'}
          >+91-XXXXXXXXXX</a>
        </div>

        <div style={{ display: 'flex', gap: '14px', justifyContent: 'center' }}>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px', padding: '10px 20px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.9rem', fontWeight: 600, color: '#fff',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(72,180,160,0.3)'; e.currentTarget.style.borderColor = '#48b4a0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          >
            <span>in</span> LinkedIn
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '8px', padding: '10px 20px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.9rem', fontWeight: 600, color: '#fff',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(72,180,160,0.3)'; e.currentTarget.style.borderColor = '#48b4a0' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
          >
            <span>🐙</span> GitHub
          </a>
        </div>
      </div>
    </div>
  )
}
