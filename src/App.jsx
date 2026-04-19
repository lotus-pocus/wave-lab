import { useState } from 'react'
import WaveCanvas from './components/WaveCanvas'
import GameHUD from './components/GameHUD'
import Tutorial from './components/Tutorial'
import Legend from './components/Legend'
import TitleScreen from './components/TitleScreen'

const LEVELS = [
  { id: 1, name: 'Plane Waves',  emoji: '🔵', sourceMode: 'plane', unlocked: true  },
  { id: 2, name: 'Point Source', emoji: '🟢', sourceMode: 'point', unlocked: false },
  { id: 3, name: 'Two Sources',  emoji: '🟡', sourceMode: 'two',   unlocked: false },
  { id: 4, name: 'Expert Mode',  emoji: '🔴', sourceMode: 'plane', unlocked: false },
]

const XP_THRESHOLDS = [0, 100, 250, 450]

function generateQuestion(level) {
  const freqs  = [2, 3, 4, 5, 6, 8, 10]
  const speeds = [4, 6, 8, 10, 12, 16]
  const f      = freqs[Math.floor(Math.random()  * freqs.length)]
  const v      = speeds[Math.floor(Math.random() * speeds.length)]
  const lambda = parseFloat((v / f).toFixed(2))
  const types  = level === 1 ? ['lambda'] : level === 2 ? ['lambda','speed'] : ['lambda','speed','freq']
  const type   = types[Math.floor(Math.random() * types.length)]

  if (type === 'lambda') return {
    type, answer: lambda, unit: 'm', emoji: '📏',
    question: `Frequency = ${f} Hz, wave speed = ${v} m/s. Find the wavelength λ.`,
    worked: ['λ = v ÷ f', `λ = ${v} ÷ ${f}`, `λ = ${lambda} m  ✓`]
  }
  if (type === 'speed') return {
    type, answer: v, unit: 'm/s', emoji: '💨',
    question: `Frequency = ${f} Hz, wavelength λ = ${lambda} m. Find the wave speed v.`,
    worked: ['v = f × λ', `v = ${f} × ${lambda}`, `v = ${v} m/s  ✓`]
  }
  return {
    type, answer: f, unit: 'Hz', emoji: '〰️',
    question: `Wave speed = ${v} m/s, wavelength λ = ${lambda} m. Find the frequency f.`,
    worked: ['f = v ÷ λ', `f = ${v} ÷ ${lambda}`, `f = ${f} Hz  ✓`]
  }
}

function App() {
  const [screen, setScreen]                 = useState('title')  // 'title' | 'tutorial' | 'game'
  const [xp, setXp]                         = useState(0)
  const [currentLevel, setCurrentLevel]     = useState(1)
  const [score, setScore]                   = useState(0)
  const [streak, setStreak]                 = useState(0)
  const [unlockedLevels, setUnlockedLevels] = useState([1])
  const [activeMode, setActiveMode]         = useState('plane')
  const [feedback, setFeedback]             = useState(null)
  const [measurement, setMeasurement]       = useState(null)
  const [workedSolution, setWorkedSolution] = useState(null)
  const [question, setQuestion]             = useState(() => generateQuestion(1))

  const levelIndex = currentLevel - 1
  const xpForThis  = XP_THRESHOLDS[levelIndex]
  const xpForNext  = XP_THRESHOLDS[levelIndex + 1] ?? xpForThis + 200
  const xpProgress = Math.min(((xp - xpForThis) / (xpForNext - xpForThis)) * 100, 100)

  function handleAnswer(result, worked) {
    if (result === 'correct') {
      const newStreak = streak + 1
      const bonus     = newStreak >= 3 ? 20 : 0
      const gained    = 30 + bonus
      const newXp     = xp + gained
      setStreak(newStreak)
      setXp(newXp)
      setScore(s => s + gained)
      setWorkedSolution(worked)
      setFeedback('correct')
      const nextLevel = currentLevel + 1
      if (nextLevel <= LEVELS.length && newXp >= XP_THRESHOLDS[nextLevel - 1]) {
        setUnlockedLevels(prev => [...new Set([...prev, nextLevel])])
      }
    } else {
      setStreak(0)
      setWorkedSolution(worked)
      setFeedback('wrong')
    }
  }

  function handleNext() {
    setFeedback(null)
    setMeasurement(null)
    setWorkedSolution(null)
    setQuestion(generateQuestion(currentLevel))
  }

  if (screen === 'title') {
    return <TitleScreen onStart={() => setScreen('tutorial')} />
  }

  if (screen === 'tutorial') {
    return <Tutorial onComplete={() => setScreen('game')} />
  }

  return (
    <div style={{
      maxWidth: 480,
      margin: '0 auto',
      padding: '10px 12px',
      height: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      boxSizing: 'border-box',
      overflow: 'hidden',
      background: '#080c14',
    }}>

      <GameHUD
        score={score}
        xp={xp}
        currentLevel={currentLevel}
        xpProgress={xpProgress}
        streak={streak}
        levels={LEVELS}
        unlockedLevels={unlockedLevels}
        activeMode={activeMode}
        onSelectLevel={lvl => {
          setCurrentLevel(lvl.id)
          setActiveMode(lvl.sourceMode)
          setFeedback(null)
          setMeasurement(null)
          setWorkedSolution(null)
          setQuestion(generateQuestion(lvl.id))
        }}
      />

      <WaveCanvas
        sourceMode={activeMode}
        currentLevel={currentLevel}
        feedback={feedback}
        measurement={measurement}
        workedSolution={workedSolution}
        question={question}
        streak={streak}
        onMeasure={setMeasurement}
        onNext={handleNext}
        onAnswer={handleAnswer}
      />

      <Legend />

    </div>
  )
}

export default App