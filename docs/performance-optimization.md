# Performance optimization

This guide explains how to locate rendering and interaction costs, choose an appropriate fix, and reproduce the measurements for this static reference site. It separates code inspection from measured evidence: a suspicious line is not proof of a bottleneck, and an optimization is not complete until the same workload has been measured again.

## 1 Where the time goes

### 1.1 Main-thread blocking and the startup waterfall

- **Symptom:** the shell appears before the reference is usable, the first scroll is delayed, or input does not respond while the document is being built.
- **Metrics:** Long Tasks and their self time; FCP, DOMContentLoaded and load; `ScriptDuration`, `TaskDuration`, `LayoutDuration` and `RecalcStyleDuration`; script evaluation order in a reload trace.
- **Repository evidence:** KaTeX and all topic data are classic blocking scripts in `index.html:59-98`. Startup normalizes every topic and maps the complete manifest in `assets/js/main.js:27-30`. `renderAll()` inserts the first chapter synchronously and queues the rest (`assets/js/render.js:339-366`). Later chapters are appended one at a time with `insertAdjacentHTML()` in `insertChapter()` (`assets/js/render.js:238-244`), and `runChunks()` stops after the 8 ms budget (`CHUNK_BUDGET_MS` at `assets/js/render.js:203`) and reschedules through `scheduler.postTask`, `requestIdleCallback` or `setTimeout` (`assets/js/render.js:272-323`). Startup is therefore split across tasks, but the first task still parses and lays out the opening chapter synchronously.

### 1.2 Long tasks and KaTeX rendering

- **Symptom:** one long main-thread block dominates startup; scrolling or clicking immediately after navigation feels unresponsive.
- **Metrics:** Long Task duration and attribution; JavaScript self time under `katex.renderToString`, `renderMathInElement`, `renderFormula` and `renderMathIn`; KaTeX node count; heap growth after rendering.
- **Repository evidence:** every formula can call synchronous KaTeX string generation in `assets/js/render.js:38-57`. Each inserted chapter then gets its own inline-math pass in `insertChapter()` (`assets/js/render.js:243`), which calls `renderMathIn()` in `assets/js/math.js:38-55` and walks that chapter subtree. Rendering completion, not the boot script, gates navigation and print initialization through `whenComplete()` (`assets/js/main.js:35-47`). The baseline long-task distribution is recorded under `boot.<viewport>.longtasks` in `docs/evidence/perf-baseline.json`; use the trace to attribute the block rather than assuming all of it is KaTeX.

### 1.3 Frequent re-rendering and redundant DOM writes

- **Symptom:** style recalculation follows scrolling even when the active chapter does not change; navigation links repeatedly receive the same classes and attributes.
- **Metrics:** `RecalcStyleCount` and `LayoutCount` deltas during a fixed scroll; mutation records; rendering self time under `setActive`, `setTopicOpen` and class/attribute setters.
- **Repository evidence:** `setActive()` loops over all topic and subtopic links and toggles classes or attributes in `assets/js/nav.js:302-314`. `setTopicOpen()` toggles state and writes ARIA in `assets/js/nav.js:182-205`. The current-topic guard avoids some work, but subtopic changes and repeated calls can still revisit every link. Compare `scroll.<viewport>.delta` and `interaction.<viewport>` before and after a change.

### 1.4 Layout thrashing and forced synchronous layout

- **Symptom:** a scroll update or anchor jump alternates geometry reads with DOM writes, producing forced reflow warnings and layout spikes.
- **Metrics:** Recalculate Style, Layout and Forced Reflow entries; `LayoutCount`/`RecalcStyleCount` deltas; call stacks connecting `getBoundingClientRect`, `offsetHeight` and class changes.
- **Repository evidence:** `beginAnchorJump()` adds a global class and deliberately reads `offsetHeight` in `assets/js/nav.js:396-402`, forcing real chapter geometry. `html.anchor-jump .chapter` disables `content-visibility` in `assets/css/content.css:61-63`. Sidebar geometry is read in `assets/js/nav.js:331-345`, section positions are queried during scroll in `assets/js/nav.js:349-350`, and anchor realignment reads again in `assets/js/nav.js:425-432`. Initial deep links have another layout-and-realign path in `assets/js/nav.js:540-554`. Some reads are intentional correctness barriers; optimize only after tracing their cost.

### 1.5 Layout-affecting animation

- **Symptom:** collapsing the sidebar or expanding a chapter continuously changes document geometry and triggers layout/paint for the duration of the transition.
- **Metrics:** animation frames containing Layout or Paint; frame time; layout delta during theme/sidebar/expand interactions; CPU time under transition handlers.
- **Repository evidence:** content and footer animate `margin-left` and `width` in `assets/css/layout.css:10-16`. Subtopic lists animate `max-height` in `assets/css/sidebar.css:245-255`. These properties can affect layout, unlike `transform` and opacity. Reduced-motion rules remove transitions but do not make the normal path cheaper.

### 1.6 Paint and compositing

