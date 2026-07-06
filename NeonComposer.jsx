import { useEffect, useRef } from 'react'
import { ArrowUp, Loader2, Mic } from 'lucide-react'

export default function NeonComposer({
  value,
  onChange,
  onSend,
  onKeyDown,
  placeholder = 'Type something here …',
  disabled = false,
  streaming = false,
  sendDisabled = false,
  micListening = false,
  micTranscribing = false,
  onToggleMic,
  showMic = true,
  settings = null,
  toolbar = null,
  className = '',
}) {
  const textareaRef = useRef(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`
  }, [value])

  const handleSend = () => {
    if (onSend) onSend(value)
  }

  const handleKeyDown = (e) => {
    if (onKeyDown) {
      onKeyDown(e)
      return
    }
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const inputDisabled = disabled || streaming || micTranscribing

  return (
    <div className={`neon-composer-row${className ? ` ${className}` : ''}`}>
      <div className={`neon-composer-pill${micListening ? ' neon-composer-pill--listening' : ''}`}>
        <textarea
          ref={textareaRef}
          className="neon-composer-input"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={inputDisabled}
          rows={1}
          aria-label="Message input"
        />
        {showMic && onToggleMic && (
          <button
            type="button"
            className="neon-composer-icon-btn"
            onClick={onToggleMic}
            disabled={inputDisabled}
            data-tip={
              micListening ? 'Stop recording' : micTranscribing ? 'Transcribing…' : 'Speak your message'
            }
            aria-label={micListening ? 'Stop recording' : 'Speak your message'}
          >
            {micTranscribing ? (
              <Loader2 size={18} className="neon-spin" aria-hidden />
            ) : (
              <Mic size={18} aria-hidden />
            )}
          </button>
        )}
        {settings}
        <button
          type="button"
          className="neon-composer-send"
          onClick={handleSend}
          disabled={streaming || sendDisabled || !value?.trim() || disabled}
          aria-label="Send message"
        >
          {streaming ? (
            <Loader2 size={18} className="neon-spin" aria-hidden />
          ) : (
            <ArrowUp size={18} aria-hidden />
          )}
        </button>
      </div>
      {toolbar && <div className="neon-composer-toolbar">{toolbar}</div>}
    </div>
  )
}
