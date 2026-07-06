import '../neon-material.register.js'

export default function ContextMeter({ value = 0.42, label = 'Context' }) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100)

  return (
    <div
      className="neon-context-meter"
      role="group"
      aria-label={`${label} usage ${percent} percent`}
    >
      <div className="neon-context-meter__head">
        <span className="neon-context-meter__label">{label}</span>
        <span className="neon-context-meter__value">{percent}%</span>
      </div>
      <md-linear-progress value={value} aria-hidden="true" />
    </div>
  )
}
