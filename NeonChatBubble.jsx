import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Loader2 } from 'lucide-react'
import NeonAvatar from './NeonAvatar.jsx'

export default function NeonChatBubble({
  role = 'assistant',
  senderName,
  content = '',
  loading = false,
  markdown = true,
  personaSrc = '/neon-ai-persona.png',
  personaAlt = 'Neon AI persona',
  actions = null,
  className = '',
}) {
  const isUser = role === 'user'

  return (
    <div
      className={`neon-chat-row neon-chat-row--${isUser ? 'user' : 'assistant'}${className ? ` ${className}` : ''}`}
    >
      {!isUser && (
        <NeonAvatar kind="persona" personaSrc={personaSrc} personaAlt={personaAlt} />
      )}
      <div className="neon-chat-bubble-wrap">
        {senderName && <div className="neon-chat-bubble-name">{senderName}</div>}
        <div className={`neon-chat-bubble${isUser ? '' : ' neon-chat-bubble--assistant'}`}>
          {isUser ? (
            content
          ) : loading && !content ? (
            <Loader2 size={18} className="neon-spin" aria-label="Loading" />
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
