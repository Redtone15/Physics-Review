# Agent.MD 鈥?CIE A-Level Physics 9702 Syllabus Reference

This file is the agent-facing operating manual for this repository. Read it before
changing anything. It records what the project is, how it works, the constraints that
must not be broken, how to verify a change, and the rule that every task must be
logged here.

> **Rule for every task 鈥?update this file at the beginning AND at the end.**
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
| T063 | 2027-01-01 | Done | Merge the sidebar chapter box and its chevron column into one full-width bordered box and remove the chevron arrow. | `assets/js/nav.js`, `assets/css/sidebar.css`, `docs/evidence/t063-sidebar-merged-box.png`, `Agent.MD` | `node --check assets/js/nav.js` and `git diff --check` pass. Headless Edge 159 (`file://`, 1440x900): rendered DOM has zero `.nav-topic__toggle` / `.nav-topic__chevron` nodes; active `topic-01` link spans the full sidebar inner width as one bordered box with blue left bar and gradient; `aria-expanded="true"` still synced on the active link; screenshot inspected. | None. Working tree left uncommitted. |
| T062 | 2027-01-01 | Done | Lock chapter document order to the fixed manifest order: remove the deep-link chapter reordering in `renderAll` so chapters, `data-neon` accents, sidebar and landing index always follow `PR_MANIFEST.order`. | `assets/js/render.js`, `README.md`, `docs/performance-optimization.md`, `docs/evidence/t062-fixed-chapter-order.json`, `Agent.MD` | `node --check assets/js/render.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844): 11/11 fixed-tree cases pass (no hash, `#topic-12`, `#topic-24`, `#t12-2`, `#pa-4`, `#appendix-practical`, mobile no hash, `#topic-24`, `#t01-1`, `#pa-4`, hashchange to `#topic-12`); DOM chapter order, landing cards and sidebar links equal the 26-entry manifest order; `data-neon` alternates red/blue by fixed chapter position; deep-link residual max 0.491 px with active chapter/list correct and hash preserved; hashchange lands at 0.116 px; counts 26/80/1819/0, zero console events/exceptions, no overflow. Pre-fix HEAD control with `#topic-24` reorders to `topic-01, topic-24, topic-02, topic-03` as expected. | None. Working tree left uncommitted (T058/T059 remain applied). |
| T061 | 2027-01-01 | Done | Revert the T060 AS/A Level blue/red recolouring: restore alternating chapter neon accents, the all-blue sidebar chrome and the single-accent search palette. | `assets/js/render.js`, `assets/css/content.css`, `assets/js/nav.js`, `assets/css/sidebar.css`, `assets/js/search.js`, `assets/css/search.css`, `README.md`, `Agent.MD` | `node --check` on render.js, nav.js, search.js and `git diff --check` pass. Level-recolour references removed from HTML/CSS/JS/README; alternating `data-neon` restored; sidebar group markup back to `class="nav-group"` only; search index has no `neon` field and result rows no `data-neon`. Headless Edge CDP re-run: T058 suite 21/21, T059 suite 16/16, T060 colour assertions now fail by design (chapters alternate, sidebar/search all blue) and no console/exception/overflow issues; counts 26/80/1819/0. | None. Working tree left uncommitted (T058/T059 remain applied). |
| T059 | 2027-01-01 | Done | Merge the sidebar chapter title and its chevron dropdown into one full-row touch target (no gap, chevron hit box fills the row height, unified row hover). | `assets/css/sidebar.css`, `docs/evidence/perf-t059-chapter-row-hit.json`, `Agent.MD` | `git diff --check` passes. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844): 16/16 checks pass. Geometry on topic-01/05/09 desktop and topic-03 mobile: 24px toggle column flush to row right edge, gap 0px (was 4px), toggle and link both span the full 41.31px row height, 50-point grid `elementFromPoint` over each row all resolve inside the row. Real mouse clicks at old top/bottom dead zones of the chevron column, row right edge, left edge, link/toggle junction and row middle all toggle topic-05 with `scrollY` 0 and no hash change; hovering the chevron column highlights the link background/left border/title and chevron; active chapter styling intact; mobile drawer tap at chevron corner toggles and keeps the drawer open; T058 suite still 21/21 (26/80/1819/0, console and exceptions 0). | None. No JS change; the row click handling added in T058 already treated the whole row as one toggle. Working tree left uncommitted. |
| T058 | 2027-01-01 | Done | Add a fast-jump speed buffer with linear deceleration (no abrupt stop), and make any click on a sidebar chapter row expand/collapse its subtopic list instead of scrolling to the chapter's first subtopic. | `assets/js/scroll.js`, `assets/js/nav.js`, `README.md`, `docs/performance-optimization.md`, `docs/evidence/perf-t058-fast-jump-buffer.json`, `Agent.MD` | `node --check` on both JS files and `git diff --check` pass. Deterministic Node VM simulation of `scroll.js` at fixed 60 Hz: residual 0 px and `onDone(true)` for 1,200 / 49,482 / 186,406 / -90,000 px and a +3,000 px mid-flight target shift; cruise frames within 2% of theory; linear-deceleration fit R² 0.985-0.999; final frame 0.86-5.45% of a cruise frame. Headless Edge 159 CDP (`file://`, fresh profile, 1440x900 + 390x844): 21/21 checks pass, counts 26/80/1819/0, zero console events, zero exceptions, no overflow. Chapter-row clicks (link, number, title, row container, chevron; desktop and mobile drawer) toggle exclusively with `scrollY` unchanged, no `anchor-jump`, no hash change, persisted state; subtopic click lands at -0.40 px desktop (1,041 ms) and -0.34 px mobile (939 ms) with drawer closing immediately; far landing-card jump to `#topic-24` lands at 0.29 px, cruise 306.5 px/ms vs 278.6 theory, deceleration fit R² 0.977, final clean frames 428/241/57 px (last frame 1.2% of cruise); reduced motion instant at 0.27 px. | None. `measure.ps1`, the full multi-viewport jump matrix and an HTTP pass were not run. Working tree left uncommitted. |
| T057 | 2026-12-31 | Done | Tune the chapter-switch bell transition after feedback that it is too fast and laggy: lower the peak speed and lengthen the flight while keeping the normal-distribution curve. | `assets/js/scroll.js`, `assets/js/search.js`, `README.md`, `docs/performance-optimization.md`, `docs/evidence/perf-t057-chapter-switch-tune.json`, `Agent.MD` | `node --check` on `scroll.js` and `search.js` plus `git diff --check` pass. Headless Edge CDP 5 repeats, 1440x900 + 390x844, `file://`: T057 median `jumpDoneMs` 1440 top->02 303.9 / top->12 628.3 / top->24 912.7 / top->appendix 966.1 / appendix->12 704.4 vs T051 496.7 / 689.2 / 1153.9 / 1208.0 / 808.4 and T056 216.7 / 455.3 / 699.6 / 741.7 / 520.8; 390: 316.1 / 742.4 / 1120.4 / 1112.1 / 929.1 vs T051 504.3 / 1352.7 / 1804.1 / 1866.4 / 1555.9 and T056 229.0 / 545.6 / 765.9 / 766.3 / 709.8. Peak speed 47-52% below T056 (1440 top->24 728 -> 387.6 px/ms; 390 appendix 1114 -> 529.3 px/ms), 1.6-1.9x T051. Movement frame p95 4.4-8.6 ms, 0-2 frames >60 ms per jump. Residual <=0.494 px, target open/active in every run. 16/16 browser checks pass (sidebar, landing card, hashchange, mobile drawer, deep links, wheel interrupt, superseding click, reduced motion, search section/word mark at 180.3 px), counts 26/80/1819/0, console 0, no overflow. | None. Remaining long frames are content-visibility layout hitches also present in T051; the 64 ms clamped frame clock may extend wall time under hitches instead of jumping ahead. Working tree left uncommitted. |
| T056 | 2026-12-31 | Done | Give chapter-switch scrolling a bell-shaped (normal-distribution) speed curve and cut the wait before the reader can read the destination. | `assets/js/scroll.js`, `assets/js/nav.js`, `README.md`, `docs/performance-optimization.md`, `docs/evidence/perf-t056-chapter-switch.json`, `Agent.MD` | `node --check` on both JS files and `git diff --check` pass. Headless Edge CDP before/after snapshots (5 runs, 1440x900 + 390x844, `file://`): median `jumpDoneMs` 1440: top->02 500.0 -> 213.5, top->12 1029.0 -> 487.1, top->24 1554.2 -> 699.8, top->appendix 1502.7 -> 741.2, appendix->12 1149.9 -> 708.5; 390: 525.0 -> 229.2, 1129.0 -> 678.8, 1870.7 -> 770.6, 1608.1 -> 766.2, 1387.5 -> 716.7 (-38.4% to -58.8%). Normalized speed vs Gaussian correlation 0.9745-0.9972 (peak at 0.43-0.51 of flight). Landing residual <=0.459 px, target open/active in every run. 16/16 browser checks: landing card, hashchange, mobile drawer link, deep links `#topic-12`/`#t01-3`/`#pa-4`, wheel interruption, superseding rapid click, reduced motion instant, search section + word jumps; counts 26/80/1819/0, zero console events, no overflow. | None. Peak speed is higher than the old cruise because the bell has no plateau; search jumps use the same curve but keep their own settle correction. Working tree left uncommitted as requested. |
| T055 | 2026-12-31 | Done | Fix the 98 table cells that show raw TeX text: wrap each bare TeX cell string in `$…$` so KaTeX renders it. | `assets/js/data/topics/topic-12.js` … `topic-19.js`, `Agent.MD` | `node --check` on all 8 files + `git diff --check` pass; `git diff --stat` = 98 insertions / 98 deletions, only the intended cell strings. Source scan over all 26 topics: 0 remaining bare TeX, 0 odd `$`. Headless Edge CDP (`file://`, fresh profile, 1440x900 + 390x844): 26 chapters / 80 subtopics / `.katex` 1721 -> 1819 (+98) / 0 `.katex-error` / 0 raw-TeX text nodes / 0 visible `$` / 0 raw TeX in `.katex-html`, `docOverflow` 0; t12-1 desktop and t19-1 mobile screenshots inspected. | None; T054 EOT note "(and two `table.head` cells)" corrected: all 98 were in `table.rows`. |
| T054 | 2026-12-31 | Done | Audit rendered LaTeX for raw TeX text and report the affected chapters (diagnostic only, no content edits). | `Agent.MD` | Source scan over all 26 topic files + headless Edge CDP DOM audit (`file://`, 1440x900, boot complete): 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error` / 0 visible `$` / 0 raw TeX inside `.katex-html`; 98 visible raw-TeX text nodes, all in `table` cells whose TeX strings omit `$…$` delimiters, all in A Level chapters `topic-12`..`topic-19` (17 table blocks, 16 subtopics). Counts match source scan 1:1. Screenshot of `#t12-1` inspected showing literal `\theta`, `\mathrm{rad}`, `\mathrm{rad\,s^{-1}}` etc. | Optional content fix: wrap the 98 bare TeX table cells in `$…$` across `topic-12.js`..`topic-19.js`. |
| T053 | 2026-12-31 | Done | Add a matching exit effect to the search palette: float down and fade out before the overlay hides. | `assets/css/search.css`, `assets/js/search.js`, `Agent.MD` | `node --check assets/js/search.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844): 30ms after `close()` the overlay carries `.is-closing` with `pr-search-overlay-out` and `pr-search-float-down` both `running` at t=0 (`document.getAnimations()` probe); after a forced frame the panel samples translateY(22px)/opacity 0 and the backdrop samples opacity 0 while still open; `hidden` flips true only after the animation, with `is-closing` removed and body overflow restored to `""`; a close -> immediate reopen cycle leaves the overlay hidden and body overflow unpolluted (open() no longer overwrites `previousBodyOverflow` while the overlay is mid-close); entrance replay after a real close still runs (`pr-search-float-up` at 17px/0.34 40ms after `/`); emulated reduced motion closes instantly with no `.is-closing` residue; counts 26/80/1721/0 errors, zero console warnings/errors/exceptions, no overflow on desktop or mobile; closing screenshot inspected. | None. |

### T053 - 2026-12-31 - Search palette exit effect (float down and fade out)

- `assets/css/search.css`: new `.pr-search-overlay.is-closing` state runs `pr-search-overlay-out` (0.22s fade) and `.pr-search-overlay.is-closing .pr-search-panel` runs `pr-search-float-down` (0.26s `var(--ui-ease)`, translateY(0 -> 22px) with opacity 1 -> 0), mirroring the T052 entrance. The closing selectors override the entrance animations by specificity while the class is present. Both are disabled in the existing `prefers-reduced-motion` block.
- `assets/js/search.js`: `close()` no longer hides the overlay synchronously. It adds `.is-closing` (idempotent guard while already closing), and a persistent module-level `animationend` listener hides the overlay via `finishClose()` when `pr-search-float-down` ends (bubbling from the panel; the `mark.pr-search-hit` pulse has a different `animationName` and is ignored), with a 420 ms `setTimeout` fallback. `finishClose()` removes the class, sets `hidden`, restores `body.style.overflow`, the trigger `aria-expanded` and the previously focused element. Under `prefers-reduced-motion` (checked with `window.matchMedia`) the close hides instantly. `open()` cancels an in-flight close (clears the timer, removes `.is-closing`) and now snapshots `previousBodyOverflow` only when `overlay.hidden` is true - previously a reopen mid-close captured the already-locked "hidden" value and restored it later, leaving the page permanently scroll-locked. All other behaviour (ranking, highlight, jump, rebuild) is unchanged.
- `Agent.MD`: search.css/search.js repository rows, task log and this EOT entry updated. No other file touched.
- Verification: `node --check assets/js/search.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 and 390x844): 30 ms after `close()` the overlay carries `.is-closing` with `pr-search-overlay-out` and `pr-search-float-down` both `running` at t=0 (via `document.getAnimations()`); after a forced render frame the panel samples translateY(22px)/opacity 0 and the backdrop opacity 0 while `hidden` is still false; `hidden` flips true only after the animation with the class removed and body overflow restored to `""`; a close -> immediate reopen -> close cycle ends with the overlay hidden and body overflow `""` (overflow-poisoning regression covered); entrance replay after a real close confirmed (`pr-search-float-up` 17px/0.34 at 40 ms after `/`); emulated reduced motion hides instantly with no `.is-closing` residue; counts 26 chapters / 80 subtopics / 1721 `.katex` / 0 errors, zero console warnings/errors/exceptions, no horizontal overflow on desktop or mobile; the closing screenshot shows the backdrop fully faded with the page visible beneath. Not run: full `measure.ps1` budgets or HTTP pass.
| T052 | 2026-12-31 | Done | Add a float-up open animation to the search palette and render the topic (chapter) crumb in light neon blue. | `assets/css/search.css`, `assets/js/search.js`, `Agent.MD` | `node --check assets/js/search.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844): overlay fades in (0.24s) and panel floats up (0.34s `--ui-ease`, mid-open 17px / opacity 0.34, settled 0px / opacity 1); animation restarts on every `PR_SEARCH.close()` -> `/` reopen; `momentum` query shows 9 results with topic crumb `Dynamics` at `rgb(147, 197, 255)`, weight 700, glow text-shadow, plain crumbs unchanged at `rgb(242, 245, 249)`; reduced motion returns `animation: none`; counts 26 chapters / 80 subtopics / 1721 `.katex` / 0 errors, zero console warnings/errors/exceptions, no overflow on desktop or mobile; results and mobile screenshots inspected. | None. |
| T051 | 2026-12-31 | Done | Improve boot, scroll and interaction performance on weak hardware without changing the page's visual effects. | `assets/css/content.css`, `assets/css/layout.css`, `assets/css/print.css`, `assets/js/nav.js`, `assets/js/search.js`, `assets/js/scroll.js` (new), `index.html`, `README.md`, `docs/performance-optimization.md`, `docs/evidence/perf-t051-*`, `Agent.MD` | `node --check` on changed JS and `git diff --check` pass. Node CDP profiler (headless Edge, `--disable-gpu`, CPU 4x, `file://` snapshots, 3 runs/viewport, medians in `docs/evidence/perf-t051-comparison.json`): 1440x900 boot wall 8085 -> 2871 ms, idle Task 2.83 -> 0.76 s, scroll 22.5 -> 52.7 fps (gaps >50 ms 138 -> 7), collapse p95 416.7 -> 33.4 ms, search open handler 125.5 -> 55.5 ms, jump 21.0 -> 35.9 fps; 390x844 boot 8917 -> 2364 ms, scroll 25.1 -> 55.2 fps, search handler 125.9 -> 54.9 ms. Regression battery (both viewports, 0 console): counts 26/80/2/26/26/1721/0, search results/snippets/marks/drawer/print/header padding identical, printToPDF 153 pages both, scrollspy consistent at 8 samples/viewport, anchors/deep links/search jumps <=0.4 px, wheel/supersede/double-click/reduced-motion jump cases clean. Frozen-animation screenshots: only sub-pixel AA/raster shifts (paint containment), glows and layout boxes intact. `measure.ps1` still clicks the removed `#theme-toggle` (pre-existing T045 drift) and was not modified. | Search-open still spends one 135-330 ms frame at 4x software raster (blur + T052/T053 entrance); anchor jumps show 2-3 first-render frames of 133-202 ms at 4x; mobile FCP median not improved (284 -> 500 ms, before range 280-580 ms); `tools/perf/measure.ps1` theme-toggle drift left untouched. |
| T050 | 2026-12-31 | Done | Move the desktop sidebar collapse control from the sidebar footer to a square chevron button at the top-right of the sidebar header. | `index.html`, `assets/css/sidebar.css`, `Agent.MD` | `git diff --check` passes. Headless Edge CDP (`file://`, 1440x900 + 390x844): `#sidebar-collapse` 38x38 at top-right of `.sidebar__head` (17.19px from sidebar right, 18.39px from panel top, aligned with brand top), 2px blue border, left chevron pseudo-element, `.sidebar__footer` removed; collapse sets `body.sidebar-collapsed` + `translateX(-312px)` and shows `#sidebar-expand`; expand restores; mobile hides `#sidebar-collapse` and drawer opens; 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, no console issues, no overflow, zero non-zero border radii; desktop open, collapsed and mobile drawer screenshots inspected. | None. |
| T049 | 2026-12-31 | Done | Arrange the landing page's AS Level and A Level groups side by side on desktop, stacked on narrow screens. | `assets/css/content.css`, `README.md`, `Agent.MD` | `git diff --check` passes. Headless Edge CDP (`file://`, 1440x900, 1024x900 expanded/collapsed, 390x844): two equal-width columns (AS left, A Level right) with 2px vertical divider at >=600px landing width, single-column stack at 390px, landing/chapter left alignment 204 px at 1024 collapsed, zero card/head overflow, 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, zero console warnings/errors, no horizontal overflow, zero non-zero border radii; desktop and mobile screenshots inspected. | None. |
| T048 | 2026-12-31 | Done | Separate AS Level and A Level content on the landing page into two visually distinct, labelled chapter groups with level counts and accent colours. | `assets/js/render.js`, `assets/css/content.css`, `README.md`, `Agent.MD` | `node --check assets/js/render.js` and `git diff --check` pass. Headless Edge CDP (`file://`, 1440x900 + 390x844): 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, 2 landing groups with 11 AS cards (`#topic-01`..`#topic-11`) and 15 A Level cards (`#topic-12`..`#topic-25`, `#appendix-practical`), stats 26/80/87, blue AS and red A Level 5px bar/label/card-number accents, solid `--title-sub` group titles, zero console warnings/errors, no overflow, zero non-zero border radii; collapsed landing/chapter left alignment 336.578125 px, card jump to `#topic-12`, print hides `.landing`; desktop/collapsed/Mobile screenshots inspected. | None. |
| T047 | 2026-12-30 | Done | Append reusable porting lessons and verification workflow to Theme_Guide.md (sections 15-16). | `Theme_Guide.md`, `Agent.MD` | `git diff --check` passes; sections 1-14 unchanged, new sections appended. | None. |
| T046 | 2026-12-30 | Done | Add a landing page at the top of the site (fixed header, eyebrow, animated hero title, stats, chapter index grid) matching Theme_Guide.md and the supplied screenshot. | `index.html`, `assets/js/render.js`, `assets/js/nav.js`, `assets/css/tokens.css`, `assets/css/layout.css`, `assets/css/sidebar.css`, `assets/css/content.css`, `assets/css/search.css`, `assets/css/print.css`, `README.md`, `Agent.MD` | `node --check` on render.js and nav.js, `git diff --check` pass. Headless Edge CDP (file://, 1440x900 + 390x844): 26/80/1721, 0 KaTeX errors, 0 console warnings/errors, no overflow; verified landing first child, 26 cards, stats 26/80/87, hero gradient drift and animated underline, header 64/56px RGB strip, `#openSearch` in header, card jump to `#topic-05` with active nav, collapsed alignment of landing/chapter, print hiding header+landing, mobile menu button and 3-column stats; desktop/collapsed/mobile screenshots inspected. | None. |
| T045 | 2026-12-30 | Done | Re-theme the site to Theme_Guide.md (pure black red/blue neon, three solid-blue title tiers, square corners, heavy borders, no light theme/toggle, prominent table grid). | `index.html`, `assets/css/*.css`, `assets/js/render.js`, `assets/js/main.js`, `assets/js/search.js`, `assets/js/theme.js` (deleted), `Agent.MD` | `node --check` on main/render/search and `git diff --check` pass. Headless Edge CDP (file://, 1440x900 + 390x844): 26/80/1721, 0 KaTeX errors, 0 console warnings/errors, no overflow; `#000000` bg, 0 non-zero border-radii, exact three blue title tiers, alternating `data-neon`, 2px table frame/header/first-column and 1px grid, print black titles, collapse and search checks; dark desktop/table/mobile/search screenshots inspected. | None. Supersedes T044 gradient titles and the T036 pseudo-line/border technique. |
| T044 | 2026-12-30 | Done | Neon-style red-to-blue gradient titles and dark-theme palette, plus brighter structural/table grid lines. | `assets/css/tokens.css`, `assets/css/base.css`, `assets/css/layout.css`, `assets/css/content.css`, `assets/css/sidebar.css`, `assets/css/search.css`, `assets/css/print.css`, `Agent.MD` | `git diff --check` passes. Headless Edge CDP (file://, 1440x900 + 390x844, dark/light/print): counts 26/80/1721, 0 KaTeX errors, 0 console warnings/errors, no horizontal overflow; verified computed title gradients, glow, `--line-strong` + `--line-gradient` rules, print neutralisation, and inspected dark desktop/table/mobile + light desktop screenshots. | None. No plotted graphs exist in the content; "graph lines" were interpreted as table/structural grid lines. |
| T043 | 2026-12-17 | Done | Desktop sidebar (owner task): replace the 64px collapsed rail and its vertical "Show contents" label with a floating top-left expand button. The sidebar keeps its expanded width and slides out with transform only. The reading column changes position with a transform while its measure is state-independent, so toggling never rewraps text or moves the page vertically. | `index.html`, `assets/css/tokens.css`, `assets/css/layout.css`, `assets/css/sidebar.css`, `assets/css/search.css`, `assets/css/print.css`, `assets/js/nav.js`, `Agent.MD` | `node --check assets/js/nav.js`; `git diff --check`; headless Edge CDP file:// 1440x900: 78 checks passed across expanded, collapsed, scrolled, rapid reversal, 900/1024/1680 widths, stored-collapse reload, 390x844 mobile drawer, reduced motion, print emulation; zero console warnings/errors. Full measure.ps1 budget not run. | None required. The collapsed rail no longer exists; the expand control is desktop-only and the mobile top strip is unchanged. |
| T042 | 2026-12-17 | Done | Add quick search to Physics Review: sidebar search entry, `/` floating blurred palette, ranked subtopic results with one leading number and chapter > subtopic breadcrumb, original-case snippets, and a Jump to radio (matched word with temporary highlight vs. section start); arrows select, Esc/backdrop closes, Enter does not jump. | `index.html`, `assets/js/search.js`, `assets/css/search.css`, `assets/css/print.css`, `README.md`, `Agent.MD` | `node --check assets/js/search.js`; `git diff --check`; headless Edge CDP file:// at 1440x900 and 390x844: 19 logged groups passed (boot counts 26/80/1721, click + slash open, literal slash, breadcrumb, KaTeX-visible indexing, arrow wrap, Enter no-op, word/math/section jumps, pulse removal, sidebar collapse, mobile drawer/Esc, print, zero console warnings/errors/exceptions); PR_SEARCH counts and geometry in T042 EOT. | None. Lazy index builds on first open; section and word jumps do not call PR_NAV internals. |
| T041 | 2026-12-17 | Done | Instant theme switch (owner task): remove the scoped theme fade and every theme-reactive colour transition so light/dark is a direct hard switch. | `assets/js/theme.js`, `assets/css/base.css`, `assets/css/content.css`, `assets/css/layout.css`, `assets/css/sidebar.css`, `docs/performance-optimization.md`, `Agent.MD` | Headless Edge file:// at 1440x900 and 390x844: theme attribute, backgrounds, text colours and button state switch synchronously; 30 rAF frames show no `.theme-fade` nodes or class mutations; computed element/pseudo colour transitions are all `0s`; rapid toggle returns to original theme; persistence reload passes; counts 26/80/2/26/1721, zero KaTeX errors, no overflow, no console errors or warnings (mobile info-level font-fallback notices only); `node --check` and `git diff --check` pass. No pixel capture or full measure.ps1/T15 budget. | None. |
| T040 | 2026-12-17 | Done | Documentation closeout (T40, doc-writer): correct the performance-guide drift and record T036/T037/T038/T039 plus reconstructed T029/T030/T032/T033/T034/T035. | `Agent.MD`, `docs/performance-optimization.md` | content-visibility/anchor-jump claims removed, line numbers re-derived from the final files, T033 pending fixed, old budgets labelled historical, sidebar wording fixed, section 8 and section 12 updated, HEAD corrected to 9e030f9. | T15 budget for the final tree still open; the T036 coverage follow-up finished and its final evidence is recorded here. |
| T038 | 2026-12-17 | Done | Simplification item 2 (T38, simplifier): merge `.sidebar__inner` into the single `visibleScopes()` selector. | `assets/js/theme.js` | Scope sets before/after equal at 1440x900 and 390x844 (top/mid/bottom, reduced motion); quick double-click returns cleanly; console 0; counts unchanged; no pixel recapture. | None. |
| T036 | 2026-12-17 | Done | Border fade fix (T36, theme-dev): paint sampled 1 px rules with pseudo-elements and `background-color` transitions. | `assets/css/content.css`, `assets/css/layout.css`, `assets/css/sidebar.css`, `assets/css/print.css`, `docs/evidence/perf-theme-border-fade-2026-12-17.json`, `docs/evidence/perf-theme-border-fade-final-2026-12-17.json` | 1440x900 and 390x844: 18 intermediate frames for table/sidebar/formula/brand/footer/mobile lines, 21 for the chevron arms, 19 for the chapter separator; geometry stable; console 0; no View Transition; reduced motion instant; print restores real borders. T15 budget not re-measured; content-pending 0 nodes; double-click path still untested. | Coverage follow-up (`task_mxr0f0di1a89on`) completed; final evidence `perf-theme-border-fade-final-2026-12-17.json` (1440x900 + 390x844); T15 budget still not re-measured. |
| T039 | 2026-12-17 | Done | Initial-load sidebar fix (T39, simplifier): fill the sidebar markup before content rendering. | `assets/js/nav.js`, `assets/js/main.js` | `PR_NAV.fill` builds `navigationMarkup` before `renderAll`; `init()` fallback; collapsed/mobile state applied early; navFirst median 205 ms vs 12563 ms at 4x 1440x900, 196.8 vs 8550 ms at 390x844, 197 vs 1001 ms at 1x; final nav markup byte-identical; counts 26/80/2/26/1721, console 0. | Full measure.ps1 budget not run; GUI pixel not captured; 4x rendering long-task noise. |
| T037 | 2026-12-17 | Done | Simplification items 4/5/6 (T37, simplifier): fix the stale nav comment; remove the unused `getTopic` export; keep `PR_SCHEMA.blockTypes` with a comment. | `assets/js/nav.js`, `assets/js/data/manifest.js`, `assets/js/data/schema.js` | `node --check` passes; `PR_MANIFEST` keys are `order`/`topics`/`navigation`; `blockTypes` values p/def/formula/facts/table; git diff only those three files. | Items 1/3/7 deferred and item 8 not adopted (see EOT). |
| T032 | 2026-12-17 | Blocked | Previous-round documentation closeout (Agent.MD and performance guide) for the T033/T035 work. | none | Task created but never executed; no files changed. | Superseded by T040; reconstructed from sidecar. |
| T035 | 2026-12-16 | Done | T35 revert: remove the unverified T033 box-shadow separator experiment and restore the live27 build. | `assets/css/content.css`, `assets/css/base.css` | Four files byte-identical to live27 (`theme.js` `61284e50...`, `sidebar.css` `870dcc06...`, `content.css` `2da404dd...`, `base.css` `cf4d0cc1...`), confirmed by the Lead's hashes. | Not delivered; reconstructed from the previous team's sidecar records. |
| T034 | 2026-12-16 | Blocked | T34 pixel re-test of the T033 box-shadow experiment plus rAF-chain mid-fade double-click and sidebar-sync checks. | none | Aborted before capture; no evidence produced. | Superseded by the T035 decision; reconstructed from sidecar. |
| T033 | 2026-12-16 | Done | T33 experiment A: table separators from `border-bottom` to `box-shadow: inset`, and add `box-shadow` to the fade transition. | `assets/css/content.css`, `assets/css/base.css` (reverted by T035) | Implemented, never pixel-verified (T034 aborted), so no pixel/geometry evidence. | Reverted by T035; reconstructed from sidecar. |
| T030 | 2026-12-16 | Done | T30 pixel verification (fresh Edge process/profile per phase, PNG full-resolution screencast with per-frame ack, 1x CPU): sidebar sync / double-click / border contrast. | `docs/evidence/perf-theme-pixel30.json`, six `perf-theme-pixel30-*.png` | Sidebar sync PASS (24 frames, 13 intermediate, maxDelta 0.003); double-click PARTIAL (second click at 480 ms, flashReversalFrames 0); border FAIL (table grid nearZeroFrames 1, crossings 1, maxInvertedMs 301, borderIntermediateFrames 0; sidebar edge nearZeroFrames 0, maxInvertedMs 295); control page interpolated a synthetic 80 ms border. | Border finding led to T033/T035 and T036; mid-fade double-click still unverified. Reconstructed from sidecar. |
| T029 | 2026-12-16 | Blocked | T29 first pixel capture attempt (1x screencast): sidebar sync, double-click, border contrast. | `docs/evidence/perf-theme-pixel29.json`, `perf-theme-pixel29c.json`, `perf-theme-pixel29-single.json` | Screencast aborted after 3 frames (CDP socket close); no pixel verdict; `status: partial_capture_fail`, `doubleClickPixelVerified: false`, `borderNew: null`. | Retried as T030; partial files kept as historical. Reconstructed from sidecar. |
| T031 | 2026-12-16 | Done | Close T28 blockers: delete the misplaced root file, align docs and Agent.MD with the live27 tree and the strict pixel30 evidence, record post-edit docs hashes in the manifest, and fill the missing rows/EOT entries. | `docs/performance-optimization.md`, `Agent.MD`, `docs/evidence/perf-theme-live27-manifest.json`, `docs/evidence/perf-theme-pixel30.json` | Misplaced `System.Collections.Specialized.OrderedDictionary` deleted; `git status` now only evidence-class untracked files. Docs current table = live27 + pixel30 set; T27 border claim corrected to pixel30 fail (table grid nearZeroFrames 1/maxInvertedMs 301, sidebar edge 295); Agent.MD T026/T021c/T023b/T027 rows relabelled; section 12 uses live27 medians 1187/1150 vs instant 1050/1129; manifest records docs/Agent.MD captured-vs-current hashes; T024/T028 rows and five EOT entries added. | Pixel double-click mid-fade retarget still unverified; GUI/1x unmeasured; T033 box-shadow experiment tried and reverted by T035; T036 later replaced the sampled 1 px rules. |
| T028 | 2026-12-16 | Done | Read-only final review (T28): flagged 12 documentation/provenance blockers after T27. | `Agent.MD`, `docs/performance-optimization.md`, evidence files | Blockers listed in the T31 mapping table and all closed; key ones: stale current table, row-mean border pass, sparse computed border pass, pre-T25 medians in section 12, missing post-edit docs hashes, misplaced root file, missing T024/T028 rows and five EOT entries. | Closed by T031. |
| T024 | 2026-12-16 | Done | Read-only review that produced the blocker list later tracked as T28 (owner log reconstructed by perf-evidence). | `Agent.MD`, `docs/performance-optimization.md`, evidence files | Findings referenced by the T31 mapping table; all closed. | Row reconstructed from task context; owner log unavailable. |
| T027 | 2026-12-16 | Done | Provenance correction after T25: recapture the live tree, re-run budget and special checks, update manifests/docs tracked hashes, and add the missing owner rows. | `docs/evidence/perf-theme-live27-manifest.json` (new), `docs/evidence/perf-theme-live27-1440x900.json` / `-390x844.json` (new), `docs/evidence/perf-theme-live27-instant-1440x900.json` / `-390x844.json` (new), `docs/evidence/perf-theme-live27-special.json` (new), `docs/evidence/perf-theme-live27-comparison.json` (new), `docs/performance-optimization.md`, `Agent.MD` | Guard asserts live==snapshot and records `theme.js` `61284e50...`, `sidebar.css` `870dcc06...`, `content.css` `2da404dd...`, `base.css` `cf4d0cc1...`; the snapshot grep confirms the three T25 markers. Budget pass on the new tree: extras 137/110/0.181 s (1440x900) and 21/-60/0.082 s (390x844); both viewports `status=ok`, console 0, counts 26/80/2/26/1721, `#content` sha `cdb09352...`, `trackedSources` equal to live. Special checks: T030 strict pixel evidence - sidebar/content sync pass (13 intermediate frames, maxDelta 0.003), double-click partial (flashReversalFrames 0, verified false, second click dispatched at 480 ms), border fail (primary table grid: nearZeroFrames 1, crossings 1, maxInvertedMs 301, borderIntermediateFrames 0; sidebar right edge maxInvertedMs 295); the computed nearZero 0/maxInverted 2 numbers are lower bounds only. | Older `perf-theme-shipped-*`, `shipped2-*` and `instant-check*` are now historical (their trackedSources are pre-T25); GUI/1x and pixel double-click/sync remain unmeasured. |
| T025 | 2026-12-16 | Done | Sidebar and double-click finalisation (owner task): `.sidebar` gains background 200 ms / border 80 ms while keeping width/transform; double-click rewritten to keepScopes with no `transitioncancel` listener; `content.css` adds `.chapter-print` reduced-motion. | `assets/js/theme.js`, `assets/css/sidebar.css`, `assets/css/content.css` | All three markers confirmed in the T027 snapshot; special checks re-run in T027. | Sidebar pixel-level sync still not captured (state/scope only). |
| T021d | 2026-12-16 | Done | Specificity fix (owner task): theme fade selectors raised to the double class (0,2,0) and `html.no-transition` raised to 0,2,1 so the first-paint suppression outranks the fade rule. | `assets/css/base.css` | Confirmed by grep in the T027 snapshot. | None. |
| T021c | 2026-12-16 | Done | Border timing fix (owner task): `border-color` separated to 80 ms ease-out and class removal moved to `transitionend` plus a 400 ms safety timeout. | `assets/css/base.css`, `assets/js/theme.js` | T26 row-mean border metric (nearZeroFrames 2, maxInvertedMs 150) was invalidated by T030 isolated 1 px evidence (table grid nearZeroFrames 1, maxInvertedMs 301, borderIntermediateFrames 0; sidebar edge maxInvertedMs 295; fail). | None. |
| T020 | 2026-12-16 | Done | Scope extension (owner task): `visibleScopes` now includes `.chapter-summary` and `.site-footer`, so their text and borders fade instead of switching instantly. | `assets/js/theme.js` | Markers confirmed in the T027 snapshot; evidence in T023b/T027. | None. |
| T016 | 2026-12-16 | Done | Post-budget comment pass (owner task): after the T15 pass/L0 decision, only two comments were added explaining the 200 ms CSS duration versus the 220 ms clear margin. | `assets/js/theme.js` | T15 verdict pass/L0; comments only, behaviour measured by T015/T023b. | None. |
| T026 | 2026-12-16 | Done | Final closeout (T26): budget transparency across both shipped rounds, double-click/sidebar-sync/border special tests, docs and Agent.MD fill-in, provenance cleanup and evidence index. | `docs/evidence/perf-theme-interaction-special.json` (new), `docs/evidence/perf-theme-border-special.json` (new), `docs/evidence/perf-theme-shipped-comparison.json` (updated `budgetTransparency`), `docs/performance-optimization.md`, `Agent.MD` | Both rounds recorded: round 1 fails two budget cells (1440 longest task +518 ms, 390 maxGap +479 ms); round 2 passes all six (279/157/0.287 and 67/19/0.158) and is quoted only as the complete paired window, not as a post-hoc pass. Bad controls recorded (`perf-theme-instant-check2-390x844.json` harness-unavailable; first round-2 instant 1440 attempt failed then retried). Border special (row-mean method): nearZeroFrames=2, crossings=1, maxInvertedMs=150; invalidated by T030 isolated 1 px evidence (table grid 1/1/301, sidebar edge maxInvertedMs 295; fail). Double-click: final state returns to the original theme with 0 fade scopes, `flashBackObserved:false` (state-level only). Sidebar/content share the same scope and transition list. | Visual flash/sidebar pixel sync are state-level only; GUI/1x unmeasured. `%TEMP%` cleaned after hashing. |
| T023b | 2026-12-16 | Done | Final shipped verification (T23b): border pixel recheck after T21b, shipped-tree measurement at both viewports, docs/Agent.MD final pass, evidence provenance, unused-file cleanup and evidence index. | `docs/evidence/perf-theme-shipped-manifest.json` (new), `docs/evidence/perf-theme-shipped-1440x900.json` / `-390x844.json` (new, round 1), `docs/evidence/perf-theme-shipped2-1440x900.json` / `-390x844.json` (new, quoted round 2), `docs/evidence/perf-theme-instant-check2-1440x900.json` (new), `docs/evidence/perf-theme-instant-check-390x844.json` (new), `docs/evidence/perf-theme-shipped-comparison.json` (new), `docs/evidence/perf-theme-shipped-content-equivalence.json` (new), `docs/evidence/perf-theme-border-diagnosis-after.json` (new; intermediate PNG frames deleted after analysis), `docs/performance-optimization.md`, `Agent.MD` | Shipped evidence status `ok`, zero console entries, counts 26/80/2/26/1721, `#content` sha `cdb09352...`, `trackedSources` equal to the live `theme.js`/`base.css`; T15 budget extras 279 ms / 157 ms / 0.287 s (1440x900) and 67 ms / 19 ms / 0.158 s (390x844) - all inside 400/400/0.50. Border recheck (row-mean method): 24 frames, 18 intermediate; later invalidated by T030 strict 1 px column (the border snaps after the surface fade with 0 intermediate border frames). footer is in scope when visible; the sidebar panel has its own `sidebar.css` transition list and also receives `.theme-fade` on `.sidebar__inner`. Marker-free equivalence `33471c50...` true. | %TEMP% snapshots/scripts removed after hashing; two shipped rounds documented; GUI/1x remains unmeasured. |
| T021b | 2026-12-16 | Done | Table/border contrast fix (T21b, theme-dev): 200 ms surface fade with 80 ms ease-out borders, transitionend-driven class lifetime, footer/sidebar scopes. | `assets/js/theme.js`, `assets/css/base.css` | `theme.js` listens for `transitionend` only (transitioncancel deliberately not listened for), clears one frame later with a 400 ms safety timer; `base.css` uses per-property longhands (`transition-duration: 200ms, 200ms, 80ms`) and a double class to outrank element-level transitions. Guard recorded in `perf-theme-live27-manifest.json`; measured by T027. | None; the shipped fade is re-measured in T023b. |
| T019c | 2026-12-16 | Done | Table/border jump diagnosis (T19c): per-element transition properties, border colour time series and pixel frames, no product change. | `docs/evidence/perf-theme-border-diagnosis.json` (new; intermediate PNG frames deleted after analysis) | Found the border/background contrast crossing zero (+10.5 to -32.0) while ~2.5k concurrent transitions rendered the 200 ms fade in about two visible frames; ranked fixes (drop border-color, animate colour via inheritance, lifecycle-driven class clear). Applied by T021b. | Superseded by the T021b fix and the T023b recheck. |
| T015 | 2026-12-16 | Done | Fade budget measurement (T15): same-session fade versus instant comparison at both viewports against a pre-registered 400 ms budget, with an animation-count probe added to the harness. | `tools/perf/measure.ps1`, `docs/evidence/perf-theme-fade-decision.json` (new), `docs/evidence/perf-theme-fade-manifest.json` (new), `docs/evidence/perf-theme-fade-1440x900.json` (new), `docs/evidence/perf-theme-fade-390x844.json` (new), `docs/evidence/perf-theme-instantbuild-1440x900.json` (new), `docs/evidence/perf-theme-instantbuild-390x844.json` (new), `docs/performance-optimization.md`, `Agent.MD` | Rule sha256 `8ad1713d...` written before measurement and re-verified at decision time. Verdict `pass`, level `L0`: the fade adds +212/+150 ms `frames.maxGapMs`, +204/+230 ms `longTasksDuringTheme.maxMs` and +0.21/+0.20 s `delta.RecalcStyleDuration`, inside the 400 ms / 400 ms / 0.50 s budget. Both arms `status=ok`, zero console entries, counts 26/80/2/26/1721, `#content` sha `cdb09352...` in every run; `themeAnimations.maxCount` is 1026/878 (fade) versus 163/160 (instant). One diagnostic gate was amended and disclosed. | Measured build is `theme.js` `b4531eaa...`; the live tree moved to `theme.js` `3cf6a595...` after the capture, so the border fix and a final re-measure must re-run this rule on the live build. Keeping the fade is a visual decision for the Lead; GUI/1x is unmeasured. |
| T014 | 2026-12-16 | Done | Scoped theme fade implementation (T14, theme-dev): a 200 ms colour fade only on chapter/subtopic/sidebar scopes in view; offscreen content and reduced motion switch instantly. | `assets/js/theme.js`, `assets/css/base.css` | `theme.js` adds `.theme-fade` through `visibleScopes()` (viewport plus 200 px margin), clears it after `THEME_FADE_MS` 220 ms, and skips it under reduced motion; `base.css` transitions `html`/`body` colour and the `.theme-fade` subtree for 200 ms with `transition: none` under reduced motion. Current hashes `theme.js` `b4531eaa...`, `base.css` `f287cf16...`, guarded in `docs/evidence/perf-theme-fade-manifest.json`. Budget verified by T015. | Any widening of scopes or duration must be re-measured under the T015 rule. |
| T009 | 2026-12-16 | Done | Final no-VT tree measurement and closeout (T9): guarded final snapshot, same-session baseline re-run, final two-viewport evidence, content equivalence, docs/Agent.MD closeout and VT-era manifest annotation. | `docs/evidence/perf-theme-final-manifest.json` (new), `docs/evidence/perf-theme-final-1440x900.json` (new), `docs/evidence/perf-theme-final-390x844.json` (new), `docs/evidence/perf-theme-final-content-equivalence.json` (new), `docs/evidence/perf-theme-baseline-final-1440x900.json` (new), `docs/evidence/perf-theme-baseline-final-390x844.json` (new), `docs/evidence/perf-theme-final-comparison.json` (new), `docs/evidence/perf-theme-after-manifest.json`, `docs/evidence/perf-theme-baseline-manifest.json`, `docs/performance-optimization.md`, `Agent.MD` | Final evidence `docs/evidence/perf-theme-final-1440x900.json` and `docs/evidence/perf-theme-final-390x844.json` both `status=ok` (`-Repeat 3`, `-CpuThrottle 4`, harness `38beabe3...`), zero console entries, counts 26/80/2/26/1721, zero KaTeX errors, `#content` sha `cdb09352...` (2593534 bytes) equal to the baseline, marker-free equivalence `33471c50...` (2590102 bytes, 132 markers), anchors within 0.5 px and `stableAcrossRuns: true`. Same-session baseline re-run: before `maxGapMs` 17850/20284 ms and `RecalcStyleDuration` 20.26/21.79 s; final 1075/1150 ms and 0.79/0.87 s, i.e. -94.0%/-94.3% maxGap, -89.1%/-89.3% longest long task, -96.1%/-96.0% recalc. Zero probe values are explained in the docs; `perf-theme-final-manifest.json` guard passes (`theme.js` `b740b882...`, `base.css` `13f32e93...`, no VT or theme-transition strings); the VT-era after manifest is annotated as superseded. | The frozen residual is the one-shot style recalculation of 66931 elements (1075/1150 ms single frame at 4x CPU); GUI/1x is unmeasured, and further reduction would need theme-token rescoping (a design change). VT-era evidence stays historical only. |
| T006 | 2026-12-16 | Done | Final theme implementation (T6, theme-dev): apply the T5 `drop_vt` verdict and remove the View Transition; theme switches are one instant attribute swap. | `assets/js/theme.js`, `assets/css/base.css` | `theme.js` no longer references `startViewTransition` or `switchTheme` and keeps only the instant `applyTheme()` path; the `theme-transition` class is gone; `base.css` has no `::view-transition` and no colour-transition rule. The static guard is recorded in `docs/evidence/perf-theme-final-manifest.json` (`allPassed: true`), and T009 measures the result. | A one-shot style recalculation remains (no animation); GUI/1x is unmeasured. |
| T005 | 2026-12-16 | Done | Cross-fade A/B decision (T5): re-record the before set and compare the instant path against the View Transition path under one harness revision, both viewports, three runs each, against a verdict rule recorded before measurement. | `tools/perf/measure.ps1`, `docs/evidence/perf-theme-ab-decision.json` (new), `docs/evidence/perf-theme-instant-1440x900.json` (new), `docs/evidence/perf-theme-instant-390x844.json` (new), `docs/evidence/perf-theme-baseline-1440x900.json`, `docs/evidence/perf-theme-baseline-390x844.json`, `docs/evidence/perf-theme-after-1440x900.json`, `docs/evidence/perf-theme-after-390x844.json` (re-recorded), `docs/evidence/perf-theme-comparison.json` (schemaVersion 2), `docs/evidence/perf-theme-after-manifest.json`, `docs/evidence/perf-theme-baseline-manifest.json`, `docs/performance-optimization.md`, `Agent.MD` | Rule recorded before any run and re-verified unchanged at decision time (`ruleSha256` `47571294...`). Six evidence files all `status=ok`, zero console entries, one harness sha256 `38beabe3...`, `#content` sha `cdb09352...` everywhere. Verdict `drop_vt`: instant beats VT by 70.0%/69.3% on `frames.maxGapMs`, 13.1%/11.3% on `longTasksDuringTheme.maxMs` and 61.9%/58.2% on `delta.RecalcStyleDuration`, with no secondary metric worse than -10%. Absolute medians: before 27933/27467 ms maxGap, VT 5367/5629 ms, instant 1608/1729 ms; `RecalcStyleDuration` 30.39/30.12 -> 3.32/3.26 -> 1.27/1.36 s. `perf-theme-content-equivalence.json` stays equivalent. | Removing the cross-fade is a product/design decision for the Lead. GUI/1x remains unmeasured, and the before path is session-dependent (18933 ms in the T004 session vs 27933 ms here). The T004/T003 changelog medians are superseded by this re-record. |
| T004 | 2026-12-16 | Done | Theme-switch after-side measurement and evidence (T3): guarded after snapshot, three-run after measurements at both viewports, boundary/reduced-motion/HTTP checks, content equivalence, and the round-3 documentation update. | `tools/perf/measure.ps1`, `Agent.MD`, `docs/performance-optimization.md`, `docs/evidence/perf-theme-after-manifest.json` (new), `docs/evidence/perf-theme-after-1440x900.json` (new), `docs/evidence/perf-theme-after-390x844.json` (new), `docs/evidence/perf-theme-comparison.json` (new), `docs/evidence/perf-theme-content-equivalence.json` (new), `docs/evidence/perf-theme-boundary-1440x900.json` (new), `docs/evidence/perf-theme-reduced-motion-1440x900.json` (new), `docs/evidence/perf-theme-http-1440x900.json` (new) | Both after files `status=ok` (`-Repeat 3`, `-CpuThrottle 4`, `file://` snapshot): zero console entries in every run, counts 26/80/2/26/1721, zero KaTeX errors, content fingerprint `cdb09352...` (2593534 bytes) identical to the before set, marker-free equivalence `33471c50...` (2590102 bytes), four anchors within 0.5 px. Theme click medians fell 66.4%/81.0% (`frames.maxGapMs`), 79.3%/87.9% (`longTasksDuringTheme.maxMs`) and 83.5%/90.8% (`delta.RecalcStyleDuration`). Boundary runs pass on `file://` and HTTP; reduced motion yields zero View Transition animations and the HTTP CSSOM exposes the `animation: none` rule. One HTTP attempt dropped the CDP socket and was retried; the retry overwrote the earlier `harness-unavailable` file. | Remaining 6354/6887 ms frame gap at 4x is dominated by the View Transition snapshot in headless software rasterization; 1x/GUI measurement and the cross-fade-versus-instant decision are open for the Lead. The runs used a harness revision newer than the snapshot copy; provenance is in `docs/evidence/perf-theme-after-manifest.json`. `structureFingerprint.stableAcrossRuns` is false in both after files because one `#navigation` digest moved by 22 bytes (transient `is-instant` class); `#content` is identical in every run. |
| T003 | 2026-12-16 | Done | Theme-switch stall fix (T2, theme-dev): replace the per-element colour transitions with one whole-page View Transition cross-fade and an instant fallback. | `assets/js/theme.js`, `assets/css/base.css` | Static diff read in T004: the `.theme-transition` class and its three colour transitions are gone; the toggle calls `document.startViewTransition()` and falls back when the API is missing or reduced motion is requested; `base.css` animates only the three root `::view-transition-*` pseudos for 150 ms. The effect is measured in T004 and `docs/evidence/perf-theme-comparison.json`. | A single multi-second frame gap remains at 4x headless CPU (6354 ms at 1440x900, 6887 ms at 390x844), dominated by the View Transition snapshot; 1x/GUI cost is unmeasured. |
| T002 | 2026-12-16 | Done | Theme-switch stall evidence base: byte-identical pre-fix snapshot with a SHA-256 backup manifest, rAF frame probe added to the CDP harness, and before measurements of the theme toggle at 1440x900 and 390x844. | `tools/perf/measure.ps1`, `Agent.MD`, `docs/evidence/perf-theme-baseline-manifest.json` (new), `docs/evidence/perf-theme-baseline-sources.json` (new), `docs/evidence/perf-theme-baseline-1440x900.json` (new), `docs/evidence/perf-theme-baseline-390x844.json` (new) | Both before files report `status=ok` from `-Repeat 3` runs at `-CpuThrottle 4` with 60 scroll steps against the `file://` snapshot `%TEMP%\pr-perf-theme-baseline-snapshot` (Edge 159.0.4402.55, PowerShell 5.1): zero console entries in every run, counts 26/80/2/26/1721, zero KaTeX errors, zero raw-dollar nodes, stable content fingerprint, anchors within 0.5 px. Theme toggle at 1440x900: 2 rAF frames across an 18.9 s gap, 2 long tasks totalling 20673 ms (max 20376 ms), `RecalcStyleDuration` 22.12 s, transition selector covering 66931 of 66931 elements; at 390x844: 36.2 s frame gap and 38593 ms of long tasks (max 38250 ms). The fix files `assets/js/theme.js` and `assets/css/base.css` were not modified here. | Completed by T004: after evidence, content equivalence and the round-3 documentation section now exist. |
| T001 | 2026-12-15 | Done | Create `Agent.MD`: full project summary, coding rules for agents, and task-logging protocol at the beginning and end of the file. | `Agent.MD` (new) | Content checked against `README.md`, `docs/content-schema.md`, `index.html`, all `assets/js/**` and `assets/css/**`, `docs/review-report.md`, `docs/performance-optimization.md` and `docs/evidence/verification-log.json`. Shell was unavailable (sandbox ACL grant failure), so no browser re-verification was run; no product code changed. | Re-run the file-protocol browser checks when a shell is available; see [Known issues and documentation drift](#known-issues-and-documentation-drift). |

---

## 1. What the project is

A **static, single-page reference site** for the Cambridge International AS & A Level
Physics 9702 syllabus (site text currently says 2026鈥?027). It presents the syllabus as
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
| `index.html` | The only page: inline dark-theme guard (`data-theme="dark"`, `<meta name="theme-color" content="#000000">`), shell markup (fixed `.site-header` with `#sidebar-toggle` and `#openSearch`, `#sidebar-expand`, backdrop, sidebar, `#content`, footer, noscript, search dialog), 7 stylesheets and 38 deferred classic scripts in fixed order. |
| `assets/css/tokens.css` | Design tokens from `Theme_Guide.md`: pure black `#000000` canvas, red/blue neon pair, three blue title tiers (`--title-label`, `--title-main`, `--title-sub`), table/border hierarchy tokens, callout tokens, spacing scale, fonts, sizes, `--sidebar-width`, `--anchor-offset`, `--read-max`. No light-theme overrides. |
| `assets/css/base.css` | Universal `border-radius: 0 !important`, reset, base typography, link/button rules, red focus ring, blue selection, scrollbars, reduced-motion overrides, first-paint `no-transition`. |
| `assets/css/layout.css` | Shell layout: fixed 64px/56px header with animated RGB strip, fixed sidebar width variable, content/footer margins, chapter column, 2 px default card borders, error/noscript messages, responsive breakpoint at 860px, collapsed sidebar (`body.sidebar-collapsed`), drawer-open body lock. |
| `assets/css/sidebar.css` | Sidebar internals: header row (brand label/main blue tiers + top-right 38x38 `#sidebar-collapse` chevron button), scrollable nav, nav groups, topic rows, subtopic lists (collapsible via `max-height`), 2 px blue edge, blue/red gradient active fills, desktop collapse, mobile drawer, reduced-motion resets. |
| `assets/css/content.css` | Landing page (eyebrow, animated gradient hero title, stats, AS Level / A Level grouped chapter index side by side on desktop with blue/red neon accents) plus chapter/subtopic/card typography: print button, `[data-neon]` alternating red/blue chapter accents, three solid-blue title tiers, definitions as blue callouts with 5 px left bar, formulas (horizontal scroll + paint containment), facts/summary lists, thick table grid, KaTeX sizing, accent class, 520px tweaks. T051 adds `content-visibility: auto` plus `contain-intrinsic-size` estimates to `.chapter` (8000px desktop, 12000px at max-width 860px) and `.landing` (1300px / 2100px), with `overflow: clip` and `overflow-clip-margin` (28px chapters, 32px landing) so callout, table and title glows still show past the box under paint containment. |
| `assets/css/print.css` | Print-only rules (loaded with `media="print"`): white paper, black titles, hairline rules, hides header, landing and other screen-only UI, one chapter per job via `body.print-mode`, page breaks, overflow unwrapping, avoid-break rules; T051 forces `.landing`/`.chapter` back to `content-visibility: visible` with `overflow: visible` so offscreen chapters print. |
| `assets/css/search.css` | T042 quick search: header trigger, floating blue-bordered palette with red outer ring that floats up and fades in on open (`pr-search-float-up` / `pr-search-overlay-in`) and floats back down while fading out on close (`pr-search-float-down` / `pr-search-overlay-out` via `.is-closing`), topic (chapter) crumb in light neon blue (`--neon-blue-light` with glow), square radio options, result rows, footer and transient `mark.pr-search-hit` pulse; print overrides live here/print.css. |
| `assets/js/data/topics/topic-01.js` 鈥?`topic-25.js` | 25 syllabus topic data files. Each is pure data registering itself on `window.PR_TOPICS["topic-XX"]`. |
| `assets/js/data/topics/appendix-practical.js` | Practical-skills appendix data (`appendix-practical`, level `AP`, number `0`, subtopic ids `pa-1`鈥pa-4`). |
| `assets/js/data/manifest.js` | Fixed order `topic-01`鈥topic-25` + `appendix-practical`; builds `window.PR_MANIFEST` with `order`, `topics`, `navigation` (AS group and A-Level group). Warns for missing registry entries. |
| `assets/js/data/schema.js` | `window.PR_SCHEMA`: `normalizeTopic` (render-safe copy, never mutates source), `assertTopic` (dev validator, no DOM), `blockTypes` (documented registry member; no page script reads it). |
| `assets/js/html.js` | `window.PR_HTML.escapeHtml(value)` 鈥?the one escaping helper (`& < > " '`). Mandatory before interpolating text into markup. |
| `assets/js/render.js` | `window.PR_RENDER`: landing page from topic data (chapter index split into AS Level and A Level groups), chapter/subtopic/card DOM, topic 鈫?chapter/subtopic/card DOM, per-chapter Print button, chunked async rendering, fixed manifest chapter order (deep links never reorder chapters), readiness API (`renderAll`, `whenComplete`, `isComplete`, `forceComplete`). |
| `assets/js/math.js` | `window.PR_MATH`: `renderTex(tex, displayMode)` (KaTeX string generation with a bounded 512-entry memo cache) and `renderMathIn(element)` (KaTeX auto-render pass with `data-math-rendered` guard). |
| `assets/js/nav.js` | `window.PR_NAV.fill(manifest)` builds the sidebar markup from the manifest before content rendering; `window.PR_NAV.init(manifest)` wires collapse/drawer controls, deep links, hash routing, scrollspy with rAF coalescing, active-state persistence, a11y attributes and focus handling, and shifts `.landing` together with chapters. T051: `scrollToAnchor` drives `PR_SCROLL.smoothScrollTo` (reduced motion keeps an instant `scrollIntoView`). T056: completion runs `settleAnchorJump`, which snaps any residual above 0.5px in one instant step (the old second native smooth glide and `whenScrollSettled` wait were removed) before `finalizeAnchorJump`; T058: clicking anywhere on a sidebar chapter row (`.nav-topic__row`: link, number, title, row padding or chevron) toggles that chapter's subtopic list exclusively and persists it without scrolling or changing the hash; only subtopic links, landing cards and search results jump. Chapter links carry `aria-expanded`/`aria-controls` synced with the toggle button. The reading-column slide transition only runs on targets near the viewport (`.is-shift-animating`, added per toggle for 420ms). |
| `assets/js/scroll.js` | T051 `window.PR_SCROLL.smoothScrollTo(getTargetTop, { onDone, reducedMotion })`: rAF-driven dynamic smooth scroll for anchor and search jumps. T056/T057 used a capped Gaussian bell (peak-to-average 1.905); T058 replaces it with a quick ramp-up (first 12% of the flight), constant fast cruise (12%-58%) and a linear-deceleration buffer (last 42% of the time, about 29% of the distance) whose speed falls linearly to zero at arrival, peak-to-average 1.37, so the jump no longer stops abruptly. Position is the closed-form normalized integral (area 0.73); durations remain `clamp(260ms, 260ms + 0.0035 * distance, 1100ms)` and the profile advances on a clamped 64ms frame clock so a layout hitch caps the advance instead of becoming one huge catch-up jump. The destination is re-measured every frame, an overshoot caused by a late target shift snaps directly, and scroll anchoring is disabled only for the flight. Still 1px arrival epsilon, whole-pixel stall guard, wheel/touch/scroll-key/outside-move yield and scroll-anchor restore. |
| `assets/js/print.js` | `window.PR_PRINT.init()`: delegated chapter Print button handler (`[data-print-chapter]`), `body.print-mode` + `.is-printable`, forces complete rendering before printing, cleanup on `afterprint` and `beforeprint`. |
| `assets/js/search.js` | T042 `window.PR_SEARCH` (`open`, `close`, `rebuild`): lazy index over the 80 rendered `.subtopic` elements (visible prose and `katex-html`, hidden `katex-mathml` and the separate number excluded), ranked breadcrumb results with original-case snippets where the first crumb carries `pr-search-crumb--topic` (the chapter, styled neon blue in CSS), `Jump to` word/section landing, per-character highlight map and `mark.pr-search-hit` lifetime. Since T053, `close()` adds `.is-closing`, hides the overlay on the float-down `animationend` (420 ms timeout fallback) and restores body overflow/focus then; reduced motion and a mid-close reopen skip the wait, and `open()` only snapshots `previousBodyOverflow` from a fully hidden overlay. T051: after completion the index is prewarmed in <=4ms `requestIdleCallback` slices (opening mid-prewarm falls back to a synchronous build), `plainText` uses direct skip checks instead of `element.matches(SKIP_TEXT)` per node, `textStream` uses segments instead of one object per character, and section/word jumps use `PR_SCROLL` plus a settle correction. T057: `settleScroll`/`settleMark` now snap any residual above 0.5px in one instant step and the second native smooth glide plus `whenScrollSettled` wait were removed. Initialises from `PR_RENDER.whenComplete`. |
| `assets/js/main.js` | Boot: sidebar markup fill (`PR_NAV.fill`) -> manifest + schema normalization -> `renderAll` -> after completion `nav.init` + `print.init`; error paragraph fallback; removes `no-transition` after two rAFs. |
| `Theme_Guide.md` | User-supplied single source of truth for the visual theme (sections 1-14) plus reusable porting lessons and verification workflow appended in T046/T047 (sections 15-16): pure black red/blue neon, three solid-blue title tiers, square corners, 2 px borders, 5 px left bars, heavy table grid, no light theme or toggle. |
| `vendor/katex/` | Vendored KaTeX 0.16.22 (minified JS, auto-render, CSS, fonts, LICENSE). Do not replace with a CDN; offline and `file://` operation depend on it. |
| `docs/content-schema.md` | Authoritative content contract (fields, block types, math delimiters, ids/anchors, writing rules, prohibited content). |
| `docs/review-report.md` | Historical review: ES-module 鈫?classic-script conversion, numbering normalisation, owner rewrite of topics 16鈥?9, verification counts, remaining issues from that time. |
| `docs/performance-optimization.md` | Performance guide: where time goes, how to measure, what was applied (rounds 1 and 2), what is unresolved, allowed constraints, reproduction commands. |
| `docs/evidence/` | Browser evidence JSON and PNG screenshots (verification log, perf before/after, anchors, theme, sidebar, scroll, chapter order). Round 3 added the `perf-theme-*` set tied to the before/after theme snapshots; T036 (2026-12-17) added `perf-theme-border-fade-2026-12-17.json`, and its coverage follow-up added `perf-theme-border-fade-final-2026-12-17.json`. These are snapshots tied to a specific tree; they are not a live test suite. |
| `tools/perf/measure.ps1` | Headless-Edge CDP harness: boots the page, waits for `PR_RENDER.whenComplete()`, captures boot/scroll/interaction CDP metric deltas and normalized HTML fingerprints. Windows PowerShell + Microsoft Edge. |
| `tools/perf/verify-content-equivalence.ps1` | Two-URL CDP comparison of `#content` after removing `data-math-rendered` attributes. |
| `.nojekyll` | Must stay at the repository root for GitHub Pages. |
| `README.md` | User-facing overview, repository table, how to open/deploy, how to edit content, KaTeX and printing notes. |

Ships with **no `package.json`, no bundler, no build step and no automated test suite.**

## 3. How it runs (boot sequence)

1. The inline `<head>` script sets `data-theme="dark"` on `<html>` before any stylesheet
   paints. There is no light theme or theme toggle (T045 / `Theme_Guide.md`).
2. Stylesheets load; `vendor/katex/katex.min.css` sits between `base.css` and the layout CSS.
   T042 adds `search.css` after `content.css` and before the print stylesheet.
3. All body scripts carry `defer`: KaTeX scripts, then `topic-01`鈥topic-25` +
   `appendix-practical`, then `manifest.js`, `schema.js`, `html.js`, `render.js`, `math.js`,
   `scroll.js`, `nav.js`, `print.js`, `search.js`, `main.js`. Deferred scripts download in parallel and
   execute **strictly in that document order** after parsing.
4. Each topic file registers itself on `window.PR_TOPICS`. Anyone reading a topic file
   must assume the topic files never call the DOM.
5. `manifest.js` reads `window.PR_TOPICS` in fixed `ORDER`, drops missing entries with one
   warning, builds the two navigation groups (`AS` in group `as-level`, `AL` + `AP` in
   group `a-level`).
6. `main.js` starts (immediately if `document.readyState !== "loading"`, else on
   `DOMContentLoaded`):
   - `PR_NAV.fill(PR_MANIFEST)` builds the sidebar markup from the manifest (T039);
   - `PR_SCHEMA.normalizeTopic()` for every manifest topic;
   - `PR_RENDER.renderAll(normalized)` inserts `.landing` first, then chapters in chunks;
   - `PR_RENDER.whenComplete(...)` -> `PR_NAV.init(PR_MANIFEST)` and `PR_PRINT.init()`;
   - removes `no-transition` from `<html>` after two animation frames.
7. `renderAll` builds chapters **in chunks** (see below), typesetting math as each piece is
   inserted, and finally sets `document.documentElement.dataset.prBoot = "complete"` and
   drains `whenComplete` callbacks.
8. Navigation markup is already built from `PR_MANIFEST` data before rendering starts
   (not from the rendered content); `PR_NAV.init` then connects scroll/hash/click handling.
   Print uses event delegation inside `#content`.

Global registries are frozen objects: `window.PR_TOPICS`, `window.PR_MANIFEST`,
`window.PR_SCHEMA`, `window.PR_HTML`, `window.PR_MATH`, `window.PR_RENDER`,
`window.PR_NAV`, `window.PR_PRINT`, `window.PR_SEARCH`. Do not add new globals unless
strictly necessary; keep the `PR_` prefix if you must.

## 4. Content model and editing rules

Read `docs/content-schema.md` first; this is the short version.

**Topic object** (`window.PR_TOPICS["topic-01"] = { 鈥?}`):

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | `topic-01`鈥topic-25`, or `appendix-practical`. Stable anchor `#topic-01`. |
| `number` | number | 1鈥?5; appendix uses 0. |
| `title` | string | Official syllabus title, English. |
| `level` | `"AS"` (topics 1鈥?1), `"AL"` (12鈥?5), `"AP"` (appendix). | Drives navigation grouping and the chapter marker. |
| `papers` | number[] | 1鈥?1 鈫?`[1,2,3]`; 12鈥?5 鈫?`[4,5]`; appendix 鈫?`[3,5]`. |
| `summary` | string[] | 3鈥? (current files have 5鈥?) standalone summary statements; `[]` only for unfinished placeholders. |
| `subtopics` | object[] | Ordered by syllabus; `[]` only for unfinished placeholders. |

**Subtopic object:** `id` (stable anchor, e.g. `t01-1`; appendix `pa-1`), `number`
(syllabus number, e.g. `"1.1"`, `"PA.1"`), `title`, `blocks`.

**Block types (only these five):**

- `{ type: "p", text }`
- `{ type: "def", term, text }`
- `{ type: "formula", tex, label?, units? }` 鈥?`tex` is bare TeX (no `$`/`$$`);
  `units` is text or bare TeX rendered in inline mode.
- `{ type: "facts", items: string[] }`
- `{ type: "table", head: string[], rows: string[][] }`

**Math:** inline `$鈥?`, display `$$鈥?$` inside prose; `formula.tex` always bare TeX rendered
as display. In JS strings write escaped backslashes (`"\\frac{s}{t}"`). Do not use HTML to
imitate math. `\htmlClass{accent}{鈥` may be used for emphasis (the CSS defines `.accent`).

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
   `window.PR_TOPICS["<id>"] = { 鈥?};`.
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

- `renderAll(topics)` is once-only. Document order is always the fixed manifest order
  (`topic-01` ... `topic-25`, then `appendix-practical`): the queue is a plain copy of
  `topics` and the URL hash never reorders chapters, so deep links only position the
  viewport after completion and the alternating `data-neon` accents stay tied to each
  chapter's manifest position.
- Chapters are emitted in three kinds of unit to keep tasks short
  (`CHUNK_BUDGET_MS = 8`):
  - `openChapter` 鈥?emits `renderChapterStart(topic)`: chapter `<section id=鈥?`, header
    (marker, title, Print button), empty body; typesets the header.
  - `appendSubtopic` 鈥?emits one `renderSubtopic`: subtopic `<section id=鈥?`, heading
    (number + title), blocks from `renderBlock`; typesets that subtopic.
  - `closeChapter` 鈥?emits the chapter's Summary (`renderSummary`) after the body; typesets it.
- `runChunks` drains units until 8 ms elapses, then reschedules through
  `scheduler.postTask(..., priority: "background")` 鈫?`requestIdleCallback(run, {timeout:1000})`
  鈫?`setTimeout(run, 0)`.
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
- Chapter markers: `Appendix 路 Practical` for `AP`, `Topic 01 路 AS` / `Topic 12 路 AL` style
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
  Failures are **not** cached and fall back to escaped plain TeX wrapped in `$鈥?`/`$$鈥?$`.
- `renderMathIn(element)` calls `renderMathInElement` with delimiters `$$鈥?$` (display)
  and `$鈥?` (inline), `ignoredClasses: ["katex","katex-display"]`, same error/strict/trust
  options, and stamps `data-math-rendered="true"`; repeat calls are no-ops.
- The renderer calls `renderMathIn` on the chapter header, every subtopic, and every
  non-empty summary 鈥?not on the whole document. Keep that coverage if you change chunks.

## 7. Navigation and UI behavior (`assets/js/nav.js`, CSS)

- Sidebar markup is built by `nav.js` from `PR_MANIFEST.navigation` and topic subtopics:
  `section.nav-group` 鈫?`h2.nav-group__label` 鈫?`ol` 鈫?`li.nav-topic` rows with a chapter
  link and a toggle button (only when subtopics exist) plus `ol.nav-subtopics`. The markup is filled before rendering by `PR_NAV.fill` (called from `main.js`); `PR_NAV.init` wires the behaviour after rendering completes.
- Breakpoints: desktop **> 860px** shows the sidebar with a collapse control at the
  top-right of the sidebar header (`.sidebar__head` → `#sidebar-collapse`, a 38x38 square
  chevron button whose text label "Hide contents" is kept for screen readers and whose
  `aria-label` is synced to "Collapse contents" / "Expand contents"). Collapsing toggles
  `body.sidebar-collapsed` (state marker) and `.sidebar.is-collapsed` on the panel; the
  panel keeps its expanded width and slides out with `translateX(-100%)`.
  `#sidebar-expand` is a fixed top-left "Contents" button shown only in that state and is
  the control that expands the sidebar again. The reading column is laid out at full width
  and shifted with `transform: translateX(...)` while expanded; `nav.js` writes the
  collapsed state as inline `translateX(0px)` and the CSS transition animates only
  transform, so text never rewraps, the document height is unchanged and the vertical
  scroll position does not move. Desktop collapsed keeps the sidebar `inert`; on desktop it
  is applied 320ms after the collapse slide starts. At max-width 860px the top strip
  `#sidebar-toggle` ("Contents") opens the off-canvas drawer (`transform: translateX(-100%)`,
  `.sidebar--open`), with backdrop, `body.drawer-open` scroll lock, Escape/backdrop/
  anchor-click close and focus return; `#sidebar-collapse` and the desktop expand button
  are hidden on mobile.
- Only one chapter's subtopic list is open at a time (exclusive). Since T058, clicking anywhere on a chapter row (the link, number, title, row padding, the chevron button or the row container) toggles that chapter's list in place and persists the open chapter in `localStorage["pr:sidebar-open-chapter"]`; it never scrolls the page, changes the hash or changes the active link. The mobile drawer stays open while a chapter row expands. Since T059 the title and chevron share one continuous hit box (`.nav-topic__row` gap 0, toggle stretched to the full row height at the right edge) and hover is applied per row, so there is no dead strip between or around them. Manual toggle persists, scroll-driven opening does not. `localStorage["pr:sidebar-collapsed"]` stores the desktop collapse preference.
- Scrollspy: rAF-coalesced scroll/resize handlers, passive scroll listener, binary search
  over cached `.chapter, .subtopic` elements using a reading line
  `Math.min(innerHeight * 0.3, 220)`, bottom detection, active topic/subtopic links
  (`is-active`, `aria-current="location"` on the subtopic link or on the chapter link when
  no subtopic is current). The sidebar auto-scrolls its own scroll port to keep the active
  link visible. Scroll-driven chapter switches use the `is-instant` hook class on the
  subtopic list (no animation, dropped two frames later) instead of forcing a reflow.
  Anchor ancestry is memoized per id. T051 restores `content-visibility: auto` on
  `.chapter` and `.landing`: skipped chapters have estimated placeholder heights
  (`contain-intrinsic-size`), and the binary search still works because Chrome returns
  estimated boxes for skipped descendants without rendering their contents (verified
  with `getBoundingClientRect` probes). Offscreen chapters are never force-rendered by
  the scrollspy. Chapter heights become real once a chapter approaches the viewport and
  `auto` remembers them for the session, so the document height and scrollbar thumb
  settle as the reader moves through the page; `refreshDocumentHeight` stays driven by
  the `ResizeObserver`/scroll paths as before.
- Anchor jumps: T051 replaces native smooth scrolling with
  `PR_SCROLL.smoothScrollTo` (`assets/js/scroll.js`), which re-measures the destination
  every frame. This is needed because a one-shot native smooth scroll lands at the
  position computed before the chapters it flies past have settled from estimates to
  real heights (observed overshoot of 700px to 4,300px on desktop and more on mobile).
  T056 gave the flight a normal-distribution speed curve and T057 capped its crest, but
  feedback asked for a fast jump with a proper buffer that does not stop abruptly. T058
  supersedes those curves with a three-part speed profile (cruise speed 1, normalized by
  area 0.73): a linear ramp-up over the first 12% of the flight, a constant fast cruise
  through 12%-58%, and a constant-deceleration buffer over the final 42% of the time
  (about 29% of the distance) where speed falls linearly to zero at arrival, so the
  peak-to-average speed is 1.37 and the landing velocity is zero. Nominal duration is
  still `clamp(260ms, 260ms + 0.0035 * distance, 1100ms)`. The profile advances on a
  clamped 64ms frame clock, so a layout hitch caps the advance instead of turning into
  one huge catch-up jump on the next frame. Each frame moves the fraction of the
  remaining distance that the profile still has to cover, so a target that shifts
  mid-flight is absorbed without a jump, and a target that moves past the current
  offset (overshoot) snaps directly instead of drifting back through the tail.
  `scrollToAnchor` still adds `anchor-jump` on `<html>` and sets `programmaticJump`,
  updates the URL with `history.replaceState`, and lets `PR_SCROLL` call `onDone`:
  completion runs `endAnchorJump(target)` -> `settleAnchorJump`, which snaps any
  residual above 0.5px in one instant step and then calls `finalizeAnchorJump` to open
  the chapter and mark the active entry; the old second native smooth glide and
  `whenScrollSettled` wait were removed. Interruption by wheel/touch/scroll keys or an
  outside scroll change clears the jump and calls `updateFromScroll(true)`. Reduced
  motion keeps the instant `scrollIntoView` + two rAFs + instant settle path. The
  initial deep link uses `jumpToElement` (instant, then instant settle, repeated once
  fonts settle). `beginAnchorJump()` still reads `document.documentElement.offsetHeight`
  once. The `html.anchor-jump` class has no stylesheet consumer. Search section/word
  jumps use `PR_SCROLL` too; T057 makes their `settleScroll`/`settleMark` snap any
  residual above 0.5px in one instant step instead of starting a second native smooth
  glide and waiting for `whenScrollSettled`.
- Desktop sidebar collapse: the slide transition is scoped to `.is-shift-animating`,
  which `syncShellShift(true)` adds only to shift targets within 160px of the viewport
  before the inline transforms change and removes after 420ms; offscreen chapters move
  in one step. `body.sidebar-collapsed` (desktop media query) drives the collapsed
  header padding instead of the former `body:has(.sidebar.is-collapsed)` selector,
  which made Blink recalculate style for the whole document whenever a child of
  `<body>` changed (search palette open, result rows).
- Controls: `#sidebar-collapse`/`#sidebar-toggle` and `#sidebar-expand`
  with the ARIA labels set in `syncToggle()`. `#sidebar-toggle` is a 38x38 menu button
  inside the fixed header on mobile; `#openSearch` is the header Search button. The theme
  toggle was removed in T045.
- Accessibility must be preserved: focus-visible outline, `aria-expanded`/`aria-controls`,
  focus return from the mobile drawer, inert/`aria-hidden` sidebar when the drawer is
  closed, `prefers-reduced-motion` overrides.
- T042 quick search: `#openSearch` (`.pr-search-trigger`) sits in `.header-inner`
  after the brand and before `#navigation`, so it folds with the desktop sidebar and
  travels inside the mobile drawer. The trigger slides away with the sidebar
  on desktop; `/` still opens the palette from that state and from a closed mobile
  drawer. `search.js` uses a capture-phase document keydown listener: `/` outside
  INPUT/TEXTAREA/SELECT/contenteditable and Ctrl/Cmd+K open; Escape closes the palette
  and stops propagation so an open mobile drawer remains open until the next Escape.
  `ARIA`: trigger `aria-haspopup="dialog"`/`aria-controls="searchOverlay"`/`aria-expanded`;
  dialog `role="dialog" aria-modal="true" aria-label="Search notes"`; radio group
  `name="searchJumpMode"` defaults to `word` (Matched word) with `section` (Section start).
  Input `#searchInput`, results `#searchResults`, empty `#searchEmpty`, live count
  `#searchTotal`; the footer lists arrows/Esc only (no Enter hint). Enter does nothing.
  `close()` restores the stored inline body overflow and focuses `lastFocused`.
- T042 jump behaviour does not call `PR_NAV` internals. Word mode wraps the first
  normalised hit in a real `<mark class="pr-search-hit">` (Range.extractContents keeps
  inline/KaTeX structure), scrolls it to about 20% of the viewport height (above the
  scrollspy reading line, `min(innerHeight * 0.3, 220)`), updates the hash with
  `history.replaceState`, then removes the mark after 3000 ms. Section mode calls
  `scrollIntoView({ block: "start" })` on the subtopic and relies on its CSS
  `scroll-margin-top: var(--anchor-offset)`. Both reduce to `auto` behaviour under
  `prefers-reduced-motion`. Existing scroll/resize listeners update the active sidebar
  link after the landing.

## 8. Theme, print, and storage

- **Theme (T045, `Theme_Guide.md`):** pure black `#000000` canvas, red/blue neon accents,
  three **solid-blue** title tiers (label `#1a8cff`, main `#5f9be8`, sub `#9bb8dd`),
  square corners (`border-radius: 0 !important` on everything), 2 px default visible
  borders, 5 px left bars on definition callouts, low-alpha gradient fills and soft glows.
  `data-theme="dark"` is forced by the inline head script; `<meta name="theme-color"
  content="#000000">`. There is **no light theme, no theme toggle and no `pr:theme`
  storage key**; `assets/js/theme.js` and `window.PR_THEME` were removed. All tokens live
  in `tokens.css`. Top-level `.chapter` elements alternate `data-neon="red"|"blue"`
  (set in `render.js` `openChapter()`); `--neon` drives the 3 px subtopic title bars,
  list markers and alternating accents. Table grid follows guide 8.2: 2 px `#58749c`
  frame, 2 px `#7f9dc4` header rule, 2 px `#5f7da6` first-column rule, 1 px
  `#4e5f78`/`#40506a` grid, `#0b1a33` header fill, even-row stripe. The earlier
  pseudo-element line technique (T036), gradient titles (T044) and scoped-fade mechanism
  (T041) are historical and were replaced by real borders in T045.
- **Print:** any chapter can be printed via its Print button; it forces rendering complete,
  adds `body.print-mode` and `.is-printable` on that chapter, waits one rAF, calls
  `window.print()`, cleans up on `afterprint`. The browser's own print keeps all chapters
  with page breaks per chapter; the header, landing and sidebar are hidden. `print.css` overrides tokens to
  white/near-black and unwraps overflow (tables/formulas). `beforeprint` cancels the drawer
  and forces completion. T042 also hides `.pr-search-trigger`/`.pr-search-overlay` and
  neutralises a live `mark.pr-search-hit` in print.
- **localStorage keys:** `pr:sidebar-collapsed`, `pr:sidebar-open-chapter`.
  Storage access is always wrapped in try/catch.
- **DOM flags/classes to know:** `html.no-transition`,
  `html.anchor-jump`, `html[data-pr-boot="complete"]`, `body.sidebar-collapsed`,
  `body.drawer-open`, `body.print-mode`, `.is-printable`, `.is-open`,
  `.is-instant`, `.is-active`, `.is-shift-animating` (T051 slide-transition hook,
  420ms), `[data-math-rendered="true"]`, `[data-anchor]`,
  `[data-toggle]`, `[data-nav-topic]`, `[data-print-chapter]`, `[data-neon]`, `.landing`,
  `.landing-group[data-level="as"|"al"]`, `.site-header`. T042 adds
  `.pr-search-trigger`, `.pr-search-overlay`, `.pr-search-result`, `.is-selected`
  and `mark.pr-search-hit`; `.katex-mathml` and `.subtopic__number` are excluded
  from search text, while visible `.katex-html` is included. The retired
  `theme-transition`, `.theme-fade` and `::view-transition-*` no longer exist, and there
  is no theme switch. `[data-neon="red"]` / `[data-neon="blue"]` marks chapter alternation.

## 9. Coding conventions for agents

- **Language/style:** plain ES5-flavored browser JavaScript in IIFEs with `"use strict"`,
  `var`, `function` declarations, `Object.freeze` for exposed registries. Match the
  existing files; do not introduce modules, bundlers, transpilers or npm dependencies.
  Prefer small targeted edits over rewrites.
- **No build/test tooling:** the repository deliberately has none. Keep it that way unless
  the task explicitly changes that constraint (it should not).
- **Scripts:** new scripts must be classic scripts added to `index.html` **after** the
  code they depend on and before their consumers, with `defer`; keep load order
  self-consistent (KaTeX 鈫?topics 鈫?manifest 鈫?schema/html/render/math/scroll 鈫?nav/print/theme 鈫?main).
  T042 places `search.js` between `theme.js` and `main.js`; it registers its completion callback on `PR_RENDER` before `main.js` starts rendering.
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
  rAF-coalesced and passive; keep `PR_RENDER.forceComplete()` before printing; keep
  `content-visibility: auto` on `.chapter`/`.landing` with the `overflow-clip-margin`
  glow allowance and the print `content-visibility: visible` override; never read
  layout offsets of skipped chapters expecting real geometry (see section 7), and do
  not reintroduce `:has()` on `<body>` or other ancestors of the whole document. Any
  optimization must be measured before claiming an improvement (see
  `docs/performance-optimization.md`).
- **Hidden pitfalls:** `renderAll` returns early once a container is set (single-page,
  no remount); `anchorStateById` and `topicIndex` assume the rendered tree is static after
  completion; `print.js` binds once via `initialized`; `PR_NAV.fill` builds markup before
  rendering, while `PR_NAV.init` must run after rendering completes (main handles
  ordering). If you introduce any dynamic re-render/remount, you must explicitly
  clear/rebuild these caches/indexes and re-run initialisation.
- **No network:** never load KaTeX or fonts from a CDN; keep `vendor/katex/` in place.
  The `.nojekyll` file must remain at the root.
- **Documentation:** user-facing docs (`README.md`, `docs/content-schema.md`,
  `docs/performance-optimization.md`, `docs/review-report.md`) must stay consistent with
  code; when a change contradicts a doc, update the doc in the same task.

## 10. How to verify a change (no test suite exists)

**Manual / browser checklist** (run against both `file:///鈥?index.html` and an HTTP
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
   `--anchor-offset`), after fonts settle. The chapter order in the document, sidebar
   and landing index stays the fixed manifest order whatever the hash is (T062): the
   deep-linked chapter is never moved to the second position and the alternating
   `data-neon` accents do not change.
5. Navigation: the sidebar markup is filled before content rendering (T039); click a
   chapter link/toggle; mobile drawer open/close (Escape, backdrop,
   anchor click), focus return to the toggle, `aria-expanded`/`aria-hidden`/inert correct.
6. Theme toggle: switches `data-theme` directly with no fade or colour transition (T041), persists across reload, no flash on reload (see section 8).
7. Scroll: active topic/subtopic updates, sidebar keeps the active entry visible, no
   console errors during scroll; `.chapter` and `.landing` use `content-visibility: auto`
   (T051) with `contain-intrinsic-size` estimates, so the document height uses estimates
   until chapters have been visited; the scrollbar thumb settles as heights are
   remembered. Offscreen chapters still print because `print.css` forces them visible.
8. Print one chapter: white page, near-black text, sidebar hidden, only that chapter
   visible; whole-document print keeps chapters with page breaks.
9. Reduced motion: `prefers-reduced-motion: reduce` removes smooth scroll and layout transitions; theme switching is already instant without the preference.
10. Content checks: every topic passes `PR_SCHEMA.assertTopic` when evaluated in a clean
    context; `summary` has 3鈥? items in completed topics; IDs unique/stable; ASCII only;
    no prohibited content.
11. Quick search (T042): the sidebar shows `Search notes`; clicking it or pressing `/`
    outside a text field (also Ctrl/Cmd+K) opens `#searchOverlay` with focus in
    `#searchInput`, a blur of 8px, `z-index:1000` and body scroll locked. The empty
    query footer reads `80 entries indexed`. Typing `/` in the input inserts a literal
    slash and does not retrigger. Results for `physical quantities` lead with unit `1.1`
    and crumbs `Physical quantities and units` > `Physical quantities`; crumbs carry no
    numeric prefixes. Query `kg` highlights visible KaTeX output and does not leak
    `\\mathrm`, annotation text or duplicate MathML. Arrow Up/Down wrap selection;
    Enter leaves the palette open and scroll unchanged; Esc/backdrop close and focus
    returns to the trigger. Matched word lands the hit around 180px from the top in a
    `mark.pr-search-hit` for 3 seconds with the containing sidebar subtopic active;
    after removal `.katex` stays 1721 and `.katex-error` stays 0. Section start lands
    the subtopic at its scroll-margin-top (32px at 1440x900). With the desktop sidebar
    collapsed the trigger hides while `/` still opens; a mobile drawer stays open after
    the first Esc that closes only the palette. Print emulation hides the trigger and
    overlay. No console errors, warnings or exceptions.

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

**Quick Node data check** (if Node is available; no package required) 鈥?evaluate each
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
  zero console output in normal use. Theme persistence is deliberately retired by T045
  (`Theme_Guide.md` mandates a single dark theme with no toggle).
- Do not claim performance improvements without comparable before/after evidence.
- Documentation and code comments are English ASCII.

## 12. Known issues and documentation drift

These are things agents should not "fix" blindly or should account for when touching the
related area:

- **Performance evidence is mixed-age.** `docs/evidence/perf-after*.json` and
  `content-equivalence.json` predate the round-2 changes (per-subtopic render units,
  per-unit math marker, `defer` script loading, nav optimizations) and
  `docs/performance-optimization.md` says they must be re-recorded before quoting; do not
  cite their numbers as current. Round 3 measured only the theme-switch path, in
  `docs/evidence/perf-theme-*` (see T004), and T005 re-recorded before/VT/instant under
  one harness revision (`docs/evidence/perf-theme-ab-decision.json`); T014/T015 added the
  scoped-fade measurement on the historical T014 build; T027 recaptured the live27 set;
  T036 added `docs/evidence/perf-theme-border-fade-2026-12-17.json` and its coverage follow-up `perf-theme-border-fade-final-2026-12-17.json` (1440x900 + 390x844).
  T15 was not re-measured after T036. The round-2 render, navigation and deferred-loading
  changes still have no full measurement; T039's nav-first timings are in the T039 report,
  not a `measure.ps1` evidence file.
- **Theme-switch evidence is headless, 4x-throttled and session-sensitive.** The live27
  build measures theme click medians of 1187 ms (1440x900) / 1150 ms (390x844)
  `maxGapMs` and `RecalcStyleDuration` 0.937 / 0.899 s, versus 1050 / 1129 ms and 0.756 /
  0.817 s for the same-tree reduced-motion instant arm; T15 extras 137/110/0.181 and
  21/-60/0.082, pass (`perf-theme-live27-comparison.json`). These figures predate T036.
  T036 evidence (`perf-theme-border-fade-2026-12-17.json`, 1440x900, 1x, live tree, fresh
  Edge process/profile per session; extended by `perf-theme-border-fade-final-2026-12-17.json`
  for 1440x900 + 390x844, 5 runs, 43 source hashes, `status: pass-with-caveats`):
  18 intermediate frames for table/sidebar/formula/brand/footer/mobile lines, 21 for the
  chevron arms, 19 for the chapter separator; geometry stable; console 0; no View
  Transition; reduced motion switches lines immediately; print hides pseudo lines and
  restores real borders. Gaps: T15 budget not re-measured; content-pending has 0 rendered
  nodes (CSS only); the definition 2px rule not separately pixel-sampled; the table-wrap
  frame is inset 1px by `contain: paint`; double-click mid-fade retarget was not tested;
  `onFadeEnd` does not filter `pseudoElement`. T030 pixel evidence (historical): sidebar/content sync pass (13
  intermediate frames, maxDelta 0.003); double-click partial (`flashReversalFrames` 0,
  the second click was dispatched at 480 ms so a mid-fade retarget is not pixel-verified);
  border fail (table grid `nearZeroFrames` 1, `maxInvertedMs` 301,
  `borderIntermediateFrames` 0; sidebar edge 295). pixel30's double-click reverse series
  shows border intermediates (201.4/160.4/133.7) and a content/sidebar desync, so the
  pre-T036 "borders never interpolate" finding applies only to the forward
  single-switch measurement. The T26 row-mean `nearZeroFrames=2`/`maxInvertedMs=150` is
  historical only because it mixes the line with the cell background. The one-shot
  recalculation remains the frozen residual; no View Transition exists. GUI/1x is
  unmeasured and 4x values must not be scaled linearly.
  Final source hashes: content `8999fb6b...`, layout `87296d4c...`, sidebar `126fffd5...`,
  print `6f785707...`, base `cf4d0cc1...`, theme.js `e8be2a0a...`, nav.js `5b78aa76...`,
  main.js `1440ffc3...`, manifest.js `80481097...`, schema.js `a1b14e36...`. The first
  T036 evidence recorded theme.js `61284e50...` before T038; the final evidence includes
  the merged selector. The evidence URL is the live tree, not an isolated snapshot.
- **Current theme switch: T041 hard switch (2026-12-17).** T041 removed the scoped fade:
  `theme.js` now swaps `data-theme` directly (no `.theme-fade`, timers, scope collection or
  `transitionend` listener), `base.css` has no root/body or theme-transition rules, and
  every theme-reactive colour/background/border transition was removed from
  `content.css`, `layout.css` and `sidebar.css`. Layout-only motion (sidebar width/transform,
  subtopic collapse, backdrop, collapse fade, chevron rotation, card/footer margin
  transitions) remains. Pseudo-element rules are kept as the visual lines but no longer
  animate on theme change; print still restores real borders. The T014-T040 fade
  evidence, hashes and budgets above are historical, not measurements of this tree.
  Direct verification in headless Edge (file://, both viewports): before click all
  elements report `transition-property: all` with duration `0s`, the click switches
  attribute, colours and labels together, no `.theme-fade` node or class mutation appears
  in 30 frames, and reduced-motion is not involved. T033's reverted experiment remains
  removed; the T038 `visibleScopes()` selector is gone.
- **content-visibility drift was corrected in T040; T051 restored the feature.** Since
  T051, `.chapter` and `.landing` carry `content-visibility: auto` +
  `contain-intrinsic-size: auto <estimate>` again (see section 2), `print.css` forces
  them visible for paper, and there is still no `html.anchor-jump` CSS rule. The T040
  note is kept for history: `tools/perf/measure.ps1:696-708` still injects
  `.chapter{content-visibility:visible!important}` and its `anchorMethod` string names
  content-visibility; that injection now does what its name says (real geometry for the
  `realGeometry` anchors) and is left unchanged to keep the harness hash stable. The
  harness `directScrollIntoView` measurement reads estimated geometry under T051, so
  only `realGeometry` (and settled jump tests) reflect final layout. Scroll/Layout
  counters during scroll rise because chapters render as they approach the viewport;
  compare `TaskDuration`, frame gaps and gap counts instead of raw layout counts.
- **Simplification review (2026-12-17):** T037 applied items 4/5/6 (stale nav comment,
  unused `getTopic` export removed, `PR_SCHEMA.blockTypes` kept with a comment) and T038
  merged `.sidebar__inner` into the single `visibleScopes()` selector. Items 1
  (transitionend listener lifecycle), 3 (sidebar theme-colour duplicate source) and 7
  (harness content-visibility injection) were deferred; item 8 (double-class specificity)
  was not adopted because it is intentional.
- **T036 coverage follow-up (completed 2026-12-17):** `task_mxr0f0di1a89on` added the
  formula-unit, brand, chevron, mobile-toggle and content-pending pseudo lines and the
  final evidence `perf-theme-border-fade-final-2026-12-17.json` (1440x900 + 390x844);
  T15 budget remains unmeasured.
- **`docs/review-report.md` "remaining issues" is partly stale.** Title wording issues it
  lists (15.1, 18.1鈥?8.3, 19.1, 19.3, 22.4) have since been corrected in the topic files
  (current titles: "The mole", "Electric fields and field lines", "Uniform electric
  fields", "Electric force between point charges", "Capacitors and capacitance",
  "Discharging a capacitor", "Energy levels in atoms and line spectra"). The numbering
  normalisation and the intentional removal of out-of-syllabus heat-engine/second-law
  material (topics 16鈥?9; do not restore 16.3/16.4/19.4) still stand.
- **Syllabus year labels:** README/site say 2026鈥?027 while the review report cites the
  2025鈥?027 syllabus version; treat this as a pending content/editorial decision, not a
  bug to silently change in code.
- **No automated tests; HEAD is not the T001 baseline.** Verification is by the browser
  checklist, the PS1 CDP harness, and the data checks above; the evidence files under
  `docs/evidence/` are snapshots tied to a specific tree, not a live suite. HEAD is
  `9e030f9` ("Performance Enhance"); the current task's changes are uncommitted in the
  working tree (CSS, `theme.js`, `nav.js`, `main.js`, `manifest.js`, `schema.js` and
  `docs/evidence/perf-theme-border-fade-2026-12-17.json`). Rollbacks must use the
  snapshot/backup manifests, never `git` write commands.
- **Evidence counts are baseline-specific:** 26/80/2/26/1721 (chapters/subtopics/groups/
  print buttons/KaTeX nodes) reflect the current content. Recompute after any content
  addition rather than asserting the old numbers.
- **T001 was written without a working shell** (sandbox ACL); its verification is
  document/source review only.

## 13. Quick task playbook

1. **Start:** add a row to the Task Log at the top of this file (status `In progress`), describing the task and expected files.
2. Read `docs/content-schema.md` if content changes, and the relevant JS/CSS/docs before editing.
3. Make the smallest correct change under the constraints in 搂9鈥撀?1.
4. Verify with 搂10 (and state honestly what could not be verified).
5. **End:** update the Task Log row (`Done`/`Blocked`, files, verification, follow-ups) and
   append an entry to the End-of-Task Change Log below.
6. Leave no unlogged task, no stale doc that contradicts the code, and no prohibited
   content.

---

## End-of-Task Change Log (append-only)

Append one entry per completed (or blocked) task, newest at the bottom. Include task ID,
date, what changed, files, verification performed and anything left open. The matching
row in the Task Log at the top must be updated in the same task.

### T001 鈥?2026-12-15 鈥?Create `Agent.MD`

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
  session; file tools only. Follow-up: re-run 搂10 checks when the shell is available.

### T002 - 2026-12-16 - Theme-switch stall evidence base (before side)

- **Pre-fix snapshot and manifest.** Copied the whole tree except `.git` to
  `%TEMP%\pr-perf-theme-baseline-snapshot` (152 files, 6572038 bytes) and recorded a
  per-file SHA-256 list, a tree digest (`17123414809a...`) and Git HEAD `d1e89fa`
  (clean working tree) in `docs/evidence/perf-theme-baseline-manifest.json`. At capture
  time all 14 critical files matched the live tree;
  `docs/evidence/perf-theme-baseline-sources.json` keeps the exact pre-fix text and
  digests of `assets/css/base.css` (`e47ae83a...`, 1934 bytes) and
  `assets/js/theme.js` (`04ef9bf9...`, 3064 bytes), the two files the fix touches.
- **Harness frame probe.** `tools/perf/measure.ps1` now captures the theme toggle as a rAF
  frame probe: a 600 ms window plus a 250 ms settle, reporting
  `interaction.themeToggle.frames` (count, measuredMs, firstFrameDelayMs, mean/p50/p95/max
  gap, gaps over 16.7/33/50/100 ms, classActiveFrames),
  `interaction.themeToggle.longTasksDuringTheme` (count/totalMs/maxMs filtered by
  startTime) and `interaction.themeToggle.scope` (transition-selector element count
  sampled right after the click handler, at the first frame and after the settle).
  Numeric medians aggregate across runs like the existing fields, and
  `environment.themeProbe` records the method. The rest of the output shape is unchanged.
- **Before measurement.** `docs/evidence/perf-theme-baseline-1440x900.json` and
  `docs/evidence/perf-theme-baseline-390x844.json`: three clean-profile runs each,
  `-CpuThrottle 4`, 60 scroll steps, `file://` snapshot, 4x CPU. Everything outside the
  theme toggle matches section 10 (counts 26/80/2/26/1721, zero console entries in every
  run, no horizontal overflow, anchors within 0.5 px, stable fingerprint `cdb09352...`,
  2593534 bytes).
- **Measured stall.** The transition class covers 66931 of 66931 DOM elements. The click
  produced only 2 animation frames: an 18.9 s inter-frame gap at 1440x900 (long tasks
  20673 ms total, 20376 ms max, `RecalcStyleDuration` 22.12 s) and a 36.2 s gap at
  390x844 (38593 ms total, 38250 ms max, `RecalcStyleDuration` 42.15 s). Interpret these
  as 4x-throttled before-side values, not as the fixed state.
- **Not done here:** `assets/js/theme.js` and `assets/css/base.css` were left untouched, no
  after measurement exists, and `docs/performance-optimization.md` has no theme-switch
  section yet. Those belong to the follow-up task.

### T003 - 2026-12-16 - Theme-switch stall fix (T2, theme-dev)

- Replaced the root-wide per-element colour transitions with one whole-page View Transition
  cross-fade. Files: `assets/js/theme.js`, `assets/css/base.css` (owned by the fix task;
  T004 did not modify them).
- `theme.js`: the button handler now calls `toggleTheme()`. It applies the theme inside
  `document.startViewTransition()`, falls back to `applyTheme()` when the API is missing or
  `prefers-reduced-motion` matches, calls `skipTransition()` on the previous transition when
  a second click lands inside the cross-fade, and settles both transition promises so a
  rejected promise never reaches the console. The 200 ms timer and the `theme-transition`
  class are gone.
- `base.css`: the old transition-class rules are replaced by a 150 ms animation on
  `::view-transition-group(root)`, `::view-transition-old(root)` and
  `::view-transition-new(root)`, with `animation: none` under `prefers-reduced-motion`.
- Verified statically in T004 (class absent, `startViewTransition` present, no
  `switchTheme`/`transitionRunning`) and measured in T004: `maxGapMs` -66.4%/-81.0%,
  longest long task -79.3%/-87.9%, `RecalcStyleDuration` -83.5%/-90.8%; `#content`
  byte-identical.
- Open: a single 6354 ms (1440x900) / 6887 ms (390x844) frame gap remains at 4x headless
  CPU, dominated by the View Transition snapshot; 1x/GUI cost is unmeasured.

### T004 - 2026-12-16 - Theme-switch after evidence and round-3 documentation (T3)

- **Guarded after snapshot.** `%TEMP%\pr-perf-theme-after-snapshot` (156 files, 6998958
  bytes) with `docs/evidence/perf-theme-after-manifest.json`: `theme.js` sha256
  `dfb50d119ffc9236...` (4264 bytes) and `base.css` sha256 `954fb5b297d7d5f0...` (2140
  bytes), last-write times, `live == snapshot` at capture, and assertions that pass
  (`startViewTransition` present; `switchTheme`, `transitionRunning`, `theme-transition`
  absent; `base.css` contains `::view-transition` and the legacy selector).
- **Harness.** `tools/perf/measure.ps1` now also polls `document.getAnimations()` during the
  theme window (`viewTransitionApiAvailable`, `viewTransitionAnimations`,
  `viewTransitionFramesWithAnimations`, `viewTransitionFirstSeenMs`,
  `viewTransitionAnimationNames`, `viewTransitionAfterSettle`), renamed the retired probe to
  `legacyThemeTransitionScope`, and gained `-BoundaryChecks`, `-EmulateReducedMotion`,
  `-TrackedSources` plus boundary/persistence capture and a `trackedSources` environment
  block. The harness revision used for the runs postdates the snapshot copy only by the
  reduced-motion CSSOM guard; the after manifest records both hashes.
- **After measurement** (`file://`, 4x CPU, three runs per viewport):
  `docs/evidence/perf-theme-after-1440x900.json` and
  `docs/evidence/perf-theme-after-390x844.json`. Both `status=ok`, console 0 in every run,
  counts 26/80/2/26/1721, zero KaTeX errors, `#content` sha `cdb09352...` / 2593534 bytes.
- **Boundary evidence**: `perf-theme-boundary-1440x900.json` (file://),
  `perf-theme-reduced-motion-1440x900.json` (emulated `prefers-reduced-motion: reduce`) and
  `perf-theme-http-1440x900.json` (local HTTP server over the after snapshot). One HTTP
  attempt dropped the CDP socket; the retry succeeded and overwrote the
  `harness-unavailable` file, and this is recorded here rather than hidden.
- **Content equivalence**: `perf-theme-content-equivalence.json` proves
  `33471c50202ea24a...` at 2590102 bytes on both snapshots after removing 132
  `data-math-rendered` attributes (`equivalent: true`).
- **Comparison**: `perf-theme-comparison.json`. Medians: `maxGapMs` 18933 -> 6354 ms
  (-66.4%) at 1440x900 and 36246 -> 6887 ms (-81.0%) at 390x844;
  `longTasksDuringTheme.maxMs` 20376 -> 4220 ms (-79.3%) and 38250 -> 4631 ms (-87.9%);
  `RecalcStyleDuration` 22.12 -> 3.66 s (-83.5%) and 42.15 -> 3.87 s (-90.8%). All three
  A3 targets are met on both viewports.
- **Docs.** `docs/performance-optimization.md` gained the round-3 section, amended the
  round-2 paint notes, the CDP-probe description, preconditions and a round-3 reproduction
  subsection. `Agent.MD` theme descriptions (sections 2, 7, 8, 10, 12) were updated and the
  T003/T004 rows added.
- **Open.** Remaining-stall attribution (View Transition snapshot vs one-shot style
  recalculation), a 1x/GUI measurement and the cross-fade-versus-instant decision stay with
  the Lead. One 1440x900 run had a `#navigation` digest 22 bytes apart while `#content`
  matched in every run; `stableAcrossRuns` is therefore false and the cause is the transient
  `is-instant` class.

### T005 - 2026-12-16 - Cross-fade A/B decision (A3 follow-up)

- **Rule first.** Before any T5 run, `docs/evidence/perf-theme-ab-decision.json` recorded the
  verdict rule and its sha256 `47571294...`; the digest was re-verified unchanged at
  decision time. The rule required the instant path to be at least 20% better on
  `frames.maxGapMs` at 1440x900 with no secondary metric worse than -10%.
- **Harness.** `tools/perf/measure.ps1` gained `environment.harness` (sha256, bytes,
  last-write time), `environment.disableViewTransition` and the `-DisableViewTransition`
  switch, which injects `document.startViewTransition = undefined` before page scripts so
  the site runs its own fallback branch. Every run set its working directory to the
  snapshot being measured, so `-TrackedSources` hashed the measured tree: the before files
  record `theme.js` `04ef9bf9...` and `base.css` `e47ae83a...`, the after and instant files
  record `dfb50d11...` and `954fb5b2...`. All six files report the same harness sha256
  `38beabe3...`.
- **Re-record.** The canonical before and after files were re-recorded with this final
  harness at both viewports, three runs each. Absolute medians: before `maxGapMs`
  27933 ms / 27467 ms; VT path 5367 / 5629 ms; instant path 1608 / 1729 ms.
  `RecalcStyleDuration` 30.39 / 30.12 s -> 3.32 / 3.26 s -> 1.27 / 1.36 s. VT removes
  80.8% / 79.5% of the before stall, instant removes 94.2% / 93.7%.
- **Verdict `drop_vt`.** Instant beats VT by 70.0% / 69.3% on `maxGapMs`, 13.1% / 11.3% on
  `longTasksDuringTheme.maxMs` and 61.9% / 58.2% on `RecalcStyleDuration`, with no
  secondary metric worse than -10%. Integrity checks pass: all six files `status=ok`,
  console 0, `#content` sha256 `cdb09352...` (2593534 bytes) identical everywhere, and
  marker-free equivalence stays `33471c50...`.
- **Supersede note.** The medians quoted in T003/T004 (18933 ms, 36246 ms, 22.12 s, etc.)
  came from the pre-final harness and a lighter session; the canonical evidence files and
  the `docs/performance-optimization.md` tables now quote the T005 re-record. The old
  numbers survive only as history in this log. The before path is the unstable side
  (18933 ms vs 27933 ms for the same snapshot), so cross-session before values must not be
  mixed.
- **Updated files.** `docs/evidence/perf-theme-ab-decision.json`, the six measured JSONs,
  `docs/evidence/perf-theme-comparison.json` (schemaVersion 2), both theme manifests'
  harness notes, `docs/performance-optimization.md` (round-3 table, new A/B subsection,
  reproduction commands with `-DisableViewTransition` and the working-directory rule) and
  this file.
- **Open.** Whether to drop the whole-page cross-fade is a product/design decision for the
  Lead; the remaining instant-path gap (1608 / 1729 ms, one frame) is the one-shot style
  recalculation of 66931 elements, and GUI/1x cost is still unmeasured.

### T006 - 2026-12-16 - Final theme implementation (T6, theme-dev)

- Applied the T005 `drop_vt` verdict: removed the View Transition path and every related
  CSS rule.
- `assets/js/theme.js`: `startViewTransition`, `skipTransition`, `beginTransition` and
  `activeTransition` are gone; `toggleTheme()` calls `applyTheme()` directly.
  `prefersReducedMotion()` is retained only for the documented contract and no longer
  selects a path.
- `assets/css/base.css`: the `::view-transition-group/old/new` rules and the
  reduced-motion `animation: none` rule are gone; no theme colour transition remains. The
  first-paint `no-transition` rule stays.
- Static guard in `docs/evidence/perf-theme-final-manifest.json` passes; final hashes are
  `theme.js` `b740b882...` and `base.css` `13f32e93...`.
- Measured by T009: final `maxGapMs` 1075 / 1150 ms and `RecalcStyleDuration` 0.79 / 0.87 s
  against a same-session baseline of 17850 / 20284 ms and 20.26 / 21.79 s.
- Residual frozen; GUI/1x unmeasured.

### T009 - 2026-12-16 - Final tree measurement and closeout (T9)

- **Final snapshot.** `%TEMP%\pr-perf-theme-final-snapshot` (167 files, 8145236 bytes,
  tree digest `8af9ad84...`) with `docs/evidence/perf-theme-final-manifest.json`. The
  guard asserts that `theme.js` and `base.css` contain none of `startViewTransition`,
  `switchTheme`, `transitionRunning`, `theme-transition` or `view-transition`, and that
  the snapshot matched the live tree at capture (`allPassed: true`).
- **Measurement.** Same harness revision `38beabe3...` for every file:
  `docs/evidence/perf-theme-final-1440x900.json` and `docs/evidence/perf-theme-final-390x844.json` (three runs each),
  plus a same-session before re-run into `docs/evidence/perf-theme-baseline-final-*.json`.
  Content equivalence: `docs/evidence/perf-theme-final-content-equivalence.json`
  (`33471c50...`, 2590102 bytes, 132 markers removed, `equivalent: true`).
- **Result, final vs same-session before.** `frames.maxGapMs` 1075 / 1150 ms vs 17850 /
  20284 ms (-94.0% / -94.3%); `longTasksDuringTheme.maxMs` 2084 / 2288 ms vs 19137 / 21420
  ms (-89.1% / -89.3%); `delta.RecalcStyleDuration` 0.79 / 0.87 s vs 20.26 / 21.79 s
  (-96.1% / -96.0%); `delta.TaskDuration` -92.4% / -92.2%. Counts 26/80/2/26/1721, zero
  console entries, `#content` sha `cdb09352...` equal to the baseline,
  `stableAcrossRuns: true`, anchors within 0.5 px.
- **Probe zeros explained.** `viewTransitionApiAvailable: true` is only the browser
  capability; `viewTransitionAnimations` and the legacy `.theme-transition` selector count
  are both 0 because the final tree creates no transition of either kind.
- **Frozen residual.** The single remaining frame block is the one-shot style
  recalculation of 66931 elements when `data-theme` flips (1075 / 1150 ms at 4x CPU,
  `RecalcStyleDuration` 0.79 / 0.87 s). It is accepted: no animation and no per-frame cost
  remain, and further reduction needs theme-token rescoping. GUI/1x is unmeasured.
- **Docs.** `docs/performance-optimization.md`: round-3 and A/B sections marked historical,
  final before/final table plus zero-value explanation added, sections 1.6, 3, 2 (probe),
  and 6 (commands) updated. `Agent.MD`: T006/T009 rows and changelog, and sections 2, 7, 8,
  10 and 12 rewritten for the instant switch.
- **Manifests.** `perf-theme-after-manifest.json` is annotated `status: historical` and
  `supersededBy: perf-theme-final-manifest.json`; `perf-theme-baseline-manifest.json`
  gains an `evidenceStatus` block naming `perf-theme-baseline-final-*` as the canonical
  same-session before evidence and the older baseline set as history.
- **Open.** GUI/1x latency and a possible token-rescoping follow-up; the current residual
  is frozen by decision.

### T014 - 2026-12-16 - Scoped theme fade implementation (T14, theme-dev)

- Reintroduced a visual fade after the instant period, scoped to what is on screen.
- `assets/js/theme.js`: `visibleScopes()` collects the `.chapter`, `.subtopic` and
  `.sidebar__inner` boxes that intersect the viewport plus a 200 px margin; the toggle
  adds `.theme-fade`, swaps `data-theme`, and removes the class after `THEME_FADE_MS`
  (220 ms). The class is skipped when `prefers-reduced-motion: reduce` matches.
- `assets/css/base.css`: `html`/`body` colour transition plus `.theme-fade, .theme-fade *`
  colour/border transition at 200 ms, with `transition: none` under reduced motion.
- Current measured-build hashes `theme.js` `b4531eaa...` and `base.css` `f287cf16...`, guarded in
  `docs/evidence/perf-theme-fade-manifest.json` (snapshot stability and the
  no-View-Transition/no-legacy-class assertions all pass). The live tree moved to `theme.js`
  `3cf6a595...` after the T15 capture (narrower scope selector: `.subtopic`,
  `.chapter__header`, `.chapter-summary`, `.site-footer`); the border fix and a final
  re-measure must run on the live build.
- Budget verified by T015; no further change here.

### T015 - 2026-12-16 - Fade budget measurement and decision (T15)

- Added `themeAnimations` to the harness theme probe (max count, frames with animations,
  first-seen time, labels, after-settle count) so a CSS cross-fade is measurable next to
  the View Transition fields; the harness sha became `c4b7f942...`.
- Pre-registered the budget rule (sha256 `8ad1713d...`) before any measurement: fade versus
  instant, same harness and session, both viewports, `-Repeat 3`; extras must stay
  <= 400 ms `maxGapMs`, <= 400 ms longest long task and <= 0.50 s `RecalcStyleDuration`.
- Arms: fade = `%TEMP%\pr-perf-theme-fade-snapshot`; instant = the T009 build at
  `%TEMP%\pr-perf-theme-final-snapshot`. Evidence:
  `perf-theme-fade-1440x900.json`, `perf-theme-fade-390x844.json`,
  `perf-theme-instantbuild-1440x900.json`, `perf-theme-instantbuild-390x844.json`.
- Result: the fade adds +212/+150 ms `maxGapMs`, +204/+230 ms longest long task and
  +0.21/+0.20 s recalc; verdict `pass`, level `L0` (keep the 200 ms viewport fade).
  `themeAnimations.maxCount` is 1026/878 on the fade arm versus 163/160 on the instant arm,
  and the labels include border-colour transitions that only the fade can start.
- Disclosed gate correction: the pre-registered rule expected the instant arm to start
  zero animations; it starts 163/160 pre-existing UI colour transitions triggered by the
  `data-theme` change. The budget thresholds and pass mapping were not changed; the
  decision JSON records the amendment text and digest and notes that a literal reading of
  the failed gate would be `inconclusive`.
- Integrity: both arms `status=ok`, zero console entries, counts 26/80/2/26/1721 and
  `#content` sha `cdb09352...` in every run.
- Docs and Agent.MD now describe the current fade build; the T009 instant evidence stays as
  the reference arm. Open: keeping the fade is a visual decision, and GUI/1x is unmeasured.

- **Mid-version note.** The live `theme.js` changed after this capture (11:25,
  `b4531eaa...` -> `3cf6a595...`) by narrowing the fade scope selector from
  `.chapter`/`.subtopic` to `.subtopic`, `.chapter__header`, `.chapter-summary` and
  `.site-footer`; `base.css` is unchanged. The recorded fade evidence therefore belongs to
  the measured build, and the border fix plus a final re-measure must re-run this rule on
  the live build before any fade number is quoted for the shipped tree.

### T019c - 2026-12-16 - Table/border jump diagnosis (read-only)

- Built the first border diagnosis in `docs/evidence/perf-theme-border-diagnosis.json` plus
  `perf-theme-border-frame-*.png`: per-element transition properties and in-fade membership
  (the table subtree was inside `.theme-fade` with `background-color, color, border-color`),
  border colour series, and pixel frames showing contrast crossing +10.5 -> -32.0 while
  ~2.5k concurrent transitions rendered the 200 ms fade in about two frames.
- Ranked fixes: drop `border-color` from the universal fade rule, animate colour through
  inheritance, drive class removal from `transitionend`; all were handed to T021b.
- No product file changed in this task.

### T021b - 2026-12-16 - Border contrast fix (theme-dev)

- `assets/js/theme.js`: listen for scope-level `transitionend` only (transitioncancel deliberately not listened), clear one
  frame later with a 400 ms safety timeout.
- `assets/css/base.css`: per-property timings (200 ms background/color, 80 ms ease-out
  border) with a double class to outrank element-level transitions.
- Final hashes `theme.js` `82c5eedf...`, `base.css` `cf4d0cc1...`; measured by T023b.

### T023b - 2026-12-16 - Shipped-tree measurement and first closeout

- Guarded final snapshot and manifest (`perf-theme-shipped-manifest.json`), shipped
  measurements (two rounds) with same-session instant controls, content equivalence
  (`33471c50...`), border recheck with footer/sidebar in fade, docs and Agent.MD updates.
- Round 1 failed two budget cells; round 2 passed all six. Both are recorded, and the
  budget-transparency record was completed in T026.

### T026 - 2026-12-16 - Final closeout, special tests and cleanup

- Added `perf-theme-interaction-special.json` (double-click and sidebar/content sync) and
  `perf-theme-border-special.json` (`nearZeroFrames` 2, `crossings` 1, `maxInvertedMs`
  150, pass).
- Completed `budgetTransparency` in `perf-theme-shipped-comparison.json`: round 1 failure
  (1440 longest task +518 ms, 390 maxGap +479 ms), round 2 pass, plus the bad-control
  records (instant-check2-390 harness-unavailable and the failed first round-2 instant
  1440 attempt).
- Documented the state-level limitation of double-click/sync sampling and the frozen
  1.7 s one-shot recalculation; updated docs and Agent.MD; `%TEMP%` snapshots/scripts
  removed after hashing.

### T027 - 2026-12-16 - Provenance correction after T25

- The live tree changed after T026: `theme.js` `82c5eedf...` -> `61284e50...`, plus
  `sidebar.css` `870dcc06...` and `content.css` `2da404dd...`; `base.css` stays
  `cf4d0cc1...`.
- Recaptured `%TEMP%\pr-perf-theme-live27-snapshot` (231 files, 15,780,971 bytes, tree
  digest `43ee7bf0...`), asserted live == snapshot, and grep-confirmed the three T25
  markers (reduced-motion gate, sidebar 200 ms/80 ms transitions, print-button reduced
  motion).
- Re-ran the budget with a same-tree reduced-motion instant arm: extras 137 ms / 110 ms /
  0.181 s (1440x900) and 21 ms / -60 ms / 0.082 s (390x844), pass; both viewports
  `status=ok`, console 0, counts 26/80/2/26/1721, `#content` sha `cdb09352...`,
  `trackedSources` equal to the live hashes.
- Re-ran the special checks: border `nearZeroFrames=0`, `crossings=1`,
  `maxInvertedMs=2` (computed lower bounds only; T030 later measured the isolated 1 px
  table grid at nearZeroFrames 1 / maxInvertedMs 301 and the sidebar edge at 295, verdict
  fail, so the 80 ms border fade is not visible at pixel level), double-click clean final state,
  sidebar/content same scope.
- Marked the older `perf-theme-shipped-*`, `shipped2-*` and `instant-check*` evidence
  historical (trackedSources pre-T25); updated the docs final section, budget record and
  evidence index.
- Added reconstructed rows for T016/T020/T021c/T021d/T025 from observable code changes and
  evidence; those owners' detailed logs were unavailable, so the rows say so explicitly.

### T016 - 2026-12-16 - Post-budget comment pass (owner task)

- After the T15 pass/L0 decision only two comments were added to `assets/js/theme.js`
  explaining the 200 ms CSS duration versus the 220 ms clear margin. No behaviour change.

### T020 - 2026-12-16 - Scope extension (owner task)

- `visibleScopes()` was extended to `.chapter-summary` and `.site-footer` so their text and
  borders fade instead of switching instantly. Evidence: T023b/T027.

### T021c - 2026-12-16 - Border timing and lifecycle (owner task)

- `border-color` separated to 80 ms ease-out; class removal moved to `transitionend` plus a
  400 ms safety timeout. The T26 row-mean border metric was later invalidated by T030's
  isolated 1 px measurement (table grid 1/301, sidebar edge 295, fail).

### T021d - 2026-12-16 - Specificity fix (owner task)

- Theme fade selectors raised to the double class (0,2,0) and `html.no-transition` raised
  to 0,2,1 so the first-paint suppression outranks the fade rule.

### T025 - 2026-12-16 - Sidebar and double-click finalisation (owner task)

- `.sidebar` gains background 200 ms / border 80 ms while keeping width/transform;
  double-click rewritten to `keepScopes` with no `transitioncancel` listener;
  `content.css` adds `.chapter-print` reduced motion. All markers confirmed in the T027
  snapshot. The sidebar edge still switches once after the surface fade at pixel level
  (T030 maxInvertedMs 295).

### T031 - 2026-12-16 - T28 blocker closeout

- Deleted the misplaced root file `System.Collections.Specialized.OrderedDictionary`
  after an absolute-path check; `git status` now shows only evidence-class untracked files.
- Aligned docs with the live27 tree and the strict pixel30 evidence: current evidence
  table = live27 + pixel30 set, shipped set moved to historical; T27 border wording
  corrected to fail (table grid nearZeroFrames 1, maxInvertedMs 301,
  borderIntermediateFrames 0; sidebar edge 295); row-mean T26 values (2/150) kept as
  historical only with the method caveat.
- Agent.MD: T024/T028/T031 rows added; T026/T021c/T023b/T027 border statements relabelled;
  section 12 now uses live27 medians 1187/1150 vs instant 1050/1129 and pixel30 results;
  five End-of-Task entries added (T016/T020/T021c/T021d/T025).
- `perf-theme-live27-manifest.json` records the post-edit docs/Agent.MD SHA-256 pair under
  `docsEditedAfterCapture`; evidence JSONs were not rewritten.

- **Final delivery correction (Lead, end of day):** the T033 `box-shadow` separator
  experiment is reverted by T35 and is not delivered (no pixel/geometry evidence). The
  shipped form is the live27 four-hash build (`theme.js` 61284e50..., `base.css`
  cf4d0cc1..., `content.css` 2da404dd..., `sidebar.css` 870dcc06...). Borders stay the
  declared-but-not-visible 80 ms transition (pixel: `nearZeroFrames` 1,
  `maxInvertedMs` 301 ms, 0 intermediate border frames; sidebar edge 295), which is a
  known unresolved engine behaviour rather than a fixed item. The sidebar panel uses its
  own `sidebar.css` transitions, and the double-click mid-fade retarget remains
  non-pixel-verified.

### T029 - 2026-12-16 - First pixel capture attempt (failed; reconstructed)

- Reconstructed from the previous team's sidecar records; the owner log was not in Agent.MD.
  The 1x-CPU screencast aborted after 3 frames with a CDP socket close; no double-click
  frames and no border metric. Partial files: `docs/evidence/perf-theme-pixel29.json`
  (`status: partial_capture_fail`), `perf-theme-pixel29c.json` (page-level error) and
  `perf-theme-pixel29-single.json` (0 frames). No product or doc file changed. Retried as T030.

### T030 - 2026-12-16 - Pixel verification with fresh Edge process/profile (reconstructed)

- Reconstructed from the previous team's sidecar records. Three phases, each a fresh Edge
  process and temporary profile, PNG 1440x900 screencast with per-frame ack, 1x CPU.
  Evidence: `docs/evidence/perf-theme-pixel30.json` plus six PNGs.
  Sidebar/content sync PASS (24 frames, 13 intermediate, maxDelta 0.003); double-click
  PARTIAL (100 ms timer dispatched at 480 ms, `flashReversalFrames` 0, mid-fade retarget not
  exercised); border FAIL (table grid `nearZeroFrames` 1, `crossings` 1, `maxInvertedMs` 301,
  `borderIntermediateFrames` 0; sidebar edge `nearZeroFrames` 0, `maxInvertedMs` 295).
  Controls: a synthetic 80 ms border interpolated over about 90 ms; with surface transitions
  disabled the border still kept the source colour. Later superseded for border lines by
  T036. No product or doc file changed in T030.

### T032 - 2026-12-17 - Previous-round documentation closeout (not executed; reconstructed)

- Reconstructed from sidecar: the task was created for the T033/T035 documentation closeout
  but never executed; no files changed. Superseded by T040.

### T033 - 2026-12-16 - Box-shadow separator experiment (reconstructed)

- Reconstructed from sidecar: experiment A changed table th/td `border-bottom` to
  `box-shadow: inset 0 -1px 0` with +1 px padding compensation and added `box-shadow` to the
  fade transition in base.css. Implemented but never pixel-verified (T034 aborted); no
  evidence file. Reverted by T035.

### T034 - 2026-12-16 - Pixel re-test of T033 (aborted; reconstructed)

- Reconstructed from sidecar: the re-test (box-shadow interpolation, rAF-chain mid-fade
  double-click, sidebar sync) was aborted before capture; no evidence. The Lead decided to
  revert the unverified experiment instead.

### T035 - 2026-12-16 - Revert the T033 experiment (reconstructed)

- Reconstructed from sidecar: reverted content.css and base.css to the live27 form; theme.js
  and sidebar.css unchanged. Four files byte-identical to live27 (`theme.js` `61284e50...`,
  `sidebar.css` `870dcc06...`, `content.css` `2da404dd...`, `base.css` `cf4d0cc1...`),
  confirmed by the Lead's hashes. The earlier 'Final delivery correction' note under T031
  records the same decision. T036 later replaced the sampled 1 px rules with pseudo-element
  lines.

### T036 - 2026-12-17 - Border fade fix (theme-dev)

- Files: `assets/css/content.css`, `assets/css/layout.css`, `assets/css/sidebar.css`,
  `assets/css/print.css`; new evidence `docs/evidence/perf-theme-border-fade-2026-12-17.json`.
  `assets/css/base.css` and `assets/js/theme.js` were unchanged at the first capture; the final evidence records theme.js `e8be2a0a...`.
- Mechanism: sampled 1 px rules painted with pseudo-element `background-color` lines (table
  th/td `::after`, content-card masked `::before`, chapter-header `::before`, footer
  `::before`, definition `::before`, sidebar `::after` replacing the 1 px border with 1 px
  right padding), with 200 ms transitions scoped by `.theme-fade`; real borders stay
  transparent; print restores real table borders and hides pseudo lines.
- Verification: 1440x900, file://, 1x, 3 sessions each with a fresh Edge process/profile;
  18 intermediate frames for the table line, sidebar line, card frame, chapter separator,
  summary top/bottom and footer; `geometryStable: true`; console 0; no View Transition;
  reduced motion adds 0 fade scopes and switches lines immediately; print computed styles
  show pseudo content none and real border colours.
- Coverage follow-up (`task_mxr0f0di1a89on`, completed 2026-12-17) added the formula-unit,
  brand, chevron, mobile-toggle and content-pending pseudo lines and the final evidence
  `docs/evidence/perf-theme-border-fade-final-2026-12-17.json` (`status: pass-with-caveats`;
  1440x900 + 390x844, 5 runs, 43 source hashes).
- Gaps carried: T15 budget not re-measured on either viewport; content-pending has 0
  rendered nodes (CSS only); the definition 2 px rule not separately pixel-sampled;
  table-wrap frame inset 1 px by `contain: paint`; double-click mid-fade retarget not
  tested; `onFadeEnd` does not filter `pseudoElement`; the first evidence's theme.js hash
  `61284e50...` predates T038. The evidence URL is the live tree, not an isolated snapshot.

### T037 - 2026-12-17 - Simplification items 4/5/6 (simplifier)

- `assets/js/nav.js`: the ResizeObserver comment now attributes document-height changes to
  chunked rendering and font settling. `assets/js/data/manifest.js`: the unused `getTopic`
  function and export were removed (`PR_MANIFEST` is `order`/`topics`/`navigation`).
  `assets/js/data/schema.js`: `PR_SCHEMA.blockTypes` is kept with a comment.
- Verification: `node --check`, Node vm load (manifest keys, block types), git diff limited
  to those three files. No theme.js/CSS/docs/evidence touched; not committed.
- Not adopted/deferred: item 1 (transitionend listener lifecycle/AbortController) deferred;
  item 3 (sidebar theme-colour duplicate source) deferred because it overlaps the border
  timing; item 7 (`measure.ps1` content-visibility no-op injection) deferred pending
  Lead/user decision because changing the harness changes its hash; item 8 (double-class
  specificity) not adopted because it is intentional.

### T038 - 2026-12-17 - Simplification item 2: visibleScopes merge (simplifier)

- `assets/js/theme.js`: `.sidebar__inner` joined the single `querySelectorAll` selector in
  `visibleScopes()`; the duplicate sidebar rect test was removed. Behaviour verified equal
  before/after at 1440x900 and 390x844 (top/mid/bottom, reduced motion 0 scopes), quick
  double-click, console 0, counts unchanged; no pixel recapture. No CSS/docs/evidence touched.

### T039 - 2026-12-17 - Initial-load sidebar fill (simplifier)

- `assets/js/nav.js`: `navigationMarkup` and `fillNavigation` were split from `init`;
  `fillNavigation` builds the same markup and applies the collapsed preference and the
  closed mobile drawer state (inert/aria-hidden) plus control labels; `init` has an
  empty-nav fallback. `assets/js/main.js` calls `PR_NAV.fill(manifest)` before
  normalization/renderAll. `PR_NAV` exports `{ fill, init }`.
- Verification: 4x CPU 1440x900 navFirst median 205 ms vs 12563 ms baseline; 390x844 196.8
  vs 8550 ms; 1x 1440 197 ms vs 1001 ms; final nav.innerHTML byte-identical (32630 chars,
  sha256 `9d8532b4...`); counts 26/80/2/26/1721; console 0; chapter toggle, theme toggle,
  nav click, collapse, mobile drawer, deep links and print checks passed. No full
  measure.ps1 budget; GUI pixel not captured; occasional 600-1000 ms long tasks at 4x from
  rendering.

### T040 - 2026-12-17 - Documentation closeout (doc-writer)

- Files: `Agent.MD`, `docs/performance-optimization.md` only.
- Corrected content-visibility/anchor-jump claims and line numbers to the final CSS/JS;
  removed the T033 'pending' contradiction; labelled T015/T023b budgets historical and added
  live27/T036 values; fixed the sidebar/.theme-fade wording, section 8 'adds no class',
  section 12 and the Git/HEAD statement; recorded T036-T039 and reconstructed
  T029/T030/T032/T033/T034/T035; added the task rows and this EOT entry.
- Verification: line references re-derived from the final files; quoted hashes match the
  files or the named evidence file; both files ASCII; no git commit. T15 budget for the current tree remains unmeasured; the T036 coverage follow-up's final evidence is included.

### T041 - 2026-12-17 - Instant theme switch (hard switch)

- Replaced the scoped theme fade with a direct `data-theme` swap on user request. `assets/js/theme.js`: removed `.theme-fade` scope collection, the fade timer/listener lifecycle, `fadeRaf`, visibility helper and reduced-motion theme branch; toggle now calls `applyTheme()` directly while keeping persistence, button label and aria state.
- `assets/css/base.css`: removed html/body root background transitions, the `.theme-fade` subtree colour/border transitions and the reduced-motion fade reset. `assets/css/content.css`, `assets/css/layout.css`, `assets/css/sidebar.css`: removed every theme-reactive `color`, `background-color` and `border-color` transition in selectors including sidebar background, chevrons, footer buttons, navigation links, print button, rules and pseudo-lines; removed related reduced-motion resets. Existing pseudo-element lines and transparent borders stay (print fallback geometry), but no longer fade. Layout-only motion and print CSS are untouched.
- Verification: `node --check assets/js/theme.js`, `node --check assets/js/nav.js`, `node --check assets/js/main.js` and `git diff --check` pass. A one-off headless Edge CDP script (file://, 1440x900 and 390x844, fresh temporary profile) confirmed theme attribute, body/sidebar background, text colour, button state and localStorage update in the same synchronous click; no `.theme-fade` node or class mutation over 30 rAF samples; computed theme transitions `0s`; rapid second click returns; reload restores the stored theme. Counts 26/80/2/26/1721, 0 KaTeX errors, no overflow; desktop console clean; mobile only browser info-level slow-network/font-fallback notices; no errors/warnings/exceptions. A one-off transient `transform` transition in an immediate sample was rechecked separately and absent on click and following frames.
- Documentation: `docs/performance-optimization.md` gained a T041 current-implementation subsection and marks earlier fade/T036 budgets historical; `Agent.MD` sections 2, 7, 8, 10, 12 updated. No pixel screencast or full measure.ps1 budget was run, and no performance improvement is claimed. Temporary verification scripts were removed.

### T042 - 2026-12-17 - Physics Review quick search

- Added `assets/js/search.js` and `assets/css/search.css`; extended `index.html` with the sidebar `Search notes` trigger, the fixed blurred search dialog (input, Jump to radios, results, empty state, live count) and the new stylesheet/script links. `search.js` sits after `theme.js` and before `main.js`; the page now loads 8 stylesheets and 38 deferred external scripts. No existing JS/CSS architecture, content data, IDs, storage keys or global was changed.
- Index: lazy build on first open over the 80 rendered `.subtopic` elements. `plainText()` inserts spaces at block boundaries, skips `.katex-mathml`, `.subtopic__number`, script/style/noscript/template/svg/[hidden], and keeps inline elements glued. Each entry holds `id`, `number`, `crumbs: [chapterTitle, subtopicTitle]`, `titleNorm`, original-case `raw` and lowercase `norm`. Results rank title/body matches (top 14), render `.pr-search-unit` (one leading number), `.pr-search-crumb` titles without numbers, and a two-line escaped snippet that highlights every term in original casing.
- Input and keyboard: trigger click, `/` outside typing targets and Ctrl/Cmd+K open; `/` inside the input inserts normally. The document keydown listener is capture-phase so Escape closes only the overlay and stops before the mobile drawer handler. Arrow Up/Down wrap selection (first Down picks first, Up from none picks last); Enter has no listener and does not jump. Backdrop closes; clicking the panel does not. Open stores `lastFocused` and the inline body overflow, locks body overflow, clears the query and focuses `#searchInput`; close restores overflow, `aria-expanded` and focus. The trigger and overlay are hidden/neutralised in print.
- Jump: `name="searchJumpMode"` defaults to `word` (Matched word), alternative `section` (Section start). Word mode builds a lowercased text stream with a per-character map to original text nodes, wraps the first hit with `Range.extractContents()` in `<mark class="pr-search-hit">`, scrolls it to about `max(72, min(innerHeight * 0.2, 180))` px from the top, replaces the hash, and clears the mark after 3000 ms. Section mode updates the hash and calls `scrollIntoView({ block: "start" })`; existing CSS scroll margins give the 32 px desktop anchor. Both use auto behaviour under reduced motion. The existing scrollspy then marks the containing `.nav-subtopic-link.is-active`. `window.PR_SEARCH = Object.freeze({ open, close, rebuild })`; `rebuild()` reindexes and rerenders when open. A render-completion callback flips the ready flag before main's nav/print callbacks run. No PR_NAV internals were touched.
- Styling: trigger is a plain token-driven sidebar control placed after the brand; it hides with the collapsed desktop sidebar and stays in the mobile drawer. Overlay is `position:fixed; z-index:1000` with `backdrop-filter: blur(8px)` and token surface/border/text colours for dark and light; panel is 720 px desktop, fits 390 px mobile. No new theme-colour transitions; only the trigger's opacity/visibility fold transition and the transient mark pulse. `@media (prefers-reduced-motion: reduce)` disables both animations/transitions. Print CSS hides the trigger/overlay and strips mark tint.
- Documentation: README gained search overview/table rows/section; Agent.MD sections 2, 3, 7, 8, 9 and 10 updated. Task row T042 and this appended entry are the required task log.
- Verification: `node --check assets/js/search.js` passes; existing `main.js`/`render.js` syntax checks pass; `git diff --check` passes; new JS/CSS are ASCII. Headless Edge (fresh temp profile, CDP, file://, 1440x900 and 390x844) passed 19 logged groups: counts 26 chapters / 80 subtopics / 2 nav groups / 26 topic links / 26 print buttons / 1721 `.katex` / 0 `.katex-error`; click opens with focus in input, `80 entries indexed`, z-index 1000, blur 8px, locked body; literal slash and Esc focus return; `/` and Ctrl+K open; `physical quantities` top result unit `1.1`, crumbs `Physical quantities and units` > `Physical quantities`, snippet marks original case, no numeric crumb prefixes; `kg` found and highlighted inside visible `.katex-html` with no raw TeX/annotation leak; arrows wrap and Enter leaves overlay open with unchanged scroll/hash; dark and light screenshots inspected; `photoelectric` word jump to `t22-2` lands at 180 px with active nav link and pulse, mark fully removed after 3 s, counts unchanged; `kg` math jump to `t01-2` at 180 px and after removal `.katex` 1721 / `.katex-html` 1721 / errors 0; Section start lands `t22-2` at 32 px equal to its scroll margin with active link; desktop collapse hides trigger while `/` still opens; mobile drawer shows the trigger and palette fits 390x844 with no horizontal overflow, first Esc closes only palette (drawer stays open), second closes drawer and returns focus; backdrop vs panel click and Ctrl+K pass; print hides trigger/overlay/sidebar; final zero console warnings/errors/exceptions and zero raw-dollar nodes. Screenshots (dark results, light results, word highlight, mobile, collapsed) were inspected. Not run: full measure.ps1 performance budgets, an HTTP server pass, or any GUI/1x performance claim. Verification harness lives in the OS temp folder, not the repository.
- Still open: none required for T042. Index is intentionally lazy and assumes rendered content is static after `whenComplete`; future dynamic content changes should call `PR_SEARCH.rebuild()`. No new storage key was introduced.

### T043 - 2026-12-17 - Desktop sidebar: top-left expand button and transform-only slide

- `index.html`: added `#sidebar-expand` (`.sidebar-expand`, `aria-controls="sidebar"`, `aria-expanded="false"`, `aria-label="Show contents"`) just before the sidebar. `assets/css/sidebar.css`: `.sidebar-expand` is a fixed top-left token-driven button with a three-line icon; it is hidden until `is-visible`, and `display:none` at max-width 860px. The old desktop collapsed rules (brand/nav hidden, footer recentred, theme toggle hidden, vertical "Show contents" label) are gone. `.sidebar` now transitions `transform` only (280ms). A desktop `.sidebar.is-collapsed` class slides the full-width panel to `translateX(-100%)`; the class sits on the panel, not on body.
- `assets/css/tokens.css`: added `--sidebar-min: 240px` and expressed `--sidebar-width` as `clamp(var(--sidebar-min), 20vw, 300px)`. `assets/css/layout.css`: removed the content/footer `margin-left` and `width` transitions and the collapsed `--sidebar-width: var(--s8)` override. Desktop (`min-width: 861px`) reading elements (`.chapter`, `.render-error`, `.site-footer p`) get `max-width: min(var(--read-max), calc(100% - var(--sidebar-min)))`, a CSS default `transform: translateX(calc(var(--sidebar-width) / 2))` and `transition: transform 280ms cubic-bezier(0.2, 0.7, 0.2, 1)`. The resting expanded geometry is unchanged. Mobile keeps its old measure. Reduced motion disables the transform transition; `assets/css/print.css` hides `.sidebar-expand` and resets transform and transition to none. `assets/css/search.css`: removed every `body.sidebar-collapsed .pr-search-trigger` rule (the trigger leaves with the sidebar; `/` still opens search).
- `assets/js/nav.js`: `syncShellShift()` writes the desktop collapsed state as inline `transform: translateX(0px)` on the cached reading targets, toggles `.sidebar.is-collapsed` and `.sidebar-expand.is-visible`, and clears the inline transform when expanded (the CSS default applies). The inline route is deliberate: a body-descendant or inherited custom-property selector change restyles the whole 67k-element document and stalled the animation in headless Edge; after the switch the transform animation ran with intermediate frames. `fillNavigation()` applies the initial collapsed classes and, only while a stored collapsed page is still rendering, adds a temporary `#sidebar-initial-shift` style so chapters are unshifted from their first frame; `init()` replaces that rule with the inline values and removes it. `syncSidebarHidden()` keeps the mobile drawer's existing synchronous inert/aria-hidden behaviour, but on desktop applies `inert` 320ms after a collapse (and always cancels the timer on expand) because setting inert synchronously together with moving focus to the expand button stalled the slide. Desktop collapsed uses `inert` only; no aria-hidden is written there. `applyCollapsed()` calls `syncShellShift()`; the media-change listener re-synchronises inline state, so a desktop collapse class never disables the mobile drawer. Expand click clears the stored preference via `applyCollapsed(false)`, schedules `ensureActiveVisible` after the slide and moves focus to `#sidebar-collapse` with `preventScroll`; collapse click moves focus to `#sidebar-expand` the same way and blurs focus inside the sidebar first. `ensureActiveVisible` is guarded while the sidebar is hidden. `fillNavigation` marks the sidebar hidden for a stored desktop collapse too.
- Verification: `node --check assets/js/nav.js` and `git diff --check` pass. Headless Edge CDP (file://, fresh temp profile) ran 78 checks, all passed: at 1440x900 the initial expanded centre equals `clientWidth/2 + sidebarWidth/2`, collapsed centre equals `clientWidth/2`, chapter width and scrollHeight never change; while scrolled to 5200px, sampled animation frames showed intermediate centre positions and constant `window.scrollY`, scrollX 0, scrollWidth 1425 <= innerWidth 1440; collapsed sidebar is off-screen, expand button visible at 16,16, focus on expand, inert true, expand aria-expanded false; expanding returns to the original geometry and focus to the collapse button; mid-flight collapse-then-expand ends expanded at the original centre; widths 900/1024/1680 keep width and scrollHeight and centre correctly with no horizontal overflow; reload with stored collapse starts collapsed and the temporary style is removed; 390x844 mobile top strip and drawer open/close still work, including with a stored desktop collapse class; reduced motion settles in one step; print emulation gives transform none; zero console warnings/errors/exceptions. Screenshots inspected: expanded is visually unchanged; collapsed shows the centred column and the top-left Contents button; scrolled collapsed keeps the column centred. Not run: full measure.ps1 budgets, HTTP pass, or a GUI 1x performance claim. Counts remained 26 chapters / 80 subtopics / 2 nav groups / 26 topic links / 1721 KaTeX nodes.
- Docs: only this task-log row, this entry and the T043 row in the table were added; older task rows and unrelated history were left untouched as requested. README and docs/performance-optimization.md were not edited in this task.

### T044 - 2026-12-30 - Neon red-to-blue dark theme and prominent grid lines

- `assets/css/tokens.css`: dark `:root` moved to a neon red/blue palette on deep indigo surfaces (`--bg: #07080f`, `--surface: #101322`, `--surface-2: #171b30`, `--fg: #edf1ff`, `--accent: #45a8ff`, `--accent-2: #ff3b6b`, `--accent-3: #b45cff`), raised `--line` to `#39446d` and added `--line-strong: #5b6ba8`. Added `--title-gradient`, `--title-gradient-soft`, `--title-glow`, `--accent-glow`, `--line-gradient` and `--bg-glow`. `html[data-theme="light"]` keeps a restrained red-to-blue gradient with transparent glows and no ambient backdrop.
- `assets/css/base.css`: `body` uses `background-color: var(--bg)`, `background-image: var(--bg-glow)` and `background-attachment: fixed` for a subtle red/blue ambient wash.
- `assets/css/content.css`: `.chapter__header h2`, `.subtopic__heading h3` and `.chapter-summary__label` use gradient-clipped text (`background-clip: text`, `-webkit-text-fill-color: transparent`) with `drop-shadow` glow; `.chapter__marker` uses `--accent-2` and `.subtopic__number` gains a soft glow. Table rules (`th::after`, row `td::after`), formula-unit rules, `content-pending` rules and the card frame use `--line-strong` plus `background-image: var(--line-gradient)`; the table header rule is 2 px with a glow, and `th:not(:first-child)::before` / `td:not(:first-child)::before` add 1 px column dividers (no layout geometry change).
- `assets/css/layout.css`, `assets/css/sidebar.css`, `assets/css/search.css`: chapter separators, card frames, footer rule, brand rule and mobile toggle rule use the brighter gradient lines; `.sidebar::after` and hover rails use `--line-strong`; `.sidebar__brand-title` uses the neon title gradient; active nav rails use a red-to-blue vertical gradient with glow; `.pr-search-panel` gains a soft glow.
- `assets/css/print.css`: token overrides neutralise gradients/glows; explicit print rules restore plain near-black titles (`background: none`, `-webkit-text-fill-color: currentColor`, `filter: none`), remove text/box shadows, and suppress the 2 px header rule and column dividers. No theme-reactive CSS transitions were added, so the T041 hard switch is preserved.
- Verification: `git diff --check` passes (only LF/CRLF notices). Headless Edge CDP against `file://` at 1440x900 and 390x844 (fresh temporary profile) confirmed counts 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, zero console warnings/errors/exceptions, no horizontal overflow, computed title gradients and glows, `--line-strong` + `--line-gradient` rules, light-theme switch, print emulation neutralisation, and only the existing layout-only sidebar transform transition. Dark desktop, dark table, dark mobile and light desktop screenshots were inspected. No full `measure.ps1` performance budget or HTTP pass was run; no performance improvement is claimed.
- Interpretation: the site contains no plotted graphs or SVG charts; "lines of a graph" was addressed by making the table grid, card frames and horizontal rules clearly visible.

### T045 - 2026-12-30 - Re-theme to Theme_Guide.md (pure black red/blue neon)

- Followed the user-supplied `Theme_Guide.md` as the single source of truth, superseding T044's gradient titles and T036's pseudo-element line technique while preserving this site's DOM, IDs, layout geometry, chunked renderer, navigation, deep links, search and per-chapter print.
- `index.html`: `<meta name="theme-color" content="#000000">`, `color-scheme: dark`, inline head script now forces `data-theme="dark"` with no `pr:theme` lookup; removed `#theme-toggle` and the `theme.js` script tag. `assets/js/theme.js` deleted and `window.PR_THEME` removed; `main.js` no longer calls `PR_THEME.init()`. `search.js` highlight lifetime changed from 3000 ms to 2600 ms to match guide 10.2.
- `assets/js/render.js`: `openChapter()` sets `data-neon="red"|"blue"` by `insertedCount % 2` so chapters alternate red/blue neon accents in render order.
- `assets/css/tokens.css`: replaced the palette with the guide's exact token block (pure black `#000000`, `--neon-blue`/`--neon-red`, three blue title tiers, callout/table/border tokens, three font stacks, motion tokens) plus site spacing scale and measure `78ch`; removed all `html[data-theme="light"]` overrides.
- `assets/css/base.css`: universal `border-radius: 0 !important`, sans-only typography, red focus ring, blue selection, thin scrollbars, 18px/17px body with 1.7 leading, reduced-motion global stop.
- `assets/css/layout.css`: 2 px `#2a2a2a` chapter separators, 2 px `#303030` card borders, 2 px footer rule, transform-only desktop shift at `--ui-dur` (0.34s), 860px breakpoint and mobile offsets preserved.
- `assets/css/content.css`: three solid-blue title tiers (label `#1a8cff` marker with red→blue rule, main `#5f9be8` chapter h2, sub `#9bb8dd` subtopic h3 with 3 px alternating `--neon` bar, `#dce8f8` summary label); no gradient text; `[data-neon]` variables; definitions styled as guide `.note` callouts (2 px blue border, 5 px left bar, blue→red low-alpha fill, glow); formulas as `#07090d` panels; summary as `.chapter-overview`; table grid per guide 8.2 (2 px `#58749c` frame, 2 px `#7f9dc4` header rule, 2 px `#5f7da6` first-column rule, 1 px `#4e5f78`/`#40506a` grid, `#0b1a33` header fill, even-row stripe, hover tint).
- `assets/css/sidebar.css`: 2 px blue right edge, brand label/main blue tiers, 2 px bordered footer and search trigger (red hover), blue/red active TOC gradient fills, 38x38 blue-bordered expand button with red outer ring and hamburger icon, mobile top strip with 2 px blue rule and red glow, 340px/88vw drawer at z-index 70 with no backdrop blur.
- `assets/css/search.css`: 2 px blue dialog border + red outer ring, square radio controls (`appearance: none`), blue result accents and 2.4s blue hit pulse.
- `assets/css/print.css`: white paper, black titles, hairline rules, strips all neon fills, borders and shadows; preserves `body.print-mode` and `.is-printable`.
- Verification: `node --check` on `main.js`, `render.js`, `search.js` and `git diff --check` pass (LF/CRLF notices only). Headless Edge CDP (`file://`, fresh temp profile, 1440x900 and 390x844) confirmed 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, zero console warnings/errors, no horizontal overflow, `rgb(0,0,0)` body background, `meta[theme-color]="#000000"`, no `#theme-toggle`, zero non-zero `border-radius` values across all elements, three exact blue title colors with no gradient background on titles, alternating `data-neon` red/blue, exact table border widths/colors, 5 px blue definition left bar, search panel border/glow, print black titles with no glow, desktop collapse and focus, and mobile 17px body with 2 px blue top rule. Dark desktop, dark table, dark search and dark mobile screenshots were inspected. Not run: full `measure.ps1` performance budgets or HTTP pass; no performance improvement is claimed.
- Docs: `Agent.MD` sections 2, 3, 7, 8, 11 and this task log/EOT entry updated; `README.md` and `Theme_Guide.md` untouched.

### T046 - 2026-12-30 - Landing page and fixed header

- `index.html`: added `<body id="top">` and a fixed `.site-header > .header-inner` containing `#sidebar-toggle` (mobile 38x38 menu button), `<h1 class="site-title"><a href="#top">CIE 9702 · AS &amp; A Level Physics</a></h1>` and `#openSearch` (`.pr-search-trigger`, moved out of the sidebar); `#sidebar-expand` and `#sidebar-backdrop` stay outside the header. `#sidebar-expand` and `#sidebar-backdrop` order and all other IDs are unchanged.
- `assets/js/render.js`: `buildLanding(topics)` builds `<section class="landing" id="landing">` from normalized topic data and `renderAll()` inserts it as the first child of `#content` after clearing, before the chunked chapter queue. It computes live counts (26 chapters, 80 subtopics, 87 tables) and renders one `<a class="landing-card" href="#topic-XX">` per topic with alternating blue/red numbers (appendix uses `AP`).
- `assets/js/nav.js`: `.landing` joined the desktop shift targets in `shiftTargets` and the `sidebar-initial-shift` style so it stays aligned with chapters in both expanded and collapsed states.
- `assets/css/tokens.css`: `--anchor-offset` now `calc(var(--header-h) + 1.15rem)`; `layout.css` mobile media sets `--header-h: 56px` and `--anchor-offset: calc(var(--header-h) + 0.9rem)` on both `:root` and `html[data-theme="dark"]` so the higher-specificity dark token cannot override it.
- `assets/css/layout.css`: fixed 64px/56px `.site-header` with an animated 2px red/blue RGB bottom strip (12s), `.header-inner`, `.site-title`, `body:has(.sidebar.is-collapsed) .header-inner` left padding, content top padding `calc(var(--header-h) + clamp(1.5rem, 4vw, 3rem))`, `scroll-padding-top: var(--anchor-offset)`, and `.landing` in the desktop transform/reduced-motion rules.
- `assets/css/sidebar.css`: desktop `.sidebar` starts at `top: var(--header-h)`; mobile `.sidebar` also starts below the header; `#sidebar-toggle` restyled as a 38x38 blue-bordered hamburger button with red outer ring and red hover inside the header.
- `assets/css/content.css`: landing styles from `Theme_Guide.md` 5.3/6/7.2/9: eyebrow with red→blue rule, hero title with the documented animated blue→white→red gradient drift and 3px flowing underline, lead text, 2px-framed stats grid with alternating blue/red values, 2-column chapter index cards with alternating blue/red numbers and hover glow, plus a `max-width: 520px` override that keeps stats in three columns on phones.
- `assets/css/search.css`: `#openSearch` restyled as a 36px header button (red hover). `assets/css/print.css`: hides `.site-header` and `.landing` and resets `.landing` transform.
- Verification: `node --check assets/js/render.js` and `assets/js/nav.js`, `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 and 390x844) confirmed 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, `.landing` as `#content` first child, 26 landing cards and stats `26 / 80 / 87`, exact hero gradient/filter, 3px underline, 64px desktop and 56px mobile header with 2px strip, `#openSearch` in header, zero console warnings/errors, no horizontal overflow, card click to `#topic-05` with active nav after smooth scroll, collapsed landing/chapter left alignment (336.578125 px both), header search still opens, print hides header and landing, mobile 38x38 menu button and three-column stats. Desktop, collapsed and mobile screenshots inspected. Not run: full `measure.ps1` budgets or HTTP pass.
- Docs: `README.md` landing/header/search wording updated; `Agent.MD` sections 2, 3, 7, 8 and this task log/EOT entry updated. `Theme_Guide.md` untouched in T046.

### T047 - 2026-12-30 - Reusable porting notes appended to Theme_Guide.md

- Appended sections 15 and 16 to `Theme_Guide.md` without altering sections 1-14, on user request to record what was learned for reuse.
- Section 15 ("Lessons learned while applying this guide") records 11 general rules: token specificity vs media queries with `html[data-theme="dark"]`; native radio/checkbox needing `appearance: none` for true square corners; shell updates required by a fixed header; including a new `.landing` in the transform-shift target list; injecting landing from the renderer when the container is cleared; deterministic `data-neon` assignment during render; mapping legacy headings to solid-blue tiers; mapping definition/summary/formula/table surfaces to guide components; mobile stats grid override; print hiding of new screen-only blocks; scoping hover transitions to interactive elements.
- Section 16 ("Reusable adaptation and verification workflow") adds a legacy-markup mapping table and a headless-browser verification checklist (1440x900 + 390x844) covering black canvas, zero non-zero border radii, exact blue title colors, `data-neon` alternation, table border widths, landing alignment in expanded/collapsed states, header/search/menu behavior, print neutralisation, and console/overflow/reduced-motion checks.
- Verification: `git diff --check` passes (LF/CRLF notices only); sections 1-14 of `Theme_Guide.md` byte-identical. No site CSS/JS/HTML was changed.

### T048 - 2026-12-31 - AS Level and A Level distinction on the landing page

- `assets/js/render.js`: `buildLanding(topics)` now splits the chapter index into two `section.landing-group` blocks (`data-level="as"` for `level === "AS"`, `data-level="al"` for `"AL"` + `"AP"`), mirroring `PR_MANIFEST.navigation`. Each group has a head with papers label (`Papers 1-3` / `Papers 4-5`), an `<h2>` level title (`AS Level` / `A Level`), a chapter count and topic scope line, and its own `nav.landing-index` with an aria label. The lead text now states the Papers 1-3 vs Papers 4-5 + Practical appendix split. Total stats remain live (26 chapters, 80 subtopics, 87 tables) and all 26 card hrefs/ids are unchanged.
- `assets/css/content.css`: added `.landing-group` / `.landing-group__head` / `__papers` / `__title` / `__meta` styled after `Theme_Guide.md` 7.1, 8.2 and the `.group-head` pattern: 5 px neon left bar, opposite-neon right border, low-alpha blue-to-red (AS) or red-to-blue (A Level) gradient fill, 2 px divider between groups. Group titles remain solid `--title-sub`; the papers label and card numbers/hover accents use group `--neon` (blue AS, red A Level), replacing the former card parity alternation.
- `README.md`: landing paragraph updated to describe the AS / A Level split. `Agent.MD`: sections 2 and 8, task log and this EOT entry updated. `index.html`, `nav.js`, `print.css` and `Theme_Guide.md` were not changed; `.landing` remains the single shift/print target so collapse alignment and print hiding are preserved.
- Verification: `node --check assets/js/render.js` and `git diff --check` pass (CRLF notices only). Headless Edge CDP (`file://`, fresh temporary profile, 1440x900 and 390x844) confirmed 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, `.landing` first child, 2 groups with 11 AS cards (`#topic-01`..`#topic-11`) and 15 A Level cards (`#topic-12`..`#topic-25`, `#appendix-practical`), stats 26/80/87, group left bars 5 px `rgb(59,140,255)` vs `rgb(255,51,77)`, card numbers blue vs red, solid `rgb(155,184,221)` group titles, zero console warnings/errors, zero non-zero border radii, no horizontal overflow; collapsed landing/chapter left alignment 336.578125 px, card jump to `#topic-12`, print emulation `.landing` display `none`. Desktop AS, desktop A Level and mobile screenshots inspected. Not run: full `measure.ps1` budgets or HTTP pass; no performance improvement is claimed.

### T049 - 2026-12-31 - Side-by-side AS / A Level landing columns on desktop

- `assets/css/content.css`: `.landing` gains `container-type: inline-size` / `container-name: landing` and a `@media (min-width: 861px)` max-width matching `layout.css` (`min(var(--read-max), calc(100% - var(--sidebar-w)))`), which also fixed a pre-existing width mismatch between landing and chapters at 861-1200px desktop widths. `.landing-groups` defaults to one column; `@container landing (min-width: 600px)` switches it to two equal columns (`repeat(2, minmax(0, 1fr))`, `column-gap: 1.5rem`) with a centred 2 px `#262626` vertical divider (`::after`), removes the horizontal divider between groups, and forces each group's `.landing-index` to a single card column so AS and A Level rows align across the divider. AS stays on the left, A Level on the right; below 600px landing width (mobile / narrow sidebar-open desktop) the groups stack vertically with the original horizontal divider.
- `README.md`: landing description states left/right desktop layout and narrow-screen stacking. `Agent.MD`: section 2, task log and this EOT entry updated. No JS, HTML, `layout.css`, `nav.js` or `print.css` changes were needed.
- Verification: `git diff --check` passes (CRLF notices only). Headless Edge CDP (`file://`, fresh temporary profile, 1440x900, 1024x900 expanded and collapsed, 390x844) confirmed equal 366.42px columns at 1440 and 291px columns at 1024, 2px divider, single-column stack at 390px, landing/chapter alignment (204px left at 1024 collapsed), `maxCardOverflow: 0` for cards and group heads at every viewport, 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, stats 26/80/87, zero console warnings/errors, zero non-zero border radii and no horizontal overflow. Desktop and mobile screenshots inspected. Not run: full `measure.ps1` budgets or HTTP pass; no performance improvement is claimed.

### T050 - 2026-12-31 - Sidebar collapse control moved to the sidebar header

- `index.html`: `.sidebar__inner` now starts with `.sidebar__head` wrapping the `.sidebar__brand` link and `#sidebar-collapse` (aria-label "Collapse contents"); the `.sidebar__footer` wrapper was removed. IDs, classes and `aria-controls="sidebar"` are unchanged so `nav.js` continues to find and label the button.
- `assets/css/sidebar.css`: moved header padding and bottom rule to `.sidebar__head` (flex row, `align-items: flex-start`, `justify-content: space-between`); `.sidebar__brand` becomes the left flex column. Replaced the `.sidebar__footer` text-button rules with `.sidebar-collapse` styles matching the expand/mobile buttons: 38x38 square, 2px `--neon-blue` border, `var(--bg)` fill, red outer ring glow, `font-size: 0` to hide the text label visually, `::before` 10x10 rotated 45deg chevron using `currentColor` borders, red fill + contrast icon on hover, existing focus-visible outline. Mobile block now pads `.sidebar__head` for the safe area and keeps `.sidebar-collapse` hidden with the desktop expand button.
- `Agent.MD`: sections 2 and 7, task log and this EOT entry updated. `README.md`, `nav.js` and all other files untouched.
- Verification: `git diff --check` passes (CRLF notices only). Headless Edge CDP (`file://`, fresh temporary profile, 1440x900 and 390x844) confirmed the button 38x38 at `left 256.81 / top 82.39` inside a 312px sidebar (17.19px from the right edge, 18.39px from the panel top, top aligned with the brand at 82.39), 2px `rgb(59,140,255)` border, blue chevron pseudo-element, `.sidebar__footer` absent; collapse click adds `body.sidebar-collapsed`, translates the sidebar `-312px`, disables pointer events and reveals `#sidebar-expand`; expand restores `aria-expanded=true` and the label; mobile hides `#sidebar-collapse` (`display: none`) and the drawer opens with the brand head 338px wide; 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error`, zero console warnings/errors, no horizontal overflow, zero non-zero border radii. Desktop open, desktop collapsed and mobile drawer screenshots inspected. Not run: full `measure.ps1` budgets or HTTP pass; no performance improvement is claimed.

### T052 - 2026-12-31 - Search palette float-up animation and neon-blue topic crumb

- `assets/css/search.css`: `.pr-search-overlay` gained `pr-search-overlay-in` (0.24s fade) and `.pr-search-panel` gained `pr-search-float-up` (0.34s `var(--ui-ease)`, translateY(26px) + opacity 0 to rest). Both restart on every open because the overlay toggles the `hidden` attribute (`display: none -> flex` restarts CSS animations); no JS timing was added and the close remains instant. Both animations are disabled in the existing `prefers-reduced-motion` block. New `.pr-search-crumb.pr-search-crumb--topic` rule (placed after `.pr-search-crumb:not(:last-child)` to win the tie) colours the chapter crumb `var(--neon-blue-light)` (`#93c5ff`, weight 700) with a soft `text-shadow` glow.
- `assets/js/search.js`: `pathHtml()` now adds the `pr-search-crumb--topic` class to the first crumb (`crumbs[0]` is always the chapter title per the index builder). Markup, ordering, ranking and all other classes are unchanged.
- `Agent.MD`: search.css/search.js repository rows, task log and this EOT entry updated. No other file touched.
- Verification: `node --check assets/js/search.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844): mid-open panel at 17px offset / opacity 0.34 settling to 0px / 1; overlay animation `pr-search-overlay-in 0.24s running`; animation replays after a real `PR_SEARCH.close()` then `/` reopen (17.14px / 0.34 again at 40ms); `momentum` query renders 9 results, topic crumb `Dynamics` computed `rgb(147, 197, 255)` weight 700 with `rgba(147, 197, 255, 0.45) 0 0 10px` glow while plain crumbs stay `rgb(242, 245, 249)`; emulated `prefers-reduced-motion: reduce` yields `animation: none` with full opacity; counts 26 chapters / 80 subtopics / 1721 `.katex` / 0 errors, zero console warnings/errors/exceptions, no horizontal overflow on desktop or mobile; results and mobile screenshots inspected. Not run: full `measure.ps1` budgets or HTTP pass.

### T051 - 2026-12-31 - Runtime performance on weak hardware

- **Diagnosis (measured, not guessed).** On the starting tree, idle at the top burned 2.83 s of Task time in a 3 s window at 4x CPU / software GPU because any main-thread animation in the 67k-element document made Blink repaint every offscreen chapter each frame. Boot was 8.1 s wall (1.87 s Layout, 1.47 s RecalcStyle, 67 layouts). Scrolling ran at 22.5 fps with 138 frames over 50 ms. Sidebar collapse promoted and repainted all 26 shift targets (p95 416.7 ms). Opening search recalculated style for the whole document because `body:has(.sidebar.is-collapsed) .header-inner` put a `:has()` anchor on `<body>`: +0.56-0.62 s RecalcStyle per open, and the lazy index built synchronously in the click (single 700-830 ms long task at 4x).
- **Changes.** `assets/css/content.css`: `content-visibility: auto` + `contain-intrinsic-size: auto 8000px` (12000px at max-width 860px) on `.chapter`, `auto 1300px` / `2100px` on `.landing`, with `overflow: clip` and `overflow-clip-margin` 28px / 32px so glows survive paint containment. `assets/css/print.css`: force `.landing`/`.chapter` back to `content-visibility: visible` and `overflow: visible`. `assets/css/layout.css`: slide transition only on `.is-shift-animating`; desktop-only `body.sidebar-collapsed .header-inner` replaces the `body:has(...)` selector. `assets/js/nav.js`: collapse/expand marks only shift targets within 160 px of the viewport for 420 ms; anchor clicks use `PR_SCROLL.smoothScrollTo` + `settleAnchorJump` (snap <= 1.5 px, glide above, abort if the reader scrolls away); reduced motion stays instant. `assets/js/scroll.js` (new, 38th deferred script before `nav.js`): rAF-driven dynamic smooth scroll that re-measures the target every frame, disables scroll anchoring only for the flight, and yields on wheel/touch/scroll keys or outside scroll moves; needed because native smooth scroll lands 700-4,300+ px off once passed chapters settle from estimates to real heights. `assets/js/search.js`: idle prewarm of the index (<= 4 ms slices), cheaper `plainText` skip checks, segment-based `textStream`, `PR_SCROLL` jumps with small settle corrections. `index.html` adds `scroll.js`. Docs: `README.md`, `docs/performance-optimization.md` (T051 section), evidence `docs/evidence/perf-t051-{comparison,before-desktop-1440x900,after-desktop-1440x900,before-mobile-390x844,after-mobile-390x844}.json`.
- **Results (medians of 3, 4x CPU, `--disable-gpu`, `file://`).** 1440x900: boot wall 8085 -> 2871 ms (-64.5%), idle Task 2.83 -> 0.76 s (-73%), idle p95 gap 33.2 -> 16.7 ms, scroll 22.5 -> 52.7 fps, gaps > 50 ms 138 -> 7 (-95%), scroll Task 15.88 -> 3.50 s (-78%), collapse p95 416.7 -> 33.4 ms (Task 1.51 -> 0.51 s), toggle Task 0.63 -> 0.20 s, search open handler 125.5 -> 55.5 ms (Task 1.55 -> 0.44 s), anchor jump 21.0 -> 35.9 fps (Task 1.67 -> 1.25 s). 390x844: boot wall 8917 -> 2364 ms (-73.5%), idle Task 2.67 -> 0.66 s, scroll 25.1 -> 55.2 fps (gaps > 50 ms 101 -> 6), search open handler 125.9 -> 54.9 ms, jump 22.3 -> 33.1 fps. Scroll LayoutDuration rises (0.045 -> 0.349 s) because skipped chapters lay out on approach.
- **Regression and visual checks.** Both viewports, zero console entries: counts 26/80/2/26/26/1721/0 and no horizontal overflow identical; search queries/snippets/highlight marks identical; word jump mark (180px desktop / 169px mobile) identical; drawer, mobile search blur, print emulation identical; `Page.printToPDF` 153 pages before and after; collapse/expand/double-toggle and header padding (31.68 / 70.4 / 69.6 px) identical. Anchors via card, hash, sidebar and deep links settle within 0.4 px; search section jump 0.2-0.4 px; scrollspy consistent with `elementFromPoint` at 8 positions per viewport. Wheel interruption, superseding jump, double sidebar click and reduced-motion (0.1 px instant) end clean. Frozen-animation screenshots differ only by sub-pixel AA/raster shifts from paint-containment layer snapping; layout boxes identical (chapter x 497.58, width 756.84) and glow crops inspected.
- **Open.** Search-open first frame still 135-330 ms at 4x software raster (backdrop blur + T052/T053 entrance animation); anchor jumps show 2-3 first-render frames of 133-202 ms at 4x; mobile FCP median 284 -> 500 ms (inside before range 280-580 ms, not improved); `tools/perf/measure.ps1` still clicks the removed `#theme-toggle` (T045 drift) and could not run, so T051 evidence uses the Node CDP profiler; the concurrent T052/T053 search palette changes were kept intact and measured with T051.

### T054 - 2026-12-31 - Raw LaTeX text audit (diagnostic only)

- **Method.** Loaded all 26 files in `assets/js/data/topics/` into a Node VM to inspect every string field, checked `formula.tex`/`units` and every `$…$`/`$$…$$` segment against the vendored KaTeX, then ran headless Edge CDP on `file://` `index.html` (fresh temp profile, 1440x900, waited for `data-pr-boot="complete"`) and walked all visible text nodes of `#content` outside `.katex`/`.katex-mathml`/`.katex-html` for `\`, `$`, `_` or `^`. No site content, JS or CSS was changed.
- **Result.** 26 chapters / 80 subtopics / 1721 `.katex` / 0 `.katex-error` / 0 visible `$` / 0 raw TeX inside `.katex-html` -> no KaTeX parse failures or broken delimiters. Instead, **98 table cells show raw TeX literally** because their source strings in `table.rows` (and two `table.head` cells) lack `$…$` delimiters, so `renderMathInElement` never sees math in them. All 98 are in the A Level chapters `topic-12` (13), `topic-13` (7), `topic-14` (6), `topic-15` (13), `topic-16` (12), `topic-17` (9), `topic-18` (26), `topic-19` (12), across 16 subtopics / 17 table blocks. `topic-01`..`topic-11` and `appendix-practical` are clean.
- **Affected tables (file:line -> subtopic -> raw cell count).** `topic-12.js:57` t12-1 (8), `:227` t12-2 (5); `topic-13.js:47` t13-1 (3), `:254` t13-4 (4); `topic-14.js:172` t14-3 (6); `topic-15.js:90` t15-2 (7), `:221` t15-3 (6); `topic-16.js:79` t16-1 (5), `:274` t16-2 (7); `topic-17.js:86` t17-1 (9); `topic-18.js:63` t18-1 (5), `:148` t18-2 (7), `:217` t18-3 (8), `:357` t18-5 (6); `topic-19.js:72` t19-1 combo table (2), `:113` t19-1 symbol table (7), `:186` t19-2 (3).
- **Verification.** Source scan and live DOM audit agree at 98/98; screenshot of `#t12-1` inspected with literal `\theta`, `\omega`, `\mathrm{rad\,s^{-1}}` visible in the Symbol/SI unit columns while neighboring `$…$` cells typeset normally.
- **Follow-up.** Wrapping those 98 cell strings in `$…$` (or rendering math in table cells via `PR_MATH.renderTex`) would fix them; not applied here because this task was a read-only audit.

### T055 - 2026-12-31 - Wrap the 98 bare-TeX table cells in `$…$`

- **Changes.** `assets/js/data/topics/topic-12.js` (13 cells), `topic-13.js` (7), `topic-14.js` (6), `topic-15.js` (13), `topic-16.js` (12), `topic-17.js` (9), `topic-18.js` (26), `topic-19.js` (12): each of the 98 bare TeX strings inside `table.rows` is now wrapped in single `$…$` delimiters (e.g. `"\\theta"` -> `"$\\theta$"`, `"\\frac{GMm}{r^2}=\\frac{mv^2}{r}"` -> `"$\\frac{GMm}{r^2}=\\frac{mv^2}{r}$"`). Only those cell lines changed; `git diff --stat` is 98 insertions / 98 deletions across the 8 files, with `git diff --check` clean. No JS, CSS, HTML or schema changes; no cell needed splitting into text plus math, and no `table.head` cell was affected (T054's "(and two `table.head` cells)" note was inaccurate).
- **Verification.** `node --check` passes on all 8 files. Source scan over all 26 topic files: 0 remaining bare TeX outside `$…$`, 0 odd `$` counts. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844, `data-pr-boot="complete"`, zero console entries): 26 chapters / 80 subtopics / `.katex` 1721 -> 1819 (exactly +98) / 0 `.katex-error` / 0 visible `$` / 0 raw-TeX text nodes / 0 raw TeX inside `.katex-html`; `documentElement.scrollWidth - clientWidth` 0 at both viewports, no `td` scroll overflow; wide tables still scroll inside `.table-wrap` (`overflow-x: auto`) as before. Screenshots inspected: `#t12-1` desktop table now typesets `θ`, `ω`, `rad`, `rad s⁻¹`, `m s⁻¹`, `s`, `Hz`, `m`; `#t19-1` mobile table typesets `C₁ + C₂ + …` with the card scrolling horizontally as designed.

### T056 - 2026-12-31 - Chapter-switch bell transition and shorter waits

- **Changes.** `assets/js/scroll.js`: replaced the T051 ease-in ramp / flat cruise / proportional ease-out speed with a normal-distribution bell. Position follows the normal CDF from -3.5 sigma to +3.5 sigma (`erf` via Abramowitz and Stegun 7.1.26); speed therefore follows the Gaussian density, starts near zero, peaks once at the midpoint and returns near zero. Nominal flight is `clamp(180 ms, 180 ms + 0.0028 * distance, 760 ms)` (was `clamp(300 ms, 300 ms + 0.0042 * distance, 1350 ms)`). Each frame advances the fraction of the remaining distance that the bell still has to cover, so a target that moves while chapters settle is absorbed; if the target moves past the current offset (overshoot), the flight snaps directly instead of drifting back through the thin tail. Scroll anchoring is still disabled only for the flight; arrival epsilon (1 px), stall guard, reduced-motion path and interruption rules are unchanged. `assets/js/nav.js`: `endAnchorJump(target)` / `settleAnchorJump(target)` now snap any residual above 0.5 px in one instant step and then finalize; the second native `scrollTo({behavior:"smooth"})` glide, its 2-attempt loop and `whenScrollSettled` were removed. `README.md` and `docs/performance-optimization.md` describe the new curve; `docs/evidence/perf-t056-chapter-switch.json` holds the before/after medians and Gaussian fit. No CSS, HTML, content, search, print or theme files changed. `assets/css/sidebar.css` was listed in the start row but not needed.
- **Verification.** `node --check assets/js/scroll.js` and `assets/js/nav.js`, `git diff --check` pass. Headless Edge 159.0.4402.78 CDP (`file://`, `git archive HEAD` before snapshot vs HEAD plus the two changed JS files, 1440x900 + 390x844, 5 repeats, warm-up jump, zero console events): median `jumpDoneMs` 1440 top->topic-02 500.0 -> 213.5 (-57.3%), top->topic-12 1029.0 -> 487.1 (-52.7%), top->topic-24 1554.2 -> 699.8 (-55.0%), top->appendix 1502.7 -> 741.2 (-50.7%), appendix->topic-12 1149.9 -> 708.5 (-38.4%); 390: 525.0 -> 229.2 (-56.3%), 1129.0 -> 678.8 (-39.9%), 1870.7 -> 770.6 (-58.8%), 1608.1 -> 766.2 (-52.4%), 1387.5 -> 716.7 (-48.3%). After landing residual <= 0.459 px in every run, target chapter open and link active. Normalized per-frame speed vs `exp(-0.5*(3.5*(2t/T-1))^2)` on hitch-free after runs: correlation 0.9745-0.9972, mean absolute error 0.012-0.058, peak at 0.43-0.51 of flight. Functional battery 16/16 passed: sidebar chapter click, landing-card click, hashchange to `#t01-3`, mobile drawer chapter link, initial deep links `#topic-12`/`#t01-3`/`#pa-4`, wheel interruption (flight stops, `anchor-jump` cleared, `overflow-anchor` restored, later manual scroll works), rapid superseding click, reduced-motion instant landing, search section jump and matched-word jump (mark at 180.3 px), counts 26 chapters / 80 subtopics / 1819 KaTeX / 0 errors, no horizontal overflow on either viewport. Not run: full `measure.ps1` budget or HTTP pass.
- **Open / trade-offs.** Headless timings vary with layout hitches while passing unrendered chapters, so medians of 5 are reported; one mobile top->topic-12 run with a frame hitch was excluded from the Gaussian fit only. Peak speed rises as expected for a bell profile with no cruise plateau (1440 top->topic-24: 214.3 -> 704.5 px/ms). Search section/word jumps inherit the new curve but keep `settleScroll`/`settleMark` in `assets/js/search.js`. Working tree intentionally left uncommitted; no git commit was made.

### T057 - 2026-12-31 - Chapter-switch bell transition tuned down after lag feedback

- **Why.** T056's 180-760 ms uncapped Gaussian bell reached 700-1,100 px/ms at the midpoint (peak-to-average 2.8, about 3.3x the T051 peak), and a layout hitch was followed by a large catch-up jump. Feedback was "too fast making it laggy".
- **Changes.** `assets/js/scroll.js`: raw speed is still the normal-distribution bell `exp(-z^2/2)` over +/-3.5 sigma, but its crest is capped at 0.45, so position follows the normalized cumulative integral (256-sample table) and the peak-to-average speed is 1.905 instead of 2.8. Nominal flight is `clamp(260 ms, 260 ms + 0.0035 * distance, 1100 ms)` (T056: 180-760 ms; T051: 300-1350 ms). The bell advances on a clamped 64 ms frame clock so a slow frame caps the advance instead of producing one full catch-up jump; wall time can extend under hitches. Overshoot snap, dynamic re-measure, 1 px epsilon, stall guard, scroll-anchor handling, reduced motion and interruption rules are unchanged. `assets/js/search.js`: `settleScroll`/`settleMark` now snap any residual above 0.5 px in one instant step; the second native smooth glide and `whenScrollSettled` were removed (matching `nav.js` from T056). `README.md` and `docs/performance-optimization.md` updated (T056 marked superseded); `docs/evidence/perf-t057-chapter-switch-tune.json` holds T051/T056/T057 medians and frame stats. `assets/js/nav.js`, CSS, HTML, content, print and theme files unchanged since T056.
- **Verification.** `node --check assets/js/scroll.js` and `assets/js/search.js`, `git diff --check` pass. Headless Edge 159.0.4402.78 CDP (`file://`, `git archive HEAD` before, T056 working tree, T057 working tree, 1440x900 + 390x844, 5 repeats, warm-up, zero console events): T057 median `jumpDoneMs` 1440 top->topic-02 303.9, top->topic-12 628.3, top->topic-24 912.7, top->appendix 966.1, appendix->topic-12 704.4 vs T051 496.7 / 689.2 / 1153.9 / 1208.0 / 808.4 and T056 216.7 / 455.3 / 699.6 / 741.7 / 520.8; 390: 316.1 / 742.4 / 1120.4 / 1112.1 / 929.1 vs T051 504.3 / 1352.7 / 1804.1 / 1866.4 / 1555.9 and T056 229.0 / 545.6 / 765.9 / 766.3 / 709.8. Peak speed 47-52% below T056 (1440 top->topic-24 728 -> 387.6 px/ms; 390 top->appendix 1114 -> 529.3 px/ms), 1.6-1.9x T051. Movement frame p95 4.4-8.6 ms, 0-2 frames over 60 ms per jump; remaining long frames are content-visibility layout hitches also present in T051. Landing residual <= 0.494 px, target chapter open and link active in every run. Functional battery 16/16 passed: sidebar, landing card, hashchange, mobile drawer link, deep links `#topic-12`/`#t01-3`/`#pa-4`, wheel interruption, rapid superseding click, reduced-motion instant landing, search section jump and matched-word jump (mark at 180.3 px); counts 26 chapters / 80 subtopics / 1819 KaTeX / 0 errors, no horizontal overflow on either viewport. Not run: `measure.ps1` or an HTTP pass.
- **Open / trade-offs.** The 64 ms clamped clock can extend wall time under layout hitches instead of jumping ahead, which is the intended smoothness trade-off; a headless mobile drawer jump with extra hitches measured 2.6-3.9 s while the direct sidebar benchmark measured 1.1 s. Peak speed is still about 1.6-1.9x T051 because a bell has no cruise plateau; T057 is 30-46% slower than T056 but 9-45% faster than T051 in the 5-repeat runs. Working tree intentionally left uncommitted; no git commit was made.

### T058 - 2027-01-01 - Fast-jump buffer with linear deceleration and chapter-row disclosure clicks

- **Why.** Feedback after T057: add a buffer to fast jumps so they do not stop abruptly; the buffer must decelerate linearly. Feedback also: clicking a chapter in the sidebar should expand its list at any point on the row, not scroll to the chapter's first subtopic.
- **Scroll changes.** `assets/js/scroll.js`: replaced the capped Gaussian bell with a three-part speed profile normalized over area 0.73 — linear ramp-up over the first `ACCEL_END = 0.12` of the flight, constant fast cruise from 0.12 to `BUFFER_START = 0.58`, then constant deceleration over the final 0.42 of the time where speed falls linearly to exactly zero at arrival (the buffer covers about 28.8% of the distance). `travelProgress(u)` is the closed-form normalized integral; peak-to-average speed is 1.37 (T057 1.905). Nominal duration `clamp(260 ms, 260 ms + 0.0035 * distance, 1100 ms)`, clamped 64 ms frame clock, remaining-fraction stepping, overshoot snap, 1 px arrival epsilon, stall guard, scroll anchoring, interruption and reduced-motion paths are unchanged.
- **Sidebar changes.** `assets/js/nav.js`: any click inside `.nav-topic__row` (chapter link, number, title, row padding, chevron or the row container itself) now runs an exclusive accordion toggle with persistence instead of `scrollToAnchor`; no scroll, no hash change, no `setActive`. `toggleChapter()` is shared with the toggle button. Subtopics still jump; chapters without subtopics fall through to anchor behaviour. Chapter links gained `aria-controls`/`aria-expanded`, synced in `setTopicOpen` via `entry.link`. The mobile drawer stays open during a chapter-row toggle; a subtopic click still closes it and jumps.
- **Verification.** `node --check assets/js/scroll.js` and `assets/js/nav.js`, `git diff --check` pass. Deterministic Node VM simulation (fixed 60 Hz clock, `docs/evidence/perf-t058-fast-jump-buffer.json`): residual 0 px and `onDone(true)` for 1,200 / 49,482 / 186,406 / -90,000 px jumps and a +3,000 px mid-flight target shift; cruise frames within 2% of theoretical step; deceleration R² 0.985-0.999; final frame 0.86-5.45% of a cruise frame. Headless Edge 159 CDP (`file://`, fresh temp profile, 1440x900 + 390x844): 21/21 checks pass — 26 chapters / 80 subtopics / 1,819 KaTeX / 0 errors, zero console events, zero exceptions, no horizontal overflow; chapter-row clicks via real mouse and script dispatches expand/collapse exclusively with `scrollY` unchanged, no `anchor-jump` seen, persisted `pr:sidebar-open-chapter`, `aria-expanded` on link and button; subtopic click lands at -0.40 px desktop (1,041 ms) and -0.34 px mobile (939 ms) with the drawer closing immediately; far landing-card jump to `#topic-24` lands at 0.29 px with cruise 306.5 px/ms vs 278.6 px/ms theory, 6 cruise-plateau frames, deceleration fit R² 0.977 (17 frames, slope -769.7 px/ms²), final clean frames 428 / 241 / 57 px (last frame 1.2% of cruise); reduced motion lands instantly at 0.27 px.
- **Open / trade-offs.** `tools/perf/measure.ps1`, the full jump matrix (appendix, hashchange, search section/word, wheel interrupt, superseding clicks, initial deep links) and an HTTP pass were not re-run. Under layout hitches the clamped clock still stretches wall time (far headless jump 1,292 ms wall vs 903 ms nominal), and a 64 ms clock catch-up can produce one larger frame; this is inherited T057 behaviour. Working tree intentionally left uncommitted; no git commit was made.

### T059 - 2027-01-01 - Sidebar chapter title and chevron merged into one full-row touch target

- **Why.** In the sidebar the chapter link and the chevron dropdown were separate flex items with a 4px gap, and the chevron button was only 24x24 inside a ~41px tall row, leaving dead strips beside and above/below it on touch screens. Feedback: merge the chapter and dropdown touch ranges.
- **Changes.** `assets/css/sidebar.css` only. `.nav-topic__row` now uses `align-items: stretch; gap: 0`; `.nav-topic__toggle` is `flex: 0 0 var(--s5); align-self: stretch; width: var(--s5)` (no fixed 24px height), so the link and the chevron button sit edge to edge and both span the full row height. Hover styling is now row-wide: `.nav-topic__row:hover` applies the chapter link hover (border/background/white text), the chevron color and the chevron bar color, while the existing per-control `:hover` selectors remain. `nav.js` was unchanged — T058's click handler already treated any click inside `.nav-topic__row` as a single chapter toggle.
- **Verification.** `git diff --check` passes. Headless Edge 159 CDP (`file://`, fresh temp profile, 1440x900 + 390x844, 16/16 checks, `docs/evidence/perf-t059-chapter-row-hit.json`): row/link/toggle geometry on topic-01/05/09 desktop and topic-03 mobile gives gap 0px, toggle flush to row right edge and right 24px column, link flush left, both full 41.31px height, and a 50-point `elementFromPoint` grid over each row all resolves inside the row; real mouse clicks at the old chevron-column top/bottom dead zones, row right/left edges, link-button junction and row middle all toggle topic-05 with `scrollY` 0 and unchanged hash; hovering the chevron column gives link background `rgba(59, 140, 255, 0.06)`, blue left border and chevron; active chapter gradient intact; mobile drawer tap at the chevron corner toggles and keeps the drawer open; counts 26 chapters / 80 subtopics / 1,819 KaTeX / 0 errors / no overflow / zero console events and exceptions. T058 suite re-run: 21/21 pass.
- **Open / trade-offs.** No JS or HTML change; the two controls remain separate focus stops (link + toggle button) for keyboard/screen-reader semantics while sharing one pointer/touch region. Working tree intentionally left uncommitted; no git commit was made.

### T061 - 2027-01-01 - Revert T060 AS/A Level blue/red recolouring

- **Why.** User requested "Revert change" after T060's level-based colour coding; T058 and T059 stay applied.
- **Changes.** Restored `assets/js/render.js` chapter `data-neon` to `insertedCount % 2 === 0 ? "red" : "blue"`; removed the `data-level` attribute from `.nav-group` markup in `assets/js/nav.js`; removed the `neon` field and `data-neon` row attribute from `assets/js/search.js` and the red-row overrides from `assets/css/search.css`; restored `assets/css/content.css` fixed blue definitions/summary/table/print hover and `--other`/`--level-ink` removal; restored `assets/css/sidebar.css` fixed-blue label/hover/active/chevron rules (`--group-neon` variables removed); removed the level colour-coding sentence from `README.md`; reverted the related `Agent.MD` repository-map/theme/DOM notes and replaced the T060 task row with this T061 row.
- **Verification.** `node --check` on `render.js`, `nav.js`, `search.js`, `scroll.js` and `git diff --check` pass. `git diff --stat` no longer lists `assets/js/render.js`, `assets/js/search.js`, `assets/css/search.css` or `assets/css/content.css` (byte-identical to HEAD again); `sidebar.css`/`nav.js` show only T059/T058 changes. Headless Edge CDP re-runs: T058 suite 21/21, T059 suite 16/16, counts 26/80/1819/0, zero console events/exceptions, no overflow.
- **Open / trade-offs.** None. Working tree intentionally left uncommitted.

### T062 - 2027-01-01 - Lock chapter document order to the fixed manifest order

- **Why.** User request: "把章节顺序固定死" (lock the chapter order). `renderAll()` used to build the render queue as first chapter, then the deep-linked chapter, then the remainder, so opening a deep link moved that chapter to the second document position and shifted every later chapter's alternating `data-neon` accent.
- **Changes.** `assets/js/render.js`: removed `readHash()` and `chapterForAnchor()` and replaced the reordered queue construction in `renderAll()` with `queue = list.slice()`, so chapters are always emitted in the manifest order (`topic-01` ... `topic-25`, `appendix-practical`) regardless of the URL hash; deep links still position the viewport through `PR_NAV.init`/`jumpToElement` after completion. `README.md` notes that page and sidebar chapter order always comes from the fixed manifest order and deep links never reorder chapters. `Agent.MD` section 2 render.js row, section 5 queue bullet and section 10 checklist item 4 updated; `docs/performance-optimization.md` T051 self-review insertion-order paragraph annotated as superseded by T062.
- **Verification.** `node --check assets/js/render.js` and `git diff --check` pass. Headless Edge CDP (`file://`, fresh temp profile, 1440x900 + 390x844, `docs/evidence/t062-fixed-chapter-order.json`): 11/11 fixed-tree cases pass (desktop no hash, `#topic-12`, `#topic-24`, `#t12-2`, `#pa-4`, `#appendix-practical`; mobile no hash, `#topic-24`, `#t01-1`, `#pa-4`; desktop hashchange to `#topic-12`). DOM chapter ids, landing cards and sidebar links all equal `PR_MANIFEST.order`; `data-neon` is red/blue alternating by fixed chapter position on every run; initial deep-link residuals -0.431 to 0.491 px with the target chapter open, active link correct and hash preserved; hashchange jump landed at 0.116 px without reordering; counts 26 chapters / 80 subtopics / 1819 KaTeX / 0 errors, zero console events, zero exceptions, no overflow on either viewport. Pre-fix HEAD control (same script, `#topic-24`) produced `topic-01, topic-24, topic-02, topic-03` and fails the order check by design; the first four `data-neon` values were red/blue/red/blue at reordered positions. Known limit: deep-linked chapters now render in syllabus position, so first paint still shows the landing and topic-01.. in order while the target chapter is built in its chunk; the initial jump runs after completion as before (not re-timed).
- **Open / trade-offs.** None. Working tree intentionally left uncommitted; no git commit was made.

### T063 - 2027-01-01 - Sidebar chapter box merged with chevron column and arrow removed

- **Why.** User screenshot of the active sidebar chapter row: the bordered chapter box ended before a separate `>` chevron column. Feedback: merge the arrow and the left box into one complete box and delete the arrow.
- **Changes.** `assets/js/nav.js`: `buildTopicItem()` no longer renders the `.nav-topic__toggle` button or `.nav-topic__chevron` span; `topicIndex` entries drop the toggle/showLabel/hideLabel fields; `setTopicOpen()` syncs `aria-expanded` directly on the chapter link; the now-dead `[data-toggle]` click branch is removed. Chapter rows remain click-to-toggle through the existing `.nav-topic__row` handler (T058) and links keep `aria-controls`/`aria-expanded`. `assets/css/sidebar.css`: deleted the toggle and chevron rules (plus their focus-visible and reduced-motion selectors); `.nav-topic-link` is now the only flex child of the row and fills its full width, so the border, left neon bar, hover and active gradient form one complete box from the sidebar's left edge to its right edge with no arrow.
- **Verification.** `node --check assets/js/nav.js` and `git diff --check` pass. Headless Edge (`file://`, 1440x900, `docs/evidence/t063-sidebar-merged-box.png`): rendered DOM contains zero `.nav-topic__toggle` and zero `.nav-topic__chevron` nodes; active `topic-01` link keeps `aria-expanded="true"` and renders as a single full-width bordered box; screenshot inspected showing the full-width box with no chevron. Not run: T058/T059 interaction suites or mobile recheck.
- **Open / trade-offs.** The row is now one focus stop (the chapter link) instead of link + toggle button; keyboard Enter on the focused link still toggles through the row click handler. Working tree intentionally left uncommitted; no git commit was made.
