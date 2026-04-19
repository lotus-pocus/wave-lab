function ResultOverlay({ correct, workedSolution, onNext }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: correct ? 'rgba(5,46,22,0.97)' : 'rgba(69,10,10,0.97)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '20px 20px',
      backdropFilter: 'blur(4px)',
      fontFamily: 'Inter, sans-serif',
      overflowY: 'auto',
    }}>

      {/* Emoji + title */}
      <div style={{ fontSize: 38, marginBottom: 6 }}>
        {correct ? '🎉' : '❌'}
      </div>
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        fontSize: 20, fontWeight: 900,
        letterSpacing: '0.05em',
        color: correct ? '#4ade80' : '#f87171',
        marginBottom: 16,
        filter: `drop-shadow(0 0 10px ${correct ? 'rgba(74,222,128,0.5)' : 'rgba(248,113,113,0.5)'})`,
      }}>
        {correct ? 'BRILLIANT!' : 'NOT QUITE!'}
      </div>

      {/* Main card */}
      {workedSolution && (
        <div style={{
          background: 'rgba(0,0,0,0.45)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: 16,
          padding: '16px 18px',
          marginBottom: 16,
          width: '100%', maxWidth: 340,
        }}>

          {/* 📖 Symbol legend — so students know what each letter means */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 6,
            marginBottom: 14,
            paddingBottom: 14,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}>
            {[
              { sym: 'v',  desc: 'wave speed',  unit: 'm/s', color: '#7dd3fc' },
              { sym: 'f',  desc: 'frequency',   unit: 'Hz',  color: '#86efac' },
              { sym: 'λ',  desc: 'wavelength',  unit: 'm',   color: '#fde68a' },
            ].map(({ sym, desc, unit, color }) => (
              <div key={sym} style={{
                background: `${color}10`,
                border: `1px solid ${color}30`,
                borderRadius: 8,
                padding: '6px 4px',
                textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: 18, fontWeight: 700,
                  color,
                  filter: `drop-shadow(0 0 4px ${color}88)`,
                  lineHeight: 1,
                  marginBottom: 3,
                }}>{sym}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginBottom: 1 }}>{desc}</div>
                <div style={{
                  fontSize: 9,
                  color,
                  background: `${color}18`,
                  borderRadius: 3,
                  padding: '1px 4px',
                  display: 'inline-block',
                }}>{unit}</div>
              </div>
            ))}
          </div>

          {/* 📝 Section label */}
          <div style={{
            fontSize: 10,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.12em',
            marginBottom: 10,
            fontFamily: 'Orbitron, sans-serif',
          }}>
            WORKED SOLUTION
          </div>

          {/* The three working lines — big and clear */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {workedSolution.map((line, i) => {
              const isAnswer = i === workedSolution.length - 1
              const isFirst  = i === 0
              return (
                <div
                  key={i}
                  style={{
                    fontFamily: 'Orbitron, sans-serif',
                    fontSize: isAnswer ? 20 : isFirst ? 15 : 17,
                    fontWeight: isAnswer ? 900 : isFirst ? 400 : 600,
                    color: isAnswer
                      ? correct ? '#4ade80' : '#f87171'
                      : isFirst
                        ? 'rgba(255,255,255,0.45)'  // formula line — dimmed
                        : '#fff',
                    lineHeight: isAnswer ? 1.6 : 1.5,
                    paddingLeft: isFirst ? 0 : 8,
                    borderLeft: !isFirst && !isAnswer
                      ? '2px solid rgba(255,255,255,0.15)'
                      : 'none',
                    filter: isAnswer
                      ? `drop-shadow(0 0 8px ${correct ? 'rgba(74,222,128,0.5)' : 'rgba(248,113,113,0.5)'})`
                      : 'none',
                    background: isAnswer ? `${correct ? 'rgba(74,222,128,0.08)' : 'rgba(248,113,113,0.08)'}` : 'transparent',
                    borderRadius: isAnswer ? 8 : 0,
                    padding: isAnswer ? '6px 10px' : (isFirst ? 0 : '2px 8px'),
                    marginTop: isAnswer ? 6 : 0,
                  }}
                >
                  {line}
                </div>
              )
            })}
          </div>

          {/* 💡 Plain English explanation of the rearrangement */}
          <div style={{
            marginTop: 12,
            padding: '8px 10px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: 8,
            fontSize: 12,
            color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.5,
          }}>
            💡 Start with <strong style={{ color: 'rgba(255,255,255,0.7)' }}>v = f × λ</strong> then rearrange to get the unknown on its own before substituting the numbers.
          </div>

        </div>
      )}

      <button
        onClick={onNext}
        style={{
          padding: '13px 36px',
          background: correct
            ? 'linear-gradient(135deg, #16a34a, #4ade80)'
            : 'linear-gradient(135deg, #dc2626, #f87171)',
          color: '#fff',
          border: 'none', borderRadius: 50,
          fontSize: 14, fontWeight: 700,
          cursor: 'pointer',
          fontFamily: 'Orbitron, sans-serif',
          letterSpacing: '0.08em',
          boxShadow: correct
            ? '0 0 20px rgba(74,222,128,0.4)'
            : '0 0 20px rgba(248,113,113,0.4)',
          flexShrink: 0,
        }}
      >
        {correct ? 'NEXT →' : 'TRY AGAIN →'}
      </button>

    </div>
  )
}

export default ResultOverlay