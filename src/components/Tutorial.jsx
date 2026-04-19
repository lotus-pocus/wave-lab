import { useState } from 'react'

// 📚 All 4 tutorial steps defined as data
// Easier to edit content without touching layout code
const STEPS = [
  {
    emoji: '🔬',
    title: 'Welcome to Wave Lab!',
    content: (
      <div>
        <p style={{ marginBottom: 12 }}>
          In your physics lessons you need to understand <strong>waves</strong> — but without a real ripple tank, it's hard to picture what's actually happening.
        </p>
        <p style={{ marginBottom: 12 }}>
          This app <strong>simulates a ripple tank</strong> — the same equipment used in real school labs. A ripple tank is just a shallow tray of water with a vibrating motor that creates waves on the surface.
        </p>
        <div style={{
          background: '#e7f5ff',
          border: '1px solid #74c0fc',
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: 14,
          color: '#1864ab'
        }}>
          💡 In the real experiment, a light shines through the water and projects the wave pattern onto paper below — you then measure the shadows!
        </div>
      </div>
    )
  },
  {
    emoji: '🌊',
    title: 'Reading the waves',
    content: (
      <div>
        <p style={{ marginBottom: 12 }}>
          Look at the wave tank. You'll see bright lines moving across — each bright line is a <strong>wave crest</strong> (the top of a wave).
        </p>
        <p style={{ marginBottom: 12 }}>
          The distance from one crest to the <strong>next crest</strong> is called the <strong>wavelength (λ)</strong> — pronounced "lambda".
        </p>

        {/* 🎨 Simple visual diagram of wavelength */}
        <div style={{
          background: '#071520',
          borderRadius: 10,
          padding: '20px 16px',
          marginBottom: 12,
          position: 'relative',
          overflow: 'hidden'
        }}>
          <svg width="100%" viewBox="0 0 500 100">
            {/* Wave crests */}
            {[80, 200, 320, 440].map(x => (
              <line key={x} x1={x} y1={0} x2={x} y2={100}
                stroke="rgba(140,210,255,0.4)" strokeWidth="1.5"/>
            ))}
            {/* Wavelength arrow */}
            <line x1={80} y1={50} x2={200} y2={50}
              stroke="#FFD700" strokeWidth="2"
              markerEnd="url(#arr)" markerStart="url(#arr-l)"/>
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5"
                markerWidth="5" markerHeight="5" orient="auto">
                <path d="M2 2L8 5L2 8" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
              </marker>
              <marker id="arr-l" viewBox="0 0 10 10" refX="2" refY="5"
                markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 2L8 5L2 8" fill="none" stroke="#FFD700" strokeWidth="1.5"/>
              </marker>
            </defs>
            {/* λ label */}
            <text x="140" y="44" textAnchor="middle"
              fill="#FFD700" fontSize="14" fontWeight="600">λ</text>
            {/* crest labels */}
            <text x="80"  y="92" textAnchor="middle" fill="rgba(140,210,255,0.7)" fontSize="11">crest</text>
            <text x="200" y="92" textAnchor="middle" fill="rgba(140,210,255,0.7)" fontSize="11">crest</text>
            <text x="320" y="92" textAnchor="middle" fill="rgba(140,210,255,0.7)" fontSize="11">crest</text>
          </svg>
        </div>

        <div style={{
          background: '#f3f0ff',
          border: '1px solid #b197fc',
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: 14,
          color: '#5f3dc4'
        }}>
          💡 <strong>Pro tip:</strong> In the game, measure across <em>several</em> wavelengths and divide — just like scientists do in real labs for accuracy!
        </div>
      </div>
    )
  },
  {
    emoji: '🔢',
    title: 'The wave equation',
    content: (
      <div>
        <p style={{ marginBottom: 12 }}>
          There's one equation you need to know for your OCR exam — and it's beautifully simple:
        </p>

        {/* 🟦 The equation — big and clear */}
        <div style={{
          background: '#1c3a5e',
          borderRadius: 12,
          padding: '20px',
          textAlign: 'center',
          marginBottom: 16
        }}>
          <div style={{ fontSize: 32, fontWeight: 700, color: '#fff', letterSpacing: 2 }}>
            v = f × λ
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 32, marginTop: 12 }}>
            <div style={{ textAlign: 'center', color: '#74c0fc', fontSize: 13 }}>
              <div style={{ fontSize: 20 }}>v</div>
              <div>wave speed</div>
              <div style={{ color: '#aaa' }}>(m/s)</div>
            </div>
            <div style={{ textAlign: 'center', color: '#74c0fc', fontSize: 13 }}>
              <div style={{ fontSize: 20 }}>f</div>
              <div>frequency</div>
              <div style={{ color: '#aaa' }}>(Hz)</div>
            </div>
            <div style={{ textAlign: 'center', color: '#74c0fc', fontSize: 13 }}>
              <div style={{ fontSize: 20 }}>λ</div>
              <div>wavelength</div>
              <div style={{ color: '#aaa' }}>(m)</div>
            </div>
          </div>
        </div>

        {/* Worked example */}
        <p style={{ marginBottom: 8, fontWeight: 600 }}>📝 Worked example:</p>
        <div style={{
          background: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: 10,
          padding: '14px 16px',
          fontSize: 14,
          lineHeight: 1.8
        }}>
          A wave has a <strong>frequency of 4 Hz</strong> and a <strong>wavelength of 2 m</strong>.<br/>
          What is the wave speed?<br/><br/>
          <span style={{ color: '#1c7ed6', fontWeight: 600 }}>
            v = f × λ<br/>
            v = 4 × 2<br/>
            v = 8 m/s ✅
          </span>
        </div>

        <div style={{
          marginTop: 12,
          background: '#fff9db',
          border: '1px solid #ffe066',
          borderRadius: 10,
          padding: '12px 16px',
          fontSize: 14,
          color: '#664d03'
        }}>
          💡 You can rearrange it too! <br/>
          <strong>λ = v ÷ f</strong> &nbsp;|&nbsp; <strong>f = v ÷ λ</strong>
        </div>
      </div>
    )
  },
  {
    emoji: '🎮',
    title: "You're ready to play!",
    content: (
      <div>
        <p style={{ marginBottom: 16 }}>Here's how the game works:</p>

        {/* Game rules as simple cards */}
        {[
          { icon: '🌊', title: 'Watch the waves', desc: 'The ripple tank shows waves — notice how they move and how far apart they are.' },
          { icon: '❓', title: 'Answer the question', desc: 'Use v = f × λ to work out the missing value. Type your answer and hit Check ✓' },
          { icon: '⭐', title: 'Earn XP', desc: 'Every correct answer earns 30 XP. Get 3 in a row for a 🔥 streak bonus of +20 XP!' },
          { icon: '🔓', title: 'Unlock wave types', desc: 'Earn enough XP and new wave modes unlock — point source, two sources, and expert mode!' },
        ].map(({ icon, title, desc }) => (
          <div key={title} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start',
            marginBottom: 12,
            background: '#f8f9fa',
            borderRadius: 10,
            padding: '12px 14px'
          }}>
            <span style={{ fontSize: 22 }}>{icon}</span>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 2 }}>{title}</div>
              <div style={{ fontSize: 13, color: '#666' }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
    )
  }
]

