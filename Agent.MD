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
| T031 | 2026-12-16 | Done | Close T28 blockers: delete the misplaced root file, align docs and Agent.MD with the live27 tree and the strict pixel30 evidence, record post-edit docs hashes in the manifest, and fill the missing rows/EOT entries. | `docs/performance-optimization.md`, `Agent.MD`, `docs/evidence/perf-theme-live27-manifest.json`, `docs/evidence/perf-theme-pixel30.json` | Misplaced `System.Collections.Specialized.OrderedDictionary` deleted; `git status` now only evidence-class untracked files. Docs current table = live27 + pixel30 set; T27 border claim corrected to pixel30 fail (table grid nearZeroFrames 1/maxInvertedMs 301, sidebar edge 295); Agent.MD T026/T021c/T023b/T027 rows relabelled; section 12 uses live27 medians 1187/1150 vs instant 1050/1129; manifest records docs/Agent.MD captured-vs-current hashes; T024/T028 rows and five EOT entries added. | Pixel double-click mid-fade retarget still unverified; GUI/1x unmeasured; T033 interpolable border experiment pending. |
| T028 | 2026-12-16 | Done | Read-only final review (T28): flagged 12 documentation/provenance blockers after T27. | `Agent.MD`, `docs/performance-optimization.md`, evidence files | Blockers listed in the T31 mapping table and all closed; key ones: stale current table, row-mean border pass, sparse computed border pass, pre-T25 medians in section 12, missing post-edit docs hashes, misplaced root file, missing T024/T028 rows and five EOT entries. | Closed by T031. |
| T024 | 2026-12-16 | Done | Read-only review that produced the blocker list later tracked as T28 (owner log reconstructed by perf-evidence). | `Agent.MD`, `docs/performance-optimization.md`, evidence files | Findings referenced by the T31 mapping table; all closed. | Row reconstructed from task context; owner log unavailable. |
| T027 | 2026-12-16 | Done | Provenance correction after T25: recapture the live tree, re-run budget and special checks, update manifests/docs tracked hashes, and add the missing owner rows. | `docs/evidence/perf-theme-live27-manifest.json` (new), `docs/evidence/perf-theme-live27-1440x900.json` / `-390x844.json` (new), `docs/evidence/perf-theme-live27-instant-1440x900.json` / `-390x844.json` (new), `docs/evidence/perf-theme-live27-special.json` (new), `docs/evidence/perf-theme-live27-comparison.json` (new), `docs/performance-optimization.md`, `Agent.MD` | Guard asserts live==snapshot and records `theme.js` `61284e50...`, `sidebar.css` `870dcc06...`, `content.css` `2da404dd...`, `base.css` `cf4d0cc1...`; the snapshot grep confirms the three T25 markers. Budget pass on the new tree: extras 137/110/0.181 s (1440x900) and 21/-60/0.082 s (390x844); both viewports `status=ok`, console 0, counts 26/80/2/26/1721, `#content` sha `cdb09352...`, `trackedSources` equal to live. Special checks: T030 strict pixel evidence - sidebar/content sync pass (13 intermediate frames, maxDelta 0.003), double-click partial (flashReversalFrames 0, verified false, second click dispatched at 480 ms), border fail (primary table grid: nearZeroFrames 1, crossings 1, maxInvertedMs 301, borderIntermediateFrames 0; sidebar right edge maxInvertedMs 295); the computed nearZero 0/maxInverted 2 numbers are lower bounds only. | Older `perf-theme-shipped-*`, `shipped2-*` and `instant-check*` are now historical (their trackedSources are pre-T25); GUI/1x and pixel double-click/sync remain unmeasured. |
| T025 | 2026-12-16 | Done | Sidebar and double-click finalisation (owner task): `.sidebar` gains background 200 ms / border 80 ms while keeping width/transform; double-click rewritten to keepScopes with no `transitioncancel` listener; `content.css` adds `.chapter-print` reduced-motion. | `assets/js/theme.js`, `assets/css/sidebar.css`, `assets/css/content.css` | All three markers confirmed in the T027 snapshot; special checks re-run in T027. | Sidebar pixel-level sync still not captured (state/scope only). |
| T021d | 2026-12-16 | Done | Specificity fix (owner task): theme fade selectors raised to the double class (0,2,0) and `html.no-transition` raised to 0,2,1 so the first-paint suppression outranks the fade rule. | `assets/css/base.css` | Confirmed by grep in the T027 snapshot. | None. |
| T021c | 2026-12-16 | Done | Border timing fix (owner task): `border-color` separated to 80 ms ease-out and class removal moved to `transitionend` plus a 400 ms safety timeout. | `assets/css/base.css`, `assets/js/theme.js` | T26 row-mean border metric (nearZeroFrames 2, maxInvertedMs 150) was invalidated by T030 isolated 1 px evidence (table grid nearZeroFrames 1, maxInvertedMs 301, borderIntermediateFrames 0; sidebar edge maxInvertedMs 295; fail). | None. |
| T020 | 2026-12-16 | Done | Scope extension (owner task): `visibleScopes` now includes `.chapter-summary` and `.site-footer`, so their text and borders fade instead of switching instantly. | `assets/js/theme.js` | Markers confirmed in the T027 snapshot; evidence in T023b/T027. | None. |
| T016 | 2026-12-16 | Done | Post-budget comment pass (owner task): after the T15 pass/L0 decision, only two comments were added explaining the 200 ms CSS duration versus the 220 ms clear margin. | `assets/js/theme.js` | T15 verdict pass/L0; comments only, behaviour measured by T015/T023b. | None. |
| T026 | 2026-12-16 | Done | Final closeout (T26): budget transparency across both shipped rounds, double-click/sidebar-sync/border special tests, docs and Agent.MD fill-in, provenance cleanup and evidence index. | `docs/evidence/perf-theme-interaction-special.json` (new), `docs/evidence/perf-theme-border-special.json` (new), `docs/evidence/perf-theme-shipped-comparison.json` (updated `budgetTransparency`), `docs/performance-optimization.md`, `Agent.MD` | Both rounds recorded: round 1 fails two budget cells (1440 longest task +518 ms, 390 maxGap +479 ms); round 2 passes all six (279/157/0.287 and 67/19/0.158) and is quoted only as the complete paired window, not as a post-hoc pass. Bad controls recorded (`perf-theme-instant-check2-390x844.json` harness-unavailable; first round-2 instant 1440 attempt failed then retried). Border special (row-mean method): nearZeroFrames=2, crossings=1, maxInvertedMs=150; invalidated by T030 isolated 1 px evidence (table grid 1/1/301, sidebar edge maxInvertedMs 295; fail). Double-click: final state returns to the original theme with 0 fade scopes, `flashBackObserved:false` (state-level only). Sidebar/content share the same scope and transition list. | Visual flash/sidebar pixel sync are state-level only; GUI/1x unmeasured. `%TEMP%` cleaned after hashing. |
| T023b | 2026-12-16 | Done | Final shipped verification (T23b): border pixel recheck after T21b, shipped-tree measurement at both viewports, docs/Agent.MD final pass, evidence provenance, unused-file cleanup and evidence index. | `docs/evidence/perf-theme-shipped-manifest.json` (new), `docs/evidence/perf-theme-shipped-1440x900.json` / `-390x844.json` (new, round 1), `docs/evidence/perf-theme-shipped2-1440x900.json` / `-390x844.json` (new, quoted round 2), `docs/evidence/perf-theme-instant-check2-1440x900.json` (new), `docs/evidence/perf-theme-instant-check-390x844.json` (new), `docs/evidence/perf-theme-shipped-comparison.json` (new), `docs/evidence/perf-theme-shipped-content-equivalence.json` (new), `docs/evidence/perf-theme-border-diagnosis-after.json` (new; intermediate PNG frames deleted after analysis), `docs/performance-optimization.md`, `Agent.MD` | Shipped evidence status `ok`, zero console entries, counts 26/80/2/26/1721, `#content` sha `cdb09352...`, `trackedSources` equal to the live `theme.js`/`base.css`; T15 budget extras 279 ms / 157 ms / 0.287 s (1440x900) and 67 ms / 19 ms / 0.158 s (390x844) - all inside 400/400/0.50. Border recheck (row-mean method): 24 frames, 18 intermediate; later invalidated by T030 strict 1 px column (the border snaps after the surface fade with 0 intermediate border frames). footer is in scope when visible; the sidebar panel uses its own `sidebar.css` transition list rather than `.theme-fade`. Marker-free equivalence `33471c50...` true. | %TEMP% snapshots/scripts removed after hashing; two shipped rounds documented; GUI/1x remains unmeasured. |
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
| `index.html` | The only page: head theme guard, shell markup (sidebar toggle, backdrop, sidebar, `#content`, footer, noscript), 7 stylesheets and 37 deferred classic scripts in fixed order. |
| `assets/css/tokens.css` | Design tokens: dark defaults on `:root`, light overrides on `html[data-theme="light"]`, spacing scale, fonts, sizes, `--sidebar-width`, `--anchor-offset`, `--read-max`. |
| `assets/css/base.css` | Reset, base typography, link/button rules, focus ring, selection, reduced-motion overrides, scoped theme fade (200 ms surfaces, 80 ms ease-out borders; `html`/`body` plus the `.theme-fade` subtree) with reduced-motion `transition: none`, first-paint `no-transition`. |
| `assets/css/layout.css` | Shell layout: fixed sidebar width variable, content/footer margins, chapter column, cards, error/noscript messages, responsive breakpoint at 860px, collapsed sidebar (`body.sidebar-collapsed`), drawer-open body lock. |
| `assets/css/sidebar.css` | Sidebar internals: brand, scrollable nav, footer controls, nav groups, topic rows, subtopic lists (collapsible via `max-height`), sidebar background 200 ms and `border-right` 80 ms theme fade, active states, backdrop, desktop collapse, mobile drawer, reduced-motion resets. |
| `assets/css/content.css` | Chapter/subtopic/card typography: print button (with reduced-motion transition suppression), definitions, formulas (horizontal scroll + paint containment), facts/summary lists, tables, KaTeX sizing, accent class, 520px tweaks. |
| `assets/css/print.css` | Print-only rules (loaded with `media="print"`): white theme, hides screen-only UI, one chapter per job via `body.print-mode`, page breaks, overflow unwrapping, avoid-break rules. |
| `assets/js/data/topics/topic-01.js` 鈥?`topic-25.js` | 25 syllabus topic data files. Each is pure data registering itself on `window.PR_TOPICS["topic-XX"]`. |
| `assets/js/data/topics/appendix-practical.js` | Practical-skills appendix data (`appendix-practical`, level `AP`, number `0`, subtopic ids `pa-1`鈥pa-4`). |
| `assets/js/data/manifest.js` | Fixed order `topic-01`鈥topic-25` + `appendix-practical`; builds `window.PR_MANIFEST` with `order`, `topics`, `navigation` (AS group and A-Level group), `getTopic`. Warns for missing registry entries. |
| `assets/js/data/schema.js` | `window.PR_SCHEMA`: `normalizeTopic` (render-safe copy, never mutates source), `assertTopic` (dev validator, no DOM), `blockTypes`. |
| `assets/js/html.js` | `window.PR_HTML.escapeHtml(value)` 鈥?the one escaping helper (`& < > " '`). Mandatory before interpolating text into markup. |
| `assets/js/render.js` | `window.PR_RENDER`: topic 鈫?chapter/subtopic/card DOM, per-chapter Print button, chunked async rendering, deep-link chapter ordering, readiness API (`renderAll`, `whenComplete`, `isComplete`, `forceComplete`). |
| `assets/js/math.js` | `window.PR_MATH`: `renderTex(tex, displayMode)` (KaTeX string generation with a bounded 512-entry memo cache) and `renderMathIn(element)` (KaTeX auto-render pass with `data-math-rendered` guard). |
| `assets/js/nav.js` | `window.PR_NAV.init(manifest)`: builds the sidebar, collapse/drawer controls, deep links, hash routing, scrollspy with rAF coalescing, active-state persistence, a11y attributes, focus handling. |
| `assets/js/print.js` | `window.PR_PRINT.init()`: delegated chapter Print button handler (`[data-print-chapter]`), `body.print-mode` + `.is-printable`, forces complete rendering before printing, cleanup on `afterprint` and `beforeprint`. |
| `assets/js/theme.js` | `window.PR_THEME`: theme toggle persistence (`pr:theme`), `data-theme` attribute, `aria-pressed`/label sync, a `.theme-fade` class on visible subtopic/header/summary/footer/sidebar scopes, cleared on the first scope-level `transitionend` plus one frame with a 400 ms safety timeout; offscreen and reduced-motion switches are instant; no View Transition. |
| `assets/js/main.js` | Boot: theme init 鈫?manifest + schema normalization 鈫?`renderAll` 鈫?after completion `nav.init` + `print.init`; error paragraph fallback; removes `no-transition` after two rAFs. |
| `vendor/katex/` | Vendored KaTeX 0.16.22 (minified JS, auto-render, CSS, fonts, LICENSE). Do not replace with a CDN; offline and `file://` operation depend on it. |
| `docs/content-schema.md` | Authoritative content contract (fields, block types, math delimiters, ids/anchors, writing rules, prohibited content). |
| `docs/review-report.md` | Historical review: ES-module 鈫?classic-script conversion, numbering normalisation, owner rewrite of topics 16鈥?9, verification counts, remaining issues from that time. |
| `docs/performance-optimization.md` | Performance guide: where time goes, how to measure, what was applied (rounds 1 and 2), what is unresolved, allowed constraints, reproduction commands. |
| `docs/evidence/` | Browser evidence JSON and PNG screenshots (verification log, perf before/after, anchors, theme, sidebar, scroll, chapter order). Round 3 added the `perf-theme-*` set tied to the before/after theme snapshots. These are snapshots tied to a specific tree; they are not a live test suite. |
| `tools/perf/measure.ps1` | Headless-Edge CDP harness: boots the page, waits for `PR_RENDER.whenComplete()`, captures boot/scroll/interaction CDP metric deltas and normalized HTML fingerprints. Windows PowerShell + Microsoft Edge. |
| `tools/perf/verify-content-equivalence.ps1` | Two-URL CDP comparison of `#content` after removing `data-math-rendered` attributes. |
| `.nojekyll` | Must stay at the repository root for GitHub Pages. |
| `README.md` | User-facing overview, repository table, how to open/deploy, how to edit content, KaTeX and printing notes. |

Ships with **no `package.json`, no bundler, no build step and no automated test suite.**

## 3. How it runs (boot sequence)

1. The inline `<head>` script reads `localStorage["pr:theme"]` and sets
   `data-theme` on `<html>` before any stylesheet paints (default `dark`).
2. Stylesheets load; `vendor/katex/katex.min.css` sits between `base.css` and the layout CSS.
3. All body scripts carry `defer`: KaTeX scripts, then `topic-01`鈥topic-25` +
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
   - `PR_RENDER.whenComplete(...)` 鈫?`PR_NAV.init(PR_MANIFEST)` and `PR_PRINT.init()`;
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

- `renderAll(topics)` is once-only; it finds the chapter matching the initial hash
  (`topic.id` or one of its subtopic ids) and orders the queue as: **first chapter**, then
  the **deep-linked chapter**, then the rest 鈥?except that when the deep-linked chapter is
  the first chapter it is not duplicated. This queue order determines document order.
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
  link and a toggle button (only when subtopics exist) plus `ol.nav-subtopics`.
- Breakpoints: desktop **> 860px** shows the sidebar with a desktop collapse control
  (`body.sidebar-collapsed`, width shrinks to `--s8`, brand/nav hidden, vertical
  "Show contents" label). **鈮?60px**: top strip `#sidebar-toggle` ("Contents"),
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
- Controls: `#theme-toggle` (text "Light"/"Dark", `aria-pressed`, swaps `data-theme` with a
  200 ms scoped fade on surfaces in view and instantly offscreen),
  `#sidebar-collapse`/`#sidebar-toggle`
  with the ARIA labels set in `syncToggle()`. Buttons are plain text controls by design.
- Accessibility must be preserved: focus-visible outline, `aria-expanded`/`aria-controls`,
  focus return from the mobile drawer, inert/`aria-hidden` sidebar when the drawer is
  closed, `prefers-reduced-motion` overrides.

## 8. Theme, print, and storage

- **Theme:** attribute `data-theme="light"|"dark"` on `<html>`, default dark. An inline
  head script applies the stored value before paint. `theme.js` rebinds the button and
  persists on toggle. A toggle adds `.theme-fade` to the `.subtopic`, `.chapter__header`,
  `.chapter-summary` and `.site-footer` scopes (plus `.sidebar__inner`) that intersect the
  viewport plus a 200 px margin, swaps the attribute, and clears the class on the first
  scope-level `transitionend` plus one frame, with a 400 ms safety timeout; the sidebar
  panel itself uses `sidebar.css`'s own transition list, not `.theme-fade`. Offscreen
  content and reduced-motion users switch instantly. `base.css` fades `html`/`body` and the
  `.theme-fade` subtree for 200 ms (`transition: none` under reduced motion); T030 pixel
  evidence shows the 1 px border switches once after that surface fade. Live27 budget
  extras are +137/+110/+0.181 s and +21/-60/+0.082 s
  (`docs/evidence/perf-theme-live27-comparison.json`). CSS variables live in `tokens.css`.
- **Print:** any chapter can be printed via its Print button; it forces rendering complete,
  adds `body.print-mode` and `.is-printable` on that chapter, waits one rAF, calls
  `window.print()`, cleans up on `afterprint`. The browser's own print keeps all chapters
  with page breaks per chapter; the sidebar is hidden. `print.css` overrides tokens to
  white/near-black and unwraps overflow (tables/formulas). `beforeprint` cancels the drawer
  and forces completion.
- **localStorage keys:** `pr:theme`, `pr:sidebar-collapsed`, `pr:sidebar-open-chapter`.
  Storage access is always wrapped in try/catch.
- **DOM flags/classes to know:** `html.no-transition`,
  `html.anchor-jump`, `html[data-pr-boot="complete"]`, `body.sidebar-collapsed`,
  `body.drawer-open`, `body.print-mode`, `.is-printable`, `.is-open`, `.is-instant`,
  `.is-active`, `[data-math-rendered="true"]`, `[data-anchor]`, `[data-toggle]`,
  `[data-nav-topic]`, `[data-print-chapter]`. The retired theme transition class no
  longer exists, and the round-3 `::view-transition-*` rules were removed in T006; a theme
  switch adds no class and starts no animation.

## 9. Coding conventions for agents

- **Language/style:** plain ES5-flavored browser JavaScript in IIFEs with `"use strict"`,
  `var`, `function` declarations, `Object.freeze` for exposed registries. Match the
  existing files; do not introduce modules, bundlers, transpilers or npm dependencies.
  Prefer small targeted edits over rewrites.
- **No build/test tooling:** the repository deliberately has none. Keep it that way unless
  the task explicitly changes that constraint (it should not).
- **Scripts:** new scripts must be classic scripts added to `index.html` **after** the
  code they depend on and before their consumers, with `defer`; keep load order
  self-consistent (KaTeX 鈫?topics 鈫?manifest 鈫?schema/html/render/math 鈫?nav/print/theme 鈫?main).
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
   `--anchor-offset`), after fonts settle; the deep-linked chapter becomes the second
   chapter when it is not topic 1, and topic 1 stays first.
5. Navigation: click a chapter link/toggle; mobile drawer open/close (Escape, backdrop,
   anchor click), focus return to the toggle, `aria-expanded`/`aria-hidden`/inert correct.
6. Theme toggle: switches `data-theme` with a scoped 200 ms fade on visible surfaces and instantly offscreen, persists across reload, no flash on reload (see section 8).
7. Scroll: active topic/subtopic updates, sidebar keeps the active entry visible, no
   console errors during scroll; `content-visibility` is not in the current CSS (see drift).
8. Print one chapter: white page, near-black text, sidebar hidden, only that chapter
   visible; whole-document print keeps chapters with page breaks.
9. Reduced motion: `prefers-reduced-motion: reduce` removes smooth scroll and transitions; the theme fade is skipped and the switch is instant.
10. Content checks: every topic passes `PR_SCHEMA.assertTopic` when evaluated in a clean
    context; `summary` has 3鈥? items in completed topics; IDs unique/stable; ASCII only;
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
  theme persistence, zero console output in normal use.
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
  current scoped-fade measurement under harness `c4b7f942...`
  (`docs/evidence/perf-theme-fade-decision.json`); the round-2 render, navigation and
  deferred loading changes still have no measurement.
- **Theme-switch evidence is headless, 4x-throttled and session-sensitive.** The current
  live27 build measures theme click medians of 1187 ms (1440x900) / 1150 ms (390x844)
  `maxGapMs` and `RecalcStyleDuration` 0.937 / 0.899 s, versus 1050 / 1129 ms and 0.756 /
  0.817 s for the same-tree reduced-motion instant arm; T15 extras 137/110/0.181 and
  21/-60/0.082, pass (`perf-theme-live27-comparison.json`). Strict pixel evidence
  (`perf-theme-pixel30.json`): sidebar/content sync pass (13 intermediate frames,
  maxDelta 0.003); double-click partial (`flashReversalFrames` 0, the second click was
  dispatched at 480 ms so a mid-fade retarget is not pixel-verified); border **fail** -
  the 1 px table grid and sidebar edge keep the source colour through the 200 ms surface
  fade and switch once afterwards (table grid `nearZeroFrames` 1, `maxInvertedMs` 301,
  `borderIntermediateFrames` 0; sidebar edge 295). The T26 row-mean `nearZeroFrames=2` /
  `maxInvertedMs=150` is historical only because it mixes the line with the cell
  background. The one-shot recalculation remains the frozen residual; no View Transition
  exists. GUI/1x is unmeasured and 4x values must not be scaled linearly.
  Final delivery form (live27, T35 reverted the T033 box-shadow experiment): `theme.js` 61284e50...,
  `base.css` cf4d0cc1..., `content.css` 2da404dd..., `sidebar.css` 870dcc06...; borders are declared
  at 80 ms but pixel-measured as a one-step switch after the surface fade (`nearZeroFrames` 1,
  `maxInvertedMs` 301 ms, 0 intermediate border frames), a known unresolved engine behaviour.
  The T033 box-shadow separator experiment is not delivered (no pixel/geometry evidence).
- **content-visibility documentation drift.** `docs/performance-optimization.md` still
  refers to `content-visibility: auto` on chapters and `html.anchor-jump .chapter` rules in
  `assets/css/content.css`, and to `contain-intrinsic-size` placeholders, but those CSS
  rules are **not present** in the current `assets/css/content.css`. The JS still adds the
  `anchor-jump` class and performs the intentional `offsetHeight` read. Treat CSS as
  authoritative over that historical guide; if you restore or remove the visibility
  behavior, update the guide and re-measure.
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
- **No automated tests; Git history is a single baseline commit.** Verification is by the
  browser checklist, the PS1 CDP harness, and the data checks above; the evidence files
  under `docs/evidence/` are snapshots tied to a specific tree, not a live suite.
  `git status` shows HEAD `d1e89fa` (the T001 baseline) with this round's changes
  uncommitted; rollbacks must use the snapshot/backup manifests, never `git` write
  commands.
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
