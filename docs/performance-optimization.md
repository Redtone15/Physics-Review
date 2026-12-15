# Performance optimization

This guide explains how to locate rendering and interaction costs, choose an appropriate fix, and reproduce the measurements for this static reference site. It separates code inspection from measured evidence: a suspicious line is not proof of a bottleneck, and an optimization is not complete until the same workload has been measured again.

## 1 Where the time goes

### 1.1 Main-thread blocking and the startup waterfall

- **Symptom:** the shell appears before the reference is usable, the first scroll is delayed, or input does not respond while the document is being built.
- **Metrics:** Long Tasks and their self time; FCP, DOMContentLoaded and load; `ScriptDuration`, `TaskDuration`, `LayoutDuration` and `RecalcStyleDuration`; script evaluation order in a reload trace.
- **Repository evidence:** KaTeX, the topic data and the view scripts are deferred classic scripts in `index.html:66-105`: they download in parallel while the document is parsed, then execute in document order. Startup normalizes every topic and maps the complete manifest in `assets/js/main.js:27-30`. `renderAll()` (`assets/js/render.js:394-420`) inserts the first chapter shell and its first subtopic synchronously and queues the rest as one unit of work per subtopic. Remaining work is appended with `insertAdjacentHTML()` by `openChapter()` (`assets/js/render.js:244-265`), `appendSubtopic()` (`assets/js/render.js:267-273`) and `closeChapter()` (`assets/js/render.js:275-280`). `runChunks()` (`assets/js/render.js:335-354`) stops after the 8 ms budget (`CHUNK_BUDGET_MS` at `assets/js/render.js:203`) and reschedules through `scheduler.postTask`, `requestIdleCallback` or `setTimeout` (`assets/js/render.js:356-378`). Startup is therefore split across tasks, but the first task still parses and lays out the opening chapter shell plus its first subtopic synchronously.

### 1.2 Long tasks and KaTeX rendering

- **Symptom:** one long main-thread block dominates startup; scrolling or clicking immediately after navigation feels unresponsive.
- **Metrics:** Long Task duration and attribution; JavaScript self time under `katex.renderToString`, `renderMathInElement`, `renderFormula` and `renderMathIn`; KaTeX node count; heap growth after rendering.
- **Repository evidence:** every formula can call synchronous KaTeX string generation in `assets/js/render.js:38-57`, but repeated short sources are served from a bounded memo cache: `renderTex()` checks `texCache` first (`assets/js/math.js:32-59`, key built by `texCacheKey()` at `assets/js/math.js:26-30`, cap `TEX_CACHE_LIMIT` 512 at `assets/js/math.js:23`). Inline math is typeset per emitted unit rather than per chapter: the header in `openChapter()` (`assets/js/render.js:244-265`), each subtopic in `appendSubtopic()` (`assets/js/render.js:267-273`) and each non-empty summary in `closeChapter()` (`assets/js/render.js:275-280`), all through `renderMathIn()` (`assets/js/math.js:61-78`). Rendering completion, not the boot script, gates navigation and print initialization through `whenComplete()` (`assets/js/main.js:35-47`). The baseline long-task distribution is recorded under `boot.<viewport>.longtasks` in `docs/evidence/perf-baseline.json`; use the trace to attribute the block rather than assuming all of it is KaTeX.

### 1.3 Frequent re-rendering and redundant DOM writes

- **Symptom:** style recalculation follows scrolling even when the active chapter does not change; navigation links repeatedly receive the same classes and attributes.
- **Metrics:** `RecalcStyleCount` and `LayoutCount` deltas during a fixed scroll; mutation records; rendering self time under `setActive`, `setTopicOpen` and class/attribute setters.
- **Repository evidence:** `setActive()` (`assets/js/nav.js:405-460`) writes only the entries whose state actually changed. It reads the current ids from memoized anchor state (`anchorStateById`, `anchorState()`, `assets/js/nav.js:389-403`) and returns before touching the DOM when neither the topic nor the subtopic moved (`assets/js/nav.js:417-418`). The links it does touch come from one-time indexes (`indexLinks()`, `assets/js/nav.js:156-166`), so no per-frame query over the whole link set remains. `setTopicOpen()` (`assets/js/nav.js:269-302`) resolves its row, list, toggle and precomputed ARIA labels from `topicIndex` (`assets/js/nav.js:169-185`) instead of rescanning the navigation subtree. Attribute and text writes remain guarded by `setAttributeIfChanged()` (`assets/js/nav.js:212-214`) and `setTextIfChanged()` (`assets/js/nav.js:216-218`). Compare `scroll.<viewport>.delta` and `interaction.<viewport>` before and after a change.

