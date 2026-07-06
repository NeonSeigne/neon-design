import { X } from 'lucide-react'

export default function NeonHeader({
  show = true,
  onReset,
  resetLabel = 'Back to start',
  center = null,
  actions = null,
  className = '',
}) {
  if (!show) return null

  return (
    <header className={`neon-header${className ? ` ${className}` : ''}`}>
      {onReset ? (
        <button
          type="button"
          className="neon-header__reset"
          onClick={onReset}
          data-tip={resetLabel}
          aria-label={resetLabel}
        >
          <X size={18} strokeWidth={3} aria-hidden />
        </button>
      ) : (
        <div className="neon-header__grow" aria-hidden />
      )}
      {center ? <div className="neon-header__center">{center}</div> : <div className="neon-header__grow" aria-hidden />}
      {actions ? <div className="neon-header__actions">{actions}</div> : <div className="neon-header__grow" aria-hidden />}
    </header>
  )
}
