# Theme Guide — Pure Black Red/Blue Neon (Standalone Specification)

A **self-contained** visual and behavioral specification. It does not depend on any other file: §9 contains the complete drop-in stylesheet, §10 contains the HTML shell and behavior contract, and §11 gives a step-by-step workflow for converting an arbitrary HTML page to this theme.

Use this document as the single source of truth when re-theming another HTML or site. The class names below are the recommended vocabulary; if the target page uses different class names, map them using the table in §11 rather than inventing new colors or sizes.

---

## 1. Theme in one sentence

A **pure black canvas** with **red and blue neon accents**, **three solid-blue title tiers**, **red/blue gradients only in fills, borders and ambient motion**, **hard square corners**, and **thick, clearly visible borders**.

---

## 2. Non-negotiable rules

1. Screen background is always `#000000`. There is **no light theme and no theme toggle**.
2. Titles and subtitles use **three solid-blue tiers** — never red, never gradient-filled (one documented hero exception in §6).
3. Red and blue gradients appear **only in background fills, borders, decorative rules and ambient motion** — never as large reading surfaces or as chapter/category/topic heading text.
4. Every corner is square: `border-radius: 0 !important` on everything, with no opt-outs.
5. Borders are intentionally heavy: `2px` is the default visible border; `5px` neon left bars emphasize category headers and callouts.
6. Neon is built from colored borders, low-alpha fills and soft glows — not from bright solid background blocks.
7. There is exactly **one** font family (clean sans), with three stacks: body, display and mono. No serif or script/handwriting fonts anywhere.
8. Print intentionally reverts to white paper (§5.5); the black canvas is a screen-only rule.

---

## 3. Design tokens

All color, typography, spacing and motion decisions must reference these tokens. Do not scatter new hex values through components — add a token instead.

```css
:root,
html[data-theme="dark"] {
  color-scheme: dark;

  /* Surfaces */
  --bg: #000000;
  --bg-soft: #050505;
  --surface: #050505;
  --surface-2: #0a0a0a;
  --sidebar-bg: #020202;
  --header-bg: rgba(0, 0, 0, 0.88);

  /* Text */
  --text: #f2f5f9;
  --text-soft: #c7d0dc;
  --text-muted: #929eae;
  --text-faint: #687384;

  /* Rules and borders */
  --rule: #262626;
  --rule-strong: #3d3d3d;

  /* Structural blue accent */
  --accent: #3b8cff;
  --accent-hover: #86b9ff;
  --accent-strong: #d4e4ff;
  --accent-soft: rgba(59, 140, 255, 0.14);
  --accent-tint: rgba(59, 140, 255, 0.07);
  --accent-contrast: #000000;
  --focus: #ff334d;
  --selection-bg: rgba(59, 140, 255, 0.32);

  /* Code, tables, diagrams, overlays */
  --code-bg: #07090d;
  --table-head-bg: #07101f;
  --table-stripe-bg: #04060a;
  --diagram-bg: #020305;
  --backdrop: rgba(0, 0, 0, 0.84);
  --shadow-drawer: 0 24px 80px rgba(0, 0, 0, 0.85);

  /* Callouts */
  --note-bg: #040a18;
  --note-border: #3b8cff;
  --note-ink: #d4e4ff;
  --tip-bg: #140508;
  --tip-border: #ff334d;
  --tip-ink: #ffd4da;
  --warn-bg: #160608;
  --warn-border: #ff4d5e;
  --warn-ink: #ffd9de;

  /* Misc */
  --term-color: #86b9ff;
  --missing-ink: #d4e4ff;
  --scroll-thumb: #3a3a3a;

  /* Aliases for hand-authored SVG diagrams */
  --ink: var(--text);
  --paper: var(--bg);
  --muted: var(--text-muted);
  --line: var(--rule-strong);
  --diagram-stroke: var(--text);
  --diagram-accent: var(--accent);
  --diagram-muted: var(--text-muted);
  --diagram-paper: var(--diagram-bg);
  --diagram-warn: var(--warn-border);

  /* Highlight colors for diagrams, kept inside the red/blue family */
  --chem-orange: #ff6b6b;   /* coral red */
  --chem-green: #4da3ff;    /* blue */
  --chem-purple: #ff4d8d;   /* pink-red */
  --chem-yellow: #9ec5ff;   /* pale blue */

  /* Neon pair and glow RGB triplets */
  --neon-blue: #3b8cff;
  --neon-blue-light: #93c5ff;
  --neon-blue-light-rgb: 147, 197, 255;
  --neon-red: #ff334d;
  --neon-red-light: #ff8698;
  --neon-red-light-rgb: 255, 134, 152;

  /* Three blue title tiers: label 100% sat, main 75%, sub 49% */
  --title-label: #1a8cff;
  --title-label-rgb: 26, 140, 255;
  --title-main: #5f9be8;
  --title-main-rgb: 95, 155, 232;
  --title-sub: #9bb8dd;
  --title-sub-rgb: 155, 184, 221;

  /* Layout and motion */
  --header-h: 64px;            /* 56px at max-width: 860px */
  --sidebar-w: 312px;
  --ui-dur: 0.34s;
  --ui-ease: cubic-bezier(0.22, 0.8, 0.3, 1);
  --font-body: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-display: "Segoe UI Variable Display", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-mono: ui-monospace, "Cascadia Code", "Cascadia Mono", "SF Mono", SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
}
```

---

## 4. Typography and type scale (排版)

### 4.1 Base text

| Item | Value |
| --- | --- |
| Body size / leading | `18px` desktop, `17px` mobile (`≤860px`), `line-height: 1.7` |
| Heading defaults | `font-weight: 600`, `line-height: 1.2`, `letter-spacing: -0.012em`, `margin: 0`, `--font-display` |
| Paragraphs | `margin: 0 0 1.05em`; first/last child of `.section-body` drop top/bottom margin |
| Links | `--accent`, underline `1px`, `text-underline-offset: 0.18em`; hover `--accent-hover` + `0 0 12px rgba(59,140,255,.45)` |
| Focus ring | `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` (red) |
| Selection | `::selection { background: rgba(59,140,255,.32); color: #ffffff }` |
| Rendering | `-webkit-font-smoothing: antialiased`, `-moz-osx-font-smoothing: grayscale`, `text-rendering: optimizeLegibility`, `text-size-adjust: 100%` |

### 4.2 Heading and label scale

All sizes use `clamp()` with a fluid middle term.

| Element | Font | Size | Weight | Line-height | Letter-spacing | Color |
| --- | --- | --- | --- | --- | --- | --- |
| `.site-title` | display | `clamp(.92rem,.84rem + .25vw,1.12rem)`; mobile `clamp(.8rem,.75rem + .25vw,1rem)` | 600 | 1.25 | `0.01em` | `--title-main`, hover `#8fc0ff` |
| `.sidebar-eyebrow` | body | `0.68rem` | 700 | 1.4 | `0.01em` | `--title-label` |
| `.sidebar-title` | display | `1.32rem` | 600 | 1.15 | `-0.01em` | `--title-main` |
| `.toc-chapter` | body | `0.92rem` | 500 (title 600) | 1.38 | `-0.003em` on title | `--text-soft`; active `#ffffff` |
| `.toc-num` | mono | `0.67rem` | 600 | — | `0.01em`, `tabular-nums` | `--text-faint`; active `--neon-blue` |
| `.toc-group-toggle` | body | `0.72rem` | 700 | 1.3 | `0.01em` | `--text-muted`; open `--neon-blue` |
| `.toc-topic` | body | `0.8rem` | 500 (active 600) | 1.4 | — | `--text-muted`; active `--neon-blue` |
| `.sidebar-foot` | body | `0.69rem` | — | 1.6 | `0.025em` | `--text-faint` |
| `.landing-eyebrow` | body | `0.73rem` | 700 | 1.5 | `0.01em` | `--title-label` |
| `.landing-title` | display | `clamp(2.05rem,1.55rem + 1.9vw,2.85rem)` | 600 | 1.06 | `-0.026em`, `text-wrap: balance` | `--title-main` / gradient drift |
| `.landing-index-head` | body | `0.73rem` | 700 | — | `0.01em` | `--text-faint` |
| `.landing-stat-value` | display | `1.65rem` | 600 | 1.1 | `-0.02em`, `tabular-nums` | `--neon-blue` / `--neon-red` even |
| `.landing-stat-label` | body | `0.76rem` | — | 1.4 | — | `--text-muted` |
| `.landing-card` | body | `0.9rem` | 600 | 1.35 | — | `--text` |
| `.landing-card-num` | mono | `0.7rem` | 600 | — | `tabular-nums` | blue/red by card parity |
| `.chapter-number` | body | `0.73rem` | 700 | 1.5 | `0.2em` | `--title-label` |
| `.chapter-head h2` | display | `clamp(2.05rem,1.55rem + 1.8vw,2.75rem)` | 600 | 1.08 | `-0.024em`, `text-wrap: balance` | `--title-main` |
| `.group-index` | mono | `0.64rem` | 600 | 1.4 | `0.18em` | `rgba(var(--neon-rgb),.9)` |
| `.chapter .group-title` | display | `clamp(1.5rem,1.25rem + 1vw,2rem)` | 600 | 1.1 | `-0.012em` | `--title-sub` |
| `.group-blurb` | body | `0.82rem` | — | 1.5 | — | `--text-muted` |
| `.chapter .topic > .section-title` | display | `clamp(1.2rem,1.1rem + .45vw,1.42rem)` | 600 | 1.25 | `-0.005em` | `--title-sub` |
| `.chapter-direct .section > .section-title` | display | `clamp(1.35rem,1.2rem + .6vw,1.65rem)` | 600 | 1.2 | `0.005em` | `--title-sub` |
| Content `<h4>` in `.section-body` | body | `clamp(1.18rem,1.1rem + .35vw,1.32rem)` | 700 | 1.35 | `0` | `--text` |
| `.chapter-overview::before` | mono | `0.7rem` | 600 | — | `0.02em` | `--title-label` |
| `.chapter-overview h4` | display | `1.08rem` | 600 | 1.2 | inherited | `#dce8f8` |
| `.section-body h4.worked-example` | display | `clamp(1.24rem,1.15rem + .45vw,1.42rem)` | 700 | 1.2 | inherited | `--neon-red-light` |

**Important:** category headings are **never** `text-transform: uppercase`. `Chapter *` uses `0.2em` tracking; group-index uses `0.18em`.

### 4.3 Content typography

| Element | Size / leading | Notes |
| --- | --- | --- |
| Lists | `padding-left: 1.45em`; `li` margin-bottom `0.38em`, `padding-left: 0.15em` | `li::marker` uses chapter `--neon` (fallback `--accent`); nested lists `margin-top: 0.38em` |
| `.term` | 700, `--term-color` (`#86b9ff`) | `0 0 10px rgba(59,140,255,.22)` glow |
| `.note, .tip, .warn` | `0.95em`, `line-height: 1.66`; inner `p` margin-bottom `0.8em` | links inherit callout ink color |
| Inline `code` | `0.87em` mono, `1px solid #3a3a3a` | `overflow-wrap: break-word` |
| `pre` | `0.86em`, `line-height: 1.6` mono | `white-space: pre`, horizontal scroll |
| `.eq` | `0.9em`, `line-height: 1.65` mono | centered, `white-space: pre-wrap`, horizontal scroll |
| `.formula` | `0.9em`, `line-height: 1.75` mono | `white-space: pre-wrap`, horizontal scroll |
| `.chem` | `font-feature-settings: "lnum" 1` | `white-space: nowrap` so formulas never break mid-molecule |
| `sub, sup` | `0.74em` (`.chem sub/sup` `0.72em`), `line-height: 0` | essential for chemical formulas |
| `table.data` | `0.9em`, `line-height: 1.5`; `thead th` `0.82em`, 700, `0.02em`, `white-space: nowrap` | non-`.data` tables `0.92em`, `line-height: 1.55`; padding `0.68rem .85rem` / `0.6rem .8rem` |
| `figcaption` | `0.8rem`, `line-height: 1.55`, centered, `--text-muted` | `.diagram-missing` `0.86rem`, `line-height: 1.5` |
| `.badge` (optional) | `0.68em`, 700, `white-space: nowrap` | — |
| `.same-as` (optional) | inherits size, 600, dotted underline → solid on hover | — |
| Search UI | trigger `0.7rem` 600; `kbd` `0.78em` mono; input `1rem`; hint `0.74rem`; result `0.88rem` / 1.45; result location `0.72rem` 700 | snippet `<mark>` `rgba(147,197,255,.22)` |