### 1.4 Layout thrashing and forced synchronous layout

- **Symptom:** a scroll update or anchor jump alternates geometry reads with DOM writes, producing forced reflow warnings and layout spikes.
- **Metrics:** Recalculate Style, Layout and Forced Reflow entries; `LayoutCount`/`RecalcStyleCount` deltas; call stacks connecting `getBoundingClientRect`, `offsetHeight` and class changes.
- **Repository evidence:** `beginAnchorJump()` (`assets/js/nav.js:557-563`) adds a global class and deliberately reads `offsetHeight`, forcing real chapter geometry. `html.anchor-jump .chapter` disables `content-visibility` in `assets/css/content.css:58-62`. Sidebar geometry is read in `ensureActiveVisible()` (`assets/js/nav.js:374-384`), section positions are queried during scroll by `findCurrentSection()` (`assets/js/nav.js:462-476`), and anchor realignment reads again in `realignToAnchor()` (`assets/js/nav.js:586-593`). Initial deep links have another layout-and-realign path in `jumpToElement()` (`assets/js/nav.js:723-737`). Some reads are intentional correctness barriers; optimize only after tracing their cost.
- **Read/write ordering:** `setActive()` now reads sidebar geometry before it writes the active classes when the open chapter does not change, and reads after the write when expansion has moved the links (`assets/js/nav.js:420-459`). The former per-call `sidebar.querySelector()` and the `void list.offsetHeight` reflow inside `setTopicOpen()` are gone; an instant-open hook class replaces the reflow (`markInstant()`, `scheduleInstantClear()`, `assets/js/nav.js:228-248`; `assets/css/sidebar.css:258-264`).

### 1.5 Layout-affecting animation

- **Symptom:** collapsing the sidebar or expanding a chapter continuously changes document geometry and triggers layout/paint for the duration of the transition.
- **Metrics:** animation frames containing Layout or Paint; frame time; layout delta during theme/sidebar/expand interactions; CPU time under transition handlers.
- **Repository evidence:** content and footer animate `margin-left` and `width` in `assets/css/layout.css:10-16`, and the sidebar animates `width` plus `transform` in `assets/css/sidebar.css:9`. Subtopic lists animate `max-height` and `opacity` in `assets/css/sidebar.css:245-256`. Those dimensions can affect layout, unlike `transform` and opacity. Reduced-motion rules remove transitions but do not make the normal path cheaper. A scroll-driven chapter switch now suppresses the list transition instead of animating it (`assets/js/nav.js:281-291`, `assets/css/sidebar.css:258-264`).

### 1.6 Paint and compositing

- **Symptom:** large repaint regions, expensive color/filter transitions, or excessive layers appear even without a long JavaScript task.
- **Metrics:** Paint duration and area; Layers panel changes; raster activity; Rendering panel paint flashing and layer borders.
- **Repository evidence:** theme transition rules target the root and every descendant in `assets/css/base.css:21-27`. `text-rendering: optimizeLegibility` is set on the body at `assets/css/base.css:60`, and link hover uses a filter at `assets/css/base.css:92-94`. The print-button hover no longer applies a filter: round 2 reduced it to a `color` transition (`assets/css/content.css:31-46`), so earlier revisions that pointed at a hover filter in that file are obsolete. Sidebar brand hover has another filter in `assets/css/sidebar.css:34-37`. Offscreen chapter rendering and the anchor override are defined in `assets/css/content.css:52-62`, and the independent overflow regions keep paint containment at `assets/css/content.css:107-114` and `assets/css/content.css:161-166`. These are inspection candidates, not proof of a paint problem.

### 1.7 Memory and lifecycle