function Tutorial({ onComplete }) {
  const [step, setStep] = useState(0)
  const current = STEPS[step]
  const isLast  = step === STEPS.length - 1

  return (
    <div style={{
      maxWidth: 780,
      margin: '0 auto',
      padding: '16px',
      fontFamily: 'sans-serif',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>

      {/* Skip button — always visible */}
      <div style={{ textAlign: 'right', marginBottom: 12 }}>
        <button
          onClick={onComplete}
          style={{
            background: 'none', border: 'none',
            color: '#aaa', fontSize: 13,
            cursor: 'pointer'
          }}
        >
          Skip tutorial →
        </button>
      </div>

      {/* Step indicator dots */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 24 }}>
        {STEPS.map((_, i) => (
          <div key={i} style={{
            width: i === step ? 24 : 8,
            height: 8,
            borderRadius: 4,
            background: i === step ? '#1c7ed6' : '#dee2e6',
            transition: 'all 0.3s'
          }}/>
        ))}
      </div>

      {/* Card */}
      <div style={{
        background: '#fff',
        borderRadius: 16,
        padding: '28px 28px 24px',
        border: '1px solid #dee2e6',
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)'
      }}>
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <span style={{ fontSize: 36 }}>{current.emoji}</span>
          <h2 style={{ margin: '8px 0 0', fontSize: 22, fontWeight: 700 }}>
            {current.title}
          </h2>
          <div style={{ fontSize: 13, color: '#aaa', marginTop: 4 }}>
            Step {step + 1} of {STEPS.length}
          </div>
        </div>

        {/* Content */}
        <div style={{ fontSize: 15, lineHeight: 1.6, color: '#333' }}>
          {current.content}
        </div>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 24
        }}>
          <button
            onClick={() => setStep(s => s - 1)}
            disabled={step === 0}
            style={{
              background: 'none',
              border: '1.5px solid #dee2e6',
              borderRadius: 8,
              padding: '8px 18px',
              fontSize: 14,
              cursor: step === 0 ? 'not-allowed' : 'pointer',
              color: step === 0 ? '#ccc' : '#555'
            }}
          >
            ← Back
          </button>

          <button
            onClick={isLast ? onComplete : () => setStep(s => s + 1)}
            style={{
              background: '#1c7ed6',
              border: 'none',
              borderRadius: 8,
              padding: '10px 24px',
              fontSize: 15,
              fontWeight: 600,
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            {isLast ? "🚀 Let's play!" : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Tutorial