### 4.4 SVG / diagram typography

Author SVG diagrams with `fill="var(--ink, currentColor)"`, `stroke="var(--ink, currentColor)"` and accents from `--accent` / `--chem-*`. Recommended outer `<svg>` attributes: `font-family="Arial, 'Segoe UI', Helvetica, sans-serif" font-size="15"`, with `.diagram svg text { font-family: inherit; }` in CSS. Because the SVG's own attribute is inherited, diagram labels render in that Arial stack rather than `--font-body`; this is intentional for compact mechanism labels. Never hard-code warm hex colors in SVG when tokens are available.

---

## 5. Layout and spacing (布局)

### 5.1 Column geometry

- `.site-header`: fixed, `z-index: 50`, `height: var(--header-h)` (`64px` desktop / `56px` mobile); `.header-inner` flex, `gap: 0.75rem`, `padding: 0 clamp(1rem, 2.2vw, 2rem)`.
- `.sidebar`: fixed `top: var(--header-h); bottom: 0; left: 0; width: var(--sidebar-w)` (`312px`), `z-index: 40`; `.sidebar-inner` padding `1.15rem 0.95rem 1.75rem`, `overflow-y: auto`, `overscroll-behavior: contain`.
- `.main`: `margin-left: var(--sidebar-w)`, padding `calc(var(--header-h) + clamp(1.5rem, 4vw, 3rem)) clamp(1.25rem, 4vw, 3.5rem) 4rem`.
- `.content-wrap`: `width: 100%; max-width: 78ch; margin: 0 auto` — the exact prose measure.
- `html` scroll offset: `scroll-padding-top: calc(var(--header-h) + 1.15rem)` (`+ 0.9rem` mobile).
- Desktop collapse animates **only** `transform` on the sidebar; `.main` margin switches in one layout pass to avoid reflow jank.

### 5.2 Responsive grids and sizing

| Container | Grid / sizing |
| --- | --- |
| `.landing-stats` | `repeat(auto-fit, minmax(128px, 1fr))`, `gap: 2px` |
| `.landing-index` | `repeat(auto-fill, minmax(min(100%, 250px), 1fr))`, `gap: 0.5rem` |
| `.table-scroll` | `max-width: 100%; overflow-x: auto`; inner `table { width: 100%; min-width: 30rem }` |
| `figure.diagram` | centered, `max-width: 100%`, `padding: clamp(0.7rem, 2.2vw, 1.35rem)`, SVG `max-width: 100%; height: auto` |
| `.search-dialog` | `width: min(680px, 100%)`, `max-height: min(72vh, 620px)`; overlay padding `clamp(3.5rem, 12vh, 8rem) 1rem 1rem` |
| Mobile `.sidebar` | `width: min(340px, 88vw)`, `height: 100vh / 100dvh`, `top: 0`, `z-index: 70`, `transform: translate3d(-104%, 0, 0)` |

### 5.3 Vertical rhythm

| Gap | Value |
| --- | --- |
| `.landing` | `padding-block: 2rem 2.4rem`; bottom border `2px solid #2a2a2a` |
| `.chapter` | `padding-block: clamp(2.1rem, 4.5vw, 3.3rem) clamp(2.6rem, 5vw, 4rem)`; `+ .chapter` has `2px solid #2a2a2a` top border |
| `.chapter-head` | `margin-bottom: clamp(1.3rem, 2.4vw, 1.9rem)` |
| `.chapter-overview` | `margin: 1.6rem 0 0.4rem`, `padding: 1rem 1.15rem 1.1rem`; `.overview-block + .overview-block` adds `1.15rem` margin + `1.15rem` padding + `1px solid #3a4a63` rule |
| `.group` | `margin-top: clamp(2.3rem, 5vw, 3.3rem)`; `.group + .group` adds `2px solid #262626` top border and `padding-top: clamp(1.8rem, 4vw, 2.6rem)` |
| `.group-head` | `margin: 0 0 1.4rem`, `padding: 0.78rem 1rem 0.82rem` |
| `.section.topic` | `margin-top: 1.85rem`; `.chapter-direct .section + .section` `margin-top: clamp(2rem, 4vw, 2.8rem)` |
| `.section-title` | topic `margin: 0 0 0.65rem; padding-left: 0.75rem`; direct `margin: 0 0 0.8rem; padding: 0 0 0.5rem 0.78rem` |
| Callouts / `.table-scroll` | `margin: 1.5rem 0`; callout padding `1.05rem 1.2rem 1.05rem 1.25rem` |
| `.eq` / `.formula` | `margin: 1.15rem 0` / `1.2rem 0`; padding `.5rem .85rem` / `.85rem 1rem` |
| `figure` / `figure.diagram` | `margin: 1.6rem 0` / `1.7rem auto`; `figcaption` `margin-top: 0.85rem` |
| `.site-footer` | `margin-top: clamp(1.5rem, 4vw, 3rem)`, `padding: 1.5rem 0 2.5rem`, `border-top: 2px solid #2a2a2a` |

### 5.4 Mobile deltas (`max-width: 860px`)

- `--header-h: 56px`, `body { font-size: 17px }`, smaller `.site-title`, `scroll-padding-top: calc(var(--header-h) + 0.9rem)`.
- `.main`: `margin-left: 0`, padding `calc(var(--header-h) + 1.45rem) clamp(1.05rem, 4.6vw, 1.75rem) 3rem`.
- `.sidebar-collapse` and `.sidebar-reopen` are hidden; `.menu-toggle` becomes the fixed top-left control; `.drawer-close` appears.
- `.sidebar-inner` adds `env(safe-area-inset-top, 0px)` and `env(safe-area-inset-bottom, 0px)`.
- `.sidebar-backdrop` has **no** `backdrop-filter` (avoids mobile GPU jank); fades opacity over `0.3s`; body scroll locks while `html.drawer-open` is set.
- Header content gets `padding-left: 4.35rem` so the top-left button never covers the title.

### 5.5 Stacking order and print

| Layer | z-index |
| --- | --- |
| `.sidebar` (desktop) | 40 |
| `.site-header` | 50 |
| `.sidebar-reopen` / `.menu-toggle` | 60 |
| `.sidebar-backdrop` (mobile) | 65 |
| `.sidebar` (mobile drawer) | 70 |
| `.skip-link` | 120 |
| `.search-overlay` | 130 |
| `.page-veil` (back-to-top curtain) | 300 |

`@media print` deliberately reverts to paper: `body { background: #fff; color: #000; font-size: 11pt }`; hide header, sidebar, backdrop, skip link, search trigger/overlay, page veil, reopen/menu buttons; `.main` margin/padding `0`, `.content-wrap { max-width: none }`; `.chapter { break-before: page }` (first chapter `auto`); `.tip, .warn, .note, figure, table, .eq { break-inside: avoid }`; links inherit color and lose underlines.

---

## 6. Title hierarchy: three solid blue saturation tiers

Hierarchy is created by **saturation**, not hue or gradient.

| Tier | Token | Hex | HSL | Applied to |
| --- | --- | --- | --- | --- |
| Label | `--title-label` | `#1a8cff` | `hsl(210, 100%, 55%)` | `Chapter 01` label, landing eyebrow, sidebar eyebrow |
| Main | `--title-main` | `#5f9be8` | `hsl(214, 75%, 64%)` | Site title, sidebar `Contents`, landing hero title, chapter `<h2>` |
| Subchapter | `--title-sub` | `#9bb8dd` | `hsl(214, 49%, 74%)` | Category headings, topic titles, direct-chapter subtitles |

Rules:

- Never swap the tiers; never use red or a gradient for a **theme** title.
- Glow matches the tier: `text-shadow` uses `rgba(var(--title-*-rgb), alpha)` with alpha `0.3–0.55`.
- Content `<h4>` inside `.section-body` is white (`--text`), `--font-body`, weight 700 — not a theme title.
- **Documented exceptions:**
  1. `.landing-title` has an `@supports (background-clip: text)` animated blue → white → red drift (`16s`); fallback is solid `--title-main`. Remove that block and `landing-title-drift` if strictly solid titles are required.
  2. `.section-body h4.worked-example` is red `--neon-red-light` with a 4px red left bar, red gradient fill and red glow; `.worked-example-label` in body copy is also red. This is a content-level callout heading, not a theme title tier.
  3. `.chapter-overview h4` uses `#dce8f8` (light-blue display subheading).

---

## 7. Red and blue neon system

### 7.1 Alternation

Assign `data-neon="red"` / `data-neon="blue"` alternately to top-level chapter/section blocks (first red, second blue, third red, ...):

```css
.chapter[data-neon="red"]  { --neon: #ff334d; --neon-rgb: 255, 51, 77;  --other-rgb: 59, 140, 255; }
.chapter[data-neon="blue"] { --neon: #3b8cff; --neon-rgb: 59, 140, 255; --other-rgb: 255, 51, 77; }
```

- `--neon` is the chapter's primary accent: category left bar, topic left bar, direct-subtitle left bar, list markers.
- `--other-rgb` is the opposite neon: category-header right border and far end of its fill, so category header fills **flip direction** from chapter to chapter.

### 7.2 Gradient inventory

| Element | Gradient | Motion |
| --- | --- | --- |
| Header bottom strip (`::after`) | `90deg`: `#3b8cff 0% → #ff334d 14% → #ff8698 24% → #9ec5ff 38% → #3b8cff 50%`, repeated over `200%` width | `header-rgb-flow`, `12s linear infinite`, translate `-50%` |
| Landing hero title | `90deg`: `#5f9be8 → #9ec5ff → #ffffff → #ff8698 → #ff334d → #ff8698 → #9ec5ff → #ffffff → #5f9be8`, `220%` width, clipped to text | `landing-title-drift`, `16s ease-in-out infinite alternate` |
| Landing title underline (`::after`) | `8rem × 3px`, repeated blue/red/light-blue stops, `200%` width | `title-bar-flow`, `9s linear infinite` |
| Category header fill | `linear-gradient(90deg, rgba(var(--neon-rgb),.14) 0%, rgba(var(--neon-rgb),.035) 55%, rgba(var(--other-rgb),.10) 100%)` | none |
| Chapter-overview panel | `linear-gradient(90deg, rgba(59,140,255,.11) 0%, rgba(59,140,255,.03) 55%, rgba(255,51,77,.07) 100%)` | none |
| Active TOC chapter / category / topic | `linear-gradient(90deg, rgba(59,140,255,.14–.20) 0%, rgba(255,51,77,.06–.09) 100%)` | none |
| Chapter-number rule (`::after`) | `linear-gradient(90deg, var(--neon-blue), var(--neon-red))` | none |
| Eyebrow accent line (`::after`) | `linear-gradient(90deg, var(--neon-red), var(--neon-blue))` | none |
| Worked-example heading | `linear-gradient(90deg, rgba(255,134,152,.16) 0%, rgba(255,134,152,.04) 100%)` | none |
| Search dialog ring | `2px solid var(--neon-blue)` + `0 0 0 1px rgba(255,51,77,.35)` outer ring | none |

### 7.3 Red/blue usage balance

