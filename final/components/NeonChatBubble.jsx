import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import NeonAvatar from './NeonAvatar.jsx'

function parseHexColor(color) {
  if (!color?.startsWith('#')) return null

  const hex = color.slice(1)
  const normalized =
    hex.length === 3
      ? hex
          .split('')
          .map((char) => char + char)
          .join('')
      : hex

  if (normalized.length !== 6) return null

  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  }
}

function relativeLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map((value) => {
    const channel = value / 255
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function contrastTextForBackground(backgroundColor) {
  const rgb = parseHexColor(backgroundColor)
  if (!rgb) return '#FFFFFF'

  return relativeLuminance(rgb) > 0.5 ? '#000000' : '#FFFFFF'
}

function LoadingDots() {
  return (
    <span className="neon-chat-loading" aria-label="Loading">
      <span aria-hidden>.</span>
      <span aria-hidden>.</span>
      <span aria-hidden>.</span>
    </span>
  )
}

export default function NeonChatBubble({
  side = 'Agent',
  senderName,
  content = '',
  loading = false,
  markdown = true,
  bubbleColor,
  textColor,
  personaSrc = '/neon-ai-persona.png',
  personaAlt = 'Neon AI persona',
  actions = null,
  className = '',
}) {
  const isUser = side === 'User'

  const resolvedTextColor =
    textColor ?? (bubbleColor ? contrastTextForBackground(bubbleColor) : undefined)

  const bubbleStyle = {
    ...(bubbleColor && {
      '--neon-chat-bubble-bg': bubbleColor,
      backgroundColor: bubbleColor,
    }),
    ...(resolvedTextColor && {
      '--neon-chat-bubble-text': resolvedTextColor,
      color: resolvedTextColor,
    }),
  }

  const rowModifier = isUser ? 'user' : 'agent'

  return (
    <div
      className={`neon-chat-row neon-chat-row--${rowModifier}${className ? ` ${className}` : ''}`}
    >
      {!isUser && (
        <NeonAvatar kind="persona" personaSrc={personaSrc} personaAlt={personaAlt} />
      )}
      <div className="neon-chat-bubble-wrap">
        {senderName && <div className="neon-chat-bubble-name">{senderName}</div>}
        <div
          className={`neon-chat-bubble neon-chat-bubble--${rowModifier}`}
          style={Object.keys(bubbleStyle).length > 0 ? bubbleStyle : undefined}
        >
          {isUser ? (
            content
          ) : loading && !content ? (
            <LoadingDots />
          ) : markdown ? (
            <div className="neon-chat-bubble-md">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
            </div>
          ) : (
            content
          )}
        </div>
        {!isUser && actions}
      </div>
      {isUser && <NeonAvatar kind="user" />}
    </div>
  )
}
