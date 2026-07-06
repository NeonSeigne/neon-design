# neon-design

Reusable **Neon.ai** UI components and design tokens.

## Layout

```
final/
  components/       NeonChatBubble, NeonComposer, NeonAvatar, NeonHeader, …
  tailwind.css      Tailwind v4 + MD3 token bridge
  neon-components.css  Component styles (header, options, avatar, welcome)
  neon-tokens.js    Design tokens (dark + light)
  useNeonTheme.js   Theme hook (system / light / dark)
demo/
  ShowcasePage.jsx  Local component gallery (dev only)
  main.jsx          Vite entry
```

## Quick start (showcase)

```bash
npm install
npm run dev
```

Open **http://localhost:5173**

## Using in another project

```bash
npm install /path/to/neon-design
```

```jsx
import 'neon-design'  // loads tailwind.css + neon-components.css
import {
  NeonChatBubble,
  NeonComposer,
  NeonHeader,
  NeonAvatar,
  useNeonTheme,
  NEON_TOKENS_BY_THEME,
} from 'neon-design'
```

Or import styles separately:

```js
import 'neon-design/tailwind'
import 'neon-design/styles'
```

Wrap your app in `.neon-design-root` and optionally use `useNeonTheme()` for light/dark/system.

```jsx
import { useRef } from 'react'
import { useNeonTheme } from 'neon-design'

function App() {
  const rootRef = useRef(null)
  useNeonTheme(rootRef)

  return (
    <div ref={rootRef} className="neon-design-root">
      {/* your UI */}
    </div>
  )
}
```

## Styling stack

- **Tailwind CSS v4** — layout, spacing (`neon-*` utilities)
- **@material/web** — direct `md-*` buttons and progress (no React wrapper)
- **MD3 bridge** — `@theme` tokens → `--md-sys-color-*` on `.neon-design-root`

## Assets

Place in your app's `public/`: `/neon-ai-hero.png`, `/neon-ai-persona.png`

## Cursor rules

Canonical design rules: `.cursor/rules/neon-ai-design.mdc`