- **Blue** is structural: links, active states, sidebar borders, table header tint, navigation focus.
- **Red** is contrast: hover borders/buttons, tip and warn callouts, search-trigger hover, sidebar collapse hover, alternating stat values, category-header right edge, focus ring.
- Body text stays on `--text` / `--text-soft`; colored body text is limited to `.term` (blue), links, `.worked-example-label` (red), `li::marker` (`--neon`), and alternating numeric accents in landing stats/cards.
- Callouts: `note` = blue border/ink; `tip` and `warn` = red border/ink.
- Diagram highlight tokens stay inside the red/blue family.

---

## 8. Shape, borders and glow

### 8.1 Square corners

```css
*, *::before, *::after { border-radius: 0 !important; }
```

No component may opt out. If the target stylesheet has existing radii, this universal reset neutralizes them.

### 8.2 Border hierarchy

| Element | Border |
| --- | --- |
| Header | `border-bottom: 0` + `2px` animated strip |
| Sidebar | `border-right: 2px solid rgba(59,140,255,.5)` |
| Sidebar buttons, search buttons, search trigger, drawer close | `2px solid #3a3a3a`; hover `--neon-red` |
| Top-left expand / mobile menu button | `2px solid var(--neon-blue)` + `0 0 0 1px rgba(255,51,77,.25)` ring |
| Landing cards / stats frame | `2px solid #363636` / `2px solid #3a3a3a` |
| Category header | `1px solid rgba(var(--neon-rgb),.42)`, `border-right-color: rgba(var(--other-rgb),.5)`, `border-left: 5px solid var(--neon)` |
| Topic title | `border-left: 3px solid rgba(var(--neon-rgb),.95)` |
| Direct-chapter subtitle | `border-left: 4px solid var(--neon)`, `border-bottom: 1px solid rgba(var(--neon-rgb),.35)` |
| Chapter overview | `1px solid #3c4d68`, `border-left: 4px solid var(--neon-blue)` |
| Callouts | `2px solid var(--callout-border)`, `border-left: 5px solid var(--callout-border)` |
| `.eq` / `.formula` / `figure.diagram` | `2px solid #303030` / `2px solid #343434` |
| Table outer frame | `2px solid #58749c` |
| Table cells | `1px solid #4e5f78` horizontal, `1px solid #40506a` vertical; last cell no right border |
| Table header row | `2px solid #7f9dc4` bottom rule; `#0b1a33` background |
| Table row headers | `2px solid #5f7da6` right rule; `rgba(59,140,255,.08)` fill |
| Search dialog | `2px solid var(--neon-blue)` + red outer ring |
| Chapter / group dividers | `2px solid #2a2a2a` / `#262626` |

### 8.3 Glow, not elevation

Use colored `box-shadow` and `text-shadow` for neon glow. Avoid large gray drop shadows on content cards; dark shadows are reserved for overlays (mobile drawer, search dialog). Glow alpha stays `0.08–0.35` on surfaces and `0.4–0.7` on hover/active.

### 8.4 Motion

| Motion | Timing |
| --- | --- |
| UI hover/color transitions | `0.18s ease` |
| Sidebar slide / general UI | `var(--ui-dur)` = `0.34s`, `var(--ui-ease)` |
| Expand button fade out / in | `0.22s ease` (visibility delayed `0.22s`) / `0.28s ease` with `0.16s` delay |
| Chapter / category accordion | `0.28s` / `0.26s` with `var(--ui-ease)` |
| Mobile drawer | `0.32s var(--ui-ease)`, visibility delayed `0.32s` on close |
| Header strip / landing title / underline | `12s linear infinite` / `16s ease-in-out infinite alternate` / `9s linear infinite` |
| Search overlay / dialog / result stagger | `0.2s ease-out` / `0.3s var(--ui-ease)` / `0.26s` with `calc(var(--i,0) * 24ms)` |
| Search hit pulse / clear | `2.4s ease-out`, cleared after `2600ms` |

`@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto` and forces `animation-duration` and `transition-duration` to `0.01ms` with one iteration, stopping all decorative motion.

Accessibility requirements: red focus ring, blue selection, skip link, `aria-expanded` / `aria-controls` / `aria-hidden` / `inert` / `tabindex` managed on accordion panels, mobile drawer with focus trap + Escape + backdrop close + scroll lock, body copy never placed directly on saturated neon fills.

---

## 9. Complete drop-in stylesheet

Paste this block as the target page's stylesheet (or append it **after** existing CSS so it wins). It is a complete, self-contained implementation of every rule above.

