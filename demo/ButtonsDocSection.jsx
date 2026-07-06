import { ArrowUp, Download, Share2, X } from 'lucide-react'
import '../final/neon-material.register.js'
import IconButton from '../final/components/IconButton.jsx'

function MdButtonHost({ children }) {
  return <span className="md-button-host">{children}</span>
}

function MdButtonLabel({ children }) {
  return <span className="md-button-label">{children}</span>
}

function SendIcon() {
  return (
    <svg slot="icon" width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="currentColor"
        d="M6 40V8l38 16Zm3-4.65L36.2 24 9 12.5v8.4L21.1 24 9 27Zm0 0V12.5 27Z"
      />
    </svg>
  )
}

function OpenIcon() {
  return (
    <svg slot="icon" width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="currentColor"
        d="M9 42q-1.2 0-2.1-.9Q6 40.2 6 39V9q0-1.2.9-2.1Q7.8 6 9 6h13.95v3H9v30h30V25.05h3V39q0 1.2-.9 2.1-.9.9-2.1.9Zm10.1-10.95L17 28.9 36.9 9H25.95V6H42v16.05h-3v-10.9Z"
      />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      slot="icon"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export default function ButtonsDocSection() {
  return (
    <section className="neon-showcase__section scroll-mt-8" id="button">
      <div className="neon-section-head">
        <h2>Buttons</h2>
        <p>Material Web button variants and icon buttons.</p>
      </div>

      <div className="neon-panel">
        <p className="neon-showcase__panel-label">Types</p>
        <div className="neon-showcase__row">
          <MdButtonHost>
            <md-elevated-button>
              <MdButtonLabel>Elevated</MdButtonLabel>
            </md-elevated-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-filled-button>
              <MdButtonLabel>Filled</MdButtonLabel>
            </md-filled-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-filled-tonal-button>
              <MdButtonLabel>Tonal</MdButtonLabel>
            </md-filled-tonal-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-outlined-button>
              <MdButtonLabel>Outlined</MdButtonLabel>
            </md-outlined-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-text-button>
              <MdButtonLabel>Text</MdButtonLabel>
            </md-text-button>
          </MdButtonHost>
        </div>
      </div>

      <div className="neon-panel mt-4">
        <p className="neon-showcase__panel-label">With icons</p>
        <div className="neon-showcase__row">
          <MdButtonHost>
            <md-filled-tonal-button>
              <MdButtonLabel>Send</MdButtonLabel>
              <SendIcon />
            </md-filled-tonal-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-text-button trailing-icon>
              <MdButtonLabel>Open</MdButtonLabel>
              <OpenIcon />
            </md-text-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-outlined-button>
              <MdButtonLabel>Back</MdButtonLabel>
            </md-outlined-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-filled-button>
              <MdButtonLabel>Complete</MdButtonLabel>
            </md-filled-button>
          </MdButtonHost>
        </div>
      </div>

      <div className="neon-panel mt-4">
        <p className="neon-showcase__panel-label">Icon buttons</p>
        <div className="neon-showcase__row">
          <IconButton label="Close">
            <X size={18} strokeWidth={2} aria-hidden />
          </IconButton>
          <IconButton label="Share">
            <Share2 size={18} strokeWidth={2} aria-hidden />
          </IconButton>
          <IconButton label="Download" outline>
            <Download size={18} strokeWidth={2} aria-hidden />
          </IconButton>
          <IconButton label="Send" filled>
            <ArrowUp size={18} strokeWidth={2} aria-hidden />
          </IconButton>
        </div>
      </div>

      <div className="neon-panel mt-4">
        <p className="neon-showcase__panel-label">Neon.ai examples</p>
        <div className="neon-showcase__row">
          <MdButtonHost>
            <md-filled-button>
              <MdButtonLabel>Get started</MdButtonLabel>
            </md-filled-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-filled-tonal-button trailing-icon>
              <MdButtonLabel>Learn more</MdButtonLabel>
              <ArrowIcon />
            </md-filled-tonal-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-filled-button className="md-btn-tertiary">
              <MdButtonLabel>System action</MdButtonLabel>
            </md-filled-button>
          </MdButtonHost>
          <MdButtonHost>
            <md-text-button trailing-icon>
              <MdButtonLabel>View docs</MdButtonLabel>
              <OpenIcon />
            </md-text-button>
          </MdButtonHost>
        </div>
      </div>
    </section>
  )
}