- **Symptom:** heap use rises after repeated navigation, printing or reinitialization; detached nodes or duplicate listeners remain after the owning view is gone.
- **Metrics:** `JSHeapUsedSize`, DOM node and listener counters; heap snapshot dominators; allocation timelines; detached DOM nodes; listener counts before and after repeated actions.
- **Repository evidence:** boot builds the complete rendered tree through `renderAll()` and its per-unit builders (`assets/js/render.js:394-420`, `assets/js/render.js:244-280`), so DOM and KaTeX allocations are inherently substantial. Navigation keeps section, link and topic indexes, anchor-state memo entries and closures for the page lifetime in `assets/js/nav.js:156-203`. The round-2 TeX memo cache is bounded (`TEX_CACHE_LIMIT` 512 at `assets/js/math.js:23`; cleared when full at `assets/js/math.js:48`) and never caches the failed-render fallback, so it cannot grow without limit. Print initialization is guarded against duplicate binding by the `initialized` flag in `assets/js/print.js:57-60`, and each print job owns its `afterprint` cleanup in `assets/js/print.js:32-39`. A long-lived single page does not need teardown on every scroll, but any future remount, observer or cached rendered HTML must have an explicit owner and release path.

### 1.8 Network and resource waterfall

- **Symptom:** scripts, styles or fonts arrive late and extend the critical path even when JavaScript execution is fast.
- **Metrics:** request start/wait/download timing, render-blocking resources, font requests, LCP/FCP, cache hits and transfer sizes under HTTP throttling.
- **Repository evidence:** stylesheets are linked in `index.html:22-28`, followed by the deferred script sequence in `index.html:66-105`. Deferral takes the 37 script requests off the parser-blocking path: they are issued while the document is still being parsed, they no longer pause parsing, and they still execute in document order and still gate `DOMContentLoaded`. The request count is unchanged. `vendor/katex/katex.min.css:1` declares many `@font-face` families and format fallbacks. Local `file://` loading has no HTTP waterfall; use HTTP for network diagnosis and keep protocol results separate.

### 1.9 Smooth scrolling and scroll-listener work

- **Symptom:** visual scroll position lags input or anchor alignment happens after a long animated jump.
- **Metrics:** scroll-handler self time, frame consistency, long tasks during scroll, and target position after scrolling settles.
- **Repository evidence:** scroll events are coalesced through `requestAnimationFrame` in `scheduleUpdate()` (`assets/js/nav.js:505-517`) and registered passively at `assets/js/nav.js:692-694`. The frame body now returns before any geometry work when the scroll position did not move (`updateFromScroll()`, `assets/js/nav.js:487-501`), and the section probe is a binary search over a cached node list (`findCurrentSection()`, `assets/js/nav.js:462-476`). What remains inside the frame is that probe plus the differential active-link update. Smooth scrolling is the default in `assets/css/base.css:7-10`, with a reduced-motion override in `assets/css/base.css:138-142`.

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

`tools/perf/measure.ps1` uses only PowerShell, `System.Net.WebSockets.ClientWebSocket` and Edge's DevTools protocol. It enables Page, Performance, Log and Runtime, injects observers before navigation, applies CPU throttling, waits for load, waits for rendering readiness (`PR_RENDER.whenComplete()` at `tools/perf/measure.ps1:248-249`, which also covers the `data-pr-boot` marker set at `assets/js/render.js:297`), and gathers navigation and DOM evidence.

For an interaction, read `Performance.getMetrics` immediately before and after a settled action. For each cumulative counter:

```text
delta = after.value - before.value
```

Use at least `LayoutCount`, `RecalcStyleCount`, `LayoutDuration`, `RecalcStyleDuration`, `ScriptDuration`, `TaskDuration`, `Nodes` and `JSHeapUsedSize`. Time-based metrics from CDP are in seconds unless the JSON field explicitly ends in `Ms`. Heap deltas can be negative after garbage collection. The harness performs a fixed scripted scroll, theme toggle, anchor jump and structural fingerprint capture, then reports independent medians across clean-profile runs.