```css
/* ==========================================================================
   Pure Black Red/Blue Neon — complete drop-in stylesheet
   ========================================================================== */

:root,
html[data-theme="dark"] {
  color-scheme: dark;
  --bg: #000000;
  --bg-soft: #050505;
  --surface: #050505;
  --surface-2: #0a0a0a;
  --sidebar-bg: #020202;
  --header-bg: rgba(0, 0, 0, 0.88);
  --text: #f2f5f9;
  --text-soft: #c7d0dc;
  --text-muted: #929eae;
  --text-faint: #687384;
  --rule: #262626;
  --rule-strong: #3d3d3d;
  --accent: #3b8cff;
  --accent-hover: #86b9ff;
  --accent-strong: #d4e4ff;
  --accent-soft: rgba(59, 140, 255, 0.14);
  --accent-tint: rgba(59, 140, 255, 0.07);
  --accent-contrast: #000000;
  --focus: #ff334d;
  --selection-bg: rgba(59, 140, 255, 0.32);
  --code-bg: #07090d;
  --table-head-bg: #07101f;
  --table-stripe-bg: #04060a;
  --diagram-bg: #020305;
  --backdrop: rgba(0, 0, 0, 0.84);
  --shadow-drawer: 0 24px 80px rgba(0, 0, 0, 0.85);
  --note-bg: #040a18;
  --note-border: #3b8cff;
  --note-ink: #d4e4ff;
  --tip-bg: #140508;
  --tip-border: #ff334d;
  --tip-ink: #ffd4da;
  --warn-bg: #160608;
  --warn-border: #ff4d5e;
  --warn-ink: #ffd9de;
  --term-color: #86b9ff;
  --missing-ink: #d4e4ff;
  --scroll-thumb: #3a3a3a;
  --ink: var(--text);
  --paper: var(--bg);
  --muted: var(--text-muted);
  --line: var(--rule-strong);
  --diagram-stroke: var(--text);
  --diagram-accent: var(--accent);
  --diagram-muted: var(--text-muted);
  --diagram-paper: var(--diagram-bg);
  --diagram-warn: var(--warn-border);
  --chem-orange: #ff6b6b;
  --chem-green: #4da3ff;
  --chem-purple: #ff4d8d;
  --chem-yellow: #9ec5ff;
  --neon-blue: #3b8cff;
  --neon-blue-light: #93c5ff;
  --neon-blue-light-rgb: 147, 197, 255;
  --neon-red: #ff334d;
  --neon-red-light: #ff8698;
  --neon-red-light-rgb: 255, 134, 152;
  --title-label: #1a8cff;
  --title-label-rgb: 26, 140, 255;
  --title-main: #5f9be8;
  --title-main-rgb: 95, 155, 232;
  --title-sub: #9bb8dd;
  --title-sub-rgb: 155, 184, 221;
  --header-h: 64px;
  --sidebar-w: 312px;
  --ui-dur: 0.34s;
  --ui-ease: cubic-bezier(0.22, 0.8, 0.3, 1);
  --font-body: "Segoe UI Variable Text", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-display: "Segoe UI Variable Display", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, "Noto Sans", sans-serif;
  --font-mono: ui-monospace, "Cascadia Code", "Cascadia Mono", "SF Mono", SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace;
}

/* Square corners and base ------------------------------------------------ */

*, *::before, *::after {
  box-sizing: border-box;
  border-radius: 0 !important;
}

html {
  min-height: 100%;
  background: var(--bg);
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--header-h) + 1.15rem);
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

html, body { background: #000000; }

body {
  margin: 0;
  min-height: 100vh;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 18px;
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

h1, h2, h3, h4, h5, h6 {
  margin: 0;
  color: var(--text);
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.012em;
}

p { margin: 0 0 1.05em; }
img { max-width: 100%; height: auto; }
button { -webkit-appearance: none; appearance: none; font: inherit; color: inherit; }

a {
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.18em;
}

a:hover { color: var(--accent-hover); text-shadow: 0 0 12px rgba(59, 140, 255, 0.45); }

:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
::selection { background: var(--selection-bg); color: #ffffff; }

* { scrollbar-width: thin; scrollbar-color: var(--scroll-thumb) transparent; }
.sidebar-inner::-webkit-scrollbar,
.table-scroll::-webkit-scrollbar,
.eq::-webkit-scrollbar,
.formula::-webkit-scrollbar,
pre::-webkit-scrollbar { width: 8px; height: 8px; }
.sidebar-inner::-webkit-scrollbar-thumb,
.table-scroll::-webkit-scrollbar-thumb,
.eq::-webkit-scrollbar-thumb,
.formula::-webkit-scrollbar-thumb,
pre::-webkit-scrollbar-thumb { background: var(--scroll-thumb); }

.visually-hidden {
  position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

.skip-link {
  position: fixed; top: 0.65rem; left: 0.65rem; z-index: 120;
  padding: 0.6rem 1rem; border: 2px solid var(--neon-blue);
  background: var(--accent); color: var(--accent-contrast);
  font-size: 0.9rem; font-weight: 700; text-decoration: none;
  transform: translateY(-200%); transition: transform 0.18s ease;
}
.skip-link:focus { transform: translateY(0); color: var(--accent-contrast); }

/* Header and animated RGB strip ------------------------------------------ */

.site-header {
  position: fixed; top: 0; left: 0; right: 0; z-index: 50;
  height: var(--header-h);
  background: var(--header-bg);
  border-bottom: 0;
  overflow: hidden;
  -webkit-backdrop-filter: blur(14px) saturate(1.15);
  backdrop-filter: blur(14px) saturate(1.15);
  box-shadow: 0 2px 0 rgba(255, 51, 77, 0.18), 0 0 22px rgba(59, 140, 255, 0.16);
}

.site-header::after {
  content: "";
  position: absolute; left: 0; bottom: 0; width: 200%; height: 2px;
  background: linear-gradient(90deg,
    #3b8cff 0%, #ff334d 14%, #ff8698 24%, #9ec5ff 38%, #3b8cff 50%,
    #ff334d 64%, #ff8698 74%, #9ec5ff 88%, #3b8cff 100%);
  animation: header-rgb-flow 12s linear infinite;
  pointer-events: none;
  will-change: transform;
}

@keyframes header-rgb-flow {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}

.header-inner {
  display: flex; align-items: center; gap: 0.75rem; height: 100%;
  padding: 0 clamp(1rem, 2.2vw, 2rem);
}

.site-title {
  flex: 1 1 auto; min-width: 0; margin: 0; overflow: hidden;
  font-family: var(--font-display);
  font-size: clamp(0.92rem, 0.84rem + 0.25vw, 1.12rem);
  font-weight: 600; line-height: 1.25; letter-spacing: 0.01em;
  white-space: nowrap; text-overflow: ellipsis;
}
.site-title a {
  color: var(--title-main); text-decoration: none;
  text-shadow: 0 0 12px rgba(var(--title-main-rgb), 0.45);
}
.site-title a:hover {
  color: #8fc0ff;
  text-shadow: 0 0 16px rgba(var(--title-main-rgb), 0.65);
}

.search-trigger,
.sidebar-collapse,
.drawer-close,
.search-close {
  display: inline-flex; align-items: center; justify-content: center;
  border: 2px solid #3a3a3a; background: #050505; color: #cfd8e3;
  cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease,
              color 0.18s ease, box-shadow 0.18s ease;
}
.search-trigger {
  gap: 0.45rem; height: 36px; padding: 0 0.6rem;
  background: #030303; color: #dbe8ff; font-size: 0.7rem; font-weight: 600;
}
.search-trigger:hover,
.sidebar-collapse:hover,
.drawer-close:hover,
.search-close:hover {
  border-color: var(--neon-red);
  background: rgba(255, 51, 77, 0.1);
  color: var(--neon-red);
  box-shadow: 0 0 16px rgba(255, 51, 77, 0.32);
}
.sidebar-collapse, .drawer-close { width: 34px; height: 34px; flex: none; }
.drawer-close { width: 36px; height: 36px; display: none; color: #e8f9ff; }
.search-close { width: 32px; height: 32px; flex: none; }
.search-trigger-key {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 1.5em; height: 1.5em; padding: 0 0.3em;
  border: 1px solid #3a3a3a; background: #0a0a0a;
  color: #9fb0c0; font-family: var(--font-mono); font-size: 0.78em;
}
.search-trigger svg, .sidebar-collapse svg, .drawer-close svg,
.search-close svg, .menu-toggle svg, .sidebar-reopen svg { display: block; }

/* Top-left expand / mobile menu button ----------------------------------- */

.sidebar-reopen {
  position: fixed; top: 13px; left: 14px; z-index: 60;
  display: inline-flex; align-items: center; justify-content: center;
  width: 38px; height: 38px; padding: 0;
  border: 2px solid var(--neon-blue); background: #000000;
  color: var(--neon-blue); cursor: pointer;
  box-shadow: 0 0 0 1px rgba(255, 51, 77, 0.25), 0 0 16px rgba(59, 140, 255, 0.4);
  opacity: 0; visibility: hidden; pointer-events: none; transform: translateX(-6px);
  transition: opacity 0.22s ease, transform 0.22s ease, visibility 0s linear 0.22s,
              background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}
html.sidebar-collapsed .sidebar-reopen {
  opacity: 1; visibility: visible; pointer-events: auto; transform: translateX(0);
  transition: opacity 0.28s ease 0.16s, transform 0.28s ease 0.16s, visibility 0s linear 0s,
              background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}
.sidebar-reopen:hover, .menu-toggle:hover {
  border-color: var(--neon-red); background: var(--neon-red);
  color: #000000; box-shadow: 0 0 24px rgba(255, 51, 77, 0.7);
}
.menu-toggle {
  display: none; flex: none; align-items: center; justify-content: center;
  width: 38px; height: 38px; padding: 0;
  transition: opacity 0.22s ease, transform 0.22s ease, visibility 0s linear 0.22s,
              background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}

@media (min-width: 861px) {
  html.sidebar-collapsed .sidebar { transform: translate3d(-100%, 0, 0); }
  html.sidebar-collapsed .main { margin-left: 0; }
  html.sidebar-collapsed .header-inner { padding-left: 4.4rem; }
}

/* Sidebar and three-level TOC -------------------------------------------- */

.sidebar {
  position: fixed; top: var(--header-h); bottom: 0; left: 0; z-index: 40;
  width: var(--sidebar-w); background: var(--sidebar-bg);
  border-right: 2px solid rgba(59, 140, 255, 0.5);
  box-shadow: 2px 0 0 rgba(59, 140, 255, 0.12), 0 0 28px rgba(59, 140, 255, 0.1);
  transition: transform var(--ui-dur) var(--ui-ease);
  will-change: transform;
}
.sidebar-inner {
  height: 100%; overflow-y: auto; overscroll-behavior: contain;
  padding: 1.15rem 0.95rem 1.75rem;
}
.sidebar-head {
  display: flex; align-items: flex-start; justify-content: space-between;
  gap: 0.5rem; padding: 0.2rem 0.45rem 1rem;
  margin-bottom: 0.35rem; padding-bottom: 0.85rem;
  border-bottom: 2px solid #2c2c2c;
}
.sidebar-eyebrow {
  margin: 0 0 0.2rem; color: var(--title-label);
  font-size: 0.68rem; font-weight: 700; line-height: 1.4; letter-spacing: 0.01em;
  text-shadow: 0 0 10px rgba(var(--title-label-rgb), 0.5);
}
.sidebar-title {
  margin: 0; color: var(--title-main); font-family: var(--font-display);
  font-size: 1.32rem; font-weight: 600; line-height: 1.15; letter-spacing: -0.01em;
  text-shadow: 0 0 12px rgba(var(--title-main-rgb), 0.4);
}
.sidebar-foot {
  margin: 1.15rem 0.5rem 0; padding-top: 0.95rem;
  border-top: 2px solid #2c2c2c; color: var(--text-faint);
  font-size: 0.69rem; line-height: 1.6; letter-spacing: 0.025em;
}
.sidebar-backdrop { display: none; }

.toc, .toc-topics { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
.toc { gap: 0.18rem; }
.toc-chapter-item { position: relative; }

.toc-chapter {
  display: flex; align-items: flex-start; gap: 0.65rem; width: 100%;
  padding: 0.58rem 0.5rem 0.58rem 0.55rem;
  border: 1px solid transparent; border-left: 3px solid transparent;
  background: transparent; color: var(--text-soft);
  font-family: var(--font-body); font-size: 0.92rem; font-weight: 500;
  line-height: 1.38; text-align: left; cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.toc-chapter:hover {
  border-color: rgba(59, 140, 255, 0.3); border-left-color: var(--neon-blue);
  background: rgba(59, 140, 255, 0.06); color: #ffffff;
}
.toc-chapter[aria-expanded="true"],
.toc-chapter-item.is-open > .toc-chapter {
  border-color: rgba(59, 140, 255, 0.32); border-left-color: var(--neon-blue);
  background: linear-gradient(90deg, rgba(59, 140, 255, 0.14) 0%, rgba(255, 51, 77, 0.06) 100%);
  color: #ffffff;
}
.toc-chapter-item.is-active > .toc-chapter {
  border-color: rgba(59, 140, 255, 0.45); border-left-color: var(--neon-blue);
  background: linear-gradient(90deg, rgba(59, 140, 255, 0.2) 0%, rgba(255, 51, 77, 0.09) 100%);
  color: #ffffff;
}
.toc-num {
  flex: none; min-width: 1.75em; padding-top: 0.15em;
  color: var(--text-faint); font-family: var(--font-mono);
  font-size: 0.67rem; font-weight: 600; letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}
.toc-chapter[aria-expanded="true"] .toc-num,
.toc-chapter-item.is-active > .toc-chapter .toc-num {
  color: var(--neon-blue); text-shadow: 0 0 10px rgba(59, 140, 255, 0.55);
}
.toc-chapter-title { flex: 1 1 auto; min-width: 0; font-weight: 600; letter-spacing: -0.003em; }
.toc-chevron {
  flex: none; width: 16px; height: 16px; margin-top: 0.16em;
  color: var(--text-faint); transition: transform 0.28s ease, color 0.18s ease;
}
.toc-chapter[aria-expanded="true"] .toc-chevron,
.toc-group-toggle[aria-expanded="true"] .toc-chevron {
  transform: rotate(90deg); color: var(--neon-blue);
}

.toc-chapter-panel, .toc-group-panel {
  display: grid; grid-template-rows: 0fr;
  transition: grid-template-rows 0.28s var(--ui-ease);
  contain: layout paint;
}
.toc-group-panel { transition-duration: 0.26s; }
.toc-chapter-panel.is-open, .toc-group-panel.is-open { grid-template-rows: 1fr; }
.toc-chapter-inner, .toc-group-inner { min-height: 0; overflow: hidden; contain: layout paint; }
.toc.no-anim .toc-chapter-panel,
.toc.no-anim .toc-group-panel,
.toc.no-anim .toc-chevron { transition: none; }

.toc-group { margin: 0.1rem 0.2rem 0.1rem 0.55rem; border-left: 2px solid #303030; }
.toc-group-toggle {
  display: flex; align-items: center; gap: 0.5rem; width: 100%;
  padding: 0.44rem 0.5rem 0.44rem 0.6rem;
  border: 0; border-left: 3px solid transparent;
  background: transparent; color: var(--text-muted);
  font-family: var(--font-body); font-size: 0.72rem; font-weight: 700;
  line-height: 1.3; letter-spacing: 0.01em; text-align: left; cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease,
              border-color 0.18s ease, text-shadow 0.18s ease;
}
.toc-group-toggle:hover { border-left-color: var(--neon-blue); background: rgba(59, 140, 255, 0.07); color: var(--neon-blue); }
.toc-group-toggle[aria-expanded="true"] {
  border-left-color: var(--neon-blue);
  background: linear-gradient(90deg, rgba(59, 140, 255, 0.16) 0%, rgba(255, 51, 77, 0.06) 100%);
  color: var(--neon-blue); text-shadow: 0 0 10px rgba(59, 140, 255, 0.4);
}
.toc-group-name { flex: 1 1 auto; min-width: 0; }

.toc-topics { margin: 0; padding: 0.1rem 0 0.4rem; list-style: none; }
.toc-topics-direct { padding: 0.15rem 0.3rem 0.6rem 0.6rem; }
.toc-topic {
  display: block; width: 100%; margin: 0;
  padding: 0.42rem 0.55rem 0.42rem 0.78rem;
  border: 0; border-left: 2px solid #363636;
  background: transparent; color: var(--text-muted);
  font-family: var(--font-body); font-size: 0.8rem; font-weight: 500;
  line-height: 1.4; text-align: left; cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.toc-topic:hover {
  border-left-color: var(--neon-blue); background: rgba(59, 140, 255, 0.07); color: #ffffff;
}
.toc-topic.is-active {
  border-left: 3px solid var(--neon-blue);
  background: linear-gradient(90deg, rgba(59, 140, 255, 0.2) 0%, rgba(255, 51, 77, 0.07) 100%);
  color: var(--neon-blue); font-weight: 600;
  text-shadow: 0 0 8px rgba(59, 140, 255, 0.3);
}

/* Main column and landing ------------------------------------------------ */

.main {
  margin-left: var(--sidebar-w);
  padding: calc(var(--header-h) + clamp(1.5rem, 4vw, 3rem)) clamp(1.25rem, 4vw, 3.5rem) 4rem;
  outline: none;
}
.content-wrap { width: 100%; max-width: 78ch; margin: 0 auto; }

.landing { padding-block: 2rem 2.4rem; border-bottom: 2px solid #2a2a2a; }
.landing-eyebrow {
  display: flex; align-items: center; gap: 0.65rem;
  margin: 0 0 0.6rem; color: var(--title-label);
  font-size: 0.73rem; font-weight: 700; line-height: 1.5; letter-spacing: 0.01em;
  text-shadow: 0 0 10px rgba(var(--title-label-rgb), 0.5);
}
.landing-eyebrow::after {
  content: ""; flex: 0 1 2.6rem; height: 1px;
  background: linear-gradient(90deg, var(--neon-red) 0%, var(--neon-blue) 100%);
  box-shadow: 0 0 12px rgba(255, 51, 77, 0.55), 0 0 12px rgba(59, 140, 255, 0.35);
}
.landing-title {
  margin: 0 0 1.2rem; color: var(--title-main); font-family: var(--font-display);
  font-size: clamp(2.05rem, 1.55rem + 1.9vw, 2.85rem); font-weight: 600;
  line-height: 1.06; letter-spacing: -0.026em; text-wrap: balance;
  text-shadow: 0 0 10px rgba(var(--title-main-rgb), 0.5), 0 0 28px rgba(255, 51, 77, 0.28);
}
@supports ((-webkit-background-clip: text) or (background-clip: text)) {
  .landing-title {
    color: transparent;
    -webkit-text-fill-color: transparent;
    text-shadow: none;
    background-image: linear-gradient(90deg,
      #5f9be8 0%, #9ec5ff 14%, #ffffff 24%, #ff8698 36%, #ff334d 46%,
      #ff8698 56%, #9ec5ff 66%, #ffffff 76%, #5f9be8 88%, #5f9be8 100%);
    background-size: 220% 100%;
    background-position: 0% 50%;
    -webkit-background-clip: text;
    background-clip: text;
    filter: drop-shadow(0 0 12px rgba(var(--title-main-rgb), 0.38)) drop-shadow(0 0 26px rgba(255, 51, 77, 0.2));
    animation: landing-title-drift 16s ease-in-out infinite alternate;
  }
}
@keyframes landing-title-drift {
  from { background-position: 0% 50%; }
  to   { background-position: 100% 50%; }
}
.landing-title::after {
  content: ""; display: block; width: 8rem; height: 3px; margin-top: 0.65rem;
  background: linear-gradient(90deg,
    var(--neon-blue) 0%, var(--neon-red) 12%, #9ec5ff 25%, var(--neon-red) 37%, var(--neon-blue) 50%,
    var(--neon-red) 62%, #9ec5ff 75%, var(--neon-red) 87%, var(--neon-blue) 100%);
  background-size: 200% 100%;
  box-shadow: 0 0 12px rgba(59, 140, 255, 0.45), 0 0 12px rgba(255, 51, 77, 0.35);
  animation: title-bar-flow 9s linear infinite;
}
@keyframes title-bar-flow {
  from { background-position: 0% 50%; }
  to   { background-position: 100% 50%; }
}
.landing-lead {
  max-width: 68ch; margin: 0 0 1.35rem;
  color: var(--text-soft); font-size: 0.98rem; line-height: 1.65;
}
.landing-lead strong { color: #ffffff; font-weight: 700; }

.landing-stats {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(128px, 1fr));
  gap: 2px; margin: 0 0 1.2rem; padding: 0;
  border: 2px solid #3a3a3a; background: #3a3a3a;
  overflow: hidden; list-style: none;
}
.landing-stat { padding: 0.9rem 1rem; background: #040404; }
.landing-stat-value {
  display: block; color: var(--neon-blue); font-family: var(--font-display);
  font-size: 1.65rem; font-weight: 600; line-height: 1.1;
  letter-spacing: -0.02em; font-variant-numeric: tabular-nums;
  text-shadow: 0 0 12px rgba(59, 140, 255, 0.45);
}
.landing-stat:nth-child(even) .landing-stat-value {
  color: var(--neon-red); text-shadow: 0 0 12px rgba(255, 51, 77, 0.45);
}
.landing-stat-label {
  display: block; margin-top: 0.15rem;
  color: var(--text-muted); font-size: 0.76rem; line-height: 1.4;
}
.landing-index-head {
  margin: 0 0 0.6rem; color: var(--text-faint);
  font-size: 0.73rem; font-weight: 700; letter-spacing: 0.01em;
}
.landing-index {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
  gap: 0.5rem; margin: 0; padding: 0; list-style: none;
}
.landing-card {
  display: flex; align-items: baseline; gap: 0.7rem; width: 100%;
  padding: 0.7rem 0.9rem; border: 2px solid #363636; background: #030303;
  color: var(--text); font-family: var(--font-body);
  font-size: 0.9rem; font-weight: 600; line-height: 1.35;
  text-align: left; cursor: pointer;
  transition: border-color 0.18s ease, background-color 0.18s ease,
              color 0.18s ease, box-shadow 0.18s ease;
}
.landing-card-num {
  flex: none; min-width: 1.6em; font-family: var(--font-mono);
  font-size: 0.7rem; font-weight: 600; font-variant-numeric: tabular-nums;
}
.landing-card:nth-child(odd) .landing-card-num { color: var(--neon-blue); }
.landing-card:nth-child(even) .landing-card-num { color: var(--neon-red); }
.landing-card:hover {
  border-color: var(--neon-blue); background: rgba(59, 140, 255, 0.08);
  color: #ffffff; box-shadow: 0 0 20px rgba(59, 140, 255, 0.2);
}
.landing-card:nth-child(even):hover {
  border-color: var(--neon-red); background: rgba(255, 51, 77, 0.08);
  box-shadow: 0 0 20px rgba(255, 51, 77, 0.2);
}
.landing-card:hover .landing-card-num { color: var(--neon-blue); }
.landing-card:nth-child(even):hover .landing-card-num { color: var(--neon-red); }

/* Chapters, overview, categories, topics --------------------------------- */

.chapter {
  padding-block: clamp(2.1rem, 4.5vw, 3.3rem) clamp(2.6rem, 5vw, 4rem);
}
.chapter + .chapter { border-top: 2px solid #2a2a2a; }
.chapter[data-neon="red"]  { --neon: #ff334d; --neon-rgb: 255, 51, 77;  --other-rgb: 59, 140, 255; }
.chapter[data-neon="blue"] { --neon: #3b8cff; --neon-rgb: 59, 140, 255; --other-rgb: 255, 51, 77; }

.chapter-head { margin-bottom: clamp(1.3rem, 2.4vw, 1.9rem); }
.chapter-number {
  display: flex; align-items: center; gap: 0.65rem;
  margin: 0 0 0.4rem; color: var(--title-label);
  font-size: 0.73rem; font-weight: 700; line-height: 1.5; letter-spacing: 0.2em;
  text-shadow: 0 0 10px rgba(var(--title-label-rgb), 0.55);
}
.chapter-number::after {
  content: ""; flex: 0 1 2.6rem; height: 1px; opacity: 0.85;
  background: linear-gradient(90deg, var(--neon-blue) 0%, var(--neon-red) 100%);
  box-shadow: 0 0 12px rgba(59, 140, 255, 0.45), 0 0 12px rgba(255, 51, 77, 0.35);
}
.chapter-head h2 {
  margin: 0; color: var(--title-main); font-family: var(--font-display);
  font-size: clamp(2.05rem, 1.55rem + 1.8vw, 2.75rem); font-weight: 600;
  line-height: 1.08; letter-spacing: -0.024em; text-wrap: balance;
  text-shadow: 0 0 8px rgba(var(--title-main-rgb), 0.55), 0 0 24px rgba(var(--title-main-rgb), 0.3);
}

.chapter-overview {
  margin: 1.6rem 0 0.4rem; padding: 1rem 1.15rem 1.1rem;
  border: 1px solid #3c4d68; border-left: 4px solid var(--neon-blue);
  background: linear-gradient(90deg, rgba(59, 140, 255, 0.11) 0%, rgba(59, 140, 255, 0.03) 55%, rgba(255, 51, 77, 0.07) 100%);
  box-shadow: 0 0 0 1px rgba(255, 51, 77, 0.08), 0 0 22px rgba(59, 140, 255, 0.08);
}
.chapter-overview::before {
  content: "Chapter overview"; display: block; margin-bottom: 0.65rem;
  color: var(--title-label); font-family: var(--font-mono);
  font-size: 0.7rem; font-weight: 600; letter-spacing: 0.02em;
  text-shadow: 0 0 10px rgba(var(--title-label-rgb), 0.4);
}
.chapter-overview .overview-block + .overview-block {
  margin-top: 1.15rem; padding-top: 1.15rem; border-top: 1px solid #3a4a63;
}
.chapter-overview h4 {
  margin: 1.2rem 0 0.55rem; color: #dce8f8;
  font-family: var(--font-display); font-size: 1.08rem; font-weight: 600;
}
.chapter-overview .overview-block > h4:first-child { margin-top: 0; }
.chapter-overview p, .chapter-overview li { font-size: 0.94rem; }
.chapter-overview .table-scroll { margin: 0.9rem 0 0.2rem; }

.group { margin-top: clamp(2.3rem, 5vw, 3.3rem); padding-top: 0.1rem; }
.group + .group {
  border-top: 2px solid #262626;
  padding-top: clamp(1.8rem, 4vw, 2.6rem);
}
.group-head {
  margin: 0 0 1.4rem; padding: 0.78rem 1rem 0.82rem 1rem;
  border: 1px solid rgba(var(--neon-rgb), 0.42);
  border-right-color: rgba(var(--other-rgb), 0.5);
  border-left: 5px solid var(--neon);
  background: linear-gradient(90deg, rgba(var(--neon-rgb), 0.14) 0%, rgba(var(--neon-rgb), 0.035) 55%, rgba(var(--other-rgb), 0.1) 100%);
  box-shadow: -2px 0 22px rgba(var(--neon-rgb), 0.28), inset 0 0 0 1px rgba(var(--other-rgb), 0.08);
}
.group-index {
  margin: 0 0 0.2rem; color: rgba(var(--neon-rgb), 0.9);
  font-family: var(--font-mono); font-size: 0.64rem; font-weight: 600;
  line-height: 1.4; letter-spacing: 0.18em;
}
.chapter .group-title {
  margin: 0; color: var(--title-sub); font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.25rem + 1vw, 2rem); font-weight: 600; line-height: 1.1;
  text-shadow: 0 0 7px rgba(var(--title-sub-rgb), 0.5), 0 0 18px rgba(var(--title-sub-rgb), 0.28);
}
.group-blurb { margin: 0.35rem 0 0; color: var(--text-muted); font-size: 0.82rem; line-height: 1.5; }

.section + .section { margin-top: clamp(2rem, 4vw, 2.9rem); }
.section > .section-title { margin-top: 0; }
.section-body > :first-child { margin-top: 0; }
.section-body > :last-child { margin-bottom: 0; }
.section.topic, .section.topic + .section.topic { margin-top: 1.85rem; }
.chapter .topic > .section-title {
  margin: 0 0 0.65rem; padding-left: 0.75rem;
  border-left: 3px solid rgba(var(--neon-rgb), 0.95);
  color: var(--title-sub); font-family: var(--font-display);
  font-size: clamp(1.2rem, 1.1rem + 0.45vw, 1.42rem); font-weight: 600;
  line-height: 1.25; letter-spacing: -0.005em;
  text-shadow: 0 0 8px rgba(var(--title-sub-rgb), 0.35), 0 0 18px rgba(var(--title-sub-rgb), 0.18);
}
.chapter-direct .section + .section { margin-top: clamp(2rem, 4vw, 2.8rem); }
.chapter-direct .section > .section-title {
  margin: 0 0 0.8rem; padding: 0 0 0.5rem 0.78rem;
  border-left: 4px solid var(--neon);
  border-bottom: 1px solid rgba(var(--neon-rgb), 0.35);
  color: var(--title-sub); font-family: var(--font-display);
  font-size: clamp(1.35rem, 1.2rem + 0.6vw, 1.65rem); font-weight: 600;
  line-height: 1.2; letter-spacing: 0.005em;
  text-shadow: 0 0 8px rgba(var(--title-sub-rgb), 0.45), 0 0 20px rgba(var(--title-sub-rgb), 0.24);
}

.chapter p { margin: 0 0 1.05em; }
.chapter ul, .chapter ol { margin: 0 0 1.05em; padding-left: 1.45em; }
.chapter li { margin: 0 0 0.38em; padding-left: 0.15em; }
.chapter li::marker { color: var(--neon, var(--accent)); }
.chapter li > ul, .chapter li > ol { margin-top: 0.38em; margin-bottom: 0; }
.chapter li > p { margin-bottom: 0.55em; }
.chapter li:last-child { margin-bottom: 0; }
.chapter strong, .chapter b { font-weight: 700; }
.chapter hr { margin: 2rem 0; border: 0; border-top: 1px solid var(--rule); }
.chapter blockquote {
  margin: 1.4rem 0; padding: 0.15rem 0 0.15rem 1rem;
  border-left: 2px solid var(--rule-strong); color: var(--text-soft);
}
.chapter mark { padding: 0 0.15em; background: var(--selection-bg); color: inherit; }
.chapter sub, .chapter sup, .eq sub, .eq sup, .formula sub, .formula sup {
  font-size: 0.74em; line-height: 0;
}

.chapter h4 {
  margin: 1.8rem 0 0.5rem; font-family: var(--font-body);
  font-size: clamp(1.18rem, 1.1rem + 0.35vw, 1.32rem);
  font-weight: 700; line-height: 1.35; letter-spacing: 0;
}
.chapter .section-body h4.worked-example {
  margin: 1.9rem 0 0.75rem; padding: 0.45rem 0.75rem;
  border-left: 4px solid var(--neon-red-light);
  background: linear-gradient(90deg, rgba(var(--neon-red-light-rgb), 0.16) 0%, rgba(var(--neon-red-light-rgb), 0.04) 100%);
  box-shadow: -2px 0 18px rgba(var(--neon-red-light-rgb), 0.18), inset 0 0 0 1px rgba(var(--neon-red-light-rgb), 0.12);
  color: var(--neon-red-light); font-family: var(--font-display);
  font-size: clamp(1.24rem, 1.15rem + 0.45vw, 1.42rem); font-weight: 700;
  text-shadow: 0 0 10px rgba(var(--neon-red-light-rgb), 0.6), 0 0 24px rgba(var(--neon-red-light-rgb), 0.28);
}
.chapter strong.worked-example-label {
  color: var(--neon-red-light);
  text-shadow: 0 0 9px rgba(var(--neon-red-light-rgb), 0.5), 0 0 20px rgba(var(--neon-red-light-rgb), 0.22);
}

/* Content surfaces ------------------------------------------------------- */

.term {
  color: var(--term-color); font-weight: 700;
  text-shadow: 0 0 10px rgba(59, 140, 255, 0.22);
}
.chapter code {
  padding: 0.12em 0.38em; border: 1px solid #3a3a3a; background: var(--code-bg);
  font-family: var(--font-mono); font-size: 0.87em; overflow-wrap: break-word;
}
.chapter pre {
  margin: 1.3em 0; padding: 0.9em 1em; border: 2px solid #303030;
  background: var(--code-bg); font-family: var(--font-mono);
  font-size: 0.86em; line-height: 1.6; overflow-x: auto; white-space: pre;
}
.chapter pre code { padding: 0; border: 0; background: transparent; font-size: inherit; }
.eq, .formula {
  display: block; margin: 1.15rem 0; border: 2px solid #303030;
  background: var(--code-bg); color: var(--text);
  font-family: var(--font-mono); font-size: 0.9em;
  white-space: pre-wrap; overflow-x: auto;
}
.eq { padding: 0.5rem 0.85rem; line-height: 1.65; letter-spacing: -0.01em; text-align: center; }
.formula { margin: 1.2rem 0; padding: 0.85rem 1rem; line-height: 1.75; }
.chem { white-space: nowrap; font-feature-settings: "lnum" 1; }
.chem sub, .chem sup { font-size: 0.72em; line-height: 0; }

.note, .tip, .warn {
  --callout-bg: var(--note-bg);
  --callout-border: var(--note-border);
  --callout-ink: var(--note-ink);
  margin: 1.5rem 0; padding: 1.05rem 1.2rem 1.05rem 1.25rem;
  border: 2px solid var(--callout-border);
  border-left: 5px solid var(--callout-border);
  background: var(--callout-bg); color: var(--callout-ink);
  font-size: 0.95em; line-height: 1.66;
}
.tip { --callout-bg: var(--tip-bg); --callout-border: var(--tip-border); --callout-ink: var(--tip-ink); }
.warn { --callout-bg: var(--warn-bg); --callout-border: var(--warn-border); --callout-ink: var(--warn-ink); }
.note > :first-child, .tip > :first-child, .warn > :first-child { margin-top: 0; }
.note > :last-child, .tip > :last-child, .warn > :last-child { margin-bottom: 0; }
.note p, .tip p, .warn p { margin-bottom: 0.8em; }
.note a, .tip a, .warn a { color: inherit; text-decoration-color: currentColor; }

.badge {
  display: inline-flex; align-items: center; gap: 0.35em; vertical-align: middle;
  margin: 0 0.1em; padding: 0.16em 0.68em 0.18em;
  border: 1px solid var(--accent); background: var(--accent-soft);
  color: var(--accent-strong); font-size: 0.68em; font-weight: 700;
  line-height: 1.45; white-space: nowrap;
}
.same-as {
  display: inline; color: var(--accent); font-weight: 600;
  text-decoration: underline; text-decoration-style: dotted;
  text-underline-offset: 0.18em; cursor: pointer;
  background: none; border: 0; padding: 0; font-family: inherit; font-size: inherit;
}
.same-as:hover { color: var(--accent-hover); text-decoration-style: solid; }

.table-scroll {
  max-width: 100%; margin: 1.5rem 0; overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 2px solid #58749c; background: #03060b;
  box-shadow: 0 0 0 1px rgba(59, 140, 255, 0.18), 0 0 20px rgba(59, 140, 255, 0.08);
}
.table-scroll:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }
.table-scroll > table { width: 100%; min-width: 30rem; margin: 0; border-collapse: collapse; }
.table-scroll > table:not(.data) { font-size: 0.92em; line-height: 1.55; }
.table-scroll > table:not(.data) th,
.table-scroll > table:not(.data) td {
  padding: 0.6rem 0.8rem; border-bottom: 1px solid #4e5f78;
  border-right: 1px solid #40506a; text-align: left; vertical-align: top;
}

table.data {
  width: 100%; margin: 0; border-collapse: collapse;
  background: #04070d; font-size: 0.9em; line-height: 1.5;
}
table.data caption {
  padding: 0.72rem 0.9rem; border-bottom: 1px solid #40506a;
  background: #071224; color: #dbe9ff; font-weight: 700;
  text-align: left; caption-side: top;
}
table.data th, table.data td {
  padding: 0.68rem 0.85rem; border-bottom: 1px solid #4e5f78;
  border-right: 1px solid #40506a; text-align: left; vertical-align: top;
}
.table-scroll > table:not(.data) th:last-child,
.table-scroll > table:not(.data) td:last-child,
table.data th:last-child, table.data td:last-child { border-right: 0; }
table.data thead th {
  border-bottom: 2px solid #7f9dc4; border-right-color: #4a5f80;
  background: #0b1a33; color: #f2f8ff; font-family: var(--font-body);
  font-size: 0.82em; font-weight: 700; line-height: 1.4;
  letter-spacing: 0.02em; white-space: nowrap;
}
table.data tbody th[scope="row"] {
  border-right: 2px solid #5f7da6;
  background: rgba(59, 140, 255, 0.08); color: #f2f5f9; font-weight: 600;
}
table.data tbody tr:nth-child(even) { background: #070d18; }
table.data tbody tr:hover { background: rgba(59, 140, 255, 0.12); }
table.data tbody tr:last-child td,
table.data tbody tr:last-child th { border-bottom: 0; }

figure { margin: 1.6rem 0; }
figure.diagram {
  max-width: 100%; margin: 1.7rem auto;
  padding: clamp(0.7rem, 2.2vw, 1.35rem); overflow: hidden;
  border: 2px solid #343434; background: var(--diagram-bg); text-align: center;
}
figure.diagram svg {
  display: block; max-width: 100%; height: auto; margin: 0 auto; color: var(--text);
}
.diagram svg text { font-family: inherit; }
figure.diagram figcaption { margin-top: 0.85rem; }
figcaption {
  color: var(--text-muted); font-family: var(--font-body);
  font-size: 0.8rem; line-height: 1.55; letter-spacing: 0.005em; text-align: center;
}
.diagram-missing {
  display: flex; align-items: center; justify-content: center; flex-wrap: wrap;
  gap: 0.35rem; min-height: 6rem; padding: 1rem 1.1rem;
  border: 2px solid var(--warn-border); background: var(--warn-bg);
  color: var(--warn-ink); font-size: 0.86rem; line-height: 1.5; text-align: center;
}
.diagram-missing code {
  padding: 0.05em 0.4em; background: rgba(255, 255, 255, 0.07);
  color: inherit; font-family: var(--font-mono); font-size: 0.92em;
}

.noscript-banner {
  margin: 0 0 1.5rem; padding: 1rem 1.2rem;
  border: 2px solid var(--warn-border); border-left-width: 5px;
  background: var(--warn-bg); color: var(--warn-ink); font-size: 0.95rem;
}
.site-footer {
  display: flex; flex-wrap: wrap; justify-content: space-between;
  gap: 0.35rem 1.5rem; margin-top: clamp(1.5rem, 4vw, 3rem);
  padding: 1.5rem 0 2.5rem; border-top: 2px solid #2a2a2a;
  color: var(--text-faint); font-size: 0.78rem; line-height: 1.6;
}
.site-footer p { margin: 0; }

/* Search ----------------------------------------------------------------- */

.search-overlay {
  position: fixed; inset: 0; z-index: 130;
  display: flex; justify-content: center; align-items: flex-start;
  padding: clamp(3.5rem, 12vh, 8rem) 1rem 1rem;
  background: rgba(0, 0, 0, 0.84);
  -webkit-backdrop-filter: blur(5px); backdrop-filter: blur(5px);
  animation: search-overlay-in 0.2s ease-out both;
}
.search-overlay[hidden] { display: none; }
.search-dialog {
  display: flex; flex-direction: column;
  width: min(680px, 100%); max-height: min(72vh, 620px);
  border: 2px solid var(--neon-blue); background: #020202;
  box-shadow: 0 0 0 1px rgba(255, 51, 77, 0.35),
              0 0 44px rgba(59, 140, 255, 0.2), 0 30px 90px rgba(0, 0, 0, 0.9);
  overflow: hidden;
  animation: search-dialog-up 0.3s var(--ui-ease) both;
}
.search-overlay.is-closing { pointer-events: none; animation: search-overlay-out 0.16s ease-in both; }
.search-overlay.is-closing .search-dialog { animation: search-dialog-out 0.16s ease-in both; }
@keyframes search-overlay-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes search-overlay-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes search-dialog-up {
  from { opacity: 0; transform: translateY(22px) scale(0.985); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes search-dialog-out {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to   { opacity: 0; transform: translateY(-12px) scale(0.985); }
}
.search-bar {
  display: flex; align-items: center; gap: 0.6rem;
  padding: 0.65rem 0.75rem; border-bottom: 2px solid #2e2e2e; color: var(--text-muted);
}
.search-input {
  flex: 1 1 auto; min-width: 0; height: 40px; border: 0;
  background: transparent; color: #ffffff;
  font-family: var(--font-body); font-size: 1rem; line-height: 1.4; outline: none;
}
.search-input::placeholder { color: var(--text-faint); }
.search-input::-webkit-search-cancel-button,
.search-input::-webkit-search-decoration { -webkit-appearance: none; appearance: none; }
.search-hint {
  margin: 0; padding: 0.55rem 0.9rem; border-bottom: 1px solid #2a2a2a;
  color: var(--text-faint); font-size: 0.74rem; line-height: 1.45;
}
.search-results { margin: 0; padding: 0.3rem; overflow-y: auto; list-style: none; }
.search-results > li {
  animation: search-result-up 0.26s var(--ui-ease) both;
  animation-delay: calc(var(--i, 0) * 24ms);
}
@keyframes search-result-up {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
.search-overlay.is-closing .search-results > li { animation: none; opacity: 1; transform: none; }
.search-result {
  display: block; width: 100%; margin: 0; padding: 0.6rem 0.7rem;
  border: 0; border-left: 3px solid transparent;
  background: transparent; color: var(--text);
  font-family: var(--font-body); font-size: 0.88rem; line-height: 1.45;
  text-align: left; cursor: pointer;
}
.search-result:hover,
.search-result[aria-selected="true"] {
  border-left-color: var(--neon-blue-light);
  background: rgba(var(--neon-blue-light-rgb), 0.1);
}
.search-result-where {
  display: block; margin-bottom: 0.15rem; color: var(--neon-blue-light);
  font-size: 0.72rem; font-weight: 700; letter-spacing: 0.01em;
  text-shadow: 0 0 9px rgba(var(--neon-blue-light-rgb), 0.35);
}
.search-result-snippet { display: block; color: var(--text-soft); }
.search-result-snippet mark {
  padding: 0 0.1em; background: rgba(var(--neon-blue-light-rgb), 0.22); color: #ffffff;
}
.search-empty { margin: 0; padding: 1.1rem 0.9rem; color: var(--text-muted); font-size: 0.86rem; line-height: 1.5; }
.search-hit {
  background: rgba(59, 140, 255, 0.22);
  box-shadow: 0 0 0 2px rgba(59, 140, 255, 0.22), 0 0 18px rgba(59, 140, 255, 0.25);
  animation: search-hit-pulse 2.4s ease-out;
}
@keyframes search-hit-pulse {
  0%   { background: var(--accent); color: var(--accent-contrast); }
  35%  { background: var(--accent-soft); color: inherit; }
  100% { background: transparent; box-shadow: 0 0 0 2px transparent; }
}

/* Back-to-top fade curtain ----------------------------------------------- */

.page-veil {
  position: fixed; inset: 0; z-index: 300; background: #000000;
  opacity: 0; pointer-events: none; transition: opacity 0.16s ease;
}
.page-veil.is-active { opacity: 1; pointer-events: auto; }

/* Mobile off-canvas drawer ----------------------------------------------- */

@media (max-width: 860px) {
  :root { --header-h: 56px; }
  html { scroll-padding-top: calc(var(--header-h) + 0.9rem); }
  body { font-size: 17px; }
  .header-inner { gap: 0.55rem; padding-inline: 0.85rem; padding-left: 4.35rem; }
  .site-title { font-size: clamp(0.8rem, 0.75rem + 0.25vw, 1rem); }
  .sidebar-collapse, .sidebar-reopen { display: none !important; }
  .drawer-close { display: inline-flex; }
  .menu-toggle {
    position: fixed; top: 9px; left: 12px; z-index: 60;
    width: 38px; height: 38px; border: 2px solid var(--neon-blue);
    background: #000000; color: var(--neon-blue);
    box-shadow: 0 0 0 1px rgba(255, 51, 77, 0.25), 0 0 16px rgba(59, 140, 255, 0.4);
  }
  html.drawer-open .menu-toggle {
    opacity: 0; visibility: hidden; pointer-events: none; transform: translateX(-6px);
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0s linear 0.2s;
  }
  .main { margin-left: 0; padding: calc(var(--header-h) + 1.45rem) clamp(1.05rem, 4.6vw, 1.75rem) 3rem; }
  .sidebar {
    top: 0; bottom: 0; height: 100vh; height: 100dvh;
    width: min(340px, 88vw); z-index: 70;
    border-right: 2px solid var(--neon-blue);
    box-shadow: 12px 0 60px rgba(0, 0, 0, 0.9), 0 0 28px rgba(59, 140, 255, 0.16);
    transform: translate3d(-104%, 0, 0); visibility: hidden;
    will-change: transform;
    transition: transform 0.32s var(--ui-ease), visibility 0s linear 0.32s;
  }
  html.drawer-open .sidebar {
    transform: translate3d(0, 0, 0); visibility: visible;
    transition: transform 0.32s var(--ui-ease), visibility 0s linear 0s;
  }
  .sidebar-inner {
    padding: calc(1rem + env(safe-area-inset-top, 0px)) 0.9rem calc(1.6rem + env(safe-area-inset-bottom, 0px));
  }
  .sidebar-backdrop {
    display: block; position: fixed; inset: 0; z-index: 65;
    background: rgba(0, 0, 0, 0.8); opacity: 0; pointer-events: none;
    transition: opacity 0.3s ease;
  }
  html.drawer-open .sidebar-backdrop { opacity: 1; pointer-events: auto; }
  html.drawer-open, html.drawer-open body { overflow: hidden; }
  .site-footer { font-size: 0.76rem; }
}

/* Reduced motion and print ----------------------------------------------- */

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
}

@media print {
  html { scroll-behavior: auto; }
  body { background: #fff; color: #000; font-size: 11pt; }
  .site-header, .sidebar, .sidebar-backdrop, .skip-link,
  .search-trigger, .search-overlay, .page-veil,
  .sidebar-reopen, .menu-toggle { display: none !important; }
  .main { margin: 0; padding: 0; }
  .content-wrap { max-width: none; }
  .chapter { break-before: page; }
  .chapter:first-child { break-before: auto; }
  .chapter + .chapter { border-top: 0; }
  .tip, .warn, .note, figure, table, .eq { break-inside: avoid; }
  a { color: inherit; text-decoration: none; }
}
```

