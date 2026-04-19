function MeasurementOverlay({ measurement }) {
  const lambdaMeasured = measurement.waves > 0
    ? (measurement.distM / measurement.waves).toFixed(2)
    : '—'

  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'rgba(7,21,32,0.93)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '16px 20px',
      backdropFilter: 'blur(2px)',
      fontFamily: 'sans-serif',
    }}>
      <div style={{
        background: 'rgba(255,215,0,0.1)',
        border: '1.5px solid #FFD700',
        borderRadius: 12, padding: '14px 20px',
        width: '100%', maxWidth: 340, textAlign: 'center',
      }}>
        <div style={{
          fontSize: 13, color: '#FFD700',
          fontWeight: 700, marginBottom: 8,
          letterSpacing: '0.05em',
        }}>
          📏 YOUR MEASUREMENT
        </div>
        <div style={{
          fontSize: 15, color: '#fff',
          lineHeight: 1.9, fontFamily: 'monospace',
        }}>
          Distance: <strong>{measurement.distM} m</strong><br />
          Waves counted: <strong>{measurement.waves}</strong><br />
          <span style={{ color: '#FFD700' }}>λ ≈ {lambdaMeasured} m</span>
        </div>
        <div style={{
          fontSize: 11, color: 'rgba(255,255,255,0.4)',
          marginTop: 8,
        }}>
          Drag again to re-measure, or answer below 👇
        </div>
      </div>
    </div>
  )
}

export default MeasurementOverlay