The published evidence files are `docs/evidence/perf-baseline-1440x900.json`, `docs/evidence/perf-baseline-390x844.json` and the combined `docs/evidence/perf-baseline.json`. Cite fields by full path: `boot.<viewport>.fcpMs`, `boot.<viewport>.longtasks`, `boot.<viewport>.navigation.domContentLoadedMs`, `scroll.<viewport>.delta.LayoutCount`, `interaction.<viewport>.themeToggle.delta.RecalcStyleCount`, `counts.<viewport>.katex` and `structureFingerprint.contentSha256`; per-run variance stays under `viewports.<viewport>.runs`. CDP reports durations in seconds, so the harness stores explicit millisecond fields (`fcpMs`, `longtaskTotalMs`, `longtaskMaxMs`, `domContentLoadedMs`, `loadMs`) and keeps the raw `metrics` deltas separately in each run.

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
| Use `content-visibility` with explicit anchor handling | Most chapters are offscreen | Less offscreen rendering work | Estimated heights can disturb direct anchor geometry | Already present; retain the real-geometry anchor contract and test all four fingerprint anchors |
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
| Limit transition selectors to changed properties/elements | Root-wide color transitions invalidate the document | Smaller style and paint scope | Visual consistency must be checked | Applicable to `html.theme-transition *` if paint profiling confirms cost |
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
- Offscreen chapters already use `content-visibility: auto`, with an explicit real-geometry mode during anchor jumps (`assets/css/content.css:52-62`).
- Scroll events already use passive registration and rAF coalescing (`assets/js/nav.js:505-517` and `assets/js/nav.js:692-694`).
- Chapter rendering is split by an 8 ms budget: the first chapter shell and its first subtopic are inserted synchronously, later units are appended with `insertAdjacentHTML()` and rescheduled (`assets/js/render.js:203`, `assets/js/render.js:244-280`, `assets/js/render.js:335-392`). Rendering completion gates navigation and print initialization (`assets/js/main.js:35-47`).
- Print and navigation initialization have guards or stable page-lifetime ownership; no additional lifecycle framework is justified.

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
- `assets/js/main.js`: navigation and print initialization run from `PR_RENDER.whenComplete()`; the former whole-document inline-math pass was removed because each chapter is rendered on insertion.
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
   - Change: `topicIndex` (`assets/js/nav.js:169-185`) holds the row, list, toggle and both precomputed labels per topic. `setTopicOpen()` (`assets/js/nav.js:269-302`) and the sidebar click handler (`assets/js/nav.js:655-668`) read from it instead of querying.
   - Files: `assets/js/nav.js`.
   - Mechanism: one query per topic moves from per-interaction to per-init, and label strings become constants instead of concatenations.
   - Expected benefit direction: fewer subtree queries and allocations on expand, collapse and scroll-driven chapter switches.
   - Unresolved: the index is built after `nav.innerHTML` is assigned, so it stays in sync; a future partial navigation update would have to rebuild it.

5. **Navigation: memoized anchor ancestry**
   - Problem: `setActive()` walked `closest(".chapter")` and re-tested the subtopic class on every scroll update.
   - Change: `anchorStateById` and `anchorState()` (`assets/js/nav.js:389-403`) memoize the resolved topic id and subtopic id per anchor id.
   - Files: `assets/js/nav.js`.
   - Mechanism: rendered chapters and subtopics never move or change identity once rendering completes, so the ancestry of an id is constant. Only resolved anchors are stored, so an unknown id still falls through to the original per-call lookup.
   - Expected benefit direction: removes an ancestor walk plus a class test from the common scroll path.
   - Unresolved: the memo has no eviction path. That is safe only while the document is never re-rendered; any future remount or content swap must clear it.

6. **Navigation: remove the forced synchronous layout on expand**
   - Problem: a scroll-driven expand set inline `transition: none`, then read `void list.offsetHeight` to adopt the new state, deliberately forcing layout in the middle of scrolling.
   - Change: an `is-instant` hook class removes the list transition for the frame that commits the new height and is dropped two frames later (`markInstant()`, `scheduleInstantClear()`, `assets/js/nav.js:228-248`; `assets/css/sidebar.css:258-264`).
   - Files: `assets/js/nav.js`, `assets/css/sidebar.css`.
   - Mechanism: the hook changes only `transition`, never a value, so the commit frame applies the new `max-height` with no animation and no style flush is needed to adopt it; dropping the class on a later frame cannot start a transition because that frame changes no value. Two frames are used because the animation-frame callback list is snapshotted per frame, so a list marked during the clearing frame would not be cleared by that same pass.
   - Expected benefit direction: one fewer forced layout per scroll-driven chapter switch.
   - Unresolved: correctness depends on the marking frame being the one that commits the height. This was checked statically against the frame semantics, not observed in a browser. See the closing entry of this section.

