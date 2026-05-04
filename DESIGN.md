# parse.agent Design Brief

## Visual Direction
Terminal-inspired, brutalist dark UI for Unix philosophy parsing workflow. Monospace-first, syntax-highlighted, information-dense. Professional utility tool aesthetic — zero decoration, maximum clarity.

## Tone & Context
Developer-centric, focused, productive. Users expect CLI-like efficiency in a browser. Single-purpose tool mentality.

## Palette

| Token | OKLCH | RGB | Purpose |
|-------|-------|-----|----------|
| Background | 0.14 0 0 | #1a1a1a | Main canvas |
| Card | 0.18 0 0 | #242424 | Code blocks, panels |
| Sidebar | 0.16 0 0 | #212121 | Navigation layer |
| Border | 0.26 0 0 | #3a3a3a | Subtle dividers |
| Foreground | 0.92 0 0 | #ebebeb | Primary text |
| Muted Foreground | 0.6 0 0 | #9a9a9a | Secondary text, hints |
| Primary | 0.55 0.18 262 | #4d9eff | Active tool, highlights |
| Accent | 0.72 0.22 262 | #00d9ff | Syntax, focus, CTAs |
| Destructive | 0.62 0.22 30 | #ff4757 | Delete, reset, error |
| Chart 1–5 | Cyan/blue/red/gold | — | Data visualization |

## Typography
Display: **JetBrains Mono** (monospace, 400 weight)
Body: **JetBrains Mono** (monospace, 400 weight)
Mono: **Geist Mono** (fallback)

All text monospace — no serif/sans distinction. Hierarchy via size + weight only.

## Structural Zones

| Zone | Background | Border | Purpose |
|------|-----------|--------|----------|
| Header | `bg-sidebar` | `border-b` | App title, mode toggle, docs |
| Sidebar | `bg-sidebar` | `border-r` | Tool categories, search, inline docs |
| Main Canvas | `bg-background` | — | Code input + output |
| Code Block | `bg-card` | `border` | Input field, results panel |
| Footer | `bg-muted/20` | `border-t` | Keyboard shortcuts, API link |

## Spacing & Rhythm
Compact density: `gap-2`, `p-3`, `p-4` (productivity constraint). No excessive whitespace.

## Shape Language
Radius: `rounded-sm` (4px) for cards/buttons, `rounded-none` (0) for code blocks.
Shadows: `shadow-sm` (subtle), `shadow-elevated` (focus states).

## Component Patterns
- **Buttons**: Secondary (muted bg, foreground text) for tools; Primary (accent bg, dark text) for execute.
- **Inputs**: `bg-card` with `border`, cyan `ring` on focus.
- **Code blocks**: `bg-card`, syntax-highlighted cyan accents, monospace.
- **Tool cards**: `bg-card`, left border in accent on active.

## Motion
Minimal. Fade transitions (opacity: 0.3s) for overlays, modals. No bounce or scale animations.

## Keyboard-First Interaction
Tab navigation, Cmd+K for tool search, Enter to execute.

## Signature Detail
Syntax highlighting in cyan (#00d9ff) for regex patterns, brackets, quotes in code blocks. Inline documentation tooltips on hover.

## Constraints
- No gradients.
- No glow or neon effects.
- Dark mode only (theme: dark).
- Monospace typography throughout.
- Information density over whitespace.
- AA+ contrast maintained.

## Exports
**index.css**: OKLCH tokens (root + dark), @font-face for JetBrains Mono & Geist Mono, transition utilities.
**tailwind.config.js**: Custom boxShadow (elevated, subtle), dark mode class-based.
**Preview**: `.platform/design/preview-1777862071188.jpg`
