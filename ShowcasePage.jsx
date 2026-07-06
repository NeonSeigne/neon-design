import { useRef, useState } from 'react'
import { Square } from 'lucide-react'
import {
  CursorRulesPreviewBar,
  CursorRulesAdoptionCallout,
  useCursorRulesPreview,
} from './CursorRulesPreview.jsx'
import NeonAvatar from './NeonAvatar.jsx'
import NeonButton from './NeonButton.jsx'
import NeonChatBubble from './NeonChatBubble.jsx'
import NeonComposer from './NeonComposer.jsx'
import NeonFooter from './NeonFooter.jsx'
import NeonHeader from './NeonHeader.jsx'
import NeonOptionsPanel, {
  NeonOptionsCheckbox,
  NeonOptionsSection,
  NeonOptionsTrigger,
  NeonSpeedOptions,
} from './NeonOptionsPanel.jsx'
import './neon-design.css'
import './showcase.css'

const SECTIONS = [
  { id: 'button', label: 'Button' },
  { id: 'avatar', label: 'Avatar' },
  { id: 'chat-bubble', label: 'Chat bubble' },
  { id: 'header', label: 'Header' },
  { id: 'composer', label: 'Composer' },
  { id: 'options', label: 'Options panel' },
  { id: 'footer', label: 'Footer' },
]

const ASSISTANT_SAMPLE = `**Neon.ai** helps businesses deploy private AI companions.

- BrainForge custom LLMs
- Voice assistants with STT/TTS
- On-premises deployments`