7. **Navigation: read-before-write and write suppression**
   - Problem: `setActive()` interleaved geometry reads with class and attribute writes, and issued identical writes unconditionally on every pass.
   - Change: when the open chapter does not change, `ensureActiveVisible()` runs before the active-state writes; when it does change, it runs after them (`assets/js/nav.js:420-459`). Writes go through `setAttributeIfChanged()`, `setTextIfChanged()` and `classList.toggle(name, force)` (`assets/js/nav.js:212-218`, `assets/js/nav.js:304-372`), and `applyCollapsed()` only stores the preference on a real change (`assets/js/nav.js:323-332`).
   - Files: `assets/js/nav.js`.
   - Mechanism: the active styles change paint only, never box geometry, so sidebar geometry can be read before those writes without being invalidated by them. Suppressing a write that would not change anything removes a mutation the engine would otherwise invalidate style for.
   - Expected benefit direction: fewer forced style-recalculation flushes per update, and fewer redundant mutations.
   - Unresolved: the paint-only premise holds for the current sidebar styles; changing them to affect layout would reintroduce the flush.

8. **Shell: deferred script loading**
   - Problem: 37 classic scripts at the end of the body blocked the parser 37 times in sequence, so neither parsing nor any later request could proceed during each evaluation.
   - Change: every body script carries `defer` (`index.html:66-105`). The inline head theme guard stays inline and is not deferred (`index.html:5-16`), so it still applies the stored theme before any stylesheet paints.
   - Files: `index.html`.
   - Mechanism: deferred scripts are fetched in parallel and executed in document order after parsing completes. KaTeX still precedes the topic files, which still precede `manifest.js` and the view scripts, so every global each script reads is already defined. `document.readyState` is `interactive` during that phase, which is why `assets/js/main.js:57-61` takes the immediate-start branch; the DOM is complete at that point because the last script is the last body element.
   - Expected benefit direction: parsing is no longer interleaved with 37 evaluations, and the 37 requests overlap instead of serializing. The request count is unchanged.
   - Unresolved: the scripts still gate `DOMContentLoaded`, since deferred scripts run before that event. Removing them from that path would require a build step, which the repository forbids by design.

9. **CSS paint redundancy**
   - Problem: `.chapter-print:hover` applied `filter: brightness(1.15)` on top of a `color` change and also listed `filter` in its transition, so one hover paid a compositing layer plus a repaint for feedback another declaration already delivered. `.content-paragraph { max-width: 100% }` could not constrain a stretched block box. The 520px block repeated `.table-wrap { padding: 0 }`, which the base rule already set. `assets/css/print.css` listed four `.sidebar-toggle[data-state=...]` selectors that no script ever sets.
   - Change: hover keeps only the `color` change (`assets/css/content.css:31-46`); the `.content-paragraph` rule was removed entirely; the duplicate padding declaration was removed; the four dead print selectors were removed (`assets/css/print.css:34-42`).
   - Files: `assets/css/content.css`, `assets/css/print.css`.
   - Mechanism: `filter` forces a layer and an extra repaint where a `color` transition alone is enough. `max-width: 100%` on a block or stretched grid item equals its own used width, so it can never bind. The removed padding declaration was identical to one already in force, and the removed print selectors could not match because no code path sets `data-state`.
   - Expected benefit direction: no layer or extra repaint on print-button hover, and one fewer rule match per paragraph.
   - Unresolved: four paint candidates were deliberately kept. `html.theme-transition *` (`assets/css/base.css:21-27`) is the dominant style-invalidation scope, but narrowing it would change which elements cross-fade, which is a behaviour change rather than a cleanup. `text-rendering: optimizeLegibility` (`assets/css/base.css:60`) shifts kerning and ligature selection, and no unmeasured claim about identical text shaping is worth making. `a:hover { filter }` (`assets/css/base.css:92-94`) is the only hover feedback on site-wide links. The sidebar brand hover filter (`assets/css/sidebar.css:34-37`) is the same kind of redundancy as the print-button filter removed here, but it lives in navigation-owned styles.

