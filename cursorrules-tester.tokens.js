/**
 * Design tokens and metadata from cursorrules-tester.md (draft Cursor rules).
 * Used by the showcase preview toggle — not enforced in production until promoted to .cursor/rules.
 */
export const CURSOR_RULES = {
  name: 'Neon.ai Frontend & System Interaction Design Rules',
  description:
    'Enforces strict dark-mode UI composition, semantic color allocations, Material Design 3 token hierarchies, and Orchestrator Cursor interactions across all project demos.',
}

export const CURSOR_RULES_TOKENS = {
  canvas: '#0D0E12',
  surface: '#161820',
  headline: '#F8F9FA',
  label: '#CCCCFF',
  primaryPurple: '#814AC8',
  systemBlue: '#2EC4F2',
  systemError: '#FF3B30',
  borderSubtle: 'rgba(255, 255, 255, 0.1)',
  borderPeriwinkle: 'rgba(204, 204, 255, 0.1)',
  glowPurple: '0 0 25px -5px rgba(129, 74, 200, 0.15)',
}

/** What toggling preview applies in the browser */
export const PREVIEW_EFFECTS = [
  'Swaps color tokens to the 60-30-10 palette (#0D0E12 canvas, #161820 surfaces, #814AC8 accent)',
  'Loads Geist (headers), Inter (body), and Geist Mono (metrics/code)',
  'Replaces heavy drop-shadows with 1px interior borders and subtle purple ambient glows',
  'Uses MD3-style radii (rounded-2xl panels, pill chips/buttons)',
  'Corrects copy to “Neon.ai” (not “Neon AI”) in showcase labels',
]

/** What happens if you promote this file to real Cursor rules */
export const ADOPTION_EFFECTS = [
  'Cursor will prefer these tokens and typography whenever you ask it to build or edit Neon.ai demo UI',
  'New components should use border-based elevation instead of black box-shadows on dark backgrounds',
  'Anti-patterns block generic AI purple gradients, Tailwind indigo/violet presets, and “Neon AI” copy',
  'Layout requests should follow 8px grid spacing (gap/padding in multiples of 8)',
  'Interactive demos may include custom cursor + pipeline animation patterns from the rules doc',
  'Does not auto-refactor existing code — you still migrate demos incrementally or ask Agent to apply the rules',
]

export const RULE_CATEGORIES = [
  {
    title: 'Typography',
    items: ['Geist → h1–h3', 'Inter → UI body & labels', 'Geist Mono → metrics & code'],
  },
  {
    title: 'Color (60-30-10)',
    items: ['60% surfaces #0D0E12 / #161820', '30% structure #F8F9FA / #CCCCFF', '10% accent #814AC8, #2EC4F2, #FF3B30'],
  },
  {
    title: 'Layout & elevation',
    items: ['8px grid only', 'Pills = rounded-full', 'Containers = rounded-2xl+', 'Borders not shadows'],
  },
  {
    title: 'Cursor & motion',
    items: ['Optional ring cursor in full demos', 'Hover → purple glow on interactive elements', 'Pipeline Bézier animations on data-flow targets'],
  },
]

export const STORAGE_KEY = 'neon-cursorrules-preview'