---

## 10. HTML shell and behavior contract

### 10.1 Minimal HTML skeleton

Use this structure (adapt the content containers as needed). Forces dark theme and sidebar state **before first paint**:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#000000">
  <title>Page title</title>
  <link rel="stylesheet" href="your-theme.css">
  <script>
    (function () {
      try {
        if (localStorage.getItem('sidebar-collapsed') === '1') {
          document.documentElement.classList.add('sidebar-collapsed');
        }
      } catch (e) {}
      document.documentElement.setAttribute('data-theme', 'dark');
    })();
  </script>
</head>
<body id="top">
  <a class="skip-link" href="#main">Skip to content</a>

  <button class="sidebar-reopen" id="sidebar-reopen" type="button"
          aria-label="Expand contents sidebar" aria-controls="sidebar"
          aria-expanded="false" aria-hidden="true" tabindex="-1">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
  </button>

  <header class="site-header">
    <div class="header-inner">
      <button class="menu-toggle" id="menu-toggle" type="button"
              aria-label="Open contents" aria-controls="sidebar" aria-expanded="false">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      <h1 class="site-title"><a href="#top">Site title</a></h1>
      <button class="search-trigger" id="search-trigger" type="button" aria-label="Search">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
        <span>Search</span><kbd class="search-trigger-key">/</kbd>
      </button>
    </div>
  </header>

  <aside class="sidebar" id="sidebar" aria-label="Study contents">
    <div class="sidebar-inner">
      <div class="sidebar-head">
        <div>
          <p class="sidebar-eyebrow">Revision notes</p>
          <p class="sidebar-title">Contents</p>
        </div>
        <button class="sidebar-collapse" id="sidebar-collapse" type="button"
                aria-label="Hide contents" aria-controls="sidebar" aria-expanded="true">‹</button>
        <button class="drawer-close" id="drawer-close" type="button" aria-label="Close contents">×</button>
      </div>
      <nav aria-label="Chapters and sections">
        <ol class="toc">
          <!-- Three-level accordion: chapter -> category -> topic -->
        </ol>
      </nav>
      <p class="sidebar-foot">Footer label</p>
    </div>
  </aside>
  <div class="sidebar-backdrop" id="sidebar-backdrop" aria-hidden="true"></div>

  <main class="main" id="main" tabindex="-1">
    <div class="content-wrap">
      <section class="landing" id="landing">
        <p class="landing-eyebrow">Eyebrow label</p>
        <h2 class="landing-title">Hero title</h2>
        <ul class="landing-stats"></ul>
        <p class="landing-index-head">Chapters</p>
        <nav class="landing-index"></nav>
      </section>
      <div class="chapters">
        <!-- .chapter[data-neon="red"|"blue"] blocks -->
      </div>
      <footer class="site-footer"><p>Footer text</p></footer>
    </div>
  </main>
</body>
</html>
```

### 10.2 Behavior contract

Implement these interactions with vanilla JS (no framework required):

| Feature | Required behavior |
| --- | --- |
| Neon alternation | Set `data-neon="red"` / `"blue"` alternately on every top-level `.chapter` (index `% 2`). |
| Sidebar collapse (desktop) | `.sidebar-collapse` adds `html.sidebar-collapsed` and stores `'1'` in `localStorage['sidebar-collapsed']`; `.sidebar-reopen` removes both. Keep `aria-expanded` / `aria-hidden` / `tabindex` in sync. |
| Mobile drawer | `html.drawer-open` toggles on `.menu-toggle`, `.drawer-close`, backdrop click and `Escape`; set `sidebar.inert = false` and `main.inert = true` while open (reverse on close), trap focus inside the drawer and lock body scroll. |
| TOC accordion | One chapter open at a time; one category inside it at a time. Panels use `grid-template-rows: 0fr → 1fr` with `.is-open`, `aria-expanded`, `aria-controls`, `aria-hidden` and `inert`. Scroll spy marks the current chapter/category/topic with `.is-active`. |
| Search | `/` and `.search-trigger` open the overlay; `Escape` closes it (with `.is-closing` for `0.16s`); minimum 2 characters; `↑`/`↓` select, `Enter` jumps; set `--i` per result row (cap 9) for stagger; wrap the matched text in `<mark class="search-hit">` and clear it after `2600ms`. |
| Back-to-top veil (optional) | Clicking the site title activates `.page-veil`, jumps to top instantly, then removes the class. |

Minimal generic JS for the essential shell behavior:

```js
(function () {
  var root = document.documentElement;
  var collapseBtn = document.getElementById('sidebar-collapse');
  var reopenBtn = document.getElementById('sidebar-reopen');
  var menuBtn = document.getElementById('menu-toggle');
  var closeBtn = document.getElementById('drawer-close');
  var backdrop = document.getElementById('sidebar-backdrop');
  var sidebar = document.getElementById('sidebar');

  function setCollapsed(on) {
    root.classList.toggle('sidebar-collapsed', on);
    collapseBtn.setAttribute('aria-expanded', String(!on));
    reopenBtn.setAttribute('aria-expanded', String(!on));
    reopenBtn.setAttribute('aria-hidden', String(on));
    reopenBtn.tabIndex = on ? 0 : -1;
    try { localStorage.setItem('sidebar-collapsed', on ? '1' : '0'); } catch (e) {}
  }
  setCollapsed(root.classList.contains('sidebar-collapsed'));
  collapseBtn.addEventListener('click', function () { setCollapsed(true); });
  reopenBtn.addEventListener('click', function () { setCollapsed(false); });

  function setDrawer(on) {
    root.classList.toggle('drawer-open', on);
    menuBtn.setAttribute('aria-expanded', String(on));
    sidebar.setAttribute('aria-hidden', String(!on));
    sidebar.inert = !on;
    if (on) closeBtn.focus();
    else menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { setDrawer(true); });
  closeBtn.addEventListener('click', function () { setDrawer(false); });
  backdrop.addEventListener('click', function () { setDrawer(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && root.classList.contains('drawer-open')) setDrawer(false);
  });

  document.querySelectorAll('.chapter').forEach(function (ch, i) {
    ch.setAttribute('data-neon', i % 2 === 0 ? 'red' : 'blue');
  });
})();
```

---

## 11. How to convert another HTML page (agent workflow)

1. **Audit the target page.** Identify its header/navbar, sidebar/navigation, main content column, hero, chapter/section headings, callouts, tables, code blocks, figures and theme toggle. Note any inline styles or `!important` rules that might fight the drop-in stylesheet.
2. **Remove light-mode machinery.** Delete theme toggles, `prefers-color-scheme: light` blocks, light background/color declarations, and stored light-theme preferences. Set `<meta name="theme-color" content="#000000">` and the inline pre-paint script from §10.1.
3. **Paste the §9 stylesheet last** so it wins over the target's existing CSS. Do not edit the token block to "match" the target's old palette; the palette is fixed.
4. **Map the target's markup to the class vocabulary:**

   | Target element | Map to |
   | --- | --- |
   | `<header>` / navbar | `.site-header > .header-inner` with `.site-title`, `.search-trigger` |
   | Fixed nav / TOC | `.sidebar > .sidebar-inner`, `.sidebar-head`, `.toc` (chapter → category → topic) |
   | Collapsed-sidebar reopen button | `.sidebar-reopen` (top-left, `38×38px`) |
   | Mobile hamburger & close | `.menu-toggle`, `.drawer-close`, `.sidebar-backdrop` |
   | Main reading area | `main.main > .content-wrap` (`max-width: 78ch`) |
   | Hero / intro block | `.landing`, `.landing-eyebrow`, `.landing-title`, `.landing-stats`, `.landing-index` |
   | Top-level content unit | `.chapter` with `data-neon="red"\|"blue"`, `.chapter-head`, `.chapter-number`, `<h2>` |
   | Overview / summary panel | `.chapter-overview > .overview-block` |
   | Category heading | `.group > .group-head` with `.group-index`, `<h3 class="group-title">`, `.group-blurb` |
   | Topic / section heading | `.section > .section-title` (+ `.topic` inside a group; `.chapter-direct` for flat chapters) |
   | Content subheadings | plain `<h4>` in `.section-body` (white); `<h4 class="worked-example">` for worked examples (red) |
   | Info / success / danger callouts | `.note` / `.tip` / `.warn` |
   | Inline code / equations / formulas | `code`, `.eq`, `.formula`, `.chem` for non-breaking formulas |
   | Any `<table>` | wrap in `.table-scroll`; add `class="data"` + `<caption>` + `thead` + `th[scope="row"]` where appropriate |
   | SVG figures / images | `figure.diagram` with `figcaption`; use `--ink`, `--accent`, `--chem-*` in SVG |
   | Search modal | `.search-overlay > .search-dialog` with `.search-bar`, `.search-hint`, `.search-results`, `.search-result` |

5. **Apply the HTML shell and JS contract (§10)** — especially `data-neon` alternation, collapse persistence, accordion panels and keyboard/ARIA handling.
6. **Handle third-party widgets and SVGs.** Force square corners via the reset; recolor SVG fills/strokes to CSS variables; remove warm/orange/green hex colors outside the red/blue family.
7. **Run the verification checklist (§12)** at desktop and mobile widths, and fix any deviation before delivering.

---

## 12. Verification checklist

- [ ] `data-theme="dark"` is set in an inline `<head>` script; `<meta name="theme-color" content="#000000">`; no light theme or toggle exists.
- [ ] Page background is `#000000`; every corner is square (`border-radius: 0`); no rounded pills, cards or buttons.
- [ ] Three blue title tiers applied exactly; no red or gradient chapter/category/topic titles (only the two documented exceptions in §6).
- [ ] Top-level chapters alternate `data-neon="red"` / `"blue"`; category header fills flip direction accordingly.
- [ ] Gradients appear only in fills, borders and decorative rules; body text stays readable on `--text` / `--text-soft`.
- [ ] Border hierarchy matches §8.2 (`2px` default, `5px` left bars, `4px` overview/direct bars, `3px` topic bars).
- [ ] Tables use `2px #58749c` frame, `1px #4e5f78/#40506a` grid, `2px #7f9dc4` header rule, `2px #5f7da6` row-header rule.
- [ ] Typography matches §4: sans-only stacks, `18px/17px` body, `1.7` leading, `78ch` measure, `tabular-nums` and `nowrap` on chemistry numerals/formulas.
- [ ] Spacing matches §5: `2px` stats gaps, `30rem` table min-width, `1.85rem` topic spacing, mobile `100dvh` drawer with safe-area padding.
- [ ] z-index ladder in §5.5 holds; top-left button never overlaps the header title; collapsed state persists across reloads.
- [ ] Reduced motion stops all infinite animations; focus ring is red; selection is blue; skip link, drawer focus trap, Escape and ARIA states work.
- [ ] Print output is white paper with chapter page breaks and `break-inside: avoid` on callouts, tables, equations and figures.
- [ ] Tested at **1440px** and **390px**: no console errors, no overflow, no broken SVGs, no title color drift.