### Evidence status after round 2

**No round-2 measurement exists, so this document records mechanisms and directions only. The after figures in the next section were captured before round 2 and no longer describe the current tree.**

Two recorded distortions explain why an old and a new fingerprint cannot be compared as if nothing had changed:

1. **Render unit changed.** Round 1 inserted a whole chapter per unit. Round 2 emits a chapter shell, then one subtopic per unit, then the summary (`assets/js/render.js:244-280`). The committed DOM is intended to be identical, but the intermediate states a trace or a mid-boot query can observe are not, so a capture taken before `whenComplete()` describes a partially built document rather than a smaller complete one.
2. **The `data-math-rendered` marker moved.** `renderMathIn()` stamps the element it is handed (`assets/js/math.js:61-78`), and round 2 hands it the chapter header, every subtopic and every non-empty summary (`assets/js/render.js:244-280`). The recorded `contentSha256` was produced by `outerHTML.replace(/>\s+</g, '><')` (`tools/perf/measure.ps1:373-375`), which collapses inter-tag whitespace but strips no attributes. Any change in where the marker is written therefore changes the digest even when the visible content is identical. Round 1 already moved the marker from `#content` onto 26 chapter elements, which is why `docs/evidence/content-equivalence.json` had to prove equality with the markers removed and why the documented `33471c50...` value is the marker-free digest. Round 2 moves it again, so the current tree's raw digest matches no recorded value.

Consequence: `docs/evidence/perf-after-390x844.json`, `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after.json` and `docs/evidence/content-equivalence.json` must be re-recorded before any round-2 number is quoted, and the new `contentSha256` must be recorded as a new value rather than reconciled to the old one.

### Measured outcome (4x CPU, file:// snapshot, 3-run medians)

All numbers are from `docs/evidence/perf-baseline.json` and `docs/evidence/perf-after.json`. Full per-run traces remain in `perf-baseline-*.json` and `perf-after-*.json`; verdict details are in the merged files.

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

## 5 Not applied (P2)

