import { useRef, useState } from 'react'
import NeonAvatar from '../final/components/NeonAvatar.jsx'
import ButtonsDocSection from './ButtonsDocSection.jsx'
import ChatBubbleDocSection from './ChatBubbleDocSection.jsx'
import ContextMeter from '../final/components/ContextMeter.jsx'
import NeonComposer from '../final/components/NeonComposer.jsx'
import NeonWelcomeScreen from '../final/components/NeonWelcomeScreen.jsx'
import NeonHeader from '../final/components/NeonHeader.jsx'
import NeonOptionsPanel, {
  NeonOptionsCheckbox,
  NeonOptionsSection,
  NeonSpeedOptions,
} from '../final/components/NeonOptionsPanel.jsx'
import { useNeonTheme } from '../final/useNeonTheme.js'
import '../index.js'
import './showcase.css'

const SECTIONS = [
  { id: 'button', label: 'Buttons' },
  { id: 'avatar', label: 'Avatar' },
  { id: 'chat-bubble', label: 'Chat bubble' },
  { id: 'header', label: 'Header' },
  { id: 'composer', label: 'Composer' },
  { id: 'options', label: 'Options panel' },
  { id: 'welcome', label: 'Welcome screen' },
]

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export default function ShowcasePage() {
  const rootRef = useRef(null)
  const { theme, setTheme } = useNeonTheme(rootRef)
  const [composerValue, setComposerValue] = useState('Hello')
  const [alwaysSpeak, setAlwaysSpeak] = useState(false)
  const [ttsSpeed, setTtsSpeed] = useState(1)
  const [footerActive, setFooterActive] = useState(false)
  const [micListening, setMicListening] = useState(false)

  return (
    <div ref={rootRef} className="neon-design-root neon-showcase">
      <header className="neon-showcase__top">
        <p className="neon-showcase__brand">Neon.ai Design System</p>
        <div className="neon-showcase__top-actions">
          <div
            className="neon-showcase__theme"
            role="group"
            aria-label="Color theme"
          >
            {THEME_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                className={`neon-showcase__theme-btn${
                  theme === value ? ' neon-showcase__theme-btn--active' : ''
                }`}
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <nav className="neon-showcase__nav" aria-label="Showcase sections">
            <a href="#button">Components</a>
          </nav>
        </div>
      </header>

      <main className="neon-showcase__main">
        <div className="neon-showcase__intro">
          <h1>Component showcase</h1>
          <p>
            Live previews of the Neon.ai design system. Import components from{' '}
            <code>neon-design</code> in any app.
          </p>
          <nav className="neon-showcase__toc" aria-label="Components">
            {SECTIONS.map(({ id, label }) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>

        <ButtonsDocSection />

        <section className="neon-showcase__section" id="avatar">
          <div className="neon-section-head">
            <h2>NeonAvatar</h2>
            <p>User icon avatar and persona image avatar in two sizes.</p>
          </div>
          <div className="neon-panel">
            <p className="neon-showcase__panel-label">Medium</p>
            <div className="neon-showcase__row">
              <NeonAvatar kind="user" size="md" />
              <NeonAvatar kind="persona" size="md" personaAlt="Neon.ai persona" />
            </div>
          </div>
          <div className="neon-panel mt-4">
            <p className="neon-showcase__panel-label">Small</p>
            <div className="neon-showcase__row">
              <NeonAvatar kind="user" size="sm" />
              <NeonAvatar kind="persona" size="sm" personaAlt="Neon.ai persona" />
            </div>
          </div>
        </section>

        <ChatBubbleDocSection />

        <section className="neon-showcase__section" id="header">
          <div className="neon-section-head">
            <h2>NeonHeader</h2>
            <p>Top bar with reset control, context meter, and actions slot.</p>
          </div>
          <div className="neon-panel">
            <NeonHeader
              show
              onReset={() => {}}
              center={<ContextMeter value={0.42} />}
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
          <div className="neon-section-head">
            <h2>NeonComposer</h2>
            <p>Pill input with attach, mic, and primary send icon buttons.</p>
          </div>
          <div className="neon-panel">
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
            />
          </div>
        </section>

        <section className="neon-showcase__section" id="options">
          <div className="neon-section-head">
            <h2>NeonOptionsPanel</h2>
            <p>Composable options sections, checkbox, and speed picker.</p>
          </div>
          <div className="neon-panel">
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

        <section className="neon-showcase__section" id="welcome">
          <div className="neon-section-head">
            <h2>NeonWelcomeScreen</h2>
            <p>Hero landing with logo, title, prompt text, and composer slot.</p>
          </div>
          <label className="neon-showcase-toggle">
            <input
              type="checkbox"
              checked={footerActive}
              onChange={(e) => setFooterActive(e.target.checked)}
            />
            Active chat mode (sticky composer, hide welcome)
          </label>
          <div
            className={`neon-showcase-footer-preview${footerActive ? ' neon-showcase-footer-preview--active' : ''}${
              footerActive ? ' neon-design-root--active' : ''
            }`}
          >
            <NeonWelcomeScreen
              active={footerActive}
              showWelcome={!footerActive}
              welcomeLogo="/neon-ai-hero.png"
              welcomeTitle="Neon.ai"
              promptText="Ask me anything..."
            >
              <NeonComposer
                value=""
                onChange={() => {}}
                onSend={() => {}}
                placeholder="Type something here …"
                showMic={false}
              />
            </NeonWelcomeScreen>
          </div>
        </section>
      </main>
    </div>
  )
}
