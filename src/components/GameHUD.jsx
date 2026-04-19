function GameHUD({ score, xp, currentLevel, xpProgress, streak, levels, unlockedLevels, activeMode, onSelectLevel }) {
  return (
    <div style={{ flexShrink: 0 }}>

      {/* Top row */}
      <div style={{
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', marginBottom: 8,
      }}>
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 16, fontWeight: 900,
          letterSpacing: '0.08em',
          background: 'linear-gradient(135deg, #fff 0%, #7dd3fc 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          WAVE LAB
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {streak >= 3 && (
            <span style={{
              fontSize: 12, fontWeight: 700,
              background: 'linear-gradient(135deg, #f97316, #fb923c)',
              color: '#fff',
              padding: '2px 10px', borderRadius: 20,
              boxShadow: '0 0 10px rgba(249,115,22,0.4)',
            }}>
              🔥 {streak}×
            </span>
          )}
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: '0.08em' }}>SCORE</div>
            <div style={{
              fontSize: 18, fontWeight: 700,
              fontFamily: 'Orbitron, sans-serif',
              color: '#7dd3fc',
            }}>{score}</div>
          </div>
        </div>
      </div>

      {/* XP bar */}
      <div style={{ marginBottom: 8 }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontSize: 10, color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.06em', marginBottom: 4,
        }}>
          <span>LEVEL {currentLevel} · {xp} XP</span>
          <span>{Math.round(xpProgress)}% TO NEXT</span>
        </div>
        <div style={{
          height: 4, borderRadius: 4,
          background: 'rgba(255,255,255,0.08)',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${xpProgress}%`,
            background: 'linear-gradient(90deg, #0ea5e9, #38bdf8, #7dd3fc)',
            borderRadius: 4,
            transition: 'width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
            boxShadow: '0 0 8px rgba(56,189,248,0.6)',
          }}/>
        </div>
      </div>

      {/* Level pills */}
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {levels.map(lvl => {
          const isUnlocked = unlockedLevels.includes(lvl.id)
          const isActive   = lvl.id === currentLevel
          return (
            <button
              key={lvl.id}
              onClick={() => isUnlocked && onSelectLevel(lvl)}
              style={{
                padding: '4px 10px',
                borderRadius: 20,
                border: isActive
                  ? '1px solid rgba(56,189,248,0.8)'
                  : '1px solid rgba(255,255,255,0.1)',
                background: isActive
                  ? 'rgba(56,189,248,0.15)'
                  : 'rgba(255,255,255,0.04)',
                color: isActive ? '#38bdf8' : isUnlocked ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)',
                fontSize: 11,
                fontWeight: isActive ? 700 : 400,
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                letterSpacing: '0.03em',
                boxShadow: isActive ? '0 0 12px rgba(56,189,248,0.2)' : 'none',
                transition: 'all 0.2s',
              }}
            >
              {isUnlocked ? lvl.emoji : '🔒'} {lvl.name}
            </button>
          )
        })}
      </div>

    </div>
  )
}

export default GameHUD