---

## 13. Do and do not

| Do | Do not |
| --- | --- |
| Keep the screen background pure `#000000`. | Introduce gray page backgrounds, light mode or glassmorphism panels. |
| Use the three blue tiers for heading hierarchy. | Use red, cyan, magenta, lime or gradient text for chapter/category titles. |
| Use red/blue gradients in fills, borders and decorative rules. | Fill large reading surfaces with bright saturated gradients. |
| Use `2px` borders and `5px` left accent bars. | Use hairline `1px #222` borders on primary surfaces or cards. |
| Keep every corner at `0`. | Add rounded cards, pills or circular icon buttons. |
| Use low-alpha neon tints and soft glow. | Use heavy dark drop shadows on content cards. |
| Use `--neon-red` for hover/destructive contrast and `--neon-blue` for structure. | Mix in extra accent hues outside the red/blue family. |
| Let SVG diagrams read CSS variables. | Hard-code SVG hex colors that ignore the theme. |
| Stop animations under `prefers-reduced-motion`. | Leave infinite header/title animations running for reduced-motion users. |
| Keep the `78ch` measure, sans-only stacks and `nowrap` / `tabular-nums` chemistry notation. | Stretch prose to full viewport width, mix serif/script faces, or let formulas break mid-molecule. |
| Keep all tokens in the `:root` block. | Scatter new hex values through component rules. |