export default function ShowcasePage() {
  const rootRef = useRef(null)
  const { active: rulesPreview, toggle: toggleRulesPreview } = useCursorRulesPreview(rootRef)
  const brandLabel = rulesPreview ? 'Neon.ai' : 'Neon AI'
  const [composerValue, setComposerValue] = useState('Ask me about Neon.ai…')
  const [optionsOpen, setOptionsOpen] = useState(true)
  const [alwaysSpeak, setAlwaysSpeak] = useState(false)
  const [ttsSpeed, setTtsSpeed] = useState(1)
  const [footerActive, setFooterActive] = useState(false)
  const [micListening, setMicListening] = useState(false)

  return (
    <div ref={rootRef} className="neon-design-root neon-showcase">
      <header className="neon-showcase__top">
        <p className="neon-showcase__brand">Neon.ai Design System</p>
        <nav className="neon-showcase__nav" aria-label="Showcase sections">
          <a href="#button">Components</a>
        </nav>
      </header>

      <main className="neon-showcase__main">
        <CursorRulesPreviewBar active={rulesPreview} onToggle={toggleRulesPreview} />
        <CursorRulesAdoptionCallout active={rulesPreview} />
        <div className="neon-showcase__intro">
          <h1>Component showcase</h1>
          <p>
            Live previews of reusable <code>@neon-design</code> components extracted from the tester UI.
            Import from <code>@neon-design</code> in any demo.
          </p>
          <nav className="neon-showcase__toc" aria-label="Components">
            {SECTIONS.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        <section className="neon-showcase__section" id="button">
          <div className="neon-showcase__section-head">
            <h2>NeonButton</h2>
            <p>Primary CTAs with optional arrow. Colors: purple (default) and blue.</p>
          </div>
          <div className="neon-showcase__panel">
            <div className="neon-showcase__row">
              <NeonButton>Get started</NeonButton>
              <NeonButton showArrow>Learn more</NeonButton>
              <NeonButton color="blue">System action</NeonButton>
              <NeonButton color="blue" showArrow>
                View docs
              </NeonButton>
            </div>
          </div>
        </section>

        <section className="neon-showcase__section" id="avatar">
          <div className="neon-showcase__section-head">
            <h2>NeonAvatar</h2>
            <p>User icon avatar and persona image avatar in two sizes.</p>
          </div>
          <div className="neon-showcase__panel">
            <p className="neon-showcase__panel-label">Medium</p>
            <div className="neon-showcase__row">
              <NeonAvatar kind="user" size="md" />
              <NeonAvatar kind="persona" size="md" personaAlt="Neon AI persona" />
            </div>
          </div>
          <div className="neon-showcase__panel">
            <p className="neon-showcase__panel-label">Small</p>
            <div className="neon-showcase__row">
              <NeonAvatar kind="user" size="sm" />
              <NeonAvatar kind="persona" size="sm" personaAlt="Neon AI persona" />
            </div>
          </div>
        </section>

        <section className="neon-showcase__section" id="chat-bubble">
          <div className="neon-showcase__section-head">
            <h2>NeonChatBubble</h2>
            <p>Assistant and user message rows with markdown support and loading state.</p>
          </div>
          <div className="neon-showcase__panel">
            <div className="neon-showcase__stack">
              <NeonChatBubble
                role="assistant"
                senderName={brandLabel}
                content={ASSISTANT_SAMPLE}
              />
              <NeonChatBubble
                role="user"
                senderName="You"
                content="What makes Neon.ai different from generic chatbots?"
                markdown={false}
              />
              <NeonChatBubble
                role="assistant"
                senderName={brandLabel}
                content=""
                loading
              />
            </div>
          </div>
        </section>

        <section className="neon-showcase__section" id="header">
          <div className="neon-showcase__section-head">
            <h2>NeonHeader</h2>
            <p>Top bar with reset control, center slot, and actions slot.</p>
          </div>
          <div className="neon-showcase__panel">
            <NeonHeader
              show
              onReset={() => {}}
              center={<div className="neon-showcase-context-mock">Context meter slot</div>}
              actions={
                <>
                  <span className="neon-showcase-action-mock" title="Export">
                    ↓
                  </span>
                  <span className="neon-showcase-action-mock" title="Share">
                    ⤴
                  </span>
                </>
              }
            />
          </div>
        </section>

        <section className="neon-showcase__section" id="composer">
          <div className="neon-showcase__section-head">
            <h2>NeonComposer</h2>
            <p>Pill-shaped input with mic, optional settings slot, send, and toolbar.</p>
          </div>
          <div className="neon-showcase__panel">
            <label className="neon-showcase-toggle">
              <input
                type="checkbox"
                checked={micListening}
                onChange={(e) => setMicListening(e.target.checked)}
              />
              Mic listening state
            </label>
            <NeonComposer
              value={composerValue}
              onChange={setComposerValue}
              onSend={(text) => setComposerValue(text)}
              streaming={false}
              micListening={micListening}
              onToggleMic={() => setMicListening((v) => !v)}
              settings={
                <NeonOptionsTrigger
                  open={optionsOpen}
                  onToggle={() => setOptionsOpen((o) => !o)}
                  panel={
                    <NeonOptionsPanel open={optionsOpen}>
                      <NeonOptionsSection title="Demo">
                        <NeonOptionsCheckbox
                          label="Options attached to composer"
                          checked={optionsOpen}
                          onChange={() => setOptionsOpen((o) => !o)}
                        />
                      </NeonOptionsSection>
                    </NeonOptionsPanel>
                  }
                />
              }
              toolbar={
                <button type="button" className="neon-composer-icon-btn" data-tip="Stop" aria-label="Stop">
                  <Square size={16} aria-hidden />
                </button>
              }
            />
          </div>
        </section>

        <section className="neon-showcase__section" id="options">
          <div className="neon-showcase__section-head">
            <h2>NeonOptionsPanel</h2>
            <p>Composable options sections, checkbox, and speed picker.</p>
          </div>
          <div className="neon-showcase__panel">
            <div className="neon-showcase__row" style={{ marginBottom: '1rem' }}>
              <NeonOptionsTrigger
                open={optionsOpen}
                onToggle={() => setOptionsOpen((o) => !o)}
                panel={
                  <NeonOptionsPanel open={optionsOpen}>
                    <NeonOptionsSection title="Always speak">
                      <NeonOptionsCheckbox
                        label="Always speak responses"
                        checked={alwaysSpeak}
                        onChange={(e) => setAlwaysSpeak(e.target.checked)}
                      />
                    </NeonOptionsSection>
                    <NeonOptionsSection title="Playback speed">
                      <NeonSpeedOptions
                        value={ttsSpeed}
                        options={[1, 1.5, 2]}
                        onChange={setTtsSpeed}
                      />
                    </NeonOptionsSection>
                  </NeonOptionsPanel>
                }
              />
              <span style={{ fontSize: '0.875rem', color: 'var(--neon-muted)' }}>
                Click the gear icon to toggle the panel
              </span>
            </div>
            <p className="neon-showcase__panel-label">Standalone panel (always visible)</p>
            <div className="neon-showcase-options-standalone">
              <NeonOptionsPanel open className="neon-showcase-options-fixed">
                <NeonOptionsSection title="Always speak">
                  <NeonOptionsCheckbox
                    label="Always speak responses"
                    checked={alwaysSpeak}
                    onChange={(e) => setAlwaysSpeak(e.target.checked)}
                  />
                </NeonOptionsSection>
                <NeonOptionsSection title="Playback speed">
                  <NeonSpeedOptions value={ttsSpeed} options={[1, 1.5, 2]} onChange={setTtsSpeed} />
                </NeonOptionsSection>
              </NeonOptionsPanel>
            </div>
          </div>
        </section>

        <section className="neon-showcase__section" id="footer">
          <div className="neon-showcase__section-head">
            <h2>NeonFooter</h2>
            <p>Hero landing layout or sticky active chat footer with composer area.</p>
          </div>
          <label className="neon-showcase-toggle">
            <input
              type="checkbox"
              checked={footerActive}
              onChange={(e) => setFooterActive(e.target.checked)}
            />
            Active chat mode (sticky footer, hide hero)
          </label>
          <div
            className={`neon-showcase-footer-preview${footerActive ? ' neon-showcase-footer-preview--active' : ''}${
              footerActive ? ' neon-design-root--active' : ''
            }`}
          >
            <NeonFooter
              active={footerActive}
              showHero={!footerActive}
              heroLogo="/neon-ai-hero.png"
              heroTitle="Neon.ai"
            >
              <NeonComposer
                value=""
                onChange={() => {}}
                onSend={() => {}}
                placeholder="Type something here …"
                showMic={false}
              />
            </NeonFooter>
          </div>
        </section>
      </main>
    </div>
  )
}
