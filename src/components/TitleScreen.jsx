import { useEffect, useState } from 'react'

function TitleScreen({ onStart }) {
  const [visible, setVisible] = useState(false)
  const [subVisible, setSubVisible] = useState(false)

  useEffect(() => {
    // Staggered entrance
    setTimeout(() => setVisible(true), 100)
    setTimeout(() => setSubVisible(true), 800)
  }, [])

  return (
    <div style={{
      height: '100dvh',
      background: '#080c14',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      fontFamily: 'Inter, sans-serif',
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* 🌟 Starfield dots */}
      <Stars />

      {/* ⚡ Glowing orb behind title */}
      <div style={{
        position: 'absolute',
        width: 280, height: 280,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(100,200,255,0.12) 0%, transparent 70%)',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -60%)',
        pointerEvents: 'none',
      }}/>

      {/* 🌊 Wave icon */}
      <div style={{
        fontSize: 52,
        marginBottom: 16,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-20px)',
        transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}>
        🌊
      </div>

      {/* 🚀 Title — Orbitron font */}
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 'clamp(32px, 10vw, 52px)',
        fontWeight: 900,
        letterSpacing: '0.08em',
        textAlign: 'center',
        opacity: visible ? 1 : 0,
        transform: visible ? 'scale(1)' : 'scale(0.8)',
        transition: 'all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s',
        lineHeight: 1,
        marginBottom: 6,
        background: 'linear-gradient(180deg, #ffffff 0%, #7dd3fc 60%, #38bdf8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        filter: 'drop-shadow(0 0 20px rgba(100,200,255,0.5))',
      }}>
        WAVE LAB
      </div>

      {/* Subtitle */}
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 11,
        letterSpacing: '0.25em',
        color: 'rgba(100,200,255,0.6)',
        marginBottom: 48,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.6s ease 0.4s',
        textTransform: 'uppercase',
      }}>
        OCR Physics · Waves
      </div>

      {/* Tagline */}
      <div style={{
        fontSize: 15,
        color: 'rgba(255,255,255,0.55)',
        textAlign: 'center',
        maxWidth: 280,
        lineHeight: 1.6,
        marginBottom: 48,
        opacity: subVisible ? 1 : 0,
        transform: subVisible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.5s ease',
      }}>
        Master wave physics through interactive experiments 🔬
      </div>

      {/* Start button */}
      <button
        onClick={onStart}
        style={{
          opacity: subVisible ? 1 : 0,
          transform: subVisible ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.5s ease 0.1s',
          padding: '16px 40px',
          fontSize: 16,
          fontWeight: 700,
          fontFamily: 'Orbitron, sans-serif',
          letterSpacing: '0.1em',
          background: 'linear-gradient(135deg, #0ea5e9, #38bdf8)',
          color: '#fff',
          border: 'none',
          borderRadius: 50,
          cursor: 'pointer',
          boxShadow: '0 0 30px rgba(56,189,248,0.4), 0 4px 16px rgba(0,0,0,0.3)',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.05)'
          e.currentTarget.style.boxShadow = '0 0 40px rgba(56,189,248,0.6), 0 4px 20px rgba(0,0,0,0.3)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)'
          e.currentTarget.style.boxShadow = '0 0 30px rgba(56,189,248,0.4), 0 4px 16px rgba(0,0,0,0.3)'
        }}
      >
        START →
      </button>

      {/* Version tag */}
      <div style={{
        position: 'absolute', bottom: 20,
        fontSize: 11, color: 'rgba(255,255,255,0.2)',
        letterSpacing: '0.1em',
      }}>
        Year 10 · Combined Science
      </div>

    </div>
  )
}

// ✨ Simple CSS starfield
function Stars() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.6 + 0.1,
    duration: Math.random() * 3 + 2,
  }))

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {stars.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#fff',
            opacity: s.opacity,
            animation: `twinkle ${s.duration}s ease-in-out infinite alternate`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          from { opacity: 0.1; }
          to   { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}

export default TitleScreen