---

## 14. Porting pitfalls

1. **Order matters.** If the target page already defines colors, radii or shadows, load this stylesheet **after** them; otherwise its overrides will be beaten by higher-specificity legacy rules.
2. **Legacy rounded corners are harmless but dead.** Any `border-radius` from the target's original CSS is neutralized by `border-radius: 0 !important` — do not try to "fix" individual components.
3. **Warm SVG fallbacks.** If you copy SVG diagrams from another palette, replace their orange/green/purple/yellow hex values with `--chem-*` or `--accent`; the token fallback values in §9 are already in the red/blue family.
4. **Print reverts to white on purpose.** Do not force `#000000` onto print media; ink-saving paper output is part of the spec.
5. **Mobile backdrop blur is intentionally absent.** Do not add `backdrop-filter` to `.sidebar-backdrop` on mobile — it causes GPU jank during the drawer fade.
6. **The two red heading exceptions.** Worked-example headings and the landing hero gradient are deliberate content-level accents; do not generalize red text to other headings.

---

## 15. Lessons learned while applying this guide (reusable)

These notes were added after porting the guide to an existing static reference site. They are general rules for re-theming another page, not site-specific requirements.

1. **Token specificity beats media-query overrides.** The token block in §3/§9 uses `:root, html[data-theme="dark"]`. A mobile override written only as `:root { --header-h: 56px; }` is *weaker* than `html[data-theme="dark"]` and silently loses. Repeat the full selector (`:root, html[data-theme="dark"]`) in every media query that overrides a token, or use `@media` queries inside the same selector list.
2. **`border-radius: 0 !important` does not neutralize native controls.** Chromium's UA stylesheet gives `input[type="radio"]` (and checkboxes) a `50%` radius that survives the global reset. Add `-webkit-appearance: none; appearance: none;` plus an explicit square `border` and `:checked` fill for any native form control that must be square.
3. **Fixed header introduction changes the whole shell.** Adding `.site-header` (§5.1) to a page that previously had no header requires updating four things together: `--anchor-offset` and `html { scroll-padding-top }`, the sidebar's `top`, the main column's top padding, and the mobile/desktop menu button placement and z-index. Keep existing element IDs (`#openSearch`, `#sidebar-toggle`, etc.) so existing JS listeners keep working; move the elements, not the IDs.
4. **Landing must join the reading-column shift.** On sites that center the reading column with `transform: translateX(...)` for sidebar collapse, any new top-level block (`.landing`) must be included in *both* the CSS transform rule and the JS list of shift targets (and any initial-shift style). Otherwise it aligns with chapters when expanded but drifts by `sidebar-width / 2` when collapsed.
5. **Inject the landing where content is built.** If the target's renderer clears its container (`container.textContent = ""`), static landing markup placed in `index.html` is wiped on boot. Build the landing from the same data model the renderer uses, and insert it as the first child before the content queue. Compute the stats (chapters, subtopics, tables, diagrams) from that data so they can never go stale.
6. **Assign `data-neon` deterministically during rendering.** Set `data-neon="red"|"blue"` from the render index (`index % 2`) when each chapter is created, rather than in a post-render DOM pass. This keeps alternation stable for chunked/async rendering and deep-link chapter reordering.
7. **Keep solid-blue title tiers when mapping legacy headings.** Map every heading in the target page to one of the three tiers (§6) before writing CSS. Only the landing hero (§6 exception 1) and content-level worked examples (§6 exception 2) may use red or gradient text; chapter markers, `<h2>`, `<h3>`, sidebar brand and summary labels stay solid blue with tier-matched `text-shadow` glows.
8. **Map surfaces to existing semantic components.** Instead of inventing new classes, map the guide's vocabulary onto the target's markup: definition cards -> `.note` (2px blue border, 5px blue left bar, low-alpha blue-to-red fill); summary panels -> `.chapter-overview` (1px `#3c4d68` border, 4px blue left bar, gradient wash); formula blocks -> `.eq`/`.formula` (2px `#303030`, `--code-bg`); table wrappers -> `.table-scroll` (2px frame, thick grid).
9. **Guard the mobile stats grid.** `repeat(auto-fit, minmax(128px, 1fr))` with three stats produces a 2x2 grid with one empty gray cell on a 390px viewport. Under `max-width: 520px`, force `repeat(3, minmax(0, 1fr))` and reduce the stat padding/font so all three values stay on one row.
10. **Print must also hide new screen-only blocks.** When adding a header and landing, add both to the `@media print` hide list and reset any new `transform` on them. Keep the target's existing per-chapter print mode (`body.print-mode`, `.is-printable`) intact; override tokens for paper and strip every neon fill, border and glow.
11. **Scope hover transitions to interactive elements.** Color/border/background transitions on buttons, links, nav rows and result rows (`0.18s ease`) are safe and give the neon hover response; avoid transitions on large reading surfaces or layout properties. The global reduced-motion stop in §9 covers all of them.

---

## 16. Reusable adaptation and verification workflow

### 16.1 Mapping legacy markup

| Target element | Guide class / treatment |
| --- | --- |
| Existing top bar, or new header | `.site-header > .header-inner` with `.site-title` and `#openSearch` (`.search-trigger`) |
| Top of the reading column | `.landing` (eyebrow, `.landing-title`, `.landing-lead`, `.landing-stats`, `.landing-index`) |
| Chapter number / eyebrow | `.chapter-number` / `.landing-eyebrow` (`--title-label`, 0.2em or 0.01em tracking) |
| Chapter `<h2>` | `.chapter-head h2` (`--title-main`, solid) |
| Subtopic / topic `<h3>` | `.section-title` (`--title-sub`, 3px `var(--neon)` left bar) |
| Definition / callout card | `.note` (2px blue border, 5px blue left bar, low-alpha fill) |
| Summary block | `.chapter-overview` (`--overview-heading`, 4px blue left bar) |
| Formula / equation card | `.formula`, `.eq` (2px `#303030`, `--code-bg`) |
| Table wrapper | `.table-scroll` (2px `#58749c` frame, 2px header/row-header rules, 1px grid) |
| Existing theme toggle | Remove; force `data-theme="dark"` in an inline head script and add `<meta name="theme-color" content="#000000">` |

### 16.2 Verification probes (headless browser at 1440x900 and 390x844)

Run the target page over `file://` and a fresh temporary profile, then assert:

- `<meta name="theme-color">` is `#000000`, `data-theme="dark"`, no light-theme toggle or stored theme preference remains, and computed `body` background is `rgb(0, 0, 0)`.
- Walking `document.querySelectorAll('*')` yields **zero** elements with a `border-radius` other than `0px` (catches native radio/checkbox controls).
- Computed title colors are exactly `--title-label`, `--title-main`, `--title-sub` and no chapter/category/topic heading has a `background-image` gradient.
- Top-level chapters alternate `data-neon="red"` / `data-neon="blue"`.
- Table borders match §8.2: 2px frame, 2px header bottom, 2px first-column right, 1px horizontal/vertical grid.
- Landing is the first child of the content container, its stats match the rendered data counts, and its left edge equals the first chapter's left edge in both expanded and collapsed sidebar states.
- Header height is 64px desktop / 56px mobile, search trigger and menu button still work from their new location, and a landing card jump updates the URL hash and active nav entry.
- Print emulation shows white paper, black titles with no glow, and hides the header, landing and sidebar; any per-chapter print mode still isolates the requested chapter.
- Zero console warnings, errors or exceptions; zero KaTeX errors; zero horizontal overflow; no layout-only or color animations running under `prefers-reduced-motion: reduce`.
