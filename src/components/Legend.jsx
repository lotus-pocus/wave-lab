import { useState } from 'react'

function Legend() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '7px 14px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 10,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', gap: 18, fontSize: 12 }}>
          {[
            { sym: 'v', label: 'wave speed',  color: '#7dd3fc' },
            { sym: 'f', label: 'frequency',   color: '#86efac' },
            { sym: 'λ', label: 'wavelength',  color: '#fde68a' },
          ].map(({ sym, label, color }) => (
            <span key={sym}>
              <strong style={{ color, fontFamily: 'Orbitron, sans-serif', fontSize: 13 }}>{sym}</strong>
              <span style={{ color: 'rgba(255,255,255,0.35)', marginLeft: 5 }}>{label}</span>
            </span>
          ))}
        </div>
        <button
          onClick={() => setDrawerOpen(true)}
          style={{
            width: 24, height: 24, borderRadius: '50%',
            background: 'rgba(56,189,248,0.15)',
            border: '1px solid rgba(56,189,248,0.3)',
            color: '#38bdf8', fontSize: 12, fontWeight: 700,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >?</button>
      </div>

      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.7)',
            zIndex: 100,
            display: 'flex', alignItems: 'flex-end',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: 480,
              margin: '0 auto',
              background: '#0f1923',
              border: '1px solid rgba(56,189,248,0.2)',
              borderRadius: '20px 20px 0 0',
              padding: '20px 20px 36px',
            }}
          >
            <div style={{
              width: 36, height: 3, borderRadius: 2,
              background: 'rgba(255,255,255,0.2)',
              margin: '0 auto 20px',
            }}/>

            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 11, letterSpacing: '0.15em',
              color: 'rgba(56,189,248,0.6)',
              marginBottom: 16,
            }}>
              WAVE EQUATION REFERENCE
            </div>

            <div style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 28, fontWeight: 900,
              textAlign: 'center', marginBottom: 20,
              background: 'linear-gradient(135deg, #fff, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: 4,
            }}>
              v = f × λ
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
              {[
                { symbol: 'v', name: 'Wave speed',  unit: 'm/s', color: '#7dd3fc' },
                { symbol: 'f', name: 'Frequency',   unit: 'Hz',  color: '#86efac' },
                { symbol: 'λ', name: 'Wavelength',  unit: 'm',   color: '#fde68a' },
              ].map(({ symbol, name, unit, color }) => (
                <div key={symbol} style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: `1px solid ${color}33`,
                  borderRadius: 10, padding: '10px 8px',
                  textAlign: 'center',
                }}>
                  <div style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: 24, fontWeight: 700,
                    color,
                    filter: `drop-shadow(0 0 6px ${color}88)`,
                  }}>{symbol}</div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#fff', margin: '4px 0 2px' }}>{name}</div>
                  <div style={{
                    fontSize: 10, color,
                    background: `${color}18`,
                    borderRadius: 4, padding: '1px 6px',
                    display: 'inline-block', marginBottom: 4,
                  }}>{unit}</div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 10, padding: '12px 16px',
              marginBottom: 16,
            }}>
              <div style={{
                fontSize: 10, color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em', marginBottom: 10,
              }}>REARRANGEMENTS</div>
              {[
                { eq: 'v = f × λ', desc: 'find wave speed' },
                { eq: 'λ = v ÷ f', desc: 'find wavelength' },
                { eq: 'f = v ÷ λ', desc: 'find frequency'  },
              ].map(({ eq, desc }) => (
                <div key={eq} style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', marginBottom: 8,
                }}>
                  <span style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: 14, fontWeight: 700, color: '#fff',
                  }}>{eq}</span>
                  <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>{desc}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setDrawerOpen(false)}
              style={{
                width: '100%', padding: 13,
                background: 'rgba(56,189,248,0.15)',
                border: '1px solid rgba(56,189,248,0.3)',
                borderRadius: 12, color: '#38bdf8',
                fontSize: 14, fontWeight: 700,
                cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif',
                letterSpacing: '0.08em',
              }}
            >GOT IT ✓</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Legend