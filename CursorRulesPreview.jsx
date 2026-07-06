import { useCallback, useEffect, useState } from 'react'
import {
  ADOPTION_EFFECTS,
  CURSOR_RULES,
  CURSOR_RULES_TOKENS,
  PREVIEW_EFFECTS,
  RULE_CATEGORIES,
  STORAGE_KEY,
} from './cursorrules-tester.tokens.js'
import './cursorrules-tester.css'

export function CursorRulesPreviewBar({ active, onToggle }) {
  return (
    <div className="neon-cursorrules-bar">
      <div className="neon-cursorrules-bar__copy">
        <strong>cursorrules-tester.md preview</strong>
        <span>
          {active
            ? 'Draft Cursor rules are applied to this page — compare against the default tester tokens.'
            : 'Toggle on to preview colors, typography, and elevation from the draft rules file.'}
        </span>
      </div>
      <button
        type="button"
        className={`neon-cursorrules-toggle${active ? ' neon-cursorrules-toggle--on' : ''}`}
        onClick={onToggle}
        aria-pressed={active}
      >
        <span className="neon-cursorrules-toggle__dot" aria-hidden />
        {active ? 'Rules preview ON' : 'Test cursor rules'}
      </button>
    </div>
  )
}

export function CursorRulesAdoptionCallout({ active }) {
  if (!active) return null

  return (
    <aside className="neon-cursorrules-callout" aria-label="Cursor rules adoption guide">
      <h3>Preview active — what you&apos;re seeing</h3>
      <div className="neon-cursorrules-callout-grid">
        <div>
          <h4>Live preview changes</h4>
          <ul>
            {PREVIEW_EFFECTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="neon-cursorrules-token-strip">
            {Object.entries(CURSOR_RULES_TOKENS).slice(0, 6).map(([key, value]) => (
              <span key={key} className="neon-cursorrules-token-swatch">
                <i style={{ background: value }} />
                {key}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4>If you adopt as Cursor rules</h4>
          <ul>
            {ADOPTION_EFFECTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Rule categories</h4>
          <ul>
            {RULE_CATEGORIES.map((cat) => (
              <li key={cat.title}>
                <strong>{cat.title}:</strong> {cat.items.join('; ')}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="neon-cursorrules-adopt-note">
        <strong>{CURSOR_RULES.name}</strong> — {CURSOR_RULES.description} To make this permanent for
        Cursor Agent, convert <code>cursorrules-tester.md</code> in this repo into a project rule under{' '}
        <code>.cursor/rules/</code> (or a scoped <code>AGENTS.md</code> section). The preview button only
        affects this showcase page; it does not change how Cursor writes code until you publish the rules.
      </p>
    </aside>
  )
}

/** Hook: persisted preview toggle + root class management */
export function useCursorRulesPreview(rootRef) {
  const [active, setActive] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1'
    } catch {
      return false
    }
  })

  const toggle = useCallback(() => setActive((v) => !v), [])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, active ? '1' : '0')
    } catch { /* */ }
  }, [active])

  useEffect(() => {
    const el = rootRef?.current
    if (!el) return
    el.classList.toggle('neon-cursorrules-active', active)
    return () => el.classList.remove('neon-cursorrules-active')
  }, [active, rootRef])

  return { active, toggle }
}

export default function CursorRulesPreview({ rootRef, children }) {
  const { active, toggle } = useCursorRulesPreview(rootRef)

  return (
    <>
      <CursorRulesPreviewBar active={active} onToggle={toggle} />
      <CursorRulesAdoptionCallout active={active} />
      {children}
    </>
  )
}
