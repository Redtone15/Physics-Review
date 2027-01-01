# Performance optimization

This guide explains how to locate rendering and interaction costs, choose an appropriate fix, and reproduce the measurements for this static reference site. It separates code inspection from measured evidence: a suspicious line is not proof of a bottleneck, and an optimization is not complete until the same workload has been measured again.

## 1 Where the time goes

### 1.1 Main-thread blocking and the startup waterfall

- **Symptom:** the shell appears before the reference is usable, the first scroll is delayed, or input does not respond while the document is being built.
- **Metrics:** Long Tasks and their self time; FCP, DOMContentLoaded and load; `ScriptDuration`, `TaskDuration`, `LayoutDuration` and `RecalcStyleDuration`; script evaluation order in a reload trace.
- **Repository evidence:** KaTeX, the topic data and the view scripts are deferred classic scripts in `index.html:66-105`: they download in parallel while the document is parsed, then execute in document order. Startup fills the sidebar markup from the manifest and normalizes every topic before rendering (`assets/js/main.js:25-38`). `renderAll()` (`assets/js/render.js:394-420`) inserts the first chapter shell and its first subtopic synchronously and queues the rest as one unit of work per subtopic. Remaining work is appended with `insertAdjacentHTML()` by `openChapter()` (`assets/js/render.js:244-265`), `appendSubtopic()` (`assets/js/render.js:267-273`) and `closeChapter()` (`assets/js/render.js:275-280`). `runChunks()` (`assets/js/render.js:335-354`) stops after the 8 ms budget (`CHUNK_BUDGET_MS` at `assets/js/render.js:203`) and reschedules through `scheduler.postTask`, `requestIdleCallback` or `setTimeout` (`assets/js/render.js:356-378`). Startup is therefore split across tasks, but the first task still parses and lays out the opening chapter shell plus its first subtopic synchronously.

### 1.2 Long tasks and KaTeX rendering

- **Symptom:** one long main-thread block dominates startup; scrolling or clicking immediately after navigation feels unresponsive.
- **Metrics:** Long Task duration and attribution; JavaScript self time under `katex.renderToString`, `renderMathInElement`, `renderFormula` and `renderMathIn`; KaTeX node count; heap growth after rendering.
- **Repository evidence:** every formula can call synchronous KaTeX string generation in `assets/js/render.js:38-57`, but repeated short sources are served from a bounded memo cache: `renderTex()` checks `texCache` first (`assets/js/math.js:32-59`, key built by `texCacheKey()` at `assets/js/math.js:26-30`, cap `TEX_CACHE_LIMIT` 512 at `assets/js/math.js:23`). Inline math is typeset per emitted unit rather than per chapter: the header in `openChapter()` (`assets/js/render.js:244-265`), each subtopic in `appendSubtopic()` (`assets/js/render.js:267-273`) and each non-empty summary in `closeChapter()` (`assets/js/render.js:275-280`), all through `renderMathIn()` (`assets/js/math.js:61-78`). Rendering completion, not the boot script, gates navigation and print initialization through `whenComplete()` (`assets/js/main.js:43-55`). The baseline long-task distribution is recorded under `boot.<viewport>.longtasks` in `docs/evidence/perf-baseline.json`; use the trace to attribute the block rather than assuming all of it is KaTeX.

### 1.3 Frequent re-rendering and redundant DOM writes

- **Symptom:** style recalculation follows scrolling even when the active chapter does not change; navigation links repeatedly receive the same classes and attributes.
- **Metrics:** `RecalcStyleCount` and `LayoutCount` deltas during a fixed scroll; mutation records; rendering self time under `setActive`, `setTopicOpen` and class/attribute setters.
- **Repository evidence:** `setActive()` (`assets/js/nav.js:451-507`) writes only the entries whose state actually changed. It reads the current ids from memoized anchor state (`anchorStateById`, `anchorState()`, `assets/js/nav.js:435-450`) and returns before touching the DOM when neither the topic nor the subtopic moved (`assets/js/nav.js:463-464`). The links it does touch come from one-time indexes (`indexLinks()`, `assets/js/nav.js:202-211`), so no per-frame query over the whole link set remains. `setTopicOpen()` (`assets/js/nav.js:315-348`) resolves its row, list, toggle and precomputed ARIA labels from `topicIndex` (`assets/js/nav.js:218-231`) instead of rescanning the navigation subtree. Attribute and text writes remain guarded by `setAttributeIfChanged()` (`assets/js/nav.js:258-260`) and `setTextIfChanged()` (`assets/js/nav.js:262-264`). Compare `scroll.<viewport>.delta` and `interaction.<viewport>` before and after a change.

### 1.4 Layout thrashing and forced synchronous layout

- **Symptom:** a scroll update or anchor jump alternates geometry reads with DOM writes, producing forced reflow warnings and layout spikes.
- **Metrics:** Recalculate Style, Layout and Forced Reflow entries; `LayoutCount`/`RecalcStyleCount` deltas; call stacks connecting `getBoundingClientRect`, `offsetHeight` and class changes.
- **Repository evidence:** `beginAnchorJump()` (`assets/js/nav.js:603-610`) adds the `anchor-jump` class and deliberately reads `offsetHeight` once. The current `assets/css/content.css` has no `content-visibility` rule, so the class has no CSS consumer; the read is kept as a correctness barrier. Sidebar geometry is read in `ensureActiveVisible()` (`assets/js/nav.js:420-436`), section positions are queried during scroll by `findCurrentSection()` (`assets/js/nav.js:508-523`), and anchor realignment reads again in `realignToAnchor()` (`assets/js/nav.js:632-640`). Initial deep links have another layout-and-realign path in `jumpToElement()` (`assets/js/nav.js:770-784`). Some reads are intentional correctness barriers; optimize only after tracing their cost.
- **Read/write ordering:** `setActive()` now reads sidebar geometry before it writes the active classes when the open chapter does not change, and reads after the write when expansion has moved the links (`assets/js/nav.js:467-506`). The former per-call `sidebar.querySelector()` and the `void list.offsetHeight` reflow inside `setTopicOpen()` are gone; an instant-open hook class replaces the reflow (`markInstant()`, `scheduleInstantClear()`, `assets/js/nav.js:274-294`; `assets/css/sidebar.css:280-282`).

### 1.5 Layout-affecting animation

- **Symptom:** collapsing the sidebar or expanding a chapter continuously changes document geometry and triggers layout/paint for the duration of the transition.
- **Metrics:** animation frames containing Layout or Paint; frame time; layout delta during theme/sidebar/expand interactions; CPU time under transition handlers.
- **Repository evidence:** content and footer animate `margin-left` and `width`, and the sidebar animates `width` plus `transform`. Subtopic lists animate `max-height` and `opacity`. Those dimensions can affect layout, unlike `transform` and opacity. Reduced-motion rules remove transitions but do not make the normal path cheaper. A scroll-driven chapter switch now suppresses the list transition instead of animating it. Theme switches no longer take this path: they are direct colour swaps with no layout-affecting transition (T041).

### 1.6 Paint and compositing

- **Symptom:** large repaint regions, expensive color/filter transitions, or excessive layers appear even without a long JavaScript task.
- **Metrics:** Paint duration and area; Layers panel changes; raster activity; Rendering panel paint flashing and layer borders.
- **Repository evidence:** the round-2 per-element theme transitions, the round-3 View Transition cross-fade and the T014/T021b/T036 scoped fade are historical. T041 (2026-12-17) removed every theme-reactive colour, background and border transition, so `data-theme` swaps colours directly with no fade or animation. The sampled 1 px rules remain pseudo-elements painted with `background-color` for their visual role: table grid lines, formula-unit rules, the table-wrap and definition frames and `content-pending` rules in `assets/css/content.css`; chapter separators, content-card frames and the footer rule in `assets/css/layout.css`; and the sidebar right edge, brand rule, nav-topic chevron and mobile toggle rule in `assets/css/sidebar.css`. The real borders keep their widths but are transparent; `print.css` restores real table borders and hides the pseudo lines. The earlier T030/T036 fade evidence is historical. Link hover uses a filter in `assets/css/base.css`, and sidebar brand hover has another filter. `assets/css/content.css` has no offscreen rendering or anchor-jump rule; the independent overflow regions keep paint containment. These are inspection candidates, not proof of a paint problem.

### 1.7 Memory and lifecycle

- **Symptom:** heap use rises after repeated navigation, printing or reinitialization; detached nodes or duplicate listeners remain after the owning view is gone.
- **Metrics:** `JSHeapUsedSize`, DOM node and listener counters; heap snapshot dominators; allocation timelines; detached DOM nodes; listener counts before and after repeated actions.
- **Repository evidence:** boot builds the complete rendered tree through `renderAll()` and its per-unit builders (`assets/js/render.js:394-420`, `assets/js/render.js:244-280`), so DOM and KaTeX allocations are inherently substantial. Navigation keeps section, link and topic indexes, anchor-state memo entries and closures for the page lifetime in `assets/js/nav.js:202-236`. The round-2 TeX memo cache is bounded (`TEX_CACHE_LIMIT` 512 at `assets/js/math.js:23`; cleared when full at `assets/js/math.js:48`) and never caches the failed-render fallback, so it cannot grow without limit. Print initialization is guarded against duplicate binding by the `initialized` flag in `assets/js/print.js:57-59`, and each print job owns its `afterprint` cleanup in `assets/js/print.js:32-39`. A long-lived single page does not need teardown on every scroll, but any future remount, observer or cached rendered HTML must have an explicit owner and release path.

### 1.8 Network and resource waterfall

- **Symptom:** scripts, styles or fonts arrive late and extend the critical path even when JavaScript execution is fast.
- **Metrics:** request start/wait/download timing, render-blocking resources, font requests, LCP/FCP, cache hits and transfer sizes under HTTP throttling.
- **Repository evidence:** stylesheets are linked in `index.html:22-28`, followed by the deferred script sequence in `index.html:66-105`. Deferral takes the 37 script requests off the parser-blocking path: they are issued while the document is still being parsed, they no longer pause parsing, and they still execute in document order and still gate `DOMContentLoaded`. The request count is unchanged. `vendor/katex/katex.min.css:1` declares many `@font-face` families and format fallbacks. Local `file://` loading has no HTTP waterfall; use HTTP for network diagnosis and keep protocol results separate.

### 1.9 Smooth scrolling and scroll-listener work

- **Symptom:** visual scroll position lags input or anchor alignment happens after a long animated jump.
- **Metrics:** scroll-handler self time, frame consistency, long tasks during scroll, and target position after scrolling settles.
- **Repository evidence:** scroll events are coalesced through `requestAnimationFrame` in `scheduleUpdate()` (`assets/js/nav.js:551-567`) and registered passively at `assets/js/nav.js:738-740`. The frame body now returns before any geometry work when the scroll position did not move (`updateFromScroll()`, `assets/js/nav.js:533-550`), and the section probe is a binary search over a cached node list (`findCurrentSection()`, `assets/js/nav.js:508-523`). What remains inside the frame is that probe plus the differential active-link update. Smooth scrolling is the default in `assets/css/base.css:7-10`, with a reduced-motion override in `assets/css/base.css:151-154`.

## 2 How to find it

### DevTools Performance

1. Open the page in a clean browser profile. Disable unrelated extensions and keep the viewport fixed.
2. In Performance, enable CPU throttling (use 4x for comparison with the baseline). For HTTP runs, use Network throttling such as Slow 4G; do not label a local-file run as a network-throttled result.
3. Click **Record**, reload, wait for rendering to settle, then perform one known interaction or a fixed scroll. Stop recording.
4. Inspect the main-thread track for Long Tasks. In **Bottom-Up**, group by activity and inspect self time, not only total time.
5. Select Recalculate Style, Layout and Paint events. Follow their initiator stacks and look for Forced Reflow warnings.
6. Repeat a clean run and compare the same workload. Save the trace with the viewport, CPU setting, protocol and commit or source hash.

### PerformanceObserver

Run this during development, or inject it with `Page.addScriptToEvaluateOnNewDocument` before navigation. It does not replace a trace, but provides portable event timing.

```js
const metrics = { longtasks: [], lcp: null, cls: 0 };
function observe(type, callback) {
  if (!PerformanceObserver.supportedEntryTypes.includes(type)) return;
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach(callback);
  });
  observer.observe({ type, buffered: true });
}
observe("longtask", (entry) => {
  metrics.longtasks.push({ start: entry.startTime, duration: entry.duration });
});
observe("largest-contentful-paint", (entry) => {
  metrics.lcp = { start: entry.startTime, size: entry.size };
});
observe("layout-shift", (entry) => {
  if (!entry.hadRecentInput) metrics.cls += entry.value;
});
```

Copy `metrics` after the workload. LCP and CLS require appropriate visibility and lifecycle handling; compare equivalent runs rather than treating one sample as a score.

### CDP metric deltas

`tools/perf/measure.ps1` uses only PowerShell, `System.Net.WebSockets.ClientWebSocket` and Edge's DevTools protocol. It enables Page, Performance, Log and Runtime, injects observers before navigation, applies CPU throttling, waits for load, waits for rendering readiness (`PR_RENDER.whenComplete()` at `tools/perf/measure.ps1:252-253`, which also covers the `data-pr-boot` marker set at `assets/js/render.js:297`), and gathers navigation and DOM evidence.

For an interaction, read `Performance.getMetrics` immediately before and after a settled action. For each cumulative counter:

```text
delta = after.value - before.value
```

Use at least `LayoutCount`, `RecalcStyleCount`, `LayoutDuration`, `RecalcStyleDuration`, `ScriptDuration`, `TaskDuration`, `Nodes` and `JSHeapUsedSize`. Time-based metrics from CDP are in seconds unless the JSON field explicitly ends in `Ms`. Heap deltas can be negative after garbage collection. The harness performs a fixed scripted scroll, theme toggle, anchor jump and structural fingerprint capture, then reports independent medians across clean-profile runs.

The theme toggle is captured as a 600 ms `requestAnimationFrame` frame probe with a 250 ms settle. It reports inter-frame gap statistics in `interaction.themeToggle.frames` (`count`, `measuredMs`, `maxGapMs`, `p95GapMs` and the over-33/50/100 ms counters) plus `longTasksDuringTheme` (long tasks whose `startTime` is not before the click). On any build the probe also polls `document.getAnimations()` every frame and records `viewTransitionApiAvailable`, `viewTransitionAnimations`, `viewTransitionFramesWithAnimations`, `viewTransitionFirstSeenMs`, `viewTransitionAnimationNames` and `viewTransitionAfterSettle`; on the final tree every one of those animation counters is zero because no transition is created. `legacyThemeTransitionScope` is the retired `.theme-transition` selector count: it is only meaningful on pre-fix trees, where it equals the number of elements that used to receive three colour transitions, and it must not be read as an improvement metric on a post-fix tree. On the current T041 hard-switch build the View Transition fields stay zero because no View Transition is created, while `viewTransitionApiAvailable` still reports the browser capability and `themeAnimations` reports any running CSS transitions (the tool still carries its probe; on T041 it should stay empty for theme colours). The old readings of `themeAnimations` as a 200 ms scoped fade describe the historical T014-T036 builds only. `over16Ms` counts 16.7 ms gaps and is noisy at 60 Hz; use `over33Ms` and slower counters for judgement. The opt-in switches `-BoundaryChecks` (toggle, mid-flight double toggle, API-removed fallback, persistence reload) and `-EmulateReducedMotion` (`Emulation.setEmulatedMedia` with `prefers-reduced-motion: reduce`) record a `boundary` section, and `-TrackedSources` embeds SHA-256 and mtime of the named files under `environment.trackedSources`.

