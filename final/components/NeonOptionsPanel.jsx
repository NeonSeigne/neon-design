import { Settings } from 'lucide-react'

export function NeonOptionsSection({ title, children }) {
  return (
    <div className="neon-options-section">
      {title && <h4 className="neon-options-section-title">{title}</h4>}
      {children}
    </div>
  )
}

export function NeonOptionsCheckbox({ label, checked, onChange, disabled = false }) {
  return (
    <label className="neon-options-checkbox">
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
      <span>{label}</span>
    </label>
  )
}

export function NeonSpeedOptions({ value, options, onChange }) {
  return (
    <div className="neon-speed-options">
      {options.map((speed) => (
        <button
          key={speed}
          type="button"
          className={`neon-speed-option${value === speed ? ' neon-speed-option--active' : ''}`}
          onClick={() => onChange?.(speed)}
        >
          {speed}x
        </button>
      ))}
    </div>
  )
}

export default function NeonOptionsPanel({ open, children, className = '', 'aria-label': ariaLabel = 'Options' }) {
  if (!open) return null
  return (
    <div
      className={`neon-options-panel${className ? ` ${className}` : ''}`}
      role="dialog"
      aria-label={ariaLabel}
    >
      {children}
    </div>
  )
}

export function NeonOptionsTrigger({
  open,
  onToggle,
  disabled = false,
  panel,
  triggerLabel = 'Options',
  className = '',
}) {
  return (
    <div className={`neon-options-wrap${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="neon-composer-icon-btn"
        onClick={onToggle}
        disabled={disabled}
        aria-expanded={open}
        data-tip={triggerLabel}
        aria-label={triggerLabel}
      >
        <Settings size={18} aria-hidden />
      </button>
      {panel}
    </div>
  )
}
