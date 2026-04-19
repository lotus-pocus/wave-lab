import { useState } from 'react'

const BUTTONS = [
  ['C', '⌫', '÷', '×'],
  ['7', '8', '9', '-'],
  ['4', '5', '6', '+'],
  ['1', '2', '3', '='],
  ['.', '0', '', ''],
]

function btnStyle(val) {
  if (val === '=')  return { bg: 'linear-gradient(135deg, #0ea5e9, #38bdf8)', color: '#fff', shadow: '0 0 10px rgba(56,189,248,0.4)' }
  if (val === 'C')  return { bg: 'rgba(248,113,113,0.2)',  color: '#f87171', shadow: 'none' }
  if (val === '⌫')  return { bg: 'rgba(253,230,138,0.12)', color: '#fde68a', shadow: 'none' }
  if (['÷','×','+','-'].includes(val)) return { bg: 'rgba(56,189,248,0.12)', color: '#38bdf8', shadow: 'none' }
  return { bg: 'rgba(255,255,255,0.07)', color: '#f1f5f9', shadow: 'none' }
}

function Calculator({ onResult }) {
  const [display,    setDisplay]    = useState('0')
  const [expression, setExpression] = useState('')
  const [justEvaled, setJustEvaled] = useState(false)

  function press(val) {
    if (val === 'C') {
      setDisplay('0')
      setExpression('')
      setJustEvaled(false)
      return
    }

    if (val === '⌫') {
      if (justEvaled) {
        setDisplay('0'); setExpression(''); setJustEvaled(false)
        return
      }
      const next = display.length > 1 ? display.slice(0, -1) : '0'
      setDisplay(next)
      setExpression(prev => prev.slice(0, -1))
      return
    }

    if (val === '=') {
      try {
        const expr   = expression.replace(/×/g, '*').replace(/÷/g, '/')
        // eslint-disable-next-line no-eval
        const result = parseFloat(eval(expr).toFixed(4))
        setDisplay(String(result))
        setExpression(String(result))
        setJustEvaled(true)
        // 🪄 Push result up to QuestionOverlay → auto-fills answer input
        onResult(String(result))
      } catch {
        setDisplay('Error')
        setExpression('')
      }
      return
    }

    const isOperator = ['÷', '×', '+', '-'].includes(val)

    if (justEvaled && !isOperator) {
      setDisplay(val); setExpression(val); setJustEvaled(false)
      return
    }

    setJustEvaled(false)

    if (isOperator) {
      setDisplay(val)
      setExpression(prev => prev + val)
    } else {
      const newDisplay = display === '0' ? val : display + val
      setDisplay(newDisplay)
      setExpression(prev => {
        const parts = prev.split(/([÷×+\-])/)
        parts[parts.length - 1] = newDisplay
        return parts.join('')
      })
    }
  }

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(0,0,0,0.3)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 12,
      padding: 10,
      minHeight: 0,
    }}>

      {/* Expression */}
      <div style={{
        fontSize: 11,
        fontFamily: 'Orbitron, sans-serif',
        color: 'rgba(255,255,255,0.3)',
        textAlign: 'right',
        minHeight: 16, marginBottom: 2,
        paddingRight: 4, letterSpacing: 1,
      }}>
        {expression || ' '}
      </div>

      {/* Main display */}
      <div style={{
        fontSize: display.length > 8 ? 16 : 20,
        fontWeight: 700,
        fontFamily: 'Orbitron, sans-serif',
        color: '#fff',
        textAlign: 'right',
        paddingRight: 4, marginBottom: 10,
        filter: 'drop-shadow(0 0 6px rgba(56,189,248,0.3))',
      }}>
        {display}
      </div>

      {/* Button grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 4, flex: 1,
      }}>
        {BUTTONS.flat().map((val, i) => {
          if (val === '') return <div key={i} />
          const { bg, color, shadow } = btnStyle(val)
          return (
            <button
              key={i}
              onClick={() => press(val)}
              style={{
                background: bg, color,
                border: 'none', borderRadius: 8,
                fontSize: val === '=' ? 20 : 18,
                fontWeight: val === '=' ? 700 : 500,
                fontFamily: val === '=' ? 'Orbitron, sans-serif' : 'Inter, sans-serif',
                cursor: 'pointer',
                boxShadow: shadow,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'transform 0.1s',
                minHeight: 0, padding: 0,
              }}
              onMouseDown={e  => e.currentTarget.style.transform = 'scale(0.92)'}
              onMouseUp={e    => e.currentTarget.style.transform = 'scale(1)'}
              onTouchStart={e => e.currentTarget.style.transform = 'scale(0.92)'}
              onTouchEnd={e   => e.currentTarget.style.transform = 'scale(1)'}
            >
              {val}
            </button>
          )
        })}
      </div>

    </div>
  )
}

export default Calculator