The published evidence files are `docs/evidence/perf-baseline-1440x900.json`, `docs/evidence/perf-baseline-390x844.json` and the combined `docs/evidence/perf-baseline.json`. The round-3 theme-switch evidence is a separate `perf-theme-*` set listed in section 4. Cite fields by full path: `boot.<viewport>.fcpMs`, `boot.<viewport>.longtasks`, `boot.<viewport>.navigation.domContentLoadedMs`, `scroll.<viewport>.delta.LayoutCount`, `interaction.<viewport>.themeToggle.delta.RecalcStyleCount`, `counts.<viewport>.katex` and `structureFingerprint.contentSha256`; per-run variance stays under `viewports.<viewport>.runs`. CDP reports durations in seconds, so the harness stores explicit millisecond fields (`fcpMs`, `longtaskTotalMs`, `longtaskMaxMs`, `domContentLoadedMs`, `loadMs`) and keeps the raw `metrics` deltas separately in each run.

### Lighthouse

Lighthouse does not audit `file://` pages. Serve the unchanged directory over HTTP, then run a mobile or desktop audit against the local URL:

```sh
python -m http.server 8000
```

Open `http://127.0.0.1:8000/`, run Lighthouse in a clean profile, and record its settings. Lighthouse is useful for resource and web-vital diagnostics; it does not replace direct long-task attribution or fixed-interaction CDP deltas.

### React Profiler

This repository has no React components, renderer or dependency, so React Profiler is not applicable to its current code. In a React application, wrap the suspect subtree in `<Profiler>` or use the React DevTools Profiler, record the interaction, rank components by render duration, and inspect why each component rendered. Confirm that memoization reduces actual renders before accepting its complexity.

### Memory and allocation analysis

1. Take a heap snapshot after the page settles.
2. Repeat the suspect action, return to the same visual state, allow garbage collection, and take another snapshot.
3. Compare retained size and object counts; inspect retaining paths for detached DOM nodes, listeners, observers and cached markup.
4. Use the Allocation instrumentation on timeline for a shorter recording when allocation churn matters more than retained objects.
5. Confirm suspected leaks over multiple equivalent cycles. A single heap increase is not a leak.

### Network waterfall

Use HTTP and disable the cache only when that is part of the test. Sort by start time, inspect blocking styles/scripts and font discovery, and check whether compression and caching are server concerns. Preserve local vendoring and offline behavior; do not move required assets to a CDN for a benchmark.

## 3 What to do

Expected benefits below are qualitative hypotheses, not measured promises. Validate each selected change with the same boot, scroll and interaction workload.

### Main-thread and startup work

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Chunk chapter rendering across tasks or frames | One large synchronous DOM/KaTeX boot blocks input | Shorter individual tasks and earlier interaction | More scheduling code; readiness and anchor ordering must be defined | Applicable to the single `innerHTML` boot unit; preserve final order and counts |
| Defer noncritical initialization | Navigation, print or observers compete with first content | Less work on the critical path | Controls may not be ready immediately | Apply only after tracing; do not defer work required by an initial deep link |
| Cache pure normalized data within a run | The same immutable topic is normalized repeatedly | Less repeated CPU work | Identity and invalidation semantics | Low priority because boot currently normalizes each manifest entry once |

### KaTeX and long tasks

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Render chapters in bounded batches | All display and inline math is processed in one long task | Better responsiveness between batches | Font settling, readiness and anchors become asynchronous | Applicable if T2 trace confirms the long-task attribution |
| Avoid rendering the same TeX twice | Identical formulas recur and profiling shows duplicate cost | Less CPU and allocation | Cache memory and option-sensitive keys | Possible future optimization; measure hit rate before adding a cache |
| Web Worker for math | A worker-safe renderer can produce strings off the main thread | Less main-thread CPU | Messaging, serialization and fallback complexity | Not for `file://`: Chrome disallows Worker construction there; optional HTTP-only experiments must not replace the offline path |

### DOM writes and re-rendering

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Update only links whose active state changed | Scroll calls revisit every navigation link | Fewer mutations and style invalidations | Previous topic/subtopic state must be tracked correctly | Applied in round 2 to `setActive()`; see section 4 |
| Skip no-op class, attribute and list writes | Expanded chapter or ARIA state already matches | Less DOM work | State can drift if writes are skipped incorrectly | Applied in round 2 for attributes, text and class toggles; guarded writes remain the requirement |
| Replace the whole tree for each update | Application state changes broadly | Simpler rendering logic | Recreates nodes, loses state and increases allocations | Not appropriate for scroll tracking; retain the static document |

### Layout and anchor work

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Batch geometry reads before writes | A handler interleaves reads and mutations | Fewer forced layouts | Requires careful phase separation | Applied in round 2 to the active-state writes in `setActive()`; only the anchor-jump barrier remains |
| Use `content-visibility` with explicit anchor handling | Most chapters are offscreen | Less offscreen rendering work | Estimated heights can disturb direct anchor geometry | Not present in the current CSS (no `content-visibility`/`contain-intrinsic-size` rule exists). `beginAnchorJump()` still toggles `html.anchor-jump` and reads `offsetHeight` (`assets/js/nav.js:603-610`), but no CSS rule consumes the class. If restored, test all four fingerprint anchors and re-measure. |
| Remove every synchronous layout read | Any forced layout is visible | May reduce layout barriers | Can break anchor alignment when estimates are in use | Not a blanket rule: the current read is an intentional correctness barrier |

### Layout-affecting animation

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Animate transform/opacity instead of dimensions | Visual movement can be composited | Less layout and paint during animation | Different visual behavior and layer use | Applicable to mobile drawer transforms; width/margin changes need design review |
| Remove nonessential dimension transitions | Sidebar or list expansion causes repeated layout | Lower interaction cost | Less animated feedback | Candidate for margin/width/max-height transitions after interaction traces |
| Add blanket `will-change` | Every animated element is promoted | Sometimes smoother animation | Memory and layer explosion | Not appropriate; promote only a measured hotspot and remove promotion afterward |

### Paint and compositing

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Limit transition selectors to changed properties/elements | Root-wide color transitions invalidate the document | Smaller style and paint scope | Visual consistency must be checked | Historical: round 3 first moved to View Transitions, then T009 removed all theme transitions, T014-T036 reintroduced and tuned a scoped fade, and T041 removed theme transitions entirely in favour of a direct hard switch. Section 4 keeps the old budget figures as history only |
| Use paint containment on independent overflow regions | Offscreen or overflowing content repaints surrounding UI | Smaller paint invalidation | Incorrect containment can clip content | Existing formula/table containment should be preserved and regression-tested |
| Replace filters with direct color values | Hover filters trigger extra paint work | Simpler painting | Exact appearance can differ | Applied in round 2 to the print button only; the site-wide link and sidebar brand hovers still use a filter |

### Memory and lifecycle

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Release observers/listeners with their owner | Views mount and unmount repeatedly | Lower retained heap and fewer duplicate actions | Teardown ordering complexity | Preserve initialization guards; add teardown only if lifecycle is introduced |
| Avoid persistent rendered-HTML caches | Large KaTeX strings are retained to save CPU | Lower memory pressure | May increase recomputation | Prefer no cache until profiling establishes a useful hit rate |
| Track nodes/listeners/heap over repeated cycles | Navigation or print actions grow retained state | Early leak detection | Requires controlled GC and repeatable actions | Applicable as a verification method, not an optimization by itself |

### Network and loading

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Keep assets local and use cache-friendly HTTP serving | Repeat HTTP visits redownload unchanged files | Better repeat-load latency | Server/cache configuration is external to the static page | Applicable to deployment; does not change `file://` behavior |
| Bundle and code-split | A build pipeline can emit dependency-aware chunks | Fewer requests and smaller initial parse units | Adds tools and can break classic global order | Not applicable under the no-build, no-package-manager constraint |
| Virtualize the full document | Only visible rows are mounted in a dynamic list | Lower DOM size | Breaks find-in-page, full-document anchors and print unless rebuilt | Not appropriate; use offscreen CSS containment and rendering batches instead |
| Store rendered HTML in localStorage | A large cache is assumed to make later boots cheap | May avoid some CPU on repeat visits | Storage quotas, serialization, stale content and security/invalidation risks | Not applicable; source data is already local and correctness is more important |

### Scroll scheduling

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Keep passive listeners and rAF coalescing | Scroll events arrive faster than frames | At most one scheduled update per frame | Pending state must be handled correctly | Already implemented; preserve it |
| Add debounce/throttle on top of rAF | Work should run less often than frames | Fewer updates | Adds latency and can miss active-section changes | Not needed for the current scroll handler; optimize its body instead |
| Reduce per-frame section/link work | rAF still performs many reads or writes | Lower scroll CPU and recalculation | Binary search and active-state assumptions must be tested | Applicable after comparing fixed-scroll counter deltas |

## 4 Applied in this repository

### Existing design constraints and optimizations

- Assets are local classic scripts and styles; there is no compilation stage or runtime package dependency.
- The current CSS has no `content-visibility` rule; `beginAnchorJump()` (`assets/js/nav.js:603-610`) still adds `anchor-jump` and reads `offsetHeight`, but no stylesheet consumes the class.
- Scroll events already use passive registration and rAF coalescing (`assets/js/nav.js:551-567` and `assets/js/nav.js:738-740`).
- Chapter rendering is split by an 8 ms budget: the first chapter shell and its first subtopic are inserted synchronously, later units are appended with `insertAdjacentHTML()` and rescheduled (`assets/js/render.js:203`, `assets/js/render.js:244-280`, `assets/js/render.js:335-392`). Rendering completion gates navigation and print initialization (`assets/js/main.js:43-55`).
- Print and navigation initialization have guards or stable page-lifetime ownership; no additional lifecycle framework is justified.

### Current theme implementation: T041 hard switch (2026-12-17)

The user-facing decision is a direct hard switch: no theme fade, no cross-fade and no
scoped colour animation. `assets/js/theme.js` swaps `data-theme` in one direct call and
keeps persistence, `aria-pressed`, button label and the early head-script restore. The
fade class, visible-scope collection, timer, `transitionend` listener and reduced-motion
branch were removed because nothing is left to coordinate. `assets/css/base.css` no longer
transitions `html`/`body` background or any theme subtree. Theme-reactive `color`,
`background-color` and `border-color` transitions were removed from `assets/css/content.css`,
`assets/css/layout.css` and `assets/css/sidebar.css`, including the sidebar panel, footer
controls, nav links, chevrons, print button and pseudo-element rules. Rules that draw the
visible 1 px lines remain, but they repaint in the new theme with no transition. Layout and
interaction motion unrelated to theme colour (sidebar collapse/drawer, list collapse,
backdrop, chevron rotation, content/card/footer margin adjustments) is unchanged, as is
`prefers-reduced-motion` handling for those effects. `assets/css/print.css` is unchanged.

Verification (headless Edge, `file://`, 1440x900 and 390x844, fresh temporary profile):
`node --check` passed; computed styles before the click showed no non-zero colour/background/
border transition on elements or sampled pseudo-elements; clicking changed the theme
attribute, body/sidebar background, text colour, button label and storage in the same
synchronous step; a 30-frame rAF sample showed zero `.theme-fade` nodes and no class
mutations; a rapid second click returned to the original theme; reload restored the stored
theme and control state. Counts stayed 26 chapters / 80 subtopics / 2 groups / 26 links
and print buttons / 1721 KaTeX nodes with zero KaTeX errors and no horizontal overflow at
both viewports. The desktop run had no console entries; the mobile run only logged Edge's
`Slow network is detected ... Fallback font` intervention messages at info level (no
errors, warnings or exceptions). No View Transition or `.theme-fade` rule exists. A single
transient `transform` transition appeared in one immediate sample; a separate run found
no transitions at click or in the following frames. No pixel-screencast or full
`tools/perf/measure.ps1` budget was run; the T15/T036 numbers are historical for the
removed fade.

### T1 measurement harness and baseline

T1 added `tools/perf/measure.ps1` and the raw and combined evidence files `docs/evidence/perf-baseline-1440x900.json`, `docs/evidence/perf-baseline-390x844.json` and `docs/evidence/perf-baseline.json`. Each viewport was measured in three clean Edge profiles from the isolated `file://` snapshot with 4x CPU throttling and a fixed scripted scroll. Summary values are medians; full runs remain in `viewports.<viewport>.runs`.

The numbers below are read only from `docs/evidence/perf-baseline.json`, never from a live tree: `boot.<viewport>.*` is the combined median section, `viewports.<viewport>.runs` keeps the three individual runs, and the workload was `-Repeat 3` against the `file://` snapshot `%TEMP%\pr-perf-baseline-snapshot\index.html` with `-CpuThrottle 4` and 60 scroll steps of 600 px. For example, `boot.1440x900.fcpMs` is 2160 ms, `boot.1440x900.longtaskTotalMs` is 2006 ms and `boot.1440x900.longtaskMaxMs` is 1825 ms; quote these values only together with the CPU, protocol and snapshot qualifiers.

| Evidence field | 1440x900 | 390x844 |
| --- | ---: | ---: |
| `boot.<viewport>.fcpMs` | 2160 ms | 288 ms |
| `boot.<viewport>.navigation.domContentLoadedMs` | 1978.1 ms | 1986.6 ms |
| `boot.<viewport>.navigation.loadMs` | 1999.1 ms | 2005.7 ms |
| `boot.<viewport>.longtaskCount` | 3 | 3 |
| `boot.<viewport>.longtaskTotalMs` | 2006 ms | 1996 ms |
| `boot.<viewport>.longtaskMaxMs` | 1825 ms | 1835 ms |
| `scroll.<viewport>.delta.LayoutCount` | 71 | 47 |
| `scroll.<viewport>.delta.RecalcStyleCount` | 137 | 149 |
| `interaction.<viewport>.themeToggle.delta.LayoutCount` | 3 | 4 |
| `interaction.<viewport>.themeToggle.delta.RecalcStyleCount` | 5 | 5 |
| `interaction.<viewport>.anchorJump.delta.LayoutCount` | 11 | 11 |
| `interaction.<viewport>.anchorJump.delta.RecalcStyleCount` | 42 | 14 |
| `counts.<viewport>.chapters` | 26 | 26 |
| `counts.<viewport>.subtopics` | 80 | 80 |
| `counts.<viewport>.katex` | 1721 | 1721 |
| `console.<viewport>.count` | 0 | 0 |

Both viewports also recorded zero KaTeX errors, zero raw-dollar text nodes and no horizontal overflow. Normalized content fingerprints were stable across all runs. The four tested anchor deviations were within 0.5 CSS px in the real-geometry check. The JSON also preserves direct `scrollIntoView` results and the method note; do not mix the two geometry methods in a comparison.

### Applied source changes (round 1)

- `assets/js/render.js`: the boot path now appends chapters in bounded chunks (8 ms budget) with `scheduler.postTask` -> `requestIdleCallback` -> `setTimeout` scheduling. A readiness API (`renderAll`, `whenComplete`, `isComplete`, `forceComplete`) gates dependent initialization. Math rendering is applied per inserted chapter.
- `assets/js/main.js`: the sidebar markup is now filled from the manifest before rendering starts (`PR_NAV.fill`, `assets/js/main.js:30-34`); the scroll/hash/click wiring in `PR_NAV.init` and print initialization still run from `PR_RENDER.whenComplete()` (`assets/js/main.js:43-55`); the former whole-document inline-math pass was removed because each chapter is rendered on insertion. The early fill was added in T039 (2026-12-17); see the T039 subsection in section 4.
- `assets/js/print.js`: printing calls `PR_RENDER.forceComplete()` so a print action during boot still produces fully rendered formulas.
- `assets/js/math.js`: unchanged in round 1; its per-element `data-math-rendered` guard also prevents duplicate rendering on each chapter.
- `assets/js/nav.js`: unchanged in round 1. The planned differential active-link update was not applied because all team model routes became unavailable mid-task. That update was subsequently shipped in round 2; see below.
- `tools/perf/measure.ps1`: waits for `PR_RENDER.whenComplete()` before capturing counts, so chunked and synchronous boot paths are compared at equivalent readiness points.

### Applied optimizations (round 2)

**This round was not measured. Nothing below carries a performance percentage; each entry states a mechanism and the direction of the expected benefit only.**

1. **Render unit granularity**
   - Problem: the round-1 chunk unit was one whole chapter, so a single task still built, parsed and typeset an entire chapter (marker, header, every subtopic, summary) before yielding.
   - Change: chapter markup is emitted in three pieces (`renderChapterStart()` `assets/js/render.js:179-197`, `renderSubtopic()` `assets/js/render.js:141-154`, `renderChapterEnd()` `assets/js/render.js:199-201`) and driven by a per-chapter job (`openChapter()` `assets/js/render.js:244-265`, `appendSubtopic()` `assets/js/render.js:267-273`, `closeChapter()` `assets/js/render.js:275-280`, `performUnit()` `assets/js/render.js:316-333`). The first chapter shell and its first subtopic are inserted synchronously (`renderAll()` `assets/js/render.js:414-419`); every later unit passes through the same 8 ms `CHUNK_BUDGET_MS` gate (`assets/js/render.js:203`, `runChunks()` `assets/js/render.js:335-354`).
   - Files: `assets/js/render.js`.
   - Mechanism: the split exists to concatenate exactly the markup the former single-shot `renderChapter()` produced (see the comments at `assets/js/render.js:175-178` and `assets/js/render.js:240-243`); only the points where the main thread returns change. Queue order, chapter-then-subtopic order, and the summary staying last in its chapter are preserved.
   - Expected benefit direction: smaller individual tasks, and a first paint that carries a real subtopic instead of an empty chapter shell. Aggregate work is unchanged.
   - Unresolved: byte-level equivalence of the split against the former one-shot function was checked statically, not observed in a browser. See the closing entry of this section for exactly what was compared and what remains open.

2. **Bounded TeX memo cache**
   - Problem: the syllabus repeats short formulas, such as `\\mathrm{m}` and `\\mathrm{N}` on many units lines, and every repeat paid a full KaTeX parse and serialization inside `renderTex()`.
   - Change: `renderTex()` now memoizes generated markup in `texCache`, keyed by display mode plus source (`texCacheKey()` `assets/js/math.js:26-30`), capped at `TEX_CACHE_LIMIT` 512 and cleared when full (`assets/js/math.js:23`, `assets/js/math.js:48`).
   - Files: `assets/js/math.js`.
   - Mechanism: string generation is a pure function of (source, display mode) for the fixed `RENDER_OPTIONS`, and the key prefix keeps display and inline entries apart so one mode can never serve the other. The failed-render fallback is deliberately not cached, so a broken formula keeps warning on every call (`assets/js/math.js:56-58`).
   - Expected benefit direction: repeats become a map lookup instead of a parse plus serialization; a first occurrence costs exactly what it did before.
   - Unresolved: no hit-rate measurement exists, so the cap is a chosen bound rather than a measured one.

3. **Single-pass normalization**
   - Problem: table rows and subtopic lists were filtered and mapped in separate passes, allocating an intermediate array and two closures per block or list.
   - Change: `stringRows()` (`assets/js/data/schema.js:35-42`) filters and normalizes in one loop, and `normalizeSubtopics()` (`assets/js/data/schema.js:101-111`) counts records itself instead of filtering and then mapping.
   - Files: `assets/js/data/schema.js`.
   - Mechanism: the fallback subtopic id must count records only, which is exactly the index filter-then-map produced, so the single loop reproduces that index with `recordIndex`. Output object shape, field names, default fallbacks and filtering rules are unchanged.
   - Expected benefit direction: fewer short-lived arrays and closures during boot normalization.
   - Unresolved: the effect is below the resolution of the harness. The file was re-verified clause by clause against the round-1 semantics and needed no further change; the development-only `assertTopic()` validator still uses `filter`/`map`/`every` on purpose.

4. **Navigation: pre-indexed topic rows**
   - Problem: every interaction that touched a chapter rescanned the navigation subtree for its row, its subtopic list and its toggle, and rebuilt the same ARIA label strings each time.
   - Change: `topicIndex` (`assets/js/nav.js:218-231`) holds the row, list, toggle and both precomputed labels per topic. `setTopicOpen()` (`assets/js/nav.js:315-348`) and the sidebar click handler (`assets/js/nav.js:701-714`) read from it instead of querying.
   - Files: `assets/js/nav.js`.
   - Mechanism: one query per topic moves from per-interaction to per-init, and label strings become constants instead of concatenations.
   - Expected benefit direction: fewer subtree queries and allocations on expand, collapse and scroll-driven chapter switches.
   - Unresolved: the index is built after `nav.innerHTML` is assigned, so it stays in sync; a future partial navigation update would have to rebuild it.

5. **Navigation: memoized anchor ancestry**
   - Problem: `setActive()` walked `closest(".chapter")` and re-tested the subtopic class on every scroll update.
   - Change: `anchorStateById` and `anchorState()` (`assets/js/nav.js:435-450`) memoize the resolved topic id and subtopic id per anchor id.
   - Files: `assets/js/nav.js`.
   - Mechanism: rendered chapters and subtopics never move or change identity once rendering completes, so the ancestry of an id is constant. Only resolved anchors are stored, so an unknown id still falls through to the original per-call lookup.
   - Expected benefit direction: removes an ancestor walk plus a class test from the common scroll path.
   - Unresolved: the memo has no eviction path. That is safe only while the document is never re-rendered; any future remount or content swap must clear it.

6. **Navigation: remove the forced synchronous layout on expand**
   - Problem: a scroll-driven expand set inline `transition: none`, then read `void list.offsetHeight` to adopt the new state, deliberately forcing layout in the middle of scrolling.
   - Change: an `is-instant` hook class removes the list transition for the frame that commits the new height and is dropped two frames later (`markInstant()`, `scheduleInstantClear()`, `assets/js/nav.js:274-294`; `assets/css/sidebar.css:280-282`).
   - Files: `assets/js/nav.js`, `assets/css/sidebar.css`.
   - Mechanism: the hook changes only `transition`, never a value, so the commit frame applies the new `max-height` with no animation and no style flush is needed to adopt it; dropping the class on a later frame cannot start a transition because that frame changes no value. Two frames are used because the animation-frame callback list is snapshotted per frame, so a list marked during the clearing frame would not be cleared by that same pass.
   - Expected benefit direction: one fewer forced layout per scroll-driven chapter switch.
   - Unresolved: correctness depends on the marking frame being the one that commits the height. This was checked statically against the frame semantics, not observed in a browser. See the closing entry of this section.

7. **Navigation: read-before-write and write suppression**
   - Problem: `setActive()` interleaved geometry reads with class and attribute writes, and issued identical writes unconditionally on every pass.
   - Change: when the open chapter does not change, `ensureActiveVisible()` runs before the active-state writes; when it does change, it runs after them (`assets/js/nav.js:467-506`). Writes go through `setAttributeIfChanged()`, `setTextIfChanged()` and `classList.toggle(name, force)` (`assets/js/nav.js:258-264`, `assets/js/nav.js:350-418`), and `applyCollapsed()` only stores the preference on a real change (`assets/js/nav.js:369-378`).
   - Files: `assets/js/nav.js`.
   - Mechanism: the active styles change paint only, never box geometry, so sidebar geometry can be read before those writes without being invalidated by them. Suppressing a write that would not change anything removes a mutation the engine would otherwise invalidate style for.
   - Expected benefit direction: fewer forced style-recalculation flushes per update, and fewer redundant mutations.
   - Unresolved: the paint-only premise holds for the current sidebar styles; changing them to affect layout would reintroduce the flush.

8. **Shell: deferred script loading**
   - Problem: 37 classic scripts at the end of the body blocked the parser 37 times in sequence, so neither parsing nor any later request could proceed during each evaluation.
   - Change: every body script carries `defer` (`index.html:66-105`). The inline head theme guard stays inline and is not deferred (`index.html:5-16`), so it still applies the stored theme before any stylesheet paints.
   - Files: `index.html`.
   - Mechanism: deferred scripts are fetched in parallel and executed in document order after parsing completes. KaTeX still precedes the topic files, which still precede `manifest.js` and the view scripts, so every global each script reads is already defined. `document.readyState` is `interactive` during that phase, which is why `assets/js/main.js:65-69` takes the immediate-start branch; the DOM is complete at that point because the last script is the last body element.
   - Expected benefit direction: parsing is no longer interleaved with 37 evaluations, and the 37 requests overlap instead of serializing. The request count is unchanged.
   - Unresolved: the scripts still gate `DOMContentLoaded`, since deferred scripts run before that event. Removing them from that path would require a build step, which the repository forbids by design.

9. **CSS paint redundancy**
   - Problem: `.chapter-print:hover` applied `filter: brightness(1.15)` on top of a `color` change and also listed `filter` in its transition, so one hover paid a compositing layer plus a repaint for feedback another declaration already delivered. `.content-paragraph { max-width: 100% }` could not constrain a stretched block box. The 520px block repeated `.table-wrap { padding: 0 }`, which the base rule already set. `assets/css/print.css` listed four `.sidebar-toggle[data-state=...]` selectors that no script ever sets.
   - Change: hover keeps only the `color` change (`assets/css/content.css:31-46`); the `.content-paragraph` rule was removed entirely; the duplicate padding declaration was removed; the four dead print selectors were removed (`assets/css/print.css:34-42`).
   - Files: `assets/css/content.css`, `assets/css/print.css`.
   - Mechanism: `filter` forces a layer and an extra repaint where a `color` transition alone is enough. `max-width: 100%` on a block or stretched grid item equals its own used width, so it can never bind. The removed padding declaration was identical to one already in force, and the removed print selectors could not match because no code path sets `data-state`.
   - Expected benefit direction: no layer or extra repaint on print-button hover, and one fewer rule match per paragraph.
   - Unresolved: three paint candidates were deliberately kept. The fourth round-2 candidate, the root-wide per-element theme transition scope, was removed in round 3 and is measured in the round-3 section below. `text-rendering: optimizeLegibility` (`assets/css/base.css:73`) shifts kerning and ligature selection, and no unmeasured claim about identical text shaping is worth making. `a:hover { filter }` (`assets/css/base.css:105-107`) is the only hover feedback on site-wide links. The sidebar brand hover filter (`assets/css/sidebar.css:70-73`) is the same kind of redundancy as the print-button filter removed here, but it lives in navigation-owned styles.

### Applied optimization (round 3): whole-page theme cross-fade

**Historical record, superseded by the T009 final tree. This section describes the round-3 View Transition attempt and the A/B decision that rejected it; the current tree has no View Transition, and since T041 a theme switch is a direct hard switch with no colour transition (the T014-T036 scoped fade is historical).**

**Re-recorded under one harness revision (T005): three clean-profile runs per viewport, 4x CPU throttle, 60 scroll steps, `file://` snapshots, `tools/perf/measure.ps1` sha256 `38beabe3ead7ee42...`.** Before: `docs/evidence/perf-theme-baseline-1440x900.json` and `docs/evidence/perf-theme-baseline-390x844.json` from `%TEMP%\pr-perf-theme-baseline-snapshot` (manifest `docs/evidence/perf-theme-baseline-manifest.json`). After: `docs/evidence/perf-theme-after-1440x900.json` and `docs/evidence/perf-theme-after-390x844.json` from `%TEMP%\pr-perf-theme-after-snapshot` (manifest `docs/evidence/perf-theme-after-manifest.json`). Combined summary: `docs/evidence/perf-theme-comparison.json`. The earlier T3 set was recorded with a pre-final harness revision and a lighter session; the re-record supersedes it and only the re-recorded medians are quoted below.

- **Problem.** The before tree carried the retired transition-class rules (`background-color 150ms, color 150ms, border-color 150ms`). One theme click added that class to `<html>`, so every element started three colour transitions and every animation frame recalculated style for the whole document. At click the legacy selector matched 66931 of 66931 elements; the click produced two animation frames with an 27933 ms gap at 1440x900 (27467 ms at 390x844), a longest long task of 29457 ms (29032 ms) and `RecalcStyleDuration` of 30.39 s (30.12 s).
- **Change** (`assets/js/theme.js`, `assets/css/base.css`; owned by the fix task T003). `toggleTheme()` calls `document.startViewTransition()` and swaps `data-theme` inside the callback; when `document.startViewTransition` is missing, or `prefers-reduced-motion: reduce` matches, it applies the attribute instantly instead. A second click inside the 150 ms cross-fade calls `skipTransition()` on the active transition. `base.css` now animates only `::view-transition-group(root)`, `::view-transition-old(root)` and `::view-transition-new(root)` for 150 ms, with `animation: none` under reduced motion. No element receives its own colour transition.
- **Result** (median of three runs; fields are `interaction.themeToggle.*`):

| Field | 1440x900 before | 1440x900 after (VT) | Change | 390x844 before | 390x844 after (VT) | Change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `frames.maxGapMs` | 27933 | 5367 | -80.8% | 27467 | 5629 | -79.5% |
| `longTasksDuringTheme.maxMs` | 29457 | 3383 | -88.5% | 29032 | 3609 | -87.6% |
| `longTasksDuringTheme.totalMs` | 31613 | 7097 | -77.6% | 31337 | 7381 | -76.4% |
| `delta.RecalcStyleDuration` (s) | 30.39 | 3.32 | -89.1% | 30.12 | 3.26 | -89.2% |
| `delta.TaskDuration` (s) | 42.54 | 7.55 | -82.2% | 42.11 | 8.32 | -80.2% |
| `delta.RecalcStyleCount` | 4 | 8 | not a work metric | 2 | 8 | not a work metric |
| `viewTransitionAnimations` | n/a (no API path in the before tree) | 5 | after-only field | n/a | 5 | after-only field |
| `legacyThemeTransitionScope` element count at click | 66931 | 0 | retired selector; not an improvement metric | 66931 | 0 | same |

- **Judgement.** The three A3 metrics exceed the -60% target on both viewports: `maxGapMs` -80.8% / -79.5%, `maxMs` -88.5% / -87.6%, `RecalcStyleDuration` -89.1% / -89.2%. `frames.count` stays 2 inside the 600 ms probe on both sides because the single remaining gap is longer than the probe window: it counts frames, not work. `RecalcStyleCount` rose from 4 to 8 and 2 to 8 because CDP counts recalculation events, not elements; the work moved from one enormous multi-frame recalculation to a few shorter ones, so the count is excluded from judgement.
- **Content equivalence.** Removing `data-math-rendered` from both snapshots yields the same normalized `#content` digest `33471c50202ea24a...` at 2590102 bytes with 132 marked elements (`docs/evidence/perf-theme-content-equivalence.json`, `equivalent: true`). The harness fingerprint with markers kept is also identical in every run of both sets: `cdb09352a7a344e00f172b6470bc306a316395e984645dbf363eff3fe6e1777f`, 2593534 bytes, 66931 DOM elements. Counts stay 26/80/2/26/1721 with zero console entries, zero KaTeX errors, zero raw-dollar nodes and four anchors within 0.5 px.
- **Remaining cost and limits.** One VT-path click still stalls a single frame by 5367 ms (1440x900) and 5629 ms (390x844) at 4x CPU. Removing the View Transition API (`-DisableViewTransition`, see the A/B section) reduces that to 1608 ms and 1729 ms, and a reduced-motion run shows 2436 ms with zero View Transition animations (`docs/evidence/perf-theme-reduced-motion-1440x900.json`), so most of the VT-path residual is the snapshot itself plus one full-document style recalculation, not per-element transitions. Headless Edge rasterizes those snapshots in software; 1x/GUI numbers are expected to be lower, but this evidence does not measure them, so the absolute after stall is still visible at 4x and must not be described as instant.
- **Boundary behaviour** (single runs, not medians). `file://` 1440x900: `docs/evidence/perf-theme-boundary-1440x900.json`; HTTP 1440x900: `docs/evidence/perf-theme-http-1440x900.json`; reduced motion: `docs/evidence/perf-theme-reduced-motion-1440x900.json`. Their `boundary` sections record: one toggle equals one `startViewTransition` call; two clicks inside 150 ms leave `html.no-transition` absent and the print path intact (26 print buttons, `PR_RENDER.isComplete()` true, dispatched `beforeprint`/`afterprint` events throw nothing); removing `document.startViewTransition` falls back to an instant attribute switch with zero calls and no exception; after a reload the stored value is restored (`data-theme`, `aria-pressed`, button label, `bootComplete`); with `prefers-reduced-motion: reduce` emulated, `viewTransitionAnimations` is 0. Over HTTP the CSSOM exposes the reduced-motion `animation: none` rule; on `file://` the stylesheet CSSOM is opaque, so `ruleText` is `null` with the recorded error and only the behavioural result is available there.
- **Fingerprint variance.** In one 1440x900 after run the normalized `#navigation` digest differed by 22 bytes while `#content` was byte-identical. That is the transient `is-instant` hook class surviving a frame-timing stall, not a markup change; content and navigation equality are judged on the `#content` digest and the marker-free comparison above, not on `structureFingerprint.stableAcrossRuns`.
- **Provenance guard.** `perf-theme-after-manifest.json` records `theme.js` sha256 `dfb50d119ffc9236...` and `base.css` sha256 `954fb5b297d7d5f0...`, asserts `theme.js` contains `startViewTransition` and none of `switchTheme`, `transitionRunning` or `theme-transition`, and confirms the snapshot matched the live tree at capture time. Each after and instant JSON embeds the same hashes under `environment.trackedSources` and the harness sha256 `38beabe3...` under `environment.harness.sha256`; the recorded before files hash the pre-fix `theme.js` (`04ef9bf9...`) and `base.css` (`e47ae83a...`) from the before snapshot, because every run resolves `-TrackedSources` relative to its working directory. The after manifest's `harness` block records both the workspace and snapshot harness hashes and notes that the runs used the workspace copy.

### Cross-fade A/B decision (T005)

**Historical record; the verdict was applied in T006, so the final tree no longer contains the View Transition path. The comparison table and the final measurement are below and in the final-implementation subsection.**

The verdict rule was written before any T5 run: `docs/evidence/perf-theme-ab-decision.json` records the rule text, sha256 `47571294...`, and a re-verification of that digest at decision time. All six files below come from the same harness revision (`38beabe3...`), the same after snapshot, 4x CPU, `file://`, and three runs per viewport.

| Field | 1440x900 before | 1440x900 VT | 1440x900 instant | 390x844 before | 390x844 VT | 390x844 instant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `frames.maxGapMs` | 27933 | 5367 | 1608 | 27467 | 5629 | 1729 |
| `longTasksDuringTheme.maxMs` | 29457 | 3383 | 2939 | 29032 | 3609 | 3202 |
| `delta.RecalcStyleDuration` (s) | 30.39 | 3.32 | 1.27 | 30.12 | 3.26 | 1.36 |
| `delta.TaskDuration` (s) | 42.54 | 7.55 | 3.16 | 42.11 | 8.32 | 3.47 |
| `viewTransitionAnimations` | 0 (no API path in the before tree) | 5 | 0 | 0 | 5 | 0 |

The instant path disables `document.startViewTransition` before page scripts (`-DisableViewTransition`), which is exactly the site's fallback branch, and records `environment.disableViewTransition: true` with `viewTransitionApiAvailable: false`.

- **Verdict: `drop_vt`.** The pre-recorded rule required the instant path to be at least 20% better on `frames.maxGapMs` at 1440x900 with no secondary metric worse than -10%. Instant beats VT by 70.0% at 1440x900 and 69.3% at 390x844 on `maxGapMs`, by 13.1% / 11.3% on `longTasksDuringTheme.maxMs`, and by 61.9% / 58.2% on `RecalcStyleDuration`; no metric is worse. Against the before set, VT removes 80.8% / 79.5% of the stall and instant removes 94.2% / 93.7%.
- **Content and integrity.** All six files are `status=ok` with zero console entries, and `#content` sha256 `cdb09352...` (2593534 bytes) is identical everywhere; marker-free equivalence stays `33471c50...`. The rule is performance-only: dropping the cross-fade also removes the whole-page visual transition, which remains a product decision for the Lead. The remaining instant-path gap (1608 / 1729 ms, one frame) is the one-shot style recalculation of 66931 elements, not an animation.
- **Session drift.** The before path is the only unstable side: the T004 session recorded 18933 ms for the same snapshot and probe, while this session recorded 27933 ms. VT (5350-5479 ms) and instant (1558-1667 ms) were stable across runs, so only within-session comparisons are strict; cross-session before values must not be mixed or quoted as one series.
- **Evidence.** `docs/evidence/perf-theme-ab-decision.json` and `docs/evidence/perf-theme-comparison.json` (schemaVersion 2) carry the verdict, absolute numbers and rule digest.

### Final theme implementation: T009 instant, T014 scoped fade, T015 budget

T006 removed the View Transition and every theme transition rule, and T009 measured that instant build (`docs/evidence/perf-theme-final-manifest.json`: `theme.js` sha256 `b740b882...`, `base.css` `13f32e93...`). T014 then added a scoped CSS fade; that build is **historical** (`.chapter`/`.subtopic` scopes, 220 ms timer, guarded by `docs/evidence/perf-theme-fade-manifest.json` with `theme.js` `b4531eaa...`). T021b/T025 replaced the scopes with the four `.subtopic`/`.chapter__header`/`.chapter-summary`/`.site-footer` types, moved clearing to `transitionend` plus a 400 ms safety timeout, and kept the sidebar panel's own `sidebar.css` transitions while `theme.js` also adds `.theme-fade` to `.sidebar__inner` when visible. The live27 guard (now historical) is `docs/evidence/perf-theme-live27-manifest.json` (`theme.js` `61284e50...`).

The T009 instant reference used harness `38beabe3...` on `%TEMP%\pr-perf-theme-final-snapshot`. The before side was re-run minutes after the final runs in the same session (`perf-theme-baseline-final-*.json`), so harness, probe and session load match; the T5 baseline (27933 ms) came from a slower session and is not used here. Medians of three runs:

| Field | 1440x900 before | 1440x900 final | Change | 390x844 before | 390x844 final | Change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `frames.maxGapMs` | 17850 | 1075 | -94.0% | 20284 | 1150 | -94.3% |
| `longTasksDuringTheme.maxMs` | 19137 | 2084 | -89.1% | 21420 | 2288 | -89.3% |
| `longTasksDuringTheme.totalMs` | 21025 | 2084 | -90.1% | 22910 | 2288 | -90.0% |
| `delta.RecalcStyleDuration` (s) | 20.26 | 0.79 | -96.1% | 21.79 | 0.87 | -96.0% |
| `delta.TaskDuration` (s) | 29.99 | 2.27 | -92.4% | 30.96 | 2.41 | -92.2% |
| `delta.RecalcStyleCount` | 4 | 3 | not a work metric | 2 | 2 | not a work metric |

- **Zero probe values, explained.** `viewTransitionApiAvailable: true` only reports that Edge exposes the API; `viewTransitionAnimations: 0`, `viewTransitionFramesWithAnimations: 0` and `viewTransitionAfterSettle: 0` mean the site never starts a View Transition, and `legacyThemeTransitionScope` element count `0` means the retired `.theme-transition` selector matches nothing. Those zeros are the expected final-tree values, not a broken probe.
- **Frozen residual.** The T009 instant build still blocks one frame at 4x CPU (`frames.maxGapMs` 1075 ms at 1440x900, 1150 ms at 390x844) from the one-shot style recalculation of 66931 elements (`delta.RecalcStyleDuration` 0.79 / 0.87 s). T015 re-measured the then-current T014 fade build (historical measured build; `theme.js` `b4531eaa...`, `base.css` `f287cf16...`) against the same instant build in one session: the fade adds 212 / 150 ms `maxGapMs`, 204 / 230 ms longest long task and 0.207 / 0.200 s recalc, inside the pre-registered 400 ms / 400 ms / 0.50 s budget, so the fade was accepted. There is no recurring cost after the 200 ms fade; the one-shot recalculation remains inherent to a CSS-variable theme on a 2.59 MB document, and reducing it further still requires theme-token rescoping. Headless 4x values are upper bounds; GUI/1x is unmeasured.
- **Integrity.** Both final files are `status=ok` with zero console entries, counts 26/80/2/26/1721, zero KaTeX errors, zero raw-dollar nodes, `#content` sha256 `cdb09352...` (2593534 bytes) identical to the baseline, marker-free equivalence `33471c50...` (2590102 bytes, 132 marked elements), `structureFingerprint.stableAcrossRuns: true`, and four anchors within 0.5 px (`perf-theme-final-content-equivalence.json`).
- **Historical evidence.** `perf-theme-after-*`, `perf-theme-instant-*`, `perf-theme-comparison.json`, the boundary/reduced-motion/HTTP runs and `perf-theme-after-manifest.json` are the round-3 View Transition record; the after manifest is annotated as superseded by `perf-theme-final-manifest.json`. `perf-theme-final-comparison.json` is the T009 confidence summary. The `perf-theme-fade-*` and `perf-theme-instantbuild-*` files with the T015 decision and fade manifest are the historical T014-build budget record; current evidence is in the final shipped implementation subsection below (live27, `perf-theme-pixel30.json`, `perf-theme-border-fade-2026-12-17.json`).

### Scoped fade budget (T015)

The budget rule was written before measurement and re-verified at decision time (`docs/evidence/perf-theme-fade-decision.json`, rule sha256 `8ad1713d...`). Arms: fade = current tree snapshot `%TEMP%\pr-perf-theme-fade-snapshot` (`theme.js` `b4531eaa...`, `base.css` `f287cf16...`); instant = T009 no-fade build `%TEMP%\pr-perf-theme-final-snapshot` (`theme.js` `b740b882...`, `base.css` `13f32e93...`). One harness revision `c4b7f942...` (adds the `themeAnimations` counter), `-Repeat 3`, 4x CPU, `file://`, both viewports, same session. The measured fade build is `theme.js` `b4531eaa...` (historical; superseded by the live27 and T036 builds); the live tree changed after the capture (`theme.js` `3cf6a595...`, same `base.css` `f287cf16...`) with the scope selector narrowed to `.subtopic`, `.chapter__header`, `.chapter-summary` and `.site-footer`, so these numbers describe the measured build; the border fix was delivered in T036 (2026-12-17); T15 has not been re-measured on that build, and the live27 budget is recorded in T027.

| Field (median) | 1440 fade | 1440 instant | Extra | 390 fade | 390 instant | Extra |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `frames.maxGapMs` | 1158 | 946 | +212 | 1196 | 1046 | +150 |
| `longTasksDuringTheme.maxMs` | 2061 | 1857 | +204 | 2326 | 2096 | +230 |
| `longTasksDuringTheme.totalMs` | 2061 | 1857 | +204 | 2326 | 2096 | +230 |
| `delta.RecalcStyleDuration` (s) | 0.91 | 0.70 | +0.21 | 0.96 | 0.76 | +0.20 |
| `themeAnimations.maxCount` | 1026 | 163 | +863 | 878 | 160 | +718 |

- **Verdict: pass, L0.** All three pre-registered budget tests pass on both viewports, so the current 200 ms viewport fade may stay. `themeAnimations` proves the probe sees the fade: the labels include all four border-colour transitions, which only `.theme-fade` can start, and `viewTransitionAnimations` stays 0.
- **Gate correction, disclosed.** The pre-registered rule expected the instant arm to start zero animations; it starts 163 / 160 colour/background transitions because pre-existing element-level colour transitions in content/sidebar CSS react to the `data-theme` change. Those belong to both arms' baseline and are not the fade under test, so the diagnostic gate was reclassified while all three budget thresholds and the pass mapping stayed unchanged; the decision JSON records the amendment text and digest. A literal reading of the failed gate would label the result `inconclusive`.
- **Integrity.** Both arms are `status=ok` with zero console entries, counts 26/80/2/26/1721, zero KaTeX errors, and `#content` sha256 `cdb09352...` (2593534 bytes) in every run; the T009 marker-free equivalence is unchanged.
- **Scope of the result.** Performance-only decision; the fade remains a visual choice for the Lead. Values are 4x-CPU headless medians and GUI/1x is unmeasured. Any future widening of the fade (more scopes, longer duration, broader selectors) must be re-measured under this rule.

### Final shipped implementation (T021b/T023b) and current evidence set

**Historical T036 mechanism (superseded by T041, 2026-12-17).** The sampled 1 px rules are drawn with pseudo-elements painted by `background-color`: table grid lines (`.content-table th::after`, `tbody tr:not(:last-child) td::after`), formula-unit rules, table-wrap and definition frames and `content-pending` rules in `assets/css/content.css`; chapter separators, content-card frames and the footer rule in `assets/css/layout.css`; and the sidebar right edge (`.sidebar::after`; the 1 px border became 1 px of right padding so geometry is unchanged) plus the brand rule, nav-topic chevron and mobile toggle rule in `assets/css/sidebar.css`. The real borders keep their widths but are transparent; `print.css` restores real table borders and hides the pseudo lines. T041 keeps those lines but removes every theme transition, the `.theme-fade` class, `visibleScopes()` and all fade timers/listeners. The T036 evidence (`docs/evidence/perf-theme-border-fade-final-2026-12-17.json`, 1440x900 + 390x844) recorded the now-removed fade: 18-21 intermediate frames for those lines, geometry stable, console 0, no View Transition, print intact. Those results and the T030/T033/T035 paragraphs below are historical; do not apply them to the current hard-switch build. See the T041 subsection above for what was verified now.

**Post-T036 working tree (2026-12-17; theme parts later removed by T041).** The live27 snapshot is no longer the working tree: T036 (plus its coverage follow-up) changed `content.css`, `layout.css`, `sidebar.css` and `print.css`; T037 removed `getTopic` from `manifest.js` and added a comment in `schema.js`; T038 changed `theme.js`; T039 changed `nav.js` and `main.js`. The T036-era hashes (content `8999fb6b...`, layout `87296d4c...`, sidebar `126fffd5...`, print `6f785707...`, base `cf4d0cc1...`, theme.js `e8be2a0a...`) no longer describe the current theme code after T041; `perf-theme-border-fade-final-2026-12-17.json` remains historical evidence. Counts 26/80/2/26/1721 and zero console output were re-checked by T041.

- **Surfaces and text (historical T036; removed in T041):** the root (`html`/`body`) transitioned `background-color` for 200 ms; the visible `.theme-fade` subtree transitioned `color` for 200 ms.
- **Borders (historical T036; removed in T041):** sampled 1 px rules faded via pseudo-element `background-color`; the prior T030/T026 evidence (a one-step switch) is historical and kept below. The lines remain, but repaint together with the rest of the theme.
- **Sidebar panel (historical T036; removed in T041):** `.sidebar` had its own background transition and received `.theme-fade` on `.sidebar__inner` when visible; the right-edge line is `.sidebar::after` and the 1 px border became 1 px of right padding. Sidebar/content sync from T030 is historical.
- **Double click:** state-level clean return (no overshoot: `flashReversalFrames=0`) but the mid-fade retarget is not pixel-verified in pixel30 (second click at 480 ms); T036 did not test double-click. pixel30's double-click reverse series shows border luminance intermediates (201.4/160.4/133.7) and a content/sidebar desync, so the pre-T036 'borders never interpolate' claim applies only to the forward single-switch measurement.
- **Budget:** live27 extras `maxGap +137/+21 ms`, `longTask +110/-60 ms`, `recalc +0.181/+0.082 s` are historical; T15 was not re-measured after T036, so budget compliance of the current tree is not claimed.
- **Not delivered:** the T033 `box-shadow` separator experiment was reverted by T35; T036 is a later pseudo-element fix (see the T036 subsection above).

### T036 border fade and the 2026-12-17 tree changes

**T036 - border fade fix (theme-dev, 2026-12-17; coverage follow-up 2026-12-17).** Files: `assets/css/content.css`, `assets/css/layout.css`, `assets/css/sidebar.css`, `assets/css/print.css`; `assets/css/base.css` was unchanged. The sampled 1 px rules are painted by pseudo-element lines with `background-color` transitions, keeping the real border widths (transparent) for geometry and restoring real borders / hiding pseudo lines in print. First evidence `docs/evidence/perf-theme-border-fade-2026-12-17.json` (1440x900, 3 sessions). Coverage follow-up (`task_mxr0f0di1a89on`) added the formula-unit, brand, chevron, mobile-toggle and content-pending rules; final evidence `docs/evidence/perf-theme-border-fade-final-2026-12-17.json` (`status: pass-with-caveats`): 1440x900 and 390x844, fresh Edge process/profile per capture, 18 intermediate frames for table line, sidebar edge, formula units, sidebar brand, footer, desktop sidebar-toggle and mobile table/toggle; 21 for the chevron arms; 19 for the chapter separator; geometry stable in all five runs; console 0; no View Transition; reduced motion adds no `.theme-fade` scope and switches lines immediately (4 desktop / 2 mobile residual pre-existing nav-rail/footer transitions); print computed styles restore real borders and hide pseudo lines. Not verified / gaps: T15 budget not re-measured on either viewport; content-pending has no rendered instance (0 nodes, CSS only); the `.definition` 2 px left rule not separately pixel-sampled; the table-wrap frame is inset 1 px by `contain: paint`; double-click mid-fade retarget not tested; `onFadeEnd` does not filter `pseudoElement`. Provenance: the first evidence's theme.js hash `61284e50...` predates T038; the final evidence's theme.js hash is `e8be2a0a...`; the captures used the live tree, not an isolated snapshot; raw frames are kept only under `%TEMP%`.

**T037 - simplifications 4/5/6 (simplifier, 2026-12-17).** `assets/js/data/manifest.js` no longer exports `getTopic` (`PR_MANIFEST` is `order`/`topics`/`navigation`); `PR_SCHEMA.blockTypes` is kept with a comment; `assets/js/nav.js`'s ResizeObserver comment now attributes height changes to chunked rendering and font settling. Items 1 (transitionend listener lifecycle), 3 (sidebar theme-colour duplicate), 7 (harness `content-visibility` no-op injection) were deferred; item 8 (double-class specificity) was not adopted because it is intentional.

**T038 - visibleScopes merge (simplifier, 2026-12-17).** `assets/js/theme.js` now lists `.sidebar__inner` in the single `visibleScopes()` selector; the scope sets were verified equal at 1440x900/390x844 (top/mid/bottom and reduced motion) with no pixel recapture. This changed `theme.js` after the first T036 evidence capture; the final evidence records theme.js `e8be2a0a...` and the merged selector was present during its captures.

**T039 - initial-load sidebar fill (simplifier, 2026-12-17).** `assets/js/nav.js` splits `navigationMarkup`/`fillNavigation` from `init` and exports `PR_NAV.fill`; `assets/js/main.js` calls `PR_NAV.fill(manifest)` before normalization/render. The fill also applies the collapsed preference and the closed mobile drawer state. Reported measurements: 4x CPU 1440x900 navFirst median 205 ms vs 12563 ms baseline; 390x844 196.8 ms vs 8550 ms; 1x 1440 197 ms vs 1001 ms; final `nav.innerHTML` byte-identical (32630 chars, sha256 `9d8532b4...`); counts 26/80/2/26/1721; console 0; no full measure.ps1 budget; GUI pixel not captured. The report notes occasional 600-1000 ms long tasks at 4x from rendering, not the nav fill.

**T040 - this documentation update (doc-writer, 2026-12-17).** The performance guide drift was corrected (content-visibility/anchor-jump, line numbers, T033 pending, historical budgets, sidebar wording) and T036-T039 plus reconstructed T029/T030/T032/T033/T034/T035 were recorded in Agent.MD. The coverage follow-up (`task_mxr0f0di1a89on`) completed during this update and its final evidence/hashes are included above; the T15 budget for the final tree is still unmeasured.

**Historical shipped evidence (pre-T25; superseded by the T027 live27 set).** `docs/evidence/perf-theme-shipped2-1440x900.json` and `...-390x844.json`; their `trackedSources` are pre-T25 and no longer equal the live hashes; instant comparison `perf-theme-instant-check2-1440x900.json` and `perf-theme-instant-check-390x844.json`:

| Field | 1440 shipped | 1440 instant | Extra | 390 shipped | 390 instant | Extra |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `frames.maxGapMs` | 2021 | 1742 | +279 | 1812 | 1746 | +67 |
| `longTasksDuringTheme.maxMs` | 3674 | 3517 | +157 | 3541 | 3522 | +19 |
| `delta.RecalcStyleDuration` (s) | 1.650 | 1.363 | +0.287 | 1.534 | 1.377 | +0.158 |
| `themeAnimations.maxCount` | 1081 | 162 | +919 | 878 | 160 | +718 |

All three extras are inside the T015 budget (400 ms / 400 ms / 0.50 s) on both viewports, so the shipped fade stays inside budget. Every run reports `#content` sha `cdb09352...`, zero console entries and counts 26/80/2/26/1721; marker-free equivalence is unchanged at `33471c50...` (2590102 bytes, 132 markers, `perf-theme-shipped-content-equivalence.json`).

**Border pixel recheck** (`docs/evidence/perf-theme-border-diagnosis-after.json`; intermediate PNG frames were deleted after analysis): 24 frames with 18 intermediate frames; the contrast series `10.6, 10.6, 10.1, 5.7, 2.1, -2.1, -8.8, ...` crosses zero once and settles, and the longest unchanged rounded-contrast run is the 3-frame post-fade tail rather than a mid-fade plateau. The footer reports `inThemeFade` with `transition-property: background-color, color, border-color` while visible (samples from 170 to 344 ms) and the sidebar does the same.

**Provenance and caveats.** Two shipped rounds exist: round 1 (`perf-theme-shipped-*`, 2125/2225 ms maxGap) was recorded under heavier load, round 2 is quoted because it is adjacent to the instant baseline. The round-2 instant 390x844 rerun failed with a CDP socket close, so the 390 instant baseline is round 1 (`perf-theme-instant-check-390x844.json`), recorded minutes earlier in the same session. All numbers are 4x-CPU headless; the live27 one-shot recolour is 0.937/0.899 s (historical shipped: 1.650/1.534 s) and remains the frozen residual; GUI/1x is unmeasured.

**Current evidence set** (all under `docs/evidence/`):

| Status | Files |
| --- | --- |
| prior round (pre-T036) | live27 set (`perf-theme-live27-1440x900.json`/`-390x844.json`, `perf-theme-live27-instant-1440x900.json`/`-390x844.json`, `perf-theme-live27-special.json`, `perf-theme-live27-comparison.json`, `perf-theme-live27-manifest.json`) plus `perf-theme-pixel30.json` and its six PNGs (`pixel30-sync-mid`, `-sync-settled`, `-double-peak`, `-double-return`, `-border-crossing`, `-border-settled`). pixel30 used a brand-new Edge process and profile per phase, PNG 1440x900 full-resolution `Page.startScreencast` with per-frame ack, four sessions |
| historical (T036 + coverage follow-up; fade removed by T041) | `perf-theme-border-fade-2026-12-17.json` (first pass; 1440x900, 3 sessions) and `perf-theme-border-fade-final-2026-12-17.json` (final; 1440x900 + 390x844, 5 runs, 43 source hashes; status `pass-with-caveats`). Both 1x, file://, fresh Edge process/profile per capture, PNG screencast with per-frame ack. T15 budget not re-measured; content-pending 0 nodes; table-wrap frame inset 1px. |
| reverted / not adopted | T033 `box-shadow` separator experiment (reverted by T35): no pixel or geometry evidence, not in the final implementation |
| superseded method | `perf-theme-border-special.json` and `perf-theme-border-diagnosis-after.json` (their intermediate PNG frames were deleted after analysis): their row-mean border metric mixes the 1 px grid line with the cell background; T030's isolated border column is authoritative (table grid `nearZeroFrames` 1, `crossings` 1, `maxInvertedMs` 301, `borderIntermediateFrames` 0; sidebar edge `nearZeroFrames` 0, `crossings` 1, `maxInvertedMs` 295; both fail). |
| historical (kept for provenance) | `perf-theme-final-*` (T009 instant), `perf-theme-fade-*` + decision + manifest (T015), `perf-theme-ab-decision.json`, `perf-theme-comparison.json`, `perf-theme-final-comparison.json`, `perf-theme-final-content-equivalence.json`, `perf-theme-baseline-final-*`, `perf-theme-baseline-*`, `perf-theme-baseline-manifest.json`, `perf-theme-baseline-sources.json`, `perf-theme-after-*` + `perf-theme-after-manifest.json`, `perf-theme-content-equivalence.json`, `perf-theme-instant-*` (VT era), `perf-theme-boundary/reduced-motion/http`, `perf-theme-border-diagnosis.json` (T19c before-fix evidence; its intermediate PNG frames were deleted after analysis); plus the pre-T25 `perf-theme-shipped-*`, `perf-theme-shipped2-*` and `perf-theme-instant-check*` sets (trackedSources no longer match live), and `perf-theme-pixel29*` (partial aborted capture) |
| removed in T023b | `%TEMP%` snapshots and the ad-hoc diagnosis scripts; hashes are recorded in the manifests and the %TEMP% paths in this document are provenance labels, not live directories |

### T026 closeout: budget transparency and interaction checks

**Budget transparency (no post-hoc selection).** Both shipped rounds are recorded and both are quoted.

- **Round 1** (`perf-theme-shipped-1440x900.json`, `...-390x844.json`, 12:18-12:21) against `perf-theme-instant-check-1440x900.json` and `...-390x844.json`: extras 363 ms / 518 ms / 0.340 s (1440x900) and 479 ms / 221 ms / 0.416 s (390x844). It **fails** the T15 budget on two cells: the 1440x900 longest long task extra is +518 ms and the 390x844 maxGap extra is +479 ms.
- **Round 2** (`perf-theme-shipped2-1440x900.json`, `...-390x844.json`, 12:28-12:30) against `perf-theme-instant-check2-1440x900.json` (12:36, retried after one failed attempt) and the round-1 instant 390 file: extras 279 ms / 157 ms / 0.287 s and 67 ms / 19 ms / 0.158 s. It **passes** all six cells.
- Round 2 is quoted as the final set because it is the complete paired window, not because it passes. Round 1 is kept with its failure recorded in `perf-theme-shipped-comparison.json` under `budgetTransparency`. The absolute-ms rule is load-sensitive: the same build fails one round and passes the next minutes apart, so this document does not claim the fade is always inside budget. **Bad controls:** the round-2 instant 390 run died with a CDP socket close (`perf-theme-instant-check2-390x844.json`, `status=harness-unavailable`), and the first round-2 instant 1440 attempt failed before writing evidence (the retry succeeded).

**Interaction checks** (`perf-theme-interaction-special.json`):

- **Double click:** the second click landed 324 ms into the first fade; the tree settles back on the original dark theme with zero `.theme-fade` scopes and at most one residual unrelated animation. `flashBackObserved: false`. Intermediate visual frames could not be captured because the fading tree starves JS timers, so this is a state-level result, not a pixel-level one.
- **Sidebar/content sync:** both elements report `inThemeFade` with the identical `transition-property: background-color, color, border-color` in every sample; pixel-level sync was not capturable with a JS sampler (two samples, both before the first visible commit). The border recheck screencast covers the content-side pixels.

**Border special metrics (historical row-mean method):** `nearZeroFrames: 2`, `crossings: 1`, `maxInvertedMs: 150`. This method averages the whole row and mixes the 1 px line with the cell background, so T030's isolated column is authoritative: table grid `nearZeroFrames: 1`, `crossings: 1`, `maxInvertedMs: 301`, `borderIntermediateFrames: 0`, verdict fail; sidebar edge shows the same pattern with `nearZeroFrames: 0`, `maxInvertedMs: 295`. The 80 ms border transition was therefore declared in CSS but not visible at pixel level before T036; T036 (2026-12-17) replaced the sampled rules with pseudo-element lines (see the current-tree subsection).

**Evidence index additions:** `perf-theme-interaction-special.json`, `perf-theme-border-special.json`, `perf-theme-shipped-comparison.json` (contains `budgetTransparency`), and `perf-theme-instant-check2-390x844.json` (bad control).

### T027 provenance correction: live tree recaptured

The live tree moved again after T26 (T25 changed `theme.js`, `sidebar.css` and `content.css`), so the T26 `trackedSources` (`theme.js 82c5eedf...`, `base.css cf4d0cc1...`) no longer matched the repository. T027 recaptured the current tree and re-ran the checks against it.

- **Snapshot guard:** `docs/evidence/perf-theme-live27-manifest.json` asserts live == snapshot and records `theme.js 61284e50...`, `sidebar.css 870dcc06...`, `content.css 2da404dd...`, `base.css cf4d0cc1...`; the snapshot also greps the three T25 markers (reduced-motion gate in `theme.js`, sidebar background 200 ms/border 80 ms, print-button reduced-motion suppression in `content.css`).
- **Budget** (`perf-theme-live27-comparison.json`): fade vs a same-tree reduced-motion instant arm, extras 137 ms / 110 ms / 0.181 s (1440x900) and 21 ms / -60 ms / 0.082 s (390x844); all inside the T15 400/400/0.50 thresholds. Both viewports `status=ok`, console 0, counts 26/80/2/26/1721, `#content` sha `cdb09352...`; `trackedSources` now equal the live hashes.
- **Special checks:** strict pixel evidence is `perf-theme-pixel30.json`: sidebar/content sync **pass** (24 frames, 13 intermediate, max progress delta 0.003, `sidebarPixelSyncVerified: true`, `maxDelta: 0.003`); double-click **partial** (`flashReversalFrames: 0`, `doubleClickPixelVerified: false`, the 100 ms timer was dispatched at 480 ms after the first recalculation, so a mid-fade reversal was not exercised); border **fail** (primary table-grid `nearZeroFrames: 1`, `crossings: 1`, `maxInvertedMs: 301`, `borderIntermediateFrames: 0`; sidebar right edge `maxInvertedMs: 295`, same pattern). The sparse computed-style values in `perf-theme-live27-special.json` (`nearZeroFrames 0`, `maxInvertedMs 2`) are lower bounds only and are not a pass.
- **Superseded evidence:** `perf-theme-shipped-*`, `perf-theme-shipped2-*`, `perf-theme-instant-check-*` and `perf-theme-instant-check2-1440x900.json` keep their original hashes but are now historical; their trackedSources describe the pre-T25 tree.

### Review-blocker mapping (T28/T31)

| # | T28 blocker | Resolution |
| --- | --- | --- |
| 1 | Current evidence table still listed the pre-T25 `perf-theme-shipped-*` set as current | Replaced with the live27 set plus `perf-theme-pixel30.json`/PNGs; shipped files moved to the historical row |
| 2 | Docs cited the T26 row-mean border result (`nearZeroFrames=2`, `maxInvertedMs=150`) as a pass | Isolated 1-px evidence says the 80 ms border fade is not visible: table grid `nearZeroFrames=1`, `crossings=1`, `maxInvertedMs=301`, `borderIntermediateFrames=0`, verdict fail; sidebar edge `maxInvertedMs=295` |
| 3 | Final mechanism said the 80 ms border fade "settles instead of staying inverted" | Mechanism text recorded the observed one-step switch after the surface fade and the failing pixel evidence; the T033 box-shadow experiment was later reverted by T035 and is not delivered; T036 is the later pseudo-element fix |
| 4 | T027 bullet treated the sparse computed `nearZeroFrames=0` / `maxInvertedMs=2` as a result | Relabelled as lower bounds only; pixel30 is authoritative |
| 5 | Agent.MD T026 row called the border special a pass | Marked as row-mean method, invalidated by the strict column |
| 6 | Agent.MD T021c row said the T26 border recheck passed | Marked invalidated by T030 |
| 7 | Agent.MD T023b row described the row-mean border recheck as settling | Marked historical row-mean method, superseded by T030 |
| 8 | Agent.MD T027 row used the sparse border pass | Replaced with pixel30 sync pass / double partial / border fail |
| 9 | Agent.MD section 12 quoted the pre-T25 shipped medians (2021/1812) as current | Updated to live27 fade medians 1187/1150 vs instant 1050/1129, plus pixel30 border fail |
| 10 | `perf-theme-live27-manifest.json` lacked the post-edit docs hashes | Added `docsEditedAfterCapture` with captured and current SHA-256 for docs and Agent.MD |
| 11 | A misplaced `System.Collections.Specialized.OrderedDictionary` file existed at the repository root | Deleted with an absolute-path check; `git status` now shows only evidence-class untracked files |
| 12 | Agent.MD lacked T024/T028 rows and End-of-Task entries for T016/T020/T021c/T021d/T025 | Rows and five End-of-Task entries added, with reconstructed facts where owner logs were unavailable |

### Evidence status after round 2

**No round-2 measurement exists, so this document records mechanisms and directions only. The after figures in the next section were captured before round 2 and no longer describe the current tree.**

Round 3 measured only the theme-switch path. The round-2 render granularity, navigation and deferred-loading changes still have no measurement and remain reviewed-on-paper. The figures in `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after-390x844.json`, `docs/evidence/perf-after.json` and `docs/evidence/content-equivalence.json` are round-1 values for the pre-round-2 tree; do not quote them for the current tree. The T009/T014/T015 and T036 theme numbers remain historical after T041; the live27/pixel30/border-fade evidence describes the removed fade builds. The current hard-switch verification is recorded in the T041 subsection in section 4; the earlier `perf-theme-after-*`, `perf-theme-instant-*` and `perf-theme-comparison.json` files are the round-3 View Transition record and are historical.

Two recorded distortions explain why an old and a new fingerprint cannot be compared as if nothing had changed:

1. **Render unit changed.** Round 1 inserted a whole chapter per unit. Round 2 emits a chapter shell, then one subtopic per unit, then the summary (`assets/js/render.js:244-280`). The committed DOM is intended to be identical, but the intermediate states a trace or a mid-boot query can observe are not, so a capture taken before `whenComplete()` describes a partially built document rather than a smaller complete one.
2. **The `data-math-rendered` marker moved.** `renderMathIn()` stamps the element it is handed (`assets/js/math.js:61-78`), and round 2 hands it the chapter header, every subtopic and every non-empty summary (`assets/js/render.js:244-280`). The recorded `contentSha256` was produced by `outerHTML.replace(/>\s+</g, '><')` (`tools/perf/measure.ps1:704-706`), which collapses inter-tag whitespace but strips no attributes. Any change in where the marker is written therefore changes the digest even when the visible content is identical. Round 1 already moved the marker from `#content` onto 26 chapter elements, which is why `docs/evidence/content-equivalence.json` had to prove equality with the markers removed and why the documented `33471c50...` value is the marker-free digest. Round 2 moves it again, so the current tree's raw digest matches no recorded value.

Consequence: `docs/evidence/perf-after-390x844.json`, `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after.json` and `docs/evidence/content-equivalence.json` must be re-recorded before any round-2 number is quoted, and the new `contentSha256` must be recorded as a new value rather than reconciled to the old one.

### Measured outcome (4x CPU, file:// snapshot, 3-run medians)

All numbers are from `docs/evidence/perf-baseline.json` and `docs/evidence/perf-after.json`. The round-3 theme-switch numbers are separate and appear in section 4; this table does not include them. Full per-run traces remain in `perf-baseline-*.json` and `perf-after-*.json`; verdict details are in the merged files.

**These values describe the round-1 tree only.** Round 2 changed the render granularity, the inline-math pass boundaries, the navigation hot path and the script loading mode in `index.html`, and no round-2 measurement exists. Do not carry these numbers over to the current source; see the evidence-status note above.

| Metric | Viewport | Baseline | After | Change | Result |
| --- | --- | ---: | ---: | ---: | --- |
| FCP | 1440x900 | 2160 ms | 1208 ms | -44.1% | Pass |
| FCP | 390x844 | 288 ms | 1208 ms | +319.4% | See note below |
| Longest Long Task | 1440x900 | 1825 ms | 736 ms | -59.7% | Pass |
| Longest Long Task | 390x844 | 1835 ms | 724 ms | -60.5% | Pass |
| Total Long Task time | 1440x900 | 2006 ms | 3346 ms | +66.8% | Tradeoff |
| Total Long Task time | 390x844 | 1996 ms | 3164 ms | +58.5% | Tradeoff |
| DOMContentLoaded | 1440x900 | 1978 ms | 580 ms | -70.7% | Pass |
| Scroll LayoutCount delta | 1440x900 | 71 | 44 | -38.0% | Pass |
| Scroll LayoutCount delta | 390x844 | 47 | 35 | -25.5% | Pass |
| Scroll RecalcStyleCount delta | 1440x900 | 137 | 101 | -26.3% | Not at -40% target |
| Scroll RecalcStyleCount delta | 390x844 | 149 | 122 | -18.1% | Not at -40% target |
| Chapters / subtopics / KaTeX nodes | both | 26 / 80 / 1721 | 26 / 80 / 1721 | identical | Pass |
| KaTeX errors / raw-dollar nodes / console entries | both | 0 / 0 / 0 | 0 / 0 / 0 | identical | Pass |
| Navigation normalized SHA-256 | both | baseline value | identical | 0 | Pass |
| Content normalized SHA-256 (markers removed) | both | `33471c50...` | `33471c50...` | identical | Pass |

Interpretation:

- The single worst startup block was cut by about 60% and FCP at the primary 1440x900 viewport improved by 44%. This is the intended user-visible improvement: the page becomes usable earlier and no single main-thread task dominates boot.
- Total long-task time increased because one 1825 ms task becomes roughly 22 shorter tasks that still exceed the 50 ms Long Task threshold. CPU work is spread rather than eliminated; per-task responsiveness is better. Reducing aggregate work further would require a different math strategy: the navigation optimization named in the round-1 revision of this paragraph has since shipped, and its effect is unmeasured.
- The 390x844 baseline FCP of 288 ms was anomalous relative to its 1987 ms DOMContentLoaded; the after value of 1208 ms is more consistent with a 4x-throttled boot. This metric does not meet the 20% target at 390x844, and is reported as a gap rather than being hidden.
- Scroll style recalculation fell but not by the 40% target in round 1, because the `setActive()` differential update had not been deployed at that point. That update has since shipped (see the round-2 section below), and its effect is unmeasured.
- Raw content hashes differ because the `data-math-rendered` marker moved from `#content` in the baseline to 26 chapter elements in the round-1 chunked version; round 2 moved it again onto each subtopic and summary, so this paragraph's digests describe round 1 only (see the evidence-status note above). `docs/evidence/content-equivalence.json` proves byte-identical content after removing those markers (both SHA-256 `33471c50202ea24aef11e25fbe125da4b4454a81953e8e75c87603d80b86f5e4`, 2590102 bytes); all four anchor deviations are unchanged from the baseline.

## T051 runtime performance on weak hardware (2026-12-31)

**Method.** Node CDP profiler against isolated `file://` snapshots of the tree before and after T051: headless Edge, `--disable-gpu` (software rasterisation to emulate a weak GPU), `Emulation.setCPUThrottlingRate 4`, fresh profile per run, three runs per viewport, medians in `docs/evidence/perf-t051-comparison.json`; raw runs in `docs/evidence/perf-t051-{before,after}-{desktop-1440x900,mobile-390x844}.json`. Workloads: boot until `PR_RENDER.isComplete()` plus fonts; 3 s idle rAF window at the top; 180 wheel events of `deltaY 320` at ~16 ms cadence; sidebar collapse/expand; sidebar chapter toggle; search open + first query; landing-card jump to `#topic-12`. The bundled `tools/perf/measure.ps1` still clicks the removed `#theme-toggle`, so it cannot complete on any T045+ tree and was not modified during T051.

**Diagnosis (measured on the before tree).**

- **Idle animation repainted the whole document.** With 67k elements in one scrolling layer, any main-thread animation (hero `background-position` drift, title underline flow) made Blink repaint every offscreen chapter each frame: idle at the top burned 2.83 s of main-thread Task time in a 3 s window at 4x (55.7 fps, 66.7 ms max gap), and the same invalidation ran during scrolling (22.5 fps, 138 frames over 50 ms).
- **Boot and scroll paid full-document layout and paint.** Chapters were all laid out and painted from the start: boot 8.1 s wall at 4x with 1.87 s Layout and 1.47 s RecalcStyle across 67 layouts; every scroll frame could repaint any part of the 207,000 px document.
- **Sidebar collapse promoted and repainted every chapter.** All 26 shift targets ran a transform transition at once (p95 gap 416.7 ms, 20 fps).
- **A `:has()` selector on `<body>` invalidated the whole document on unrelated changes.** `body:has(.sidebar.is-collapsed) .header-inner` made opening the search palette (a child of `<body>`) recalculate style for all 67k elements: +0.56-0.62 s RecalcStyle at 4x per open.
- **The lazy search index was built synchronously inside the open click** (125 ms handler at 4x plus the overlay paint, single long task of 700-830 ms at 4x).

**Changes.**

- `assets/css/content.css`: `.chapter` and `.landing` use `content-visibility: auto` with `contain-intrinsic-size: auto 8000px` / `auto 1300px` (12000px / 2100px at max-width 860px, from measured chapter height averages 7,853 px and 12,136 px). `overflow: clip` with `overflow-clip-margin` 28px / 32px keeps callout, table and title glows visible under paint containment.
- `assets/css/print.css`: forces `.landing` and `.chapter` back to `content-visibility: visible` and `overflow: visible` for print.
- `assets/css/layout.css`: desktop slide transition only on `.is-shift-animating`; `body.sidebar-collapsed .header-inner` (inside the desktop media query) replaces the `body:has(...)` selector.
- `assets/js/nav.js`: the collapse/expand click marks only shift targets within 160 px of the viewport with `.is-shift-animating` for 420 ms; anchor clicks use `PR_SCROLL.smoothScrollTo` and `settleAnchorJump` (snap residual <= 1.5 px, short glide above, abort when the reader scrolls away); reduced motion keeps instant jumps.
- `assets/js/scroll.js` (new, 38th deferred script, loaded before `nav.js`): `PR_SCROLL.smoothScrollTo()` re-measures the destination every frame (ease-in ramp, cruise, proportional ease-out, 1 px arrival epsilon, whole-pixel stall guard), disables scroll anchoring for the flight, restores it on arrival, and yields on wheel/touch/scroll keys or outside scroll changes. Needed because a one-shot native smooth scroll lands at the pre-flight position once passed chapters settle from estimates to real heights (measured overshoot 700-4,300 px desktop, more on mobile).
- `assets/js/search.js`: index prewarmed in <= 4 ms `requestIdleCallback` slices after completion (open mid-prewarm still builds synchronously), `plainText` skip checks without `element.matches(SKIP_TEXT)` per node, segment-based `textStream` mapping instead of one object per character, section/word jumps through `PR_SCROLL` with a small `settleScroll`/`settleMark` correction.

**Measured outcome (medians of 3, 4x CPU, `--disable-gpu`, `file://`).**

| Field | 1440x900 before | 1440x900 after | 390x844 before | 390x844 after |
| --- | ---: | ---: | ---: | ---: |
| Boot wall until render complete (ms) | 8085 | 2871 (-64.5%) | 8917 | 2364 (-73.5%) |
| Boot LayoutDuration (s) | 1.873 | 0.697 (-62.8%) | 1.987 | 0.654 (-67.1%) |
| Boot RecalcStyleDuration (s) | 1.469 | 0.344 (-76.6%) | 1.483 | 0.265 (-82.1%) |
| Boot LayoutCount | 67 | 37 | 70 | 35 |
| Idle fps / p95 gap (ms) / Task (s) | 55.7 / 33.2 / 2.83 | 60 / 16.7 / 0.76 | 57.7 / 16.8 / 2.67 | 60 / 16.8 / 0.66 |
| Scroll fps | 22.5 | 52.7 (+134%) | 25.1 | 55.2 (+120%) |
| Scroll mean gap (ms) | 44.4 | 19.0 | 39.8 | 18.1 |
| Scroll gaps > 50 ms | 138 | 7 (-94.9%) | 101 | 6 (-94.1%) |
| Scroll TaskDuration (s) | 15.88 | 3.50 (-77.9%) | 14.40 | 2.07 (-85.6%) |
| Sidebar collapse fps / p95 gap (ms) | 20.0 / 416.7 | 40.9 / 33.4 | n/a | n/a |
| Sidebar collapse TaskDuration (s) | 1.506 | 0.511 (-66.1%) | n/a | n/a |
| Chapter toggle TaskDuration (s) | 0.628 | 0.202 (-67.8%) | 0.588 | 0.128 (-78.3%) |
| Search open handler (ms) | 125.5 | 55.5 (-55.8%) | 125.9 | 54.9 (-56.4%) |
| Search window TaskDuration (s) | 1.546 | 0.435 (-71.8%) | 1.592 | 0.380 (-76.2%) |
| Anchor jump fps / p50 gap (ms) | 21.0 / 50.0 | 35.9 / 16.7 | 22.3 / 49.9 | 33.1 / 16.7 |
| Anchor jump TaskDuration (s) | 1.673 | 1.247 (-25.4%) | 1.700 | 1.294 (-23.9%) |

**Functional and visual verification.**

- Before/after regression battery (headless Edge, `file://`, 1440x900 and 390x844, zero console entries): counts 26 chapters / 80 subtopics / 2 groups / 26 chapter links / 26 Print buttons / 1721 KaTeX / 0 errors and no horizontal overflow are identical; search results, snippets, highlight marks, arrow/Enter/Esc behaviour are byte-identical for `physical quantities`, `kg`, `momentum`, `zzzz`, `/`; mobile drawer and search blur are identical; print emulation is identical and `Page.printToPDF` gives 153 pages before and after; collapse/expand/double-toggle states, header padding (31.68 px expanded, 70.4 px collapsed, 69.6 px mobile) and stored-collapse reload are identical.
- Anchors: landing card, `location.hash`, sidebar click and initial deep links (`#topic-12`, `#t01-1`, `#pa-4`, `#appendix-practical`) settle within 0.4 px of `scroll-margin-top` with the right active link; search section jump lands at 0.2-0.4 px; scrollspy sampled at eight positions per viewport is consistent with `elementFromPoint` at every sample.
- Jump edge cases: wheel interruption, superseded jump, rapid sidebar double click and reduced-motion instant jumps (0.1 px) all end with no `.anchor-jump`, restored `overflow-anchor` and working scrollspy.
- Visual: screenshots with all animations frozen at 1 s were compared pixel-wise (desktop top + five anchors, mobile top + three anchors). Remaining pixel differences are sub-pixel rasterisation/AA shifts caused by paint-containment layer snapping (layout boxes are identical: landing/chapter x 497.58, width 756.84); crops of the card edges, glows, group header and title were inspected and show the same effects.

**Remaining costs (not hidden).**

- Scroll LayoutDuration/Count rise (0.045 s -> 0.349 s, 20 -> 41 layouts on desktop) because skipped chapters lay out as they approach the viewport; net main-thread work still falls 78-86%.
- The search palette still spends one frame of 135-330 ms at 4x on software rasterisation when opening (backdrop blur raster plus the T052/T053 float-up entrance); before T051 the same open was a single 700-830 ms long task.
- Anchor jumps are smoother on average but show 2-3 first-render frames of 133-202 ms at 4x while passing chapters that were never rendered before; the before tree spread 50-100 ms frames across the whole jump.
- Mobile FCP median went 284 -> 500 ms at 4x, inside the before range (280-580 ms) and not improved; boot wall improved 73.5%.
- The document height uses chapter estimates until a chapter has been visited (`auto` remembers real heights afterwards); the scrollbar thumb settles as chapters are passed and deep links land aligned to the target's current layout position.

## T056 chapter-switch bell transition (2026-12-31)

> Superseded later the same day by T057: feedback was that the 180-760 ms uncapped bell was too fast and felt laggy. The T056 section is kept as history; the T057 curve was itself superseded by the T058 linear-deceleration buffer below.

**Change.** `assets/js/scroll.js` now drives anchor and search jumps with a normal-distribution speed curve instead of the T051 ease-in ramp, flat cruise and proportional ease-out. Position follows the normal CDF from -3.5 sigma to +3.5 sigma (Abramowitz and Stegun erf approximation), so speed starts near zero, peaks once at the midpoint and falls back near zero. The nominal flight is `clamp(180 ms, 180 ms + 0.0028 * distance, 760 ms)`, down from `clamp(300 ms, 300 ms + 0.0042 * distance, 1350 ms)`. Each frame moves the fraction of the remaining distance that the bell still has to cover, so a target that shifts while chapters settle is absorbed without a jump; if the target moves past the current offset, the flight snaps directly instead of drifting back through the thin tail. `assets/js/nav.js` `settleAnchorJump` now snaps any residual above 0.5 px in one instant step and the old second native smooth glide plus `whenScrollSettled` wait were removed. Reduced motion, wheel/touch/scroll-key interruption, scroll-anchor restore and the 1 px arrival epsilon are unchanged.

**Measured outcome (medians of 5, headless Edge 159.0.4402.78, `file://` snapshots, 1440x900 and 390x844, 1x CPU).** `jumpDoneMs` is click to removal of `html.anchor-jump`; each scenario was warmed once and reset before every run. Raw summary: `docs/evidence/perf-t056-chapter-switch.json`.

| Scenario | 1440 before | 1440 after | Change | 390 before | 390 after | Change |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| top -> topic-02 (near) | 500.0 ms | 213.5 ms | -57.3% | 525.0 ms | 229.2 ms | -56.3% |
| top -> topic-12 (mid) | 1029.0 ms | 487.1 ms | -52.7% | 1129.0 ms | 678.8 ms | -39.9% |
| top -> topic-24 (far) | 1554.2 ms | 699.8 ms | -55.0% | 1870.7 ms | 770.6 ms | -58.8% |
| top -> appendix (bottom) | 1502.7 ms | 741.2 ms | -50.7% | 1608.1 ms | 766.2 ms | -52.4% |
| appendix -> topic-12 (up) | 1149.9 ms | 708.5 ms | -38.4% | 1387.5 ms | 716.7 ms | -48.3% |

- **Landing accuracy:** every before/after run ended with the target's `scroll-margin-top` residual within 0.46 px (worst after value 0.459 px), with the target chapter open and its link active. The verification battery also covered landing-card clicks, hash changes, mobile drawer links, initial deep links (`#topic-12`, `#t01-3`, `#pa-4`), rapid superseding clicks, wheel interruption and reduced motion (16/16 checks, zero console events).
- **Speed shape:** on after runs without a frame hitch, normalized per-frame speed correlates with the Gaussian `exp(-0.5 * (3.5 * (2t/T - 1))^2)` at 0.9745-0.9972 across the measured 1440 and 390 samples (mean absolute error 0.012-0.058; peak at 0.43-0.51 of the flight). Peak speed is higher than the old flat cruise because the same distance is covered in roughly half the time with no plateau (for example 704.5 px/ms after vs 214.3 px/ms before on 1440 top -> topic-24).
- **Caveats:** headless timings vary with layout hitches while passing unrendered chapters, so medians of 5 are reported and one mobile top -> topic-12 sample with a frame hitch was excluded from the Gaussian fit only. Search jumps use the same `PR_SCROLL` curve and their existing `settleScroll`/`settleMark` correction was left unchanged; `measure.ps1` was not re-run.

## T057 chapter-switch bell transition tuned down (2026-12-31)

> Superseded by T058 (2027-01-01), which replaces this bell with the fast-cruise + linear-deceleration buffer below. Kept as history.

**Why.** T056 cut the nominal flight to `180 + 0.0028 * distance` ms (max 760 ms) with an uncapped Gaussian bell. That made the peak-to-average speed 2.8, so the midpoint of a far jump ran at roughly 700-1,100 px/ms (about 3.3x the T051 peak) and a layout hitch was followed by a huge catch-up jump. Feedback: too fast and laggy.

**Change.** `assets/js/scroll.js`: the raw speed is still the normal-distribution bell `exp(-z^2/2)` over +/-3.5 sigma, but its crest is capped at 0.45, so position follows the normalized cumulative integral (256-sample table) and the peak-to-average speed is 1.905 instead of 2.8. Nominal flight is `clamp(260 ms, 260 ms + 0.0035 * distance, 1100 ms)` (T056: 180-760 ms; T051: 300-1350 ms). The bell now advances on a clamped 64 ms frame clock, so a slow frame pauses the flight instead of producing one full catch-up jump; the clamped clock can extend wall time under hitches, which is the deliberate smoothness trade-off. `assets/js/search.js`: `settleScroll`/`settleMark` now snap any residual above 0.5 px in one instant step and the second native smooth glide plus `whenScrollSettled` wait were removed (matching `nav.js` since T056). `assets/js/nav.js` is unchanged from T056. Reduced motion, wheel/touch/scroll-key interruption, scroll-anchor restore, overshoot snap and the 1 px arrival epsilon are unchanged.

**Measured outcome (medians of 5, headless Edge 159.0.4402.78, `file://` snapshots, 1440x900 and 390x844, 1x CPU).** `jumpDoneMs` is click to removal of `html.anchor-jump`; peak speed is px/ms. Raw summary: `docs/evidence/perf-t057-chapter-switch-tune.json`.

| Scenario | 1440 T051 | 1440 T056 | 1440 T057 | 390 T051 | 390 T056 | 390 T057 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| top -> topic-02 (near) | 496.7 ms | 216.7 ms | 303.9 ms | 504.3 ms | 229.0 ms | 316.1 ms |
| top -> topic-12 (mid) | 689.2 ms | 455.3 ms | 628.3 ms | 1352.7 ms | 545.6 ms | 742.4 ms |
| top -> topic-24 (far) | 1153.9 ms | 699.6 ms | 912.7 ms | 1804.1 ms | 765.9 ms | 1120.4 ms |
| top -> appendix (bottom) | 1208.0 ms | 741.7 ms | 966.1 ms | 1866.4 ms | 766.3 ms | 1112.1 ms |
| appendix -> topic-12 (up) | 808.4 ms | 520.8 ms | 704.4 ms | 1555.9 ms | 709.8 ms | 929.1 ms |

- **Speed and smoothness:** peak speed is 47-52% lower than T056 on every scenario (1440 top -> topic-24: 728 -> 387.6 px/ms; 390 top -> appendix: 1114 -> 529.3 px/ms), roughly 1.6-1.9x the T051 peak instead of 3.3x. Movement frame p95 was 4.4-8.6 ms with 0-2 frames over 60 ms per jump, against T051's 4.3-12.5 ms p95 and 0-3 frames over 60 ms; the remaining long frames are content-visibility layout hitches that T051 also shows.
- **Wait:** T057 stays faster than T051 in every scenario (desktop -8.8% to -38.8%, mobile -37.3% to -45.1%) while being 30-46% slower than the too-fast T056. Every run ended with the target's `scroll-margin-top` residual within 0.494 px, target chapter open and link active.
- **Verification:** 16/16 browser checks pass after the tuning (sidebar, landing card, hashchange, mobile drawer, deep links, wheel interruption, rapid superseding click, reduced motion, search section/word jumps with the mark at 180.3 px), 26 chapters / 80 subtopics / 1819 KaTeX / 0 errors, zero console events, no horizontal overflow. Not run: `measure.ps1` or an HTTP pass.

## T058 fast-jump buffer with linear deceleration and chapter-row disclosure clicks (2027-01-01)

**Why.** T057's capped Gaussian bell still ended with a steep tail and a single snap step when the nominal time expired, and feedback asked for a fast jump with a buffer that decelerates linearly into the destination instead of stopping abruptly. Feedback also asked that clicking a chapter in the sidebar expand its subtopic list rather than scroll the page to the chapter's first subtopic.

**Change (scroll).** `assets/js/scroll.js` replaces the Gaussian bell with a three-part speed profile (cruise speed 1, normalized by area `0.73`): a linear ramp-up over the first `ACCEL_END = 0.12` of the flight, a constant-speed cruise through `0.12..0.58`, and a constant-deceleration buffer over the final `0.42` (speed falls linearly from cruise to exactly zero at arrival, so position follows a quadratic tail that covers about 28.8% of the distance). Position is the closed-form normalized integral (`travelProgress`), the nominal duration stays `clamp(260 ms, 260 ms + 0.0035 * distance, 1100 ms)`, and the clamped 64 ms frame clock, per-frame remaining-fraction stepping, overshoot snap, 1 px arrival epsilon, stall guard, scroll-anchor restore, interruption rules and reduced-motion path are unchanged. Peak-to-average speed is 1.37 (T057: 1.905; T056: 2.8), so the cruise is smoother and the arrival velocity reaches zero rather than snapping.

**Change (sidebar).** `assets/js/nav.js`: the sidebar click handler now treats any click inside `.nav-topic__row` (chapter link, number, title, chevron or row padding) as an accordion toggle for that chapter (exclusive open, persisted in `localStorage["pr:sidebar-open-chapter"]`) and never scrolls the page, changes the hash or calls `setActive`. Subtopics still jump through `scrollToAnchor`; a chapter without subtopics falls through to the normal anchor behaviour. Chapter links now carry `aria-controls`/`aria-expanded`, kept in sync by `setTopicOpen` alongside the toggle button. The mobile drawer stays open while a chapter row expands, and subtopic clicks still close the drawer and scroll.

**Verification.** `node --check assets/js/scroll.js` and `assets/js/nav.js`, `git diff --check` pass. Deterministic Node VM simulation of `scroll.js` at a fixed 60 Hz frame clock (`docs/evidence/perf-t058-fast-jump-buffer.json`): residual 0 px and `onDone(true)` for 1,200 / 49,482 / 186,406 / -90,000 px jumps and for a +3,000 px mid-flight target shift; cruise frames match the theoretical step within 2%; linear deceleration fit R² 0.985-0.999; final frame is 0.86-5.45% of a cruise frame. Headless Edge 159 CDP (`file://`, fresh profile, 1440x900 + 390x844): 21/21 checks pass — 26 chapters / 80 subtopics / 1,819 KaTeX / 0 errors / zero console events / zero exceptions / no overflow; chapter-row clicks (real mouse click on the link, number, title, row container, chevron; desktop and mobile drawer) expand/collapse with `scrollY` unchanged, no `anchor-jump`, no hash change and persisted state; subtopic click lands at -0.40 px desktop (1,041 ms) and -0.34 px mobile (939 ms) with the drawer closing immediately; far landing-card jump to `#topic-24` lands at 0.29 px, cruise median 306.5 px/ms vs 278.6 px/ms theory, final clean frames 428/241/57 px (deceleration fit R² 0.977, last frame 1.2% of cruise); reduced motion lands instantly. Not run: `measure.ps1`, full jump matrix or HTTP pass.

## 5 Not applied (P2)

- **Bundler, code splitting and framework migration:** excluded because the repository deliberately has no build step, package manager or runtime framework. Script order and `file://` behavior are product constraints.
- **Full-document virtual list:** excluded because this is a printable, searchable static reference with stable deep links. Offscreen containment and bounded rendering batches preserve the document model with less behavioral risk.
- **Web Worker math renderer:** excluded from the default path because Chrome's `file://` security model prevents Worker construction from a local-file page. An HTTP-only optional experiment would still require the same synchronous local fallback.
- **Additional scroll debounce/throttle:** excluded while passive events and rAF coalescing already limit updates to frames. The useful work is reducing reads and writes inside the scheduled callback.
- **Differential active-link updates:** this item moved out of this list. It was recorded here as not deployed after round 1; round 2 shipped it (link indexes, memoized anchor state, previous-state tracking, no per-frame write to every link). See "Applied optimizations (round 2)". Its effect is unmeasured, so the round-1 shortfall of 26.3% / 18.1% against the 40% target must not be read as still describing the current tree.
- **Inline-math pre-rendering in the data layer (dropped):** converting `$...$` and `$$...$$` in the topic files into KaTeX markup ahead of time would remove the per-unit auto-render pass altogether. It was dropped because reproducing the vendored auto-render's delimiter set, `ignoredClasses` and `trust` behaviour in a separate pass is easy to get subtly wrong, and because no measurement was obtainable to show the pass is worth that risk. The topic files stay plain TeX data and the contract in `docs/content-schema.md` keeps its meaning.
- **Cached `findCurrentSection()` offsets (dropped):** replacing the per-call `getBoundingClientRect()` probe in `findCurrentSection()` (`assets/js/nav.js:508-523`) with a cached offset table would remove the remaining per-frame geometry read. It was dropped because the current CSS has no `content-visibility`/`contain-intrinsic-size` rule (so the earlier estimated-height rationale no longer applies), and a cached table would need invalidation on every layout change (chunked render, font settling, sidebar expansion). The binary search over live rects stays.
- **Removing the forced layout in `beginAnchorJump()` (retained on purpose):** the deliberate `void document.documentElement.offsetHeight` at `assets/js/nav.js:603-610` stays. With no `content-visibility` in the current CSS it is a cheap correctness barrier; if estimated heights are reintroduced, it must remain before `scrollIntoView()` reads positions.
- **Render state machine: static review only, no independent verdict.** The move to per-subtopic units changes when chapters and math passes commit, so a read-only audit of that state machine by a second agent was commissioned. It was dispatched four times and every attempt ended in an upstream provider error, so **no independent verdict exists**. What was done instead is a line-by-line comparison of the round-1 baseline against the round-2 file, performed by the same agent that owns the round-2 change, which makes it a self-review rather than independent confirmation. Findings, each traced to the code:
  - State variables: `queue` and `queueIndex` keep the round-1 consumption pattern (one entry taken per `performUnit()` at `assets/js/render.js:328-332`). The defensive `queue[queueIndex] === null` skip was removed because each index is consumed exactly once by that function and no path can leave a null in the unread range.
  - Counter: `insertedCount` now increments in the close step (`assets/js/render.js:323-325`), so it counts fully built chapters instead of started ones. The `insertedCount !== queue.length` guard in `markComplete()` (`assets/js/render.js:294-299`) therefore still means every chapter is closed, and `markComplete()` is reached only when `hasPendingWork()` is false, in `runChunks()` and in `renderAll()`.
  - `forceComplete()` is unchanged (`assets/js/render.js:439-443`), and `runChunks(true)` drains through `while (hasPendingWork()) performUnit()`, so a print can still force the whole document out in one pass.
  - Insertion order is unchanged: the queue is still built as first chapter, then the deep-link chapter, then the remainder (`assets/js/render.js:394-408`), chapters are consumed in that order, subtopics in source order, and `renderChapterEnd()` appends the summary to the chapter after the body, so the summary stays last in its chapter. (T062 supersedes the deep-link reordering: the queue is now always a plain copy of the manifest order and the hash never changes document order; see `Agent.MD` section 5.)
  - The three-level scheduling fallback, `cancelScheduled()` and `failAsync()` are byte-identical to round 1.
  - DOM equivalence of the split: `renderChapterStart()` emits the former prefix and closes the body element empty; `renderChapterEnd()` emits the former suffix minus the closing `</section>` tag, which the fragment parser supplied in round 1 and which was never a text node. Because the later pieces are inserted into the live chapter element, the resulting child sequence is header, body with the subtopic elements in order, whitespace, summary, whitespace, which is the sequence round 1 produced in one parse. The body element is momentarily empty between the open and its first subtopic.
  - Math passes: the chapter-level pass at open now covers only the header, and coverage is restored per subtopic and for the summary (`assets/js/render.js:257`, `272`, `279`). The `data-math-rendered` marker consequently lands on the chapter and on every subtopic, which is the marker change recorded under evidence status.
  - Cost: the only added per-unit work is one `lastElementChild` read per subtopic (`assets/js/render.js:271`). No new tree query, no new iteration over the document, and the TeX memo cache stays bounded at 512 entries.
  - Still open, and not settleable without a browser: whether the per-subtopic math passes miss any node a chapter-wide pass would have caught, whether the 8 ms gate now actually binds, and whether the two-frame drop of the nav `is-instant` hook lands on the intended frame. **Treat the round-2 render and navigation timing changes as reviewed-on-paper until one browser pass confirms them.**
- **localStorage rendered-output cache:** excluded because large serialized KaTeX HTML creates quota, parsing, staleness and invalidation risks. Existing localStorage is reserved for small user preferences.
- **Speculative memoization or layer promotion:** excluded until traces demonstrate repeated identical work or a compositing bottleneck. Both can increase memory without improving the measured path.
- **Remote CDN substitution:** excluded because offline and double-click operation are required.

These decisions can be revisited only with new requirements or measured evidence. They are not claims that the techniques are generally ineffective.

## 6 Measurement & reproduction

### Preconditions

- Use Windows PowerShell with Microsoft Edge installed. The harness searches common Edge locations and accepts `-EdgePath` for an explicit executable.
- The isolated snapshots named below (`%TEMP%\pr-perf-baseline-snapshot`, `pr-perf-theme-*`) were captured, hashed into the `perf-theme-*-manifest.json` files and then removed in T023b/T026; the `%TEMP%` paths in this document are provenance labels, not live directories. Recreate a snapshot from the recorded source hashes when a re-run is needed. Original source backups and their manifest were at `%TEMP%\pr-perf-backup-originals`.
- Do not compare the live, modified tree directly with a baseline captured from the snapshot. Create a new isolated after snapshot and use the same URL form, viewport, CPU rate, scroll steps and repeat count. For the final theme evidence the snapshots and SHA-256 manifests are `docs/evidence/perf-theme-baseline-manifest.json`, `docs/evidence/perf-theme-final-manifest.json` and (historical) `docs/evidence/perf-theme-after-manifest.json`; the final manifest asserts that `theme.js` and `base.css` contain no `startViewTransition`, `theme-transition` or `view-transition` string.
- Close unrelated heavy workloads. Record OS, Edge and PowerShell versions from the JSON `environment` section.

### Baseline command

Run from the repository root. The execution-policy override is process-local and is needed on systems that block local `.ps1` files.

```powershell
$url = ([Uri](Join-Path $env:TEMP 'pr-perf-baseline-snapshot\index.html')).AbsoluteUri
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\measure.ps1 `
  -Url $url -Out .\docs\evidence\perf-baseline-1440x900.json `
  -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\measure.ps1 `
  -Url $url -Out .\docs\evidence\perf-baseline-390x844.json `
  -CpuThrottle 4 -Width 390 -Height 844 -ScrollSteps 60 -Repeat 3
```

For an after measurement, change only the input snapshot and output filenames. Use `-Repeat 3` for comparable medians. The standalone `-File` invocation was smoke-tested with one repeat; the published baseline numbers come from the three-repeat runs above.

### Comparison protocol

1. Confirm baseline and after JSON both have `status: "ok"`; never substitute invented values for `harness-unavailable`.
2. Compare equivalent fields under `boot`, `counts`, `console`, `scroll`, `interaction` and `structureFingerprint` for each viewport.
3. Use `viewports.<viewport>.runs` to inspect variance and the actual long-task lists. A median alone cannot explain a regression.
4. Confirm 26 chapters, 80 subtopics, 1721 KaTeX nodes, zero KaTeX errors, zero raw-dollar text nodes and zero console entries in every run.
5. Require identical normalized `#content` and `#navigation` SHA-256 values unless a change intentionally alters DOM state. Expect a deliberate difference whenever the `data-math-rendered` marker relocates, and prove content equality with the markers removed instead of accepting a changed digest. Navigation fingerprints can differ by viewport because responsive navigation state differs.
6. Compare all four anchors using the same geometry method. Check the settled `topic-12` interaction separately from the fingerprint loop.
7. Record before and after SHA-256 manifests. Do not use Git mutation commands for rollback; use the original-file backups and verify restored hashes.
8. Re-record the after set before quoting any round-2 number. The recorded after figures were captured before round 2 changed the render unit, the marker placement and the `index.html` loading mode; see "Evidence status after round 2". Capture the new `contentSha256` as a new value rather than reconciling it to the previously published one, and state in the evidence file which marker layout produced it. The round-3 theme evidence is exempt: it was recorded on the post-fix tree with its own snapshots and manifests, and it covers the theme click only.

### After commands

Recreate the current-source snapshot and run the same harness:

```powershell
$src = "D:\IdealProject\Physics Review"
$dst = Join-Path $env:TEMP 'pr-perf-after-snapshot'
if (Test-Path $dst) { Remove-Item -Recurse -Force $dst }
New-Item -ItemType Directory -Path $dst | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $dst -Recurse -Force -Exclude '.git'
$url = ([Uri](Join-Path $dst 'index.html')).AbsoluteUri
powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $src 'tools\perf\measure.ps1') `
  -Url $url -Out (Join-Path $src 'docs\evidence\perf-after-1440x900.json') `
  -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3
powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $src 'tools\perf\measure.ps1') `
  -Url $url -Out (Join-Path $src 'docs\evidence\perf-after-390x844.json') `
  -CpuThrottle 4 -Width 390 -Height 844 -ScrollSteps 60 -Repeat 3
```

To verify that the content marker relocation did not change content:

```powershell
$b = ([Uri](Join-Path $env:TEMP 'pr-perf-baseline-snapshot\index.html')).AbsoluteUri
$a = ([Uri](Join-Path $env:TEMP 'pr-perf-after-snapshot\index.html')).AbsoluteUri
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\verify-content-equivalence.ps1 `
  -BaselineUrl $b -AfterUrl $a
```

**After values:** the recorded set lives in `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after-390x844.json`, the combined `docs/evidence/perf-after.json`, and `docs/evidence/content-equivalence.json`. Those files describe the round-1 tree; after the round-2 changes they must be re-recorded before being quoted again, and the round-1 gaps stay documented in section 4 rather than smoothed over.

### Theme-switch evidence (final, T009; round-3 A/B kept as history)

Snapshots, hashes and manifests are described in section 4. Tracked-source hashes are passed as a PowerShell array, so the recorded runs use the `-Command` form; a `-File` invocation would bind a comma list as one string. Each run is started with its working directory set to the snapshot being measured, because `-TrackedSources` resolves relative paths against the process working directory; `environment.harness.sha256` then identifies the tool revision that produced the file. The HTTP run needs a local server over the snapshot it measures (the recorded round-3 set used `http://127.0.0.1:8137/index.html`).

The final evidence used the final snapshot `%TEMP%\pr-perf-theme-final-snapshot` (`docs/evidence/perf-theme-final-manifest.json`) and a same-session baseline re-run into `docs/evidence/perf-theme-baseline-final-*.json`. The example below is the 1440x900 final run; change only `-Width`/`-Height` and the output names for the other viewport or the baseline side, and start each command from inside the snapshot it measures.

```powershell
$before = ([Uri](Join-Path $env:TEMP 'pr-perf-theme-baseline-snapshot\index.html')).AbsoluteUri
$after = ([Uri](Join-Path $env:TEMP 'pr-perf-theme-after-snapshot\index.html')).AbsoluteUri
$tracked = "-TrackedSources @('assets/js/theme.js','assets/css/base.css')"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$before' -Out '.\docs\evidence\perf-theme-baseline-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3 $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$before' -Out '.\docs\evidence\perf-theme-baseline-390x844.json' -CpuThrottle 4 -Width 390 -Height 844 -ScrollSteps 60 -Repeat 3 $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-after-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3 $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-after-390x844.json' -CpuThrottle 4 -Width 390 -Height 844 -ScrollSteps 60 -Repeat 3 $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-instant-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3 -DisableViewTransition $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-instant-390x844.json' -CpuThrottle 4 -Width 390 -Height 844 -ScrollSteps 60 -Repeat 3 -DisableViewTransition $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-boundary-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 1 -BoundaryChecks $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$after' -Out '.\docs\evidence\perf-theme-reduced-motion-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 1 -BoundaryChecks -EmulateReducedMotion $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\verify-content-equivalence.ps1 -BaselineUrl $before -AfterUrl $after
```

The block above is the round-3 View Transition A/B record; `-DisableViewTransition` still exists in the harness but has no effect on the final tree, which starts no View Transition. The final measurement command is the same shape against the final snapshot:

```powershell
$final = ([Uri](Join-Path $env:TEMP 'pr-perf-theme-final-snapshot\index.html')).AbsoluteUri
$tracked = "-TrackedSources @('assets/js/theme.js','assets/css/base.css')"
# start from %TEMP%\pr-perf-theme-final-snapshot
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '.\tools\perf\measure.ps1' -Url '$final' -Out '.\docs\evidence\perf-theme-final-1440x900.json' -CpuThrottle 4 -Width 1440 -Height 900 -ScrollSteps 60 -Repeat 3 $tracked"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\tools\perf\verify-content-equivalence.ps1 -BaselineUrl $before -AfterUrl $final
```

The round-3 HTTP run used `-Url 'http://127.0.0.1:8137/index.html'` with `-Out '.\docs\evidence\perf-theme-http-1440x900.json'` and is historical.

The comparison file `docs/evidence/perf-theme-comparison.json` is the round-3 A/B summary (schemaVersion 2, historical). The final before/final summary is `docs/evidence/perf-theme-final-comparison.json`. Both are summaries, not new measurements.

## 7 Constraints

- No build step, package manager, third-party measurement dependency or new runtime dependency is permitted.
- Double-click `file://` operation and vendored KaTeX must continue to work; HTTP-only behavior cannot become mandatory.
- Documentation and code comments use English ASCII. Content, ordering, identifiers and print behavior must remain intact.
- Browser console output must remain zero during the measured workflow.
- Preserve keyboard focus, reduced-motion behavior, mobile drawer behavior, deep links and per-chapter printing while optimizing.
- Keep protocol results separate: `file://` is required for product verification, while HTTP is required for Lighthouse and network-waterfall analysis.
- Do not claim a performance improvement without comparable before/after evidence. Raw traces and individual runs are part of the evidence, not disposable debug output.
- Source ownership is task-scoped. The measurement harness and evidence do not authorize edits to site assets or other documentation.