- **Symptom:** large repaint regions, expensive color/filter transitions, or excessive layers appear even without a long JavaScript task.
- **Metrics:** Paint duration and area; Layers panel changes; raster activity; Rendering panel paint flashing and layer borders.
- **Repository evidence:** theme transition rules target the root and every descendant in `assets/css/base.css:21-27`. `text-rendering: optimizeLegibility` is set on the body at `assets/css/base.css:60`, and link hover uses a filter at `assets/css/base.css:92-94`. Print-button hover also changes a filter in `assets/css/content.css:44-47`. Sidebar brand hover has another filter in `assets/css/sidebar.css:34-37`. Offscreen chapter rendering and anchor overrides are defined in `assets/css/content.css:53-63`. These are inspection candidates, not proof of a paint problem.

### 1.7 Memory and lifecycle

- **Symptom:** heap use rises after repeated navigation, printing or reinitialization; detached nodes or duplicate listeners remain after the owning view is gone.
- **Metrics:** `JSHeapUsedSize`, DOM node and listener counters; heap snapshot dominators; allocation timelines; detached DOM nodes; listener counts before and after repeated actions.
- **Repository evidence:** boot builds the complete rendered tree through `renderAll()` and `insertChapter()` (`assets/js/render.js:339-366`, `238-244`), so DOM and KaTeX allocations are inherently substantial. Navigation keeps section/link arrays and closures for the page lifetime in `assets/js/nav.js:159-171`. Print initialization is guarded against duplicate binding by the `initialized` flag in `assets/js/print.js:57-59`, and each print job owns its `afterprint` cleanup in `assets/js/print.js:32-39`. A long-lived single page does not need teardown on every scroll, but any future remount, observer or cached rendered HTML must have an explicit owner and release path.

### 1.8 Network and resource waterfall

- **Symptom:** scripts, styles or fonts arrive late and extend the critical path even when JavaScript execution is fast.
- **Metrics:** request start/wait/download timing, render-blocking resources, font requests, LCP/FCP, cache hits and transfer sizes under HTTP throttling.
- **Repository evidence:** stylesheets are linked in `index.html:22-28`, followed by the classic script sequence in `index.html:59-98`. `vendor/katex/katex.min.css:1` declares many `@font-face` families and format fallbacks. Local `file://` loading has no HTTP waterfall; use HTTP for network diagnosis and keep protocol results separate.

### 1.9 Smooth scrolling and scroll-listener work

- **Symptom:** visual scroll position lags input or anchor alignment happens after a long animated jump.
- **Metrics:** scroll-handler self time, frame consistency, long tasks during scroll, and target position after scrolling settles.
- **Repository evidence:** scroll events are coalesced through `requestAnimationFrame` in `assets/js/nav.js:360-367` and registered passively at `assets/js/nav.js:529-530`. The work inside that frame still performs section geometry reads and active-link updates. Smooth scrolling is the default in `assets/css/base.css:7-10`, with a reduced-motion override in `assets/css/base.css:138-142`.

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

`tools/perf/measure.ps1` uses only PowerShell, `System.Net.WebSockets.ClientWebSocket` and Edge's DevTools protocol. It enables Page, Performance, Log and Runtime, injects observers before navigation, applies CPU throttling, waits for load, and gathers navigation and DOM evidence.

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
| Update only links whose active state changed | Scroll calls revisit every navigation link | Fewer mutations and style invalidations | Previous topic/subtopic state must be tracked correctly | Directly applicable to `setActive()` |
| Skip no-op class, attribute and list writes | Expanded chapter or ARIA state already matches | Less DOM work | State can drift if writes are skipped incorrectly | Applicable with explicit state comparisons and regression checks |
| Replace the whole tree for each update | Application state changes broadly | Simpler rendering logic | Recreates nodes, loses state and increases allocations | Not appropriate for scroll tracking; retain the static document |

### Layout and anchor work

| Strategy | When it applies | Expected benefit | Cost and risk | This repository |
| --- | --- | --- | --- | --- |
| Batch geometry reads before writes | A handler interleaves reads and mutations | Fewer forced layouts | Requires careful phase separation | Applicable to scroll tracking after call-stack verification |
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
| Replace filters with direct color values | Hover filters trigger extra paint work | Simpler painting | Exact appearance can differ | Optional low-priority cleanup, not a startup fix |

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
- Offscreen chapters already use `content-visibility: auto`, with an explicit real-geometry mode during anchor jumps (`assets/css/content.css:53-63`).
- Scroll events already use passive registration and rAF coalescing (`assets/js/nav.js:360-367` and `529-530`).
- Chapter rendering is split by an 8 ms budget: the first chapter is inserted synchronously, later chapters are appended with `insertAdjacentHTML()` and rescheduled (`assets/js/render.js:203`, `238-244`, `272-323`). Rendering completion gates navigation and print initialization (`assets/js/main.js:35-47`).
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

### Applied source changes

