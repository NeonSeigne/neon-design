# neon-design

Reusable **Neon.ai** UI components and design tokens for demo apps (chat bubbles, composer, header, footer, options panel, buttons).

Includes a **component showcase** and a **cursor rules preview** toggle for draft brand guidelines in `cursorrules-tester.md`.

## Quick start (showcase)

```bash
npm install
npm run dev
```

Open **http://localhost:5173** — the showcase lists every component with live previews.

## Using in another project

Install from GitHub (once published):

```bash
npm install github:YOUR_ORG/neon-design
```

Or link locally during development:

```bash
npm install ../neon-design
```

```jsx
import {
  NeonChatBubble,
  NeonComposer,
  NeonHeader,
  NeonFooter,
  NeonOptionsPanel,
} from 'neon-design'
```

Importing from `neon-design` loads `neon-design.css` automatically.

### Vite alias (monorepo / sibling folder)

```js
// vite.config.js
resolve: {
  alias: {
    'neon-design': path.resolve(__dirname, '../neon-design'),
  },
},
```

## Components

| Export | Purpose |
|--------|---------|
| `NeonAvatar` | User / persona avatars |
| `NeonChatBubble` | Assistant & user message rows (markdown) |
| `NeonComposer` | Pill input with mic, send, settings slot |
| `NeonHeader` | Top bar (reset, center, actions slots) |
| `NeonFooter` | Hero landing or sticky chat footer |
| `NeonOptionsPanel` | Options dropdown sections |
| `NeonButton` | Primary CTA buttons |
| `ShowcasePage` | Full component gallery page |
| `CursorRulesPreview*` | Toggle to preview draft Cursor brand rules |

## Brand rules draft

See `cursorrules-tester.md` for the JSON rule set (typography, 60-30-10 colors, MD3 layout). Use the showcase **Test cursor rules** button to preview tokens before promoting to `.cursor/rules/`.

## Assets

Place persona/hero images in your app's `public/` folder:

- `/neon-ai-hero.png`
- `/neon-ai-persona.png`

The showcase `public/` folder includes copies for local dev.