- **Bundler, code splitting and framework migration:** excluded because the repository deliberately has no build step, package manager or runtime framework. Script order and `file://` behavior are product constraints.
- **Full-document virtual list:** excluded because this is a printable, searchable static reference with stable deep links. Offscreen containment and bounded rendering batches preserve the document model with less behavioral risk.
- **Web Worker math renderer:** excluded from the default path because Chrome's `file://` security model prevents Worker construction from a local-file page. An HTTP-only optional experiment would still require the same synchronous local fallback.
- **Additional scroll debounce/throttle:** excluded while passive events and rAF coalescing already limit updates to frames. The useful work is reducing reads and writes inside the scheduled callback.
- **Differential active-link updates:** this item moved out of this list. It was recorded here as not deployed after round 1; round 2 shipped it (link indexes, memoized anchor state, previous-state tracking, no per-frame write to every link). See "Applied optimizations (round 2)". Its effect is unmeasured, so the round-1 shortfall of 26.3% / 18.1% against the 40% target must not be read as still describing the current tree.
- **Inline-math pre-rendering in the data layer (dropped):** converting `$...$` and `$$...$$` in the topic files into KaTeX markup ahead of time would remove the per-unit auto-render pass altogether. It was dropped because reproducing the vendored auto-render's delimiter set, `ignoredClasses` and `trust` behaviour in a separate pass is easy to get subtly wrong, and because no measurement was obtainable to show the pass is worth that risk. The topic files stay plain TeX data and the contract in `docs/content-schema.md` keeps its meaning.
- **Cached `findCurrentSection()` offsets (dropped):** replacing the per-call `getBoundingClientRect()` probe in `findCurrentSection()` (`assets/js/nav.js:462-476`) with a cached offset table would remove the remaining per-frame geometry read. It was dropped because `content-visibility: auto` (`assets/css/content.css:52-56`) makes a chapter's height an estimate until that chapter has been laid out, so a cached table would be wrong for exactly the chapters that have not rendered yet, and would drift each time a chapter swaps its `contain-intrinsic-size` placeholder for real height. The binary search over live rects stays.
- **Removing the forced layout in `beginAnchorJump()` (retained on purpose):** the deliberate `void document.documentElement.offsetHeight` at `assets/js/nav.js:557-563` stays. It is the correctness barrier that replaces estimated chapter heights with real ones before `scrollIntoView()` reads positions; without it an anchor jump can land against an estimated height. This is the one place where a visible synchronous layout is cheaper than the misplacement it prevents.
- **Render state machine: static review only, no independent verdict.** The move to per-subtopic units changes when chapters and math passes commit, so a read-only audit of that state machine by a second agent was commissioned. It was dispatched four times and every attempt ended in an upstream provider error, so **no independent verdict exists**. What was done instead is a line-by-line comparison of the round-1 baseline against the round-2 file, performed by the same agent that owns the round-2 change, which makes it a self-review rather than independent confirmation. Findings, each traced to the code:
  - State variables: `queue` and `queueIndex` keep the round-1 consumption pattern (one entry taken per `performUnit()` at `assets/js/render.js:328-332`). The defensive `queue[queueIndex] === null` skip was removed because each index is consumed exactly once by that function and no path can leave a null in the unread range.
  - Counter: `insertedCount` now increments in the close step (`assets/js/render.js:323-325`), so it counts fully built chapters instead of started ones. The `insertedCount !== queue.length` guard in `markComplete()` (`assets/js/render.js:294-299`) therefore still means every chapter is closed, and `markComplete()` is reached only when `hasPendingWork()` is false, in `runChunks()` and in `renderAll()`.
  - `forceComplete()` is unchanged (`assets/js/render.js:439-443`), and `runChunks(true)` drains through `while (hasPendingWork()) performUnit()`, so a print can still force the whole document out in one pass.
  - Insertion order is unchanged: the queue is still built as first chapter, then the deep-link chapter, then the remainder (`assets/js/render.js:394-408`), chapters are consumed in that order, subtopics in source order, and `renderChapterEnd()` appends the summary to the chapter after the body, so the summary stays last in its chapter.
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
- Keep the original isolated snapshot at `%TEMP%\pr-perf-baseline-snapshot`. Original source backups and their manifest are at `%TEMP%\pr-perf-backup-originals`.
- Do not compare the live, modified tree directly with a baseline captured from the snapshot. Create a new isolated after snapshot and use the same URL form, viewport, CPU rate, scroll steps and repeat count.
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
8. Re-record the after set before quoting any round-2 number. The recorded after figures were captured before round 2 changed the render unit, the marker placement and the `index.html` loading mode; see "Evidence status after round 2". Capture the new `contentSha256` as a new value rather than reconciling it to the previously published one, and state in the evidence file which marker layout produced it.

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

**After values:** the recorded set lives in `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after-390x844.json`, the combined `docs/evidence/perf-after.json`, and `docs/evidence/content-equivalence.json`. Those files describe the round-1 tree; after the round-2 changes they must be re-recorded before being quoted again, and the round-1 gaps stay documented in §4 rather than smoothed over.

## 7 Constraints

- No build step, package manager, third-party measurement dependency or new runtime dependency is permitted.
- Double-click `file://` operation and vendored KaTeX must continue to work; HTTP-only behavior cannot become mandatory.
- Documentation and code comments use English ASCII. Content, ordering, identifiers and print behavior must remain intact.
- Browser console output must remain zero during the measured workflow.
- Preserve keyboard focus, reduced-motion behavior, mobile drawer behavior, deep links and per-chapter printing while optimizing.
- Keep protocol results separate: `file://` is required for product verification, while HTTP is required for Lighthouse and network-waterfall analysis.
- Do not claim a performance improvement without comparable before/after evidence. Raw traces and individual runs are part of the evidence, not disposable debug output.
- Source ownership is task-scoped. The measurement harness and evidence do not authorize edits to site assets or other documentation.