- `assets/js/render.js`: the boot path now appends chapters in bounded chunks (8 ms budget) with `scheduler.postTask` → `requestIdleCallback` → `setTimeout` scheduling. A readiness API (`renderAll`, `whenComplete`, `isComplete`, `forceComplete`) gates dependent initialization. Math rendering is applied per inserted chapter.
- `assets/js/main.js`: navigation and print initialization run from `PR_RENDER.whenComplete()`; the former whole-document inline-math pass was removed because each chapter is rendered on insertion.
- `assets/js/print.js`: printing calls `PR_RENDER.forceComplete()` so a print action during boot still produces fully rendered formulas.
- `assets/js/math.js`: unchanged; its per-element `data-math-rendered` guard now also prevents duplicate rendering on each chapter.
- `assets/js/nav.js`: unchanged. The planned differential active-link update was not applied because all team model routes became unavailable mid-task. The rAF-coalesced passive scroll listener and binary section search remain as before.
- `tools/perf/measure.ps1`: waits for `PR_RENDER.whenComplete()` before capturing counts, so chunked and synchronous boot paths are compared at equivalent readiness points.

### Measured outcome (4x CPU, file:// snapshot, 3-run medians)

All numbers are from `docs/evidence/perf-baseline.json` and `docs/evidence/perf-after.json`. Full per-run traces remain in `perf-baseline-*.json` and `perf-after-*.json`; verdict details are in the merged files.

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
- Total long-task time increased because one 1825 ms task becomes roughly 22 shorter tasks that still exceed the 50 ms Long Task threshold. CPU work is spread rather than eliminated; per-task responsiveness is better. Reducing aggregate work further would require the unapplied navigation optimization and/or a different math strategy.
- The 390x844 baseline FCP of 288 ms was anomalous relative to its 1987 ms DOMContentLoaded; the after value of 1208 ms is more consistent with a 4x-throttled boot. This metric does not meet the 20% target at 390x844, and is reported as a gap rather than being hidden.
- Scroll style recalculation fell but not by the 40% target because the planned `setActive()` differential update was not deployed. This is the clearest remaining opportunity; see §5.
- Raw content hashes differ because the `data-math-rendered` marker moved from `#content` in the baseline to 26 chapter elements in the chunked version. `docs/evidence/content-equivalence.json` proves byte-identical content after removing those markers (both SHA-256 `33471c50202ea24aef11e25fbe125da4b4454a81953e8e75c87603d80b86f5e4`, 2590102 bytes); all four anchor deviations are unchanged from the baseline.

## 5 Not applied (P2)

- **Bundler, code splitting and framework migration:** excluded because the repository deliberately has no build step, package manager or runtime framework. Script order and `file://` behavior are product constraints.
- **Full-document virtual list:** excluded because this is a printable, searchable static reference with stable deep links. Offscreen containment and bounded rendering batches preserve the document model with less behavioral risk.
- **Web Worker math renderer:** excluded from the default path because Chrome's `file://` security model prevents Worker construction from a local-file page. An HTTP-only optional experiment would still require the same synchronous local fallback.
- **Additional scroll debounce/throttle:** excluded while passive events and rAF coalescing already limit updates to frames. The useful work is reducing reads and writes inside the scheduled callback.
- **Differential active-link updates (not deployed):** the planned `setActive()` change (link maps, previous-state tracking, no per-frame writes to every link) was not completed because the team model routes failed. Measured scroll RecalcStyleCount deltas fell only 26.3% / 18.1%, short of the 40% target. This is the highest-value follow-up.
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
5. Require identical normalized `#content` and `#navigation` SHA-256 values unless a change intentionally alters DOM state. Navigation fingerprints can differ by viewport because responsive navigation state differs.
6. Compare all four anchors using the same geometry method. Check the settled `topic-12` interaction separately from the fingerprint loop.
7. Record before and after SHA-256 manifests. Do not use Git mutation commands for rollback; use the original-file backups and verify restored hashes.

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

**After values:** recorded in `docs/evidence/perf-after-1440x900.json`, `docs/evidence/perf-after-390x844.json`, the combined `docs/evidence/perf-after.json`, and `docs/evidence/content-equivalence.json`. Gaps are documented in §4 rather than smoothed over.

## 7 Constraints

- No build step, package manager, third-party measurement dependency or new runtime dependency is permitted.
- Double-click `file://` operation and vendored KaTeX must continue to work; HTTP-only behavior cannot become mandatory.
- Documentation and code comments use English ASCII. Content, ordering, identifiers and print behavior must remain intact.
- Browser console output must remain zero during the measured workflow.
- Preserve keyboard focus, reduced-motion behavior, mobile drawer behavior, deep links and per-chapter printing while optimizing.
- Keep protocol results separate: `file://` is required for product verification, while HTTP is required for Lighthouse and network-waterfall analysis.
- Do not claim a performance improvement without comparable before/after evidence. Raw traces and individual runs are part of the evidence, not disposable debug output.
- Source ownership is task-scoped. The measurement harness and evidence do not authorize edits to site assets or other documentation.
