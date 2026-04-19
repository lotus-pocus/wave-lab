import { useState, useEffect } from 'react'

function generateQuestion(level) {
  const freqs  = [2, 3, 4, 5, 6, 8, 10]
  const speeds = [4, 6, 8, 10, 12, 16]
  const f      = freqs[Math.floor(Math.random()  * freqs.length)]
  const v      = speeds[Math.floor(Math.random() * speeds.length)]
  const lambda = parseFloat((v / f).toFixed(2))

  const types = level === 1 ? ['lambda']
              : level === 2 ? ['lambda', 'speed']
              : ['lambda', 'speed', 'freq']
  const type  = types[Math.floor(Math.random() * types.length)]

  if (type === 'lambda') return {
    type, answer: lambda, unit: 'm', emoji: '📏',
    question: `Frequency = ${f} Hz, wave speed = ${v} m/s. Find the wavelength λ.`,
    worked: [
      'λ = v ÷ f',
      `λ = ${v} ÷ ${f}`,
      `λ = ${lambda} m  ✓`,
    ]
  }
  if (type === 'speed') return {
    type, answer: v, unit: 'm/s', emoji: '💨',
    question: `Frequency = ${f} Hz, wavelength λ = ${lambda} m. Find the wave speed v.`,
    worked: [
      'v = f × λ',
      `v = ${f} × ${lambda}`,
      `v = ${v} m/s  ✓`,
    ]
  }
  return {
    type, answer: f, unit: 'Hz', emoji: '〰️',
    question: `Wave speed = ${v} m/s, wavelength λ = ${lambda} m. Find the frequency f.`,
    worked: [
      'f = v ÷ λ',
      `f = ${v} ÷ ${lambda}`,
      `f = ${f} Hz  ✓`,
    ]
  }
}

function QuestionPanel({ currentLevel, onCorrect, onWrong, streak, measurement, feedback }) {
  const [question, setQuestion] = useState(() => generateQuestion(currentLevel))
  const [userAnswer, setUserAnswer] = useState('')
  const [hint, setHint]             = useState(false)

  useEffect(() => { newQuestion() }, [currentLevel])

  // Reset input when feedback clears (next question)
  useEffect(() => {
    if (!feedback) {
      newQuestion()
    }
  }, [feedback])

  function newQuestion() {
    setQuestion(generateQuestion(currentLevel))
    setUserAnswer('')
    setHint(false)
  }

  function checkAnswer() {
    if (!userAnswer) return
    const parsed    = parseFloat(userAnswer)
    const isCorrect = Math.abs(parsed - question.answer) / question.answer < 0.02
    if (isCorrect) {
      onCorrect(question.worked)
    } else {
      onWrong(question.worked)
    }
  }

  function handleKeyDown(e) { if (e.key === 'Enter') checkAnswer() }

  // Don't show panel if an overlay is active
  if (feedback) return null

  return (
    <div style={{
      background: '#f8f9fa',
      border: '1.5px solid #dee2e6',
      borderRadius: 12,
      padding: '14px 16px',
      fontFamily: 'sans-serif',
    }}>

      {/* 📏 Measurement reading */}
      {measurement && (
        <div style={{
          background: '#071520',
          border: '1px solid #1c3a5e',
          borderRadius: 8,
          padding: '8px 12px',
          marginBottom: 10,
          fontSize: 13,
          color: '#74c0fc',
          fontFamily: 'monospace',
        }}>
          📏 λ ≈ <strong>
            {measurement.waves > 0
              ? (measurement.distM / measurement.waves).toFixed(2)
              : '—'} m
          </strong>
          <span style={{ color: '#555', marginLeft: 8, fontSize: 11 }}>from your measurement</span>
        </div>
      )}

      {/* 🔥 Streak */}
      {streak >= 3 && (
        <div style={{ fontSize: 12, fontWeight: 600, color: '#e67700', marginBottom: 8 }}>
          🔥 {streak} streak! +20 XP bonus!
        </div>
      )}

      {/* Question */}
      <div style={{ fontSize: 14, marginBottom: 12, lineHeight: 1.5, color: '#1a1a1a' }}>
        <strong>{question.emoji} {question.question}</strong>
      </div>

      {/* Answer row */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 10 }}>
        <input
          type="number"
          inputMode="decimal"
          value={userAnswer}
          onChange={e => setUserAnswer(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={`Answer in ${question.unit}...`}
          style={{
            flex: 1, padding: '10px 12px',
            fontSize: 16, borderRadius: 8,
            border: '1.5px solid #ced4da',
            outline: 'none', fontFamily: 'sans-serif',
          }}
        />
        <span style={{ fontSize: 13, color: '#666', minWidth: 32 }}>{question.unit}</span>
        <button
          onClick={checkAnswer}
          disabled={!userAnswer}
          style={{
            padding: '10px 16px',
            background: userAnswer ? '#1c7ed6' : '#adb5bd',
            color: '#fff', border: 'none',
            borderRadius: 8, fontSize: 14,
            fontWeight: 700, cursor: userAnswer ? 'pointer' : 'not-allowed',
            fontFamily: 'sans-serif', whiteSpace: 'nowrap',
          }}
        >
          Check ✓
        </button>
      </div>

      {/* Hint */}
      {!hint && (
        <button
          onClick={() => setHint(true)}
          style={{
            background: 'none', border: 'none',
            color: '#aaa', fontSize: 12,
            cursor: 'pointer', padding: 0,
            fontFamily: 'sans-serif',
          }}
        >
          💡 Show hint
        </button>
      )}
      {hint && (
        <div style={{
          fontSize: 13, color: '#495057',
          background: '#fff9db',
          border: '1px solid #ffe066',
          borderRadius: 8, padding: '8px 12px',
        }}>
          💡 <strong>v = f × λ</strong> — rearrange for what you need, then substitute! 🔢
        </div>
      )}

    </div>
  )
}

export default QuestionPanel