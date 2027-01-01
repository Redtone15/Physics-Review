# CIE A-Level Physics 9702 — Syllabus Reference

A static, single-page reference for the Cambridge International AS & A Level Physics 9702 syllabus (2026–2027). It presents official syllabus topics as structured reference material: definitions, formulas, facts and tables, with KaTeX-rendered mathematics.

The site is deliberately a *reference only*. It contains no exercises, practice questions, worked examples, quizzes, flashcards, self-assessment material or progress tracking, and it never records user data. All interface and content text is English.

A landing page opens the site with the syllabus title, live chapter/subtopic/table counts and a chapter index split into two clearly marked groups — **AS Level** (Papers 1-3, blue accent) on the left and **A Level** (Papers 4-5 plus the Practical appendix, red accent) on the right on desktop, stacked on narrow screens; the chapters follow below it. In the sidebar, clicking anywhere on a chapter row expands or collapses its subtopic list in place without moving the page; subtopic links, landing cards and search results are the jump actions. The fixed header carries the site title and the **Search** button (also `/` or `Ctrl`/`Cmd` + `K`). Search indexes the rendered content of every subtopic, shows the syllabus number followed by the chapter and subtopic titles, and can jump either to the section start or to the exact matched word, which is briefly highlighted.

## What is in the repository

| Path | Purpose |
| --- | --- |
| `index.html` | The only page. It loads the stylesheets, KaTeX, the topic data scripts and the view scripts in a fixed order; every body script is deferred, so those files download in parallel and still execute in that order once parsing finishes. |
| `assets/css/` | Design tokens, base rules, two-column layout, sidebar, content cards and print styles. |
| `assets/css/search.css` | Header search trigger, floating search palette, result rows and the transient destination highlight. |
| `assets/js/main.js` | Boot sequence: normalise → render → KaTeX pass → navigation → print. |
| `assets/js/render.js` | Builds the landing page from topic data, turns topic data into chapters, subtopics and content cards, and adds the per-chapter Print button. |
| `assets/js/nav.js` | Builds the sidebar outline, desktop collapse, mobile drawer and scroll tracking. |
| `assets/js/scroll.js` | `PR_SCROLL.smoothScrollTo()`: dynamic smooth scrolling for anchor and search jumps with a quick ramp-up, fast cruise and a linear-deceleration buffer (constant deceleration to rest) so the jump arrives without stopping abruptly. The destination is re-measured every frame, so chapters that settle from `content-visibility` estimates to real heights during a long jump cannot pull the landing off target. |
| `assets/js/math.js` | Wraps the KaTeX globals to render display and inline mathematics. |
| `assets/js/print.js` | Per-chapter printing (the Print button opens the print dialog) and print cleanup. |
| `assets/js/search.js` | Lazy index over the rendered subtopics (prewarmed in idle slices after rendering completes) and the quick-search palette (`PR_SEARCH`). |
| `assets/js/html.js` | Shared HTML escaping helper used by the renderer and the sidebar. |
| `assets/js/data/manifest.js` | Fixed syllabus order (topic 01–25, then the practical appendix), topic lookup and the two navigation groups. |
| `assets/js/data/schema.js` | Normalisation and validation of the topic data contract. |
| `assets/js/data/topics/` | 25 syllabus topics (`topic-01.js` … `topic-25.js`) and the practical-skills appendix (`appendix-practical.js`). |
| `docs/content-schema.md` | The authoritative content contract: fields, block types, math rules and writing rules. |
| `vendor/katex/` | Vendored KaTeX 0.16.22 (scripts, stylesheet and fonts) so the site works without a CDN. |
| `.nojekyll` | Keeps GitHub Pages from running Jekyll over the static files. |

There is no build step and no package manager. Every file in the repository is served exactly as it is stored.

Chapters and the landing page use `content-visibility: auto` with `contain-intrinsic-size` estimates (8000px per chapter on desktop, 12000px on narrow screens), so offscreen chapters skip layout, style and paint until they scroll near the viewport. Print styles force every chapter visible again. `docs/performance-optimization.md` records the measurements behind this and the other performance work.

## Search

- Click **Search** in the fixed header, or press `/` while not typing in a field. `Ctrl`/`Cmd` + `K` works too. The header button stays available while the sidebar is collapsed and on mobile.
- Results are ranked by title and body matches across the rendered text of all 80 subtopics (including visible KaTeX formula text, without indexing the hidden MathML duplicate). Each row starts with the subtopic number once, then the chapter and subtopic titles, then a two-line snippet with original casing and every query term highlighted.
- **Jump to** offers **Matched word** (the default: scroll the exact hit into the reading area and pulse it for 2.6 seconds) and **Section start** (land on the subtopic heading at its normal anchor offset). The jump updates the URL hash and the ordinary scrollspy then marks the active sidebar entry.
- The Up and Down arrow keys move the selection and wrap at the ends. Clicking a result jumps. `Esc` or clicking the backdrop closes the palette; Enter is intentionally not a jump key. A `/` typed inside the search box is just a slash.


All asset links are relative and the page has no server-side routing, so the site works under that sub-path unchanged. `.nojekyll` is already present and must stay in the repository root so GitHub serves the `assets/` and `vendor/` directories untouched.

## Update or add syllabus content

1. Edit one topic file in `assets/js/data/topics/topic-XX.js` (or `appendix-practical.js`). Each file registers one plain data object on `window.PR_TOPICS`, for example `window.PR_TOPICS["topic-01"] = { … };`, and contains no functions or DOM access.
2. Follow `docs/content-schema.md`: the five block types are `p`, `def`, `formula`, `facts` and `table`; inline math uses `$…$`, display math uses `$$…$$`, and `formula.tex` is bare TeX rendered in display mode. Use escaped backslashes inside JavaScript strings (`"\\frac"`).
3. Keep identifiers stable and unique: topic ids are `topic-01` … `topic-25`, the appendix is `appendix-practical`, subtopics follow the syllabus numbering (for example `t12-2`). Chapter order on the page and in the sidebar always comes from the fixed order in `assets/js/data/manifest.js`; deep links only scroll to their target and never reorder chapters, so change the list there only when adding or removing a topic.
4. Reload the page and check the chapter, its subtopics, its Summary and the sidebar links. A topic file that is not listed in `index.html` is never loaded; a topic object without an entry in the manifest order is skipped with one console warning.

Unknown block types are dropped with a single console warning; missing fields degrade to empty values instead of crashing the page. `docs/content-schema.md` is the single source of truth for field names and allowed content.

## KaTeX: vendored versus CDN

KaTeX 0.16.22 is bundled in `vendor/katex/` (`katex.min.css`, `katex.min.js`, `auto-render.min.js` and the fonts). `index.html` references them directly, before every site script, so the page works offline and from `file://`.

To switch to the CDN permanently, replace those references in the `<head>` and at the top of the body in `index.html` with the jsDelivr URLs for the same KaTeX version, and remove the versions in `vendor/katex/`. Keep the version identical across the stylesheet and both scripts.

## Printing

Each chapter heading has a plain-text **Print** button. It hides the rest of the site, keeps only that chapter and its Summary, and opens the browser print dialog on a white page with black text. Printing the whole page with the browser's own command also works: chapters start on fresh pages and the sidebar is omitted.

## License and attribution

Syllabus topic titles and numbering follow the Cambridge International AS & A Level Physics 9702 syllabus (2025–2027). KaTeX is distributed under the MIT license; its license file is kept in `vendor/katex/LICENSE`.
