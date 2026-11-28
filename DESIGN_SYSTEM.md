# Design System Guide (`DESIGN_SYSTEM.md`)

## Crimson Noir Visual Language

Crimson Noir combines editorial minimalism, high-contrast typography, and disciplined crimson accents around the four permanent brand colors:

| Token | Hex | Role |
| --- | --- | --- |
| Warm Ivory | `#EEEBDD` | Light main background / Dark primary text |
| Crimson Red | `#CE1212` | Primary interactive brand & focus highlight |
| Deep Burgundy | `#810000` | Secondary brand, dark-accent gradients |
| Charcoal Black | `#1B1717` | Dark main background / Light primary text |

## Dual-Theme Semantic Tokens (`src/app/globals.css`)

- **Dark Mode (`[data-theme="dark"]`, default):** Background `#1B1717`, Secondary `#211C1C`, Surface `#252020`, Primary `#CE1212`, Accent Text `#FF6868` (elevated contrast for small text), Muted Text `#BDB5AD`, Border `#403232`.
- **Light Mode (`[data-theme="light"]`):** Background `#EEEBDD`, Secondary `#E8DFD4`, Surface `#F8F5EC`, Primary `#CE1212`, Accent Text `#810000`, Muted Text `#665B56`, Border `#D8D0C3`.

## Typography

- **Headings (`--font-display`):** `Space Grotesk` (500, 600, 700)
- **Body (`--font-sans`):** `Geist` (400, 500, 600)
- **Technical Metadata & Terminal (`--font-mono`):** `JetBrains Mono` (400, 500, 600)

## Motion & Accessibility Principles

- Prefer GPU-composited `transform` and `opacity` transitions.
- Honor `prefers-reduced-motion: reduce` globally in CSS and via `useReducedMotion()` in `Motion` components.
- Never gate essential content behind hover states or long intro animations.
- Maintain visible `:focus-visible` rings (`#FF6868` dark / `#810000` light) and skip-to-content navigation.
