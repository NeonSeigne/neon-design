import { useEffect, useState } from 'react'
import { NEON_TOKENS_BY_THEME } from '../final/neon-tokens.js'
import { useNeonTheme } from '../final/useNeonTheme.js'
import NeonChatBubble from '../final/components/NeonChatBubble.jsx'

const ASSISTANT_SAMPLE = `**Neon.ai** helps businesses deploy private AI companions.

- BrainForge custom LLMs
- Voice assistants with STT/TTS
- On-premises deployments`

export default function ChatBubbleDocSection() {
  const { resolvedTheme } = useNeonTheme()
  const tokens = NEON_TOKENS_BY_THEME[resolvedTheme]

  const [agentColor, setAgentColor] = useState(tokens.chatBubbleAgent)
  const [userColor, setUserColor] = useState(tokens.chatBubbleUser)

  useEffect(() => {
    setAgentColor(tokens.chatBubbleAgent)
    setUserColor(tokens.chatBubbleUser)
  }, [resolvedTheme, tokens.chatBubbleAgent, tokens.chatBubbleUser])

  return (
    <section className="neon-showcase__section scroll-mt-8" id="chat-bubble">
      <div className="neon-section-head">
        <h2>NeonChatBubble</h2>
        <p>
          Agent and user message rows with markdown support, loading dots, and optional bubble
          colors via props.
        </p>
      </div>

      <div className="neon-panel">
        <div className="neon-chat-color-controls">
          <div className="neon-chat-color-control">
            <label htmlFor="agent-bubble-color">Agent bubble</label>
            <div className="neon-chat-color-control-row">
              <input
                id="agent-bubble-color"
                type="color"
                value={agentColor}
                onChange={(e) => setAgentColor(e.target.value)}
                aria-label="Agent bubble color"
              />
              <button
                type="button"
                className="neon-chat-color-reset"
                onClick={() => setAgentColor(tokens.chatBubbleAgent)}
              >
                Reset
              </button>
            </div>
          </div>
          <div className="neon-chat-color-control">
            <label htmlFor="user-bubble-color">User bubble</label>
            <div className="neon-chat-color-control-row">
              <input
                id="user-bubble-color"
                type="color"
                value={userColor}
                onChange={(e) => setUserColor(e.target.value)}
                aria-label="User bubble color"
              />
              <button
                type="button"
                className="neon-chat-color-reset"
                onClick={() => setUserColor(tokens.chatBubbleUser)}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="neon-showcase__stack">
          <NeonChatBubble
            side="Agent"
            senderName="Neon.ai"
            content={ASSISTANT_SAMPLE}
            bubbleColor={agentColor}
          />
          <NeonChatBubble
            side="User"
            senderName="You"
            content="What makes Neon.ai different from generic chatbots?"
            markdown={false}
            bubbleColor={userColor}
          />
          <NeonChatBubble
            side="Agent"
            senderName="Neon.ai"
            content=""
            loading
            bubbleColor={agentColor}
          />
        </div>
      </div>
    </section>
  )
}
