# Agent.MD — CIE A-Level Physics 9702 Syllabus Reference

This file is the agent-facing operating manual for this repository. Read it before
changing anything. It records what the project is, how it works, the constraints that
must not be broken, how to verify a change, and the rule that every task must be
logged here.

> **Rule for every task — update this file at the beginning AND at the end.**
>
> 1. **START of a task:** add a row at the top of the [Task Log](#task-log-update-at-the-start-and-end-of-every-task)
>    (newest first, below the header, never appended at the bottom of the table). Use status `In progress`.
> 2. **END of a task:** update that same row to `Done` or `Blocked` and append a matching
>    entry to the [End-of-Task Change Log](#end-of-task-change-log-append-only) at the very end of this file.
> 3. A task that is not logged in both places is not finished.

---

## Task Log (update at the START and END of every task)

Newest entry first. Update your row at the start and again when the task ends.

| ID | Date (Asia/Hong_Kong) | Status | Task | Files touched | Verification | Follow-ups |
| --- | --- | --- | --- | --- | --- | --- |
| T001 | 2026-12-15 | Done | Create `Agent.MD`: full project summary, coding rules for agents, and task-logging protocol at the beginning and end of the file. | `Agent.MD` (new) | Content checked against `README.md`, `docs/content-schema.md`, `index.html`, all `assets/js/**` and `assets/css/**`, `docs/review-report.md`, `docs/performance-optimization.md` and `docs/evidence/verification-log.json`. Shell was unavailable (sandbox ACL grant failure), so no browser re-verification was run; no product code changed. | Re-run the file-protocol browser checks when a shell is available; see [Known issues and documentation drift](#known-issues-and-documentation-drift). |

---

## 1. What the project is

A **static, single-page reference site** for the Cambridge International AS & A Level
Physics 9702 syllabus (site text currently says 2026–2027). It presents the syllabus as
structured revision **reference material only**: definitions, formulas, facts and tables
for every topic, with mathematics typeset by a vendored KaTeX.

- **One page:** `index.html`. Everything is rendered client-side into `<main id="content">`.
- **No server, no build step, no package manager, no framework, no network requirement.**
  It must work when `index.html` is opened directly from disk (`file://`), and also when
  served over HTTP (for example GitHub Pages, with `.nojekyll` present).
- **Scope limits (hard):** the site is reference only. Do **not** add exercises, practice
  questions, worked examples, quizzes, flashcards, self-assessment material, progress
  tracking, answer spaces, or routes/placeholders for any of them. No user data is recorded
  beyond small UI preferences in `localStorage`. All interface and content text is English.
- **Content source of truth:** `docs/content-schema.md` defines the data contract; the
  topic files under `assets/js/data/topics/` hold the actual content; the syllabus
  (Cambridge 9702) defines numbering and titles.

## 2. Repository map

| Path | Role |
| --- | --- |
| `index.html` | The only page: head theme guard, shell markup (sidebar toggle, backdrop, sidebar, `#content`, footer, noscript), 7 stylesheets and 37 deferred classic scripts in fixed order. |
| `assets/css/tokens.css` | Design tokens: dark defaults on `:root`, light overrides on `html[data-theme="light"]`, spacing scale, fonts, sizes, `--sidebar-width`, `--anchor-offset`, `--read-max`. |
| `assets/css/base.css` | Reset, base typography, link/button rules, focus ring, selection, reduced-motion overrides, theme cross-fade (`html.theme-transition`), first-paint `no-transition`. |
| `assets/css/layout.css` | Shell layout: fixed sidebar width variable, content/footer margins, chapter column, cards, error/noscript messages, responsive breakpoint at 860px, collapsed sidebar (`body.sidebar-collapsed`), drawer-open body lock. |
| `assets/css/sidebar.css` | Sidebar internals: brand, scrollable nav, footer controls, nav groups, topic rows, subtopic lists (collapsible via `max-height`), active states, backdrop, desktop collapse, mobile drawer, reduced-motion resets. |
| `assets/css/content.css` | Chapter/subtopic/card typography: print button, definitions, formulas (horizontal scroll + paint containment), facts/summary lists, tables, KaTeX sizing, accent class, 520px tweaks. |
| `assets/css/print.css` | Print-only rules (loaded with `media="print"`): white theme, hides screen-only UI, one chapter per job via `body.print-mode`, page breaks, overflow unwrapping, avoid-break rules. |
| `assets/js/data/topics/topic-01.js` … `topic-25.js` | 25 syllabus topic data files. Each is pure data registering itself on `window.PR_TOPICS["topic-XX"]`. |
| `assets/js/data/topics/appendix-practical.js` | Practical-skills appendix data (`appendix-practical`, level `AP`, number `0`, subtopic ids `pa-1`…`pa-4`). |
| `assets/js/data/manifest.js` | Fixed order `topic-01`…`topic-25` + `appendix-practical`; builds `window.PR_MANIFEST` with `order`, `topics`, `navigation` (AS group and A-Level group), `getTopic`. Warns for missing registry entries. |
| `assets/js/data/schema.js` | `window.PR_SCHEMA`: `normalizeTopic` (render-safe copy, never mutates source), `assertTopic` (dev validator, no DOM), `blockTypes`. |
| `assets/js/html.js` | `window.PR_HTML.escapeHtml(value)` — the one escaping helper (`& < > " '`). Mandatory before interpolating text into markup. |
| `assets/js/render.js` | `window.PR_RENDER`: topic → chapter/subtopic/card DOM, per-chapter Print button, chunked async rendering, deep-link chapter ordering, readiness API (`renderAll`, `whenComplete`, `isComplete`, `forceComplete`). |
| `assets/js/math.js` | `window.PR_MATH`: `renderTex(tex, displayMode)` (KaTeX string generation with a bounded 512-entry memo cache) and `renderMathIn(element)` (KaTeX auto-render pass with `data-math-rendered` guard). |
| `assets/js/nav.js` | `window.PR_NAV.init(manifest)`: builds the sidebar, collapse/drawer controls, deep links, hash routing, scrollspy with rAF coalescing, active-state persistence, a11y attributes, focus handling. |
| `assets/js/print.js` | `window.PR_PRINT.init()`: delegated chapter Print button handler (`[data-print-chapter]`), `body.print-mode` + `.is-printable`, forces complete rendering before printing, cleanup on `afterprint` and `beforeprint`. |
| `assets/js/theme.js` | `window.PR_THEME`: theme toggle persistence (`pr:theme`), `data-theme` attribute, `aria-pressed`/label sync, 200 ms cross-fade class toggle. |
| `assets/js/main.js` | Boot: theme init → manifest + schema normalization → `renderAll` → after completion `nav.init` + `print.init`; error paragraph fallback; removes `no-transition` after two rAFs. |
| `vendor/katex/` | Vendored KaTeX 0.16.22 (minified JS, auto-render, CSS, fonts, LICENSE). Do not replace with a CDN; offline and `file://` operation depend on it. |
| `docs/content-schema.md` | Authoritative content contract (fields, block types, math delimiters, ids/anchors, writing rules, prohibited content). |
| `docs/review-report.md` | Historical review: ES-module → classic-script conversion, numbering normalisation, owner rewrite of topics 16–19, verification counts, remaining issues from that time. |
| `docs/performance-optimization.md` | Performance guide: where time goes, how to measure, what was applied (rounds 1 and 2), what is unresolved, allowed constraints, reproduction commands. |
| `docs/evidence/` | Browser evidence JSON and PNG screenshots (verification log, perf before/after, anchors, theme, sidebar, scroll, chapter order). These are snapshots tied to a specific tree; they are not a live test suite. |
| `tools/perf/measure.ps1` | Headless-Edge CDP harness: boots the page, waits for `PR_RENDER.whenComplete()`, captures boot/scroll/interaction CDP metric deltas and normalized HTML fingerprints. Windows PowerShell + Microsoft Edge. |
| `tools/perf/verify-content-equivalence.ps1` | Two-URL CDP comparison of `#content` after removing `data-math-rendered` attributes. |
| `.nojekyll` | Must stay at the repository root for GitHub Pages. |
| `README.md` | User-facing overview, repository table, how to open/deploy, how to edit content, KaTeX and printing notes. |

Ships with **no `package.json`, no bundler, no build step and no automated test suite.**

## 3. How it runs (boot sequence)

1. The inline `<head>` script reads `localStorage["pr:theme"]` and sets
   `data-theme` on `<html>` before any stylesheet paints (default `dark`).
2. Stylesheets load; `vendor/katex/katex.min.css` sits between `base.css` and the layout CSS.
3. All body scripts carry `defer`: KaTeX scripts, then `topic-01`…`topic-25` +
   `appendix-practical`, then `manifest.js`, `schema.js`, `html.js`, `render.js`, `math.js`,
   `nav.js`, `print.js`, `theme.js`, `main.js`. Deferred scripts download in parallel and
   execute **strictly in that document order** after parsing.
4. Each topic file registers itself on `window.PR_TOPICS`. Anyone reading a topic file
   must assume the topic files never call the DOM.
5. `manifest.js` reads `window.PR_TOPICS` in fixed `ORDER`, drops missing entries with one
   warning, builds the two navigation groups (`AS` in group `as-level`, `AL` + `AP` in
   group `a-level`).
6. `main.js` starts (immediately if `document.readyState !== "loading"`, else on
   `DOMContentLoaded`):
   - `PR_THEME.init()`;
   - `PR_SCHEMA.normalizeTopic()` for every manifest topic;
   - `PR_RENDER.renderAll(normalized)`;
   - `PR_RENDER.whenComplete(...)` → `PR_NAV.init(PR_MANIFEST)` and `PR_PRINT.init()`;
   - removes `no-transition` from `<html>` after two animation frames.
7. `renderAll` builds chapters **in chunks** (see below), typesetting math as each piece is
   inserted, and finally sets `document.documentElement.dataset.prBoot = "complete"` and
   drains `whenComplete` callbacks.
8. Navigation builds its markup from `PR_MANIFEST` data (not from the rendered content),
   then connects scroll/hash/click handling. Print uses event delegation inside `#content`.

Global registries are frozen objects: `window.PR_TOPICS`, `window.PR_MANIFEST`,
`window.PR_SCHEMA`, `window.PR_HTML`, `window.PR_MATH`, `window.PR_RENDER`,
`window.PR_NAV`, `window.PR_PRINT`, `window.PR_THEME`. Do not add new globals unless
strictly necessary; keep the `PR_` prefix if you must.

## 4. Content model and editing rules

Read `docs/content-schema.md` first; this is the short version.

**Topic object** (`window.PR_TOPICS["topic-01"] = { … }`):

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | `topic-01`…`topic-25`, or `appendix-practical`. Stable anchor `#topic-01`. |
| `number` | number | 1–25; appendix uses 0. |
| `title` | string | Official syllabus title, English. |
| `level` | `"AS"` (topics 1–11), `"AL"` (12–25), `"AP"` (appendix). | Drives navigation grouping and the chapter marker. |
| `papers` | number[] | 1–11 → `[1,2,3]`; 12–25 → `[4,5]`; appendix → `[3,5]`. |
| `summary` | string[] | 3–8 (current files have 5–8) standalone summary statements; `[]` only for unfinished placeholders. |
| `subtopics` | object[] | Ordered by syllabus; `[]` only for unfinished placeholders. |

**Subtopic object:** `id` (stable anchor, e.g. `t01-1`; appendix `pa-1`), `number`
(syllabus number, e.g. `"1.1"`, `"PA.1"`), `title`, `blocks`.

**Block types (only these five):**

- `{ type: "p", text }`
- `{ type: "def", term, text }`
- `{ type: "formula", tex, label?, units? }` — `tex` is bare TeX (no `$`/`$$`);
  `units` is text or bare TeX rendered in inline mode.
- `{ type: "facts", items: string[] }`
- `{ type: "table", head: string[], rows: string[][] }`

**Math:** inline `$…$`, display `$$…$$` inside prose; `formula.tex` always bare TeX rendered
as display. In JS strings write escaped backslashes (`"\\frac{s}{t}"`). Do not use HTML to
imitate math. `\htmlClass{accent}{…}` may be used for emphasis (the CSS defines `.accent`).

**IDs/anchors:** topic ids `topic-NN`; subtopics `tNN-n` without zero padding on the part
after the hyphen (`t01-1`); appendix `appendix-practical` / `pa-n`. IDs must stay stable
and unique; links point straight at them. Never renumber or reuse a published id without a
deliberate migration (see `docs/review-report.md` for how merged subtopics were handled).

**Writing rules:** English only, reference prose, no introductions/advice/transitions/filler,
no learning-outcome lists, preserve official numbering and titles, one fact per list item,
one subject per paragraph. **Forbidden:** exercises, questions, worked examples, quizzes,
flashcards, self-assessment, progress tracking, answer spaces, placeholders for any of
these, emoji, Chinese text, new block types/fields for prohibited content.

**Content change recipe:**

1. Edit exactly one topic file; keep the two header lines
   `window.PR_TOPICS = window.PR_TOPICS || {};` and
   `window.PR_TOPICS["<id>"] = { … };`.
2. Keep valid JS (the files are `JSON.stringify`-style objects; commas, quotes and escaped
   backslashes matter).
3. Do not reorder or rename ids unless the task is a numbering migration; update
   `assets/js/data/manifest.js` only when adding/removing a topic, and update
   `index.html`'s script list in the same change.
4. Reload both via `file://` and HTTP; check chapter count, subtopics, Summary, sidebar
   links, KaTeX rendering and console.
5. Log the task here (start and end).

Robustness: `normalizeTopic` degrades missing fields to empty values and drops unknown
block types with one `console.warn`; `renderBlock` also warns once per unknown type. Do not
add new block types without updating the schema contract, `schema.js`, `render.js`, CSS and
the schema doc.

## 5. Rendering architecture (`assets/js/render.js`)

- `renderAll(topics)` is once-only; it finds the chapter matching the initial hash
  (`topic.id` or one of its subtopic ids) and orders the queue as: **first chapter**, then
  the **deep-linked chapter**, then the rest — except that when the deep-linked chapter is
  the first chapter it is not duplicated. This queue order determines document order.
- Chapters are emitted in three kinds of unit to keep tasks short
  (`CHUNK_BUDGET_MS = 8`):
  - `openChapter` — emits `renderChapterStart(topic)`: chapter `<section id=…>`, header
    (marker, title, Print button), empty body; typesets the header.
  - `appendSubtopic` — emits one `renderSubtopic`: subtopic `<section id=…>`, heading
    (number + title), blocks from `renderBlock`; typesets that subtopic.
  - `closeChapter` — emits the chapter's Summary (`renderSummary`) after the body; typesets it.
- `runChunks` drains units until 8 ms elapses, then reschedules through
  `scheduler.postTask(..., priority: "background")` → `requestIdleCallback(run, {timeout:1000})`
  → `setTimeout(run, 0)`.
- The first chapter shell and its first subtopic are inserted synchronously so the first
  paint carries content.
- Completion: `insertedCount` counts **closed** chapters; `markComplete()` requires all
  queued chapters closed, sets `html[data-pr-boot="complete"]` and drains callbacks.
- `forceComplete()` cancels scheduling and drains everything synchronously; call it before
  printing (print.js does this).
- `whenComplete(cb)` invokes immediately if already complete.
- Render-safe values only: all interpolated strings pass through `PR_HTML.escapeHtml`;
  attributes and text are escaped. TeX is passed only to `PR_MATH.renderTex`/auto-render.
  Unknown block types return `""`.
- Chapter markers: `Appendix · Practical` for `AP`, `Topic 01 · AS` / `Topic 12 · AL` style
  otherwise.
- Deep-link mid-render states are intentionally different from the old synchronous renderer
  (the DOM is fully equivalent only at completion). Read content after `whenComplete`.

Do not reintroduce a giant single-innerHTML boot or move math rendering back to one
whole-document pass without re-measuring; the chunked behavior and error reporting are
deliberate.

## 6. Math architecture (`assets/js/math.js`)

- KaTeX globals (`window.katex`, `window.renderMathInElement`) are provided by the vendored
  scripts that precede `math.js`.
- `renderTex(tex, displayMode)` uses `katex.renderToString` with options
  `throwOnError: false, strict: false, trust: true`. Results are memoized in a `Map`
  keyed by `"D"`/`"I"` + source, capped at `TEX_CACHE_LIMIT = 512` (clears when full).
  Failures are **not** cached and fall back to escaped plain TeX wrapped in `$…$`/`$$…$$`.
- `renderMathIn(element)` calls `renderMathInElement` with delimiters `$$…$$` (display)
  and `$…$` (inline), `ignoredClasses: ["katex","katex-display"]`, same error/strict/trust
  options, and stamps `data-math-rendered="true"`; repeat calls are no-ops.
- The renderer calls `renderMathIn` on the chapter header, every subtopic, and every
  non-empty summary — not on the whole document. Keep that coverage if you change chunks.

## 7. Navigation and UI behavior (`assets/js/nav.js`, CSS)

- Sidebar markup is built by `nav.js` from `PR_MANIFEST.navigation` and topic subtopics:
  `section.nav-group` → `h2.nav-group__label` → `ol` → `li.nav-topic` rows with a chapter
  link and a toggle button (only when subtopics exist) plus `ol.nav-subtopics`.
- Breakpoints: desktop **> 860px** shows the sidebar with a desktop collapse control
  (`body.sidebar-collapsed`, width shrinks to `--s8`, brand/nav hidden, vertical
  "Show contents" label). **≤860px**: top strip `#sidebar-toggle` ("Contents"),
  sidebar becomes an off-canvas drawer (`transform: translateX(-100%)`, `.sidebar--open`),
  backdrop, `body.drawer-open` locks scroll, Escape/backdrop/anchor-click close it and
  return focus; theme/collapse footer controls are hidden on mobile.
- Only one chapter's subtopic list is open at a time (exclusive). Clicking the toggle or a
  link persists the open chapter in `localStorage["pr:sidebar-open-chapter"]`; manual
  toggle persists, scroll-driven opening does not. `localStorage["pr:sidebar-collapsed"]`
  stores the desktop collapse preference.
- Scrollspy: rAF-coalesced scroll/resize handlers, passive scroll listener, binary search
  over cached `.chapter, .subtopic` elements using a reading line
  `Math.min(innerHeight * 0.3, 220)`, bottom detection, active topic/subtopic links
  (`is-active`, `aria-current="location"` on the subtopic link or on the chapter link when
  no subtopic is current). The sidebar auto-scrolls its own scroll port to keep the active
  link visible. Scroll-driven chapter switches use the `is-instant` hook class on the
  subtopic list (no animation, dropped two frames later) instead of forcing a reflow.
  Anchor ancestry is memoized per id; do not cache geometry while `content-visibility`
  estimates may change.
- Anchor jumps: `scrollToAnchor` uses smooth scroll unless reduced motion, updates the URL
  with `history.replaceState`, adds `anchor-jump` on `<html>` while realigning
  (`realignToAnchor` compares the rect to `scroll-margin-top`), and waits for `scrollend`
  or scroll stability. The initial deep link uses `jumpToElement` (immediate) and
  re-aligns once fonts settle. `beginAnchorJump()` deliberately reads
  `document.documentElement.offsetHeight` once as a correctness barrier before
  `scrollIntoView`.
- Controls: `#theme-toggle` (text "Light"/"Dark", `aria-pressed`, swaps `data-theme` with
  a 200 ms cross-fade class unless reduced motion), `#sidebar-collapse`/`#sidebar-toggle`
  with the ARIA labels set in `syncToggle()`. Buttons are plain text controls by design.
- Accessibility must be preserved: focus-visible outline, `aria-expanded`/`aria-controls`,
  focus return from the mobile drawer, inert/`aria-hidden` sidebar when the drawer is
  closed, `prefers-reduced-motion` overrides.

## 8. Theme, print, and storage

- **Theme:** attribute `data-theme="light"|"dark"` on `<html>`, default dark. An inline
  head script applies the stored value before paint. `theme.js` only rebinds the button and
  persists on toggle. CSS variables for both themes live in `tokens.css`.
- **Print:** any chapter can be printed via its Print button; it forces rendering complete,
  adds `body.print-mode` and `.is-printable` on that chapter, waits one rAF, calls
  `window.print()`, cleans up on `afterprint`. The browser's own print keeps all chapters
  with page breaks per chapter; the sidebar is hidden. `print.css` overrides tokens to
  white/near-black and unwraps overflow (tables/formulas). `beforeprint` cancels the drawer
  and forces completion.
- **localStorage keys:** `pr:theme`, `pr:sidebar-collapsed`, `pr:sidebar-open-chapter`.
  Storage access is always wrapped in try/catch.
- **DOM flags/classes to know:** `html.no-transition`, `html.theme-transition`,
  `html.anchor-jump`, `html[data-pr-boot="complete"]`, `body.sidebar-collapsed`,
  `body.drawer-open`, `body.print-mode`, `.is-printable`, `.is-open`, `.is-instant`,
  `.is-active`, `[data-math-rendered="true"]`, `[data-anchor]`, `[data-toggle]`,
  `[data-nav-topic]`, `[data-print-chapter]`.

## 9. Coding conventions for agents

- **Language/style:** plain ES5-flavored browser JavaScript in IIFEs with `"use strict"`,
  `var`, `function` declarations, `Object.freeze` for exposed registries. Match the
  existing files; do not introduce modules, bundlers, transpilers or npm dependencies.
  Prefer small targeted edits over rewrites.
- **No build/test tooling:** the repository deliberately has none. Keep it that way unless
  the task explicitly changes that constraint (it should not).
- **Scripts:** new scripts must be classic scripts added to `index.html` **after** the
  code they depend on and before their consumers, with `defer`; keep load order
  self-consistent (KaTeX → topics → manifest → schema/html/render/math → nav/print/theme → main).
- **Globals:** only `window.PR_*`; sandbox libraries are not used. Prefer passing data via
  the manifest and closures over querying the DOM repeatedly.
- **Escaping/safety:** never interpolate raw content into HTML. Use
  `PR_HTML.escapeHtml` for all strings (including attributes); use `insertAdjacentHTML`
  only with already-escaped markup. Do not use `innerHTML` with unescaped data. Never use
  `eval` or inline event handlers.
- **Data:** topic files stay pure JSON-like data with no functions, DOM, network or
  imports. Keep the `window.PR_TOPICS` header lines.
- **Do not add** new block types, topic fields, routes, dependencies, analytics, remote
  assets, or user-data collection. Keep everything ASCII (docs, comments, content).
- **CSS:** content/sidebar styles are split by file role; use tokens rather than new magic
  numbers when a token exists; preserve `prefers-reduced-motion` and focus styles.
  Remember the `data-theme` light overrides and the print overrides when adding colors.
- **Performance invariants:** keep rendering chunked with the 8 ms budget and
  per-subtopic math passes; keep the TeX memo cache bounded; keep scroll handling
  rAF-coalesced and passive; keep `PR_RENDER.forceComplete()` before printing; do not
  cache layout offsets across `content-visibility` estimates. Any optimization must be
  measured before claiming an improvement (see `docs/performance-optimization.md`).
- **Hidden pitfalls:** `renderAll` returns early once a container is set (single-page,
  no remount); `anchorStateById` and `topicIndex` assume the rendered tree is static after
  completion; `print.js` binds once via `initialized`; `nav.js` must not run before
  rendering completes (main handles ordering). If you introduce any dynamic
  re-render/remount, you must explicitly clear/rebuild these caches/indexes and re-run
  initialisation.
- **No network:** never load KaTeX or fonts from a CDN; keep `vendor/katex/` in place.
  The `.nojekyll` file must remain at the root.
- **Documentation:** user-facing docs (`README.md`, `docs/content-schema.md`,
  `docs/performance-optimization.md`, `docs/review-report.md`) must stay consistent with
  code; when a change contradicts a doc, update the doc in the same task.

## 10. How to verify a change (no test suite exists)

**Manual / browser checklist** (run against both `file:///…/index.html` and an HTTP
server, e.g. `python -m http.server 8000`):

1. Console: zero errors and zero warnings on a clean profile. (Expected warnings only for
   intentional missing/unknown data under test.)
2. Counts on the completed page: 26 chapters, 80 subtopics, 2 nav groups, 26 chapter
   links, 26 Print buttons, 1721 KaTeX nodes, 0 `.katex-error`, 0 raw `$` text nodes
   (these are the recorded baseline values for the current content).
3. Viewports 1440 / 700 / 390 / 360 px: no horizontal page overflow
   (`document.scrollingElement.scrollWidth <= innerWidth`); wide formulas/tables scroll
   inside their cards.
4. Deep links: `#topic-12`, a subtopic (`#t01-1`), appendix (`#pa-4`, `#appendix-practical`)
   land with the anchor's computed `scroll-margin-top` (desktop 32px, mobile 60px from
   `--anchor-offset`), after fonts settle; the deep-linked chapter becomes the second
   chapter when it is not topic 1, and topic 1 stays first.
5. Navigation: click a chapter link/toggle; mobile drawer open/close (Escape, backdrop,
   anchor click), focus return to the toggle, `aria-expanded`/`aria-hidden`/inert correct.
6. Theme toggle: switches `data-theme`, persists across reload, no flash on reload.
7. Scroll: active topic/subtopic updates, sidebar keeps the active entry visible, no
   console errors during scroll; `content-visibility` is not in the current CSS (see drift).
8. Print one chapter: white page, near-black text, sidebar hidden, only that chapter
   visible; whole-document print keeps chapters with page breaks.
9. Reduced motion: `prefers-reduced-motion: reduce` removes smooth scroll and transitions.
10. Content checks: every topic passes `PR_SCHEMA.assertTopic` when evaluated in a clean
    context; `summary` has 3–8 items in completed topics; IDs unique/stable; ASCII only;
    no prohibited content.

**Headless Edge CDP tooling** (Windows PowerShell + Microsoft Edge; may require
`-ExecutionPolicy Bypass`):

```powershell
# Performance + structure capture for one viewport
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\measure.ps1 `
  -Url "<file-url-or-http-url>" -Out .\some-out.json `
  -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3

# Compare two snapshots of #content ignoring data-math-rendered markers
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\verify-content-equivalence.ps1 `
  -BaselineUrl "<url>" -AfterUrl "<url>"
```

Measure an **isolated snapshot** (copy the tree to a temp dir, excluding `.git`) rather
than comparing the live tree directly to an old baseline; keep viewport, CPU throttle,
scroll steps and repeat identical. Quote numbers only with CPU/protocol/snapshot
qualifiers. The harness waits for `PR_RENDER.whenComplete()` (and `data-pr-boot`), so
counts are measured on the completed document.

**Quick Node data check** (if Node is available; no package required) — evaluate each
topic file in a `vm` context with `window.PR_TOPICS` and run `assertTopic`:

```js
const fs = require("fs");
const vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext("window.PR_TOPICS = window.PR_TOPICS || {};", ctx);
for (const file of fs.readdirSync("assets/js/data/topics").filter(f => f.endsWith(".js"))) {
  vm.runInContext(fs.readFileSync("assets/js/data/topics/" + file, "utf8"), ctx);
}
// Load schema.js the same way, then assert each window.PR_TOPICS entry.
```

**Shell sandbox note:** in some sessions the `pwsh` tool fails before running with
`windows-acl workspace grant failed: SetNamedSecurityInfoW failed (Win32 5)` for the
workspace. That is an ACL/permission issue, not a project failure; file read/write tools
may still work. Do not modify ACLs unless the task is specifically to diagnose sandbox
access (there is a `diagnose-windows-sandbox-acl` skill). If a change cannot be
browser-verified because the shell is unavailable, say so explicitly in your log entry
instead of claiming verification.

## 11. Constraints that must not be broken

- Static files only: no build step, no package manager, no new runtime dependency, no
  framework, no remote CDN (offline and double-click `file://` must work).
- Classic deferred scripts in the documented order; no ES-module syntax in repository
  source (the vendored KaTeX UMD bundles are the only third-party scripts).
- KaTeX 0.16.22 vendored in `vendor/katex/`; keep version identical across script/css/fonts
  and keep `vendor/katex/LICENSE`.
- `.nojekyll` stays at the repository root; asset links stay relative.
- Content contract and prohibited-content rules in `docs/content-schema.md` remain in force.
- Interface/content text in English; ASCII in code, comments, docs; no emoji/Chinese.
- Preserve keyboard/focus, reduced motion, mobile drawer, deep links, per-chapter print,
  theme persistence, zero console output in normal use.
- Do not claim performance improvements without comparable before/after evidence.
- Documentation and code comments are English ASCII.

## 12. Known issues and documentation drift

These are things agents should not "fix" blindly or should account for when touching the
related area:

- **Performance evidence is round-1 only.** `docs/evidence/perf-after*.json` and
  `content-equivalence.json` predate the round-2 changes (per-subtopic render units,
  per-unit math marker, `defer` script loading, nav optimizations) and
  `docs/performance-optimization.md` says they must be re-recorded before quoting. Do not
  cite round-1 "after" numbers as current.
- **`content-visibility` documentation drift.** `docs/performance-optimization.md` still
  refers to `content-visibility: auto` on chapters and `html.anchor-jump .chapter` rules in
  `assets/css/content.css`, and to `contain-intrinsic-size` placeholders, but those CSS
  rules are **not present** in the current `assets/css/content.css`. The JS still adds the
  `anchor-jump` class and performs the intentional `offsetHeight` read. Treat CSS as
  authoritative over that historical guide; if you restore or remove the visibility
  behavior, update the guide and re-measure.
- **`docs/review-report.md` "remaining issues" is partly stale.** Title wording issues it
  lists (15.1, 18.1–18.3, 19.1, 19.3, 22.4) have since been corrected in the topic files
  (current titles: "The mole", "Electric fields and field lines", "Uniform electric
  fields", "Electric force between point charges", "Capacitors and capacitance",
  "Discharging a capacitor", "Energy levels in atoms and line spectra"). The numbering
  normalisation and the intentional removal of out-of-syllabus heat-engine/second-law
  material (topics 16–19; do not restore 16.3/16.4/19.4) still stand.
- **Syllabus year labels:** README/site say 2026–2027 while the review report cites the
  2025–2027 syllabus version; treat this as a pending content/editorial decision, not a
  bug to silently change in code.
- **No automated tests / no git repository detected in this workspace.** Verification is
  by the browser checklist, the PS1 CDP harness, and data checks above; the evidence files
  under `docs/evidence/` are historical snapshots, not a live suite. If a task expects a
  Git workflow, confirm repository state first.
- **Evidence counts are baseline-specific:** 26/80/2/26/1721 (chapters/subtopics/groups/
  print buttons/KaTeX nodes) reflect the current content. Recompute after any content
  addition rather than asserting the old numbers.
- **T001 was written without a working shell** (sandbox ACL); its verification is
  document/source review only.

## 13. Quick task playbook

1. **Start:** add a row to the Task Log at the top of this file (status `In progress`), describing the task and expected files.
2. Read `docs/content-schema.md` if content changes, and the relevant JS/CSS/docs before editing.
3. Make the smallest correct change under the constraints in §9–§11.
4. Verify with §10 (and state honestly what could not be verified).
5. **End:** update the Task Log row (`Done`/`Blocked`, files, verification, follow-ups) and
   append an entry to the End-of-Task Change Log below.
6. Leave no unlogged task, no stale doc that contradicts the code, and no prohibited
   content.

---

## End-of-Task Change Log (append-only)

Append one entry per completed (or blocked) task, newest at the bottom. Include task ID,
date, what changed, files, verification performed and anything left open. The matching
row in the Task Log at the top must be updated in the same task.

### T001 — 2026-12-15 — Create `Agent.MD`

- Added `Agent.MD` (this file) with: an agent protocol that requires updating the
  beginning-of-file Task Log and end-of-file Change Log for every task; a complete project
  summary (purpose/scope, repository map, boot sequence, data schema, rendering/math/
  navigation/print/theme architecture); coding conventions and hard constraints for
  agents; verification checklist and headless-Edge CDP tooling usage; and known
  documentation drift.
- No product code, content, CSS or tooling was modified.
- Source-checked against `README.md`, `docs/content-schema.md`, `index.html`,
  `assets/js/**`, `assets/css/**`, `docs/review-report.md`,
  `docs/performance-optimization.md`, `tools/perf/*.ps1` and
  `docs/evidence/verification-log.json`.
- Not browser-verified: shell execution failed with a workspace ACL grant error in this
  session; file tools only. Follow-up: re-run §10 checks when the shell is available.
