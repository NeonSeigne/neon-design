{
  "name": "Neon.ai Frontend & System Interaction Design Rules",
  "description": "Enforces strict dark-mode UI composition, semantic color allocations, Material Design 3 token hierarchies, and Orchestrator Cursor interactions across all project demos.",
  "rules": [
    {
      "category": "Typography Constraints",
      "rules": [
        "Headers: Force 'Geist' for all layout headers (h1, h2, h3). Focus on structural, developer-centric typographic weight configurations.",
        "Body Text: Force 'Inter' for all functional UI blocks, input labels, tooltips, and informational prose elements.",
        "System Metrics & Code: Force 'Geist Mono' for numerical displays, streaming tokens, server console readouts, and dynamic multi-agent system state logs."
      ]
    },
    {
      "category": "Material Design 3 Layout & Architectural Principles",
      "rules": [
        "Bento Layouts: Use an 8px base grid stepping scale exclusively (Tailwind classes: gap-2, gap-4, gap-8, p-4, p-6, p-8). Avoid odd integer pixel layouts.",
        "Component Containers: Apply fully rounded pills (rounded-full) for action states, tags, and interactive chips. Apply soft rounded frames (rounded-2xl or rounded-3xl) for container layers, mirroring MD3 container elevation principles.",
        "State Layering: Implement interactive elements using distinct MD3 state layers. On hover, apply a white alpha or brand accent overlay layer at 8% opacity to signal structural hover states clearly."
      ]
    },
    {
      "category": "Color Tokens & The Strict 60-30-10 Rule",
      "antiPatterns": [
        "Do NOT use generic AI neon gradients, purple presets, or standard Tailwind palettes (e.g., indigo-500, violet-600, blue-500).",
        "Do NOT use generic brand expressions like 'Neon AI' or 'NeonAI'. Copy elements must render exactly as 'Neon.ai'."
      ],
      "tokens": {
        "60_Dominant_Surface": "bg-[#0D0E12] (Canvas/Backdrops), bg-[#161820] (Bento Cells / Structural Card Containers)",
        "30_Secondary_Structure": "text-[#F8F9FA] (Primary Headlines), text-[#CCCCFF] (Subheadings & Labels), border-white/10 (Component Dividers)",
        "10_Accent_Interactions": {
          "PrimaryPurple": "#814AC8 (Primary CTAs, focused surface outlines, active user flows)",
          "ProductAccentPeriwinkle": "#CCCCFF (Subtle system borders, active input boundaries)",
          "SystemBlue": "#2EC4F2 (Vector network tracing, system processing statuses, active microtask pipelines)",
          "SystemError": "#FF3B30 (Validation alerts, active multi-agent pipeline failures)"
        }
      }
    },
    {
      "category": "Elevation, Borders, & Depth Styles",
      "rules": [
        "Avoid black drop-shadows on dark canvases—they muddy the interface backdrop.",
        "Define elevation depth natively using 1px interior borders: border border-white/5 or border border-[#CCCCFF]/10.",
        "Apply localized ambient glows for core brand focal points using explicit box-shadow utilities: shadow-[0_0_25px_-5px_rgba(129,74,200,0.15)]."
      ]
    },
    {
      "category": "Custom Demo Cursor & Flow Interactions",
      "behaviors": {
        "DefaultState": "Ring cursor element with a 1px border styled in `#CCCCFF` and a 15% opacity center fill.",
        "HoverState": "Upon intersecting pills, cards, or chat items, scale cursor factor to 1.5x, morph border to `#814AC8`, and apply a soft backend radial glow.",
        "DataFlowState": "Upon intersecting key pipeline destinations, snap the cursor to target, colorize cursor to `#2EC4F2`, and trigger back-trace Bézier canvas meshes linking dependent nodes.",
        "PipelineConnections": {
          "Dormant": "Paths retain an opacity profile of 0.2 using thin, muted canvas strokes.",
          "Active": "Animate layout changes cleanly via curved Bézier pathways at 1.0 opacity, mapping a stroke-dashoffset pulse traversing from left to right."
        },
        "StatusTransitions": {
          "ScrollTriggers": "Animate multi-agent state micro-copy (e.g., '• In Progress', '• Syncing Data') using an opacity transition shifting from 20% to 100% when entering viewport view boundaries.",
          "ProcessingSimulation": "When triggering core operations, lock content boxes and cycle text transformations using a typewriter wrapper interface to preserve clean information design profiles without interface bloat."
        }
      }
    }
  ]
}
