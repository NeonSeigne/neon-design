import { User } from 'lucide-react'

export default function NeonAvatar({
  kind = 'persona',
  size = 'md',
  personaSrc = '/neon-ai-persona.png',
  personaAlt = 'Neon AI persona',
  className = '',
}) {
  if (kind === 'user') {
    return (
      <div
        className={`neon-avatar neon-avatar--${size} neon-avatar--user${className ? ` ${className}` : ''}`}
        role="img"
        aria-label="You"
      >
        <User size={size === 'sm' ? 14 : 20} aria-hidden />
      </div>
    )
  }

  return (
    <div
      className={`neon-avatar neon-avatar--${size} neon-avatar--persona${className ? ` ${className}` : ''}`}
      role="img"
      aria-label={personaAlt}
    >
      <img src={personaSrc} alt="" className="neon-avatar__img" />
    </div>
  )
}
