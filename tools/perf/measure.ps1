[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)]
  [string]$Url,
  [Parameter(Mandatory = $true)]
  [string]$Out,
  [double]$CpuThrottle = 4,
  [int]$Width = 1440,
  [int]$Height = 900,
  [int]$ScrollSteps = 60,
  [int]$Repeat = 3,
  [string]$EdgePath = "",
  [switch]$BoundaryChecks,
  [switch]$EmulateReducedMotion,
  [switch]$DisableViewTransition,
  [string[]]$TrackedSources = @()
)

$ErrorActionPreference = "Stop"
$script:CdpSocket = $null
$script:CdpNextId = 0
$script:CdpEvents = New-Object System.Collections.ArrayList

function Get-EdgePath {
  if ($EdgePath) {
    $resolved = Resolve-Path -LiteralPath $EdgePath -ErrorAction Stop
    return $resolved.Path
  }
  $candidates = @(
    (Join-Path ${env:ProgramFiles(x86)} "Microsoft\Edge\Application\msedge.exe"),
    (Join-Path $env:ProgramFiles "Microsoft\Edge\Application\msedge.exe"),
    (Join-Path $env:LOCALAPPDATA "Microsoft\Edge\Application\msedge.exe")
  )
  foreach ($candidate in $candidates) {
    if ($candidate -and (Test-Path -LiteralPath $candidate)) { return $candidate }
  }
  throw "Microsoft Edge was not found. Pass -EdgePath with the full msedge.exe path."
}

function Get-FreePort {
  $listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, 0)
  $listener.Start()
  $port = ([System.Net.IPEndPoint]$listener.LocalEndpoint).Port
  $listener.Stop()
  return $port
}

function Receive-CdpMessage {
  param([int]$TimeoutMs = 30000)
  $stream = New-Object System.IO.MemoryStream
  $buffer = New-Object byte[] 65536
  $cts = New-Object System.Threading.CancellationTokenSource
  $cts.CancelAfter($TimeoutMs)
  try {
    do {
      $segment = New-Object System.ArraySegment[byte](, $buffer)
      $task = $script:CdpSocket.ReceiveAsync($segment, $cts.Token)
      $task.GetAwaiter().GetResult()
      $result = $task.Result
      if ($result.MessageType -eq [System.Net.WebSockets.WebSocketMessageType]::Close) {
        throw "The CDP WebSocket closed unexpectedly."
      }
      $stream.Write($buffer, 0, $result.Count)
    } while (-not $result.EndOfMessage)
    $text = [System.Text.Encoding]::UTF8.GetString($stream.ToArray())
    return ($text | ConvertFrom-Json)
  } finally {
    $cts.Dispose()
    $stream.Dispose()
  }
}

function Invoke-Cdp {
  param(
    [Parameter(Mandatory = $true)][string]$Method,
    [hashtable]$Params = @{},
    [int]$TimeoutMs = 30000
  )
  $script:CdpNextId += 1
  $id = $script:CdpNextId
  $payload = @{ id = $id; method = $Method; params = $Params } | ConvertTo-Json -Depth 20 -Compress
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($payload)
  $segment = New-Object System.ArraySegment[byte](, $bytes)
  $sendTask = $script:CdpSocket.SendAsync(
    $segment,
    [System.Net.WebSockets.WebSocketMessageType]::Text,
    $true,
    [System.Threading.CancellationToken]::None
  )
  [void]$sendTask.GetAwaiter().GetResult()
  while ($true) {
    $message = Receive-CdpMessage -TimeoutMs $TimeoutMs
    if ($message.id -eq $id) {
      if ($message.error) { throw "CDP $Method failed: $($message.error | ConvertTo-Json -Compress)" }
      return $message.result
    }
    if ($message.method) { [void]$script:CdpEvents.Add($message) }
  }
}

function Wait-CdpEvent {
  param(
    [Parameter(Mandatory = $true)][string]$Method,
    [int]$TimeoutMs = 30000
  )
  $watch = [System.Diagnostics.Stopwatch]::StartNew()
  while ($watch.ElapsedMilliseconds -lt $TimeoutMs) {
    for ($i = 0; $i -lt $script:CdpEvents.Count; $i += 1) {
      if ($script:CdpEvents[$i].method -eq $Method) {
        $event = $script:CdpEvents[$i]
        $script:CdpEvents.RemoveAt($i)
        return $event
      }
    }
    $remaining = [Math]::Max(1, $TimeoutMs - [int]$watch.ElapsedMilliseconds)
    $message = Receive-CdpMessage -TimeoutMs $remaining
    if ($message.method) { [void]$script:CdpEvents.Add($message) }
  }
  throw "Timed out waiting for CDP event $Method."
}

function Invoke-PageScript {
  param([Parameter(Mandatory = $true)][string]$Expression)
  $result = Invoke-Cdp -Method "Runtime.evaluate" -TimeoutMs 60000 -Params @{
    expression = $Expression
    awaitPromise = $true
    returnByValue = $true
    userGesture = $true
  }
  if ($result.exceptionDetails) {
    throw "Runtime.evaluate failed: $($result.exceptionDetails | ConvertTo-Json -Depth 10 -Compress)"
  }
  return $result.result.value
}

function Get-PerformanceMetrics {
  $response = Invoke-Cdp -Method "Performance.getMetrics"
  $metrics = [ordered]@{}
  foreach ($entry in $response.metrics) { $metrics[$entry.name] = $entry.value }
  return $metrics
}

function Get-MetricDelta {
  param($Before, $After)
  $delta = [ordered]@{}
  foreach ($name in $Before.Keys) {
    if ($After.Contains($name)) { $delta[$name] = [double]$After[$name] - [double]$Before[$name] }
  }
  return $delta
}

function Get-Median {
  param($Values)
  $numbers = @($Values | Where-Object { $null -ne $_ } | ForEach-Object { [double]$_ } | Sort-Object)
  if (-not $numbers.Count) { return $null }
  $middle = [int][Math]::Floor($numbers.Count / 2)
  if ($numbers.Count % 2 -eq 1) { return $numbers[$middle] }
  return ($numbers[$middle - 1] + $numbers[$middle]) / 2
}

function Get-MedianMetrics {
  param($Runs, $Section, $Property)
  $result = [ordered]@{}
  $first = $Runs[0]
  $source = if ($Section) { $first.$Section.$Property } else { $first.$Property }
  foreach ($name in $source.Keys) {
    $values = foreach ($run in $Runs) {
      $metrics = if ($Section) { $run.$Section.$Property } else { $run.$Property }
      $metrics[$name]
    }
    $result[$name] = Get-Median $values
  }
  return $result
}

function Get-Sha256Text {
  param([string]$Text)
  $algorithm = [System.Security.Cryptography.SHA256]::Create()
  try {
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($Text)
    return ([System.BitConverter]::ToString($algorithm.ComputeHash($bytes))).Replace("-", "").ToLowerInvariant()
  } finally {
    $algorithm.Dispose()
  }
}

function Get-ConsoleEntries {
  $entries = @()
  foreach ($event in $script:CdpEvents) {
    if ($event.method -eq "Runtime.consoleAPICalled") {
      $args = @($event.params.args | ForEach-Object {
        if ($null -ne $_.value) { $_.value } elseif ($_.description) { $_.description } else { $_.type }
      })
      $entries += [ordered]@{
        source = "Runtime.consoleAPICalled"
        level = $event.params.type
        text = ($args -join " ")
        timestamp = $event.params.timestamp
      }
    } elseif ($event.method -eq "Runtime.exceptionThrown") {
      $detail = $event.params.exceptionDetails
      $entries += [ordered]@{
        source = "Runtime.exceptionThrown"
        level = "error"
        text = if ($detail.exception.description) { $detail.exception.description } else { $detail.text }
        timestamp = $detail.timestamp
      }
    } elseif ($event.method -eq "Log.entryAdded") {
      $entries += [ordered]@{
        source = "Log.entryAdded"
        level = $event.params.entry.level
        text = $event.params.entry.text
        timestamp = $event.params.entry.timestamp
      }
    }
  }
  return $entries
}

$instrumentation = @'
(function () {
  "use strict";
  var state = { longtasks: [], cls: 0, fcp: null };
  window.__PR_PERF__ = state;
  function observe(type, callback) {
    if (!window.PerformanceObserver || !PerformanceObserver.supportedEntryTypes ||
        PerformanceObserver.supportedEntryTypes.indexOf(type) < 0) return;
    try {
      var observer = new PerformanceObserver(function (list) {
        list.getEntries().forEach(callback);
      });
      observer.observe({ type: type, buffered: true });
    } catch (error) {}
  }
  observe("longtask", function (entry) {
    state.longtasks.push({ name: entry.name, startTime: entry.startTime, duration: entry.duration });
  });
  observe("paint", function (entry) {
    if (entry.name === "first-contentful-paint") state.fcp = entry.startTime;
  });
  observe("layout-shift", function (entry) {
    if (!entry.hadRecentInput) state.cls += entry.value;
  });
}());
'@

$captureScript = @'
(async function () {
  "use strict";
  // Wait for the renderer to finish its chunked boot before measuring counts.
  // Older snapshots without the readiness marker settle on the next frame.
  if (window.PR_RENDER && typeof window.PR_RENDER.whenComplete === "function") {
    await new Promise(function (resolve) { window.PR_RENDER.whenComplete(resolve); });
  } else {
    await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  }
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  var perf = window.__PR_PERF__ || { longtasks: [], cls: 0, fcp: null };
  var navigation = performance.getEntriesByType("navigation")[0];
  var content = document.getElementById("content");
  var rawDollarNodes = 0;
  if (content) {
    var walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf("$") >= 0) rawDollarNodes += 1;
    }
  }
  return {
    boot: {
      fcpMs: perf.fcp,
      cls: perf.cls,
      navigation: navigation ? {
        responseEndMs: navigation.responseEnd,
        domInteractiveMs: navigation.domInteractive,
        domContentLoadedMs: navigation.domContentLoadedEventEnd,
        loadMs: navigation.loadEventEnd
      } : null,
      longtasks: perf.longtasks,
      longtaskCount: perf.longtasks.length,
      longtaskTotalMs: perf.longtasks.reduce(function (sum, item) { return sum + item.duration; }, 0),
      longtaskMaxMs: perf.longtasks.reduce(function (max, item) { return Math.max(max, item.duration); }, 0)
    },
    counts: {
      chapters: document.querySelectorAll(".chapter").length,
      subtopics: document.querySelectorAll(".subtopic").length,
      navGroups: document.querySelectorAll(".nav-group").length,
      katex: document.querySelectorAll(".katex").length,
      katexErrors: document.querySelectorAll(".katex-error").length,
      rawDollarNodes: rawDollarNodes,
      printButtons: document.querySelectorAll(".chapter-print").length,
      domElements: document.getElementsByTagName("*").length,
      horizontalOverflow: document.scrollingElement.scrollWidth > window.innerWidth
    }
  };
}());
'@

$scrollScript = @'
(async function () {
  "use strict";
  var steps = Number(window.__PR_SCROLL_STEPS__);
  window.scrollTo({ top: 0, behavior: "instant" });
  await new Promise(function (resolve) { setTimeout(resolve, 50); });
  for (var i = 0; i < steps; i += 1) {
    window.scrollBy({ top: 600, behavior: "instant" });
    await new Promise(function (resolve) { setTimeout(resolve, 16); });
  }
  await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  return { scrollY: window.scrollY, scrollHeight: document.scrollingElement.scrollHeight };
}());
'@

$settleScript = @'
(async function () {
  "use strict";
  await new Promise(function (resolve) { setTimeout(resolve, 350); });
  await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
  return true;
}());
'@

$themeFrameScript = @'
(async function () {
  "use strict";
  var button = document.getElementById("theme-toggle");
  if (!button) return { error: "theme-toggle button missing" };
  var root = document.documentElement;
  var before = root.getAttribute("data-theme");
  var stamps = [];
  var activeFrames = 0;
  var windowMs = 600;
  var maxFrames = 400;
  var scopeAtClick = null;
  var scopeFirstFrame = null;
  // Track View Transition animations through the same window. A cross-fade is
  // implemented as ::view-transition-* pseudo-element animations.
  var viewTransitionApiAvailable = typeof document.startViewTransition === "function";
  var viewTransitionNames = [];
  function countViewTransitionAnimations() {
    var count = 0;
    try {
      var list = document.getAnimations();
      for (var i = 0; i < list.length; i += 1) {
        var name = list[i].animationName || "";
        var pseudo = (list[i].effect && list[i].effect.pseudoElement) || "";
        if (name.indexOf("view-transition") === 0 || pseudo.indexOf("::view-transition") === 0) {
          count += 1;
          var label = name || pseudo;
          if (label && viewTransitionNames.indexOf(label) < 0) viewTransitionNames.push(label);
        }
      }
    } catch (error) {}
    return count;
  }
  var viewTransitionMax = 0;
  var viewTransitionFrames = 0;
  var viewTransitionFirstSeenMs = null;
  // Count every running animation/transition in the document, not only View
  // Transition pseudo-elements, so a CSS cross-fade build is measurable too.
  var themeAnimationMax = 0;
  var themeAnimationFrames = 0;
  var themeAnimationFirstSeenMs = null;
  var themeAnimationLabels = [];
  function sampleThemeAnimations(now) {
    var count = 0;
    try {
      var list = document.getAnimations();
      for (var i = 0; i < list.length; i += 1) {
        count += 1;
        var label = "";
        if (list[i].transitionProperty) label = "transition:" + list[i].transitionProperty;
        else if (list[i].animationName) label = "animation:" + list[i].animationName;
        else if (list[i].effect && list[i].effect.pseudoElement) label = list[i].effect.pseudoElement;
        if (label && themeAnimationLabels.indexOf(label) < 0) themeAnimationLabels.push(label);
      }
    } catch (error) {}
    if (count > themeAnimationMax) themeAnimationMax = count;
    if (count > 0) {
      themeAnimationFrames += 1;
      if (themeAnimationFirstSeenMs === null) themeAnimationFirstSeenMs = now - clickAt;
    }
    return count;
  }
  var start = performance.now();
  button.click();
  var clickAt = performance.now();
  // The handler runs synchronously, so this sample sees the transition class
  // exactly as the click left it (before any timer or frame has removed it).
  // This is a LEGACY scope probe: the .theme-transition class no longer exists
  // after the round-3 fix, so it is only meaningful on pre-fix trees.
  scopeAtClick = {
    sampledAtMs: performance.now() - clickAt,
    transitionElements: document.querySelectorAll("html.theme-transition, html.theme-transition *").length,
    transitionClassActive: root.classList.contains("theme-transition"),
    domElements: document.getElementsByTagName("*").length
  };
  await new Promise(function (resolve) {
    function tick(now) {
      if (!stamps.length) {
        scopeFirstFrame = {
          sampledAtMs: now - clickAt,
          transitionElements: document.querySelectorAll("html.theme-transition, html.theme-transition *").length,
          transitionClassActive: root.classList.contains("theme-transition")
        };
      }
      var viewTransitionCount = countViewTransitionAnimations();
      if (viewTransitionCount > viewTransitionMax) viewTransitionMax = viewTransitionCount;
      if (viewTransitionCount > 0) {
        viewTransitionFrames += 1;
        if (viewTransitionFirstSeenMs === null) viewTransitionFirstSeenMs = now - clickAt;
      }
      sampleThemeAnimations(now);
      stamps.push(now);
      if (root.classList.contains("theme-transition")) activeFrames += 1;
      if (now - start < windowMs && stamps.length < maxFrames) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });
  // Let the PerformanceObserver deliver buffered long-task entries and let any
  // queued transition timer fire before the post-window samples are taken.
  await new Promise(function (resolve) { setTimeout(resolve, 250); });
  var scopeAfterSettle = {
    sampledAtMs: performance.now() - clickAt,
    transitionElements: document.querySelectorAll("html.theme-transition, html.theme-transition *").length,
    transitionClassActive: root.classList.contains("theme-transition")
  };
  var viewTransitionAfterSettle = countViewTransitionAnimations();
  var themeAnimationsAfterSettle = sampleThemeAnimations(performance.now());
  var gaps = [];
  for (var i = 1; i < stamps.length; i += 1) gaps.push(stamps[i] - stamps[i - 1]);
  var sorted = gaps.slice().sort(function (a, b) { return a - b; });
  function pick(p) {
    if (!sorted.length) return null;
    var index = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
    return sorted[index];
  }
  function countOver(limit) {
    var total = 0;
    for (var j = 0; j < gaps.length; j += 1) if (gaps[j] > limit) total += 1;
    return total;
  }
  var instrumentation = window.__PR_PERF__ || { longtasks: [] };
  var themeLongtasks = [];
  for (var k = 0; k < instrumentation.longtasks.length; k += 1) {
    if (instrumentation.longtasks[k].startTime >= clickAt) themeLongtasks.push(instrumentation.longtasks[k]);
  }
  var measuredMs = stamps.length ? stamps[stamps.length - 1] - clickAt : 0;
  return {
    before: before,
    after: root.getAttribute("data-theme"),
    windowMs: windowMs,
    frames: {
      count: stamps.length,
      measuredMs: measuredMs,
      firstFrameDelayMs: stamps.length ? Math.max(0, stamps[0] - clickAt) : null,
      meanGapMs: gaps.length ? measuredMs / gaps.length : null,
      p50GapMs: pick(0.5),
      p95GapMs: pick(0.95),
      maxGapMs: sorted.length ? sorted[sorted.length - 1] : null,
      over16Ms: countOver(16.7),
      over33Ms: countOver(33),
      over50Ms: countOver(50),
      over100Ms: countOver(100),
      classActiveFrames: activeFrames
    },
    longTasksDuringTheme: {
      count: themeLongtasks.length,
      totalMs: themeLongtasks.reduce(function (sum, item) { return sum + item.duration; }, 0),
      maxMs: themeLongtasks.reduce(function (max, item) { return Math.max(max, item.duration); }, 0)
    },
    legacyThemeTransitionScope: { atClick: scopeAtClick, firstFrame: scopeFirstFrame, afterSettle: scopeAfterSettle },
    viewTransitionApiAvailable: viewTransitionApiAvailable,
    viewTransitionAnimations: viewTransitionMax,
    viewTransitionFramesWithAnimations: viewTransitionFrames,
    viewTransitionFirstSeenMs: viewTransitionFirstSeenMs,
    viewTransitionAnimationNames: viewTransitionNames,
    viewTransitionAfterSettle: viewTransitionAfterSettle,
    themeAnimations: {
      maxCount: themeAnimationMax,
      framesWithAnimations: themeAnimationFrames,
      firstSeenMs: themeAnimationFirstSeenMs,
      labels: themeAnimationLabels,
      afterSettle: themeAnimationsAfterSettle
    }
  };
}());
'@

$boundaryScript = @'
(async function () {
  "use strict";
  function twoFrames() {
    return new Promise(function (resolve) {
      requestAnimationFrame(function () { requestAnimationFrame(resolve); });
    });
  }
  function delay(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  if (!button) return { error: "theme-toggle button missing" };
  var report = {
    protocol: location.protocol,
    startTheme: root.getAttribute("data-theme"),
    supportsViewTransition: typeof document.startViewTransition === "function",
    reducedMotionMatches: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    normalToggle: null,
    skipTransition: null,
    viewTransitionFallback: null,
    reducedMotionCss: null
  };
  // Count View Transition calls without changing the normal path.
  var original = document.startViewTransition;
  var calls = 0;
  var wrapped = null;
  if (typeof original === "function") {
    wrapped = function () { calls += 1; return original.apply(document, arguments); };
    document.startViewTransition = wrapped;
  }
  var before = root.getAttribute("data-theme");
  var callsBefore = calls;
  button.click();
  await delay(400);
  await twoFrames();
  report.normalToggle = {
    before: before,
    after: root.getAttribute("data-theme"),
    viewTransitionCalls: calls - callsBefore,
    themeTransitionClassPresent: root.classList.contains("theme-transition"),
    transitionSelectorElements: document.querySelectorAll("html.theme-transition, html.theme-transition *").length
  };
  // Mid-flight double toggle: the second click lands inside the 150 ms cross-fade
  // and must skip the previous transition without breaking boot/print state.
  var skipStartTheme = root.getAttribute("data-theme");
  button.click();
  await delay(100);
  button.click();
  await delay(80);
  await twoFrames();
  report.skipTransition = {
    startTheme: skipStartTheme,
    endTheme: root.getAttribute("data-theme"),
    clicks: 2,
    noTransitionClassPresent: root.classList.contains("no-transition"),
    printApiPresent: typeof window.PR_PRINT === "object",
    printButtons: document.querySelectorAll(".chapter-print").length,
    renderComplete: window.PR_RENDER && typeof window.PR_RENDER.isComplete === "function"
      ? window.PR_RENDER.isComplete()
      : null,
    beforePrintError: null,
    afterPrintError: null
  };
  try { window.dispatchEvent(new Event("beforeprint")); } catch (error) {
    report.skipTransition.beforePrintError = String(error && error.message ? error.message : error);
  }
  try { window.dispatchEvent(new Event("afterprint")); } catch (error) {
    report.skipTransition.afterPrintError = String(error && error.message ? error.message : error);
  }
  // The CSS rule check needs CSSOM; file:// stylesheets are treated as opaque
  // origins, so the rule text is only readable over HTTP. Record both facts.
  report.reducedMotionCss = {
    mediaMatches: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    ruleText: null,
    scanError: null,
    sheetsRead: 0
  };
  try {
    var sheets = document.styleSheets;
    for (var s = 0; s < sheets.length; s += 1) {
      try {
        var rules = sheets[s].cssRules;
        report.reducedMotionCss.sheetsRead += 1;
      } catch (sheetError) {
        if (!report.reducedMotionCss.scanError) {
          report.reducedMotionCss.scanError = String(sheetError && sheetError.message ? sheetError.message : sheetError);
        }
        continue;
      }
      for (var r = 0; r < rules.length; r += 1) {
        if (!rules[r].media || rules[r].media.mediaText.indexOf("prefers-reduced-motion") < 0) continue;
        var inner = rules[r].cssRules || [];
        for (var q = 0; q < inner.length; q += 1) {
          var text = inner[q].cssText || "";
          if (text.indexOf("view-transition") >= 0 && text.indexOf("animation") >= 0 && text.indexOf("none") >= 0) {
            report.reducedMotionCss.ruleText = text;
          }
        }
      }
    }
  } catch (error) {
    report.reducedMotionCss.scanError = String(error && error.message ? error.message : error);
  }
  // Fallback path: with the API removed the theme must still switch immediately.
  var fbBefore = root.getAttribute("data-theme");
  var fbCalls = calls;
  var fbError = null;
  var apiVisibleBeforeToggle = typeof document.startViewTransition === "function";
  try { document.startViewTransition = undefined; } catch (error) {}
  try { button.click(); } catch (error) { fbError = String(error && error.message ? error.message : error); }
  await delay(120);
  await twoFrames();
  report.viewTransitionFallback = {
    apiVisibleBeforeToggle: apiVisibleBeforeToggle,
    apiPresentForToggle: typeof document.startViewTransition === "function",
    before: fbBefore,
    after: root.getAttribute("data-theme"),
    viewTransitionCalls: calls - fbCalls,
    error: fbError
  };
  if (wrapped) document.startViewTransition = wrapped;
  // Persistence: a known value is written through the public API, then the
  // harness reloads the page and checks the restored document.
  window.PR_THEME.applyTheme("light");
  report.persistedTheme = root.getAttribute("data-theme");
  report.storedTheme = localStorage.getItem("pr:theme");
  return report;
}());
'@

$persistenceScript = @'
(async function () {
  "use strict";
  if (window.PR_RENDER && typeof window.PR_RENDER.whenComplete === "function") {
    await new Promise(function (resolve) { window.PR_RENDER.whenComplete(resolve); });
  }
  await new Promise(function (resolve) {
    requestAnimationFrame(function () { requestAnimationFrame(resolve); });
  });
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  var stored = "unavailable";
  try { stored = localStorage.getItem("pr:theme"); } catch (error) {}
  return {
    protocol: location.protocol,
    dataTheme: root.getAttribute("data-theme"),
    storedTheme: stored,
    ariaPressed: button ? button.getAttribute("aria-pressed") : null,
    buttonLabel: button ? button.textContent : null,
    bootComplete: root.getAttribute("data-pr-boot") === "complete",
    noTransitionClassRemoved: !root.classList.contains("no-transition"),
    chapters: document.querySelectorAll(".chapter").length,
    katexErrors: document.querySelectorAll(".katex-error").length
  };
}());
'@

$anchorSettleScript = @'
(async function () {
  "use strict";
  await new Promise(function (resolve) {
    var last = window.scrollY;
    var stable = 0;
    var frames = 0;
    function tick() {
      frames += 1;
      if (Math.abs(window.scrollY - last) < 0.5) stable += 1;
      else stable = 0;
      last = window.scrollY;
      if ((frames > 10 && stable >= 8) || frames > 240) {
        resolve({ frames: frames, stableFrames: stable });
      } else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
  await new Promise(function (resolve) { setTimeout(resolve, 100); });
  return true;
}());
'@

$fingerprintScript = @'
(async function () {
  "use strict";
  var ids = ["topic-01", "topic-12", "topic-25", "appendix-practical"];
  async function measure(realGeometry) {
    var anchors = [];
    for (var i = 0; i < ids.length; i += 1) {
      var target = document.getElementById(ids[i]);
      if (!target) {
        anchors.push({ id: ids[i], found: false });
        continue;
      }
      target.scrollIntoView({ behavior: "instant", block: "start" });
      await new Promise(function (resolve) { setTimeout(resolve, 50); });
      await new Promise(function (resolve) { requestAnimationFrame(function () { requestAnimationFrame(resolve); }); });
      var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      var top = target.getBoundingClientRect().top;
      anchors.push({ id: ids[i], found: true, top: top, scrollMarginTop: margin, deviation: top - margin });
    }
    return anchors;
  }
  var directScrollIntoView = await measure(false);
  var style = document.createElement("style");
  style.id = "pr-perf-real-geometry";
  style.textContent = ".chapter{content-visibility:visible!important}";
  document.head.appendChild(style);
  void document.documentElement.offsetHeight;
  var realGeometry = await measure(true);
  style.remove();
  return {
    normalization: "outerHTML.replace(/>\\s+</g, '><')",
    contentHtml: document.getElementById("content").outerHTML.replace(/>\s+</g, "><"),
    navigationHtml: document.getElementById("navigation").outerHTML.replace(/>\s+</g, "><"),
    anchors: realGeometry,
    anchorMethod: "realGeometry uses scrollIntoView after temporarily forcing .chapter content-visibility:visible",
    directScrollIntoView: directScrollIntoView
  };
}());
'@

function Start-Browser {
  param([string]$Executable, [int]$Port, [string]$Profile)
  $arguments = @(
    "--headless=new",
    "--remote-debugging-port=$Port",
    "--remote-allow-origins=*",
    "--user-data-dir=`"$Profile`"",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-component-update",
    "--disable-default-apps",
    "--disable-extensions",
    "--disable-sync",
    "--metrics-recording-only",
    "--mute-audio",
    "--window-size=$Width,$Height",
    "about:blank"
  ) -join " "
  $startInfo = New-Object System.Diagnostics.ProcessStartInfo
  $startInfo.FileName = $Executable
  $startInfo.Arguments = $arguments
  $startInfo.UseShellExecute = $false
  $startInfo.CreateNoWindow = $true
  return [System.Diagnostics.Process]::Start($startInfo)
}

function Connect-Browser {
  param([int]$Port, [System.Diagnostics.Process]$Process)
  $watch = [System.Diagnostics.Stopwatch]::StartNew()
  while ($watch.ElapsedMilliseconds -lt 20000) {
    if ($Process.HasExited) { throw "Edge exited before CDP became available (exit code $($Process.ExitCode))." }
    try {
      $targets = Invoke-RestMethod -Uri "http://127.0.0.1:$Port/json/list" -TimeoutSec 1
      $page = $targets | Where-Object { $_.type -eq "page" } | Select-Object -First 1
      if ($page) {
        $socket = New-Object System.Net.WebSockets.ClientWebSocket
        $socket.Options.KeepAliveInterval = [TimeSpan]::FromSeconds(15)
        $connectTask = $socket.ConnectAsync([Uri]$page.webSocketDebuggerUrl, [System.Threading.CancellationToken]::None)
        [void]$connectTask.GetAwaiter().GetResult()
        return $socket
      }
    } catch [System.Net.WebException] {
      Start-Sleep -Milliseconds 100
    }
  }
  throw "Timed out waiting for Edge CDP on port $Port."
}

function Invoke-MeasurementRun {
  param([int]$Index, [string]$Executable)
  $script:CdpEvents = New-Object System.Collections.ArrayList
  $script:CdpNextId = 0
  $port = Get-FreePort
  $profile = Join-Path $env:TEMP ("pr-perf-edge-" + [Guid]::NewGuid().ToString("N"))
  $process = $null
  $script:CdpSocket = $null
  try {
    $process = Start-Browser -Executable $Executable -Port $port -Profile $profile
    $script:CdpSocket = Connect-Browser -Port $port -Process $process
    Invoke-Cdp "Page.enable" | Out-Null
    Invoke-Cdp "Performance.enable" | Out-Null
    Invoke-Cdp "Log.enable" | Out-Null
    Invoke-Cdp "Runtime.enable" | Out-Null
    Invoke-Cdp "Page.addScriptToEvaluateOnNewDocument" @{ source = $instrumentation } | Out-Null
    if ($DisableViewTransition) {
      Invoke-Cdp "Page.addScriptToEvaluateOnNewDocument" @{
        source = 'try { document.startViewTransition = undefined; } catch (error) {} if (window.Document && Document.prototype) { try { Object.defineProperty(Document.prototype, "startViewTransition", { value: undefined, writable: true, configurable: true }); } catch (error) {} }'
      } | Out-Null
    }
    Invoke-Cdp "Emulation.setDeviceMetricsOverride" @{
      width = $Width; height = $Height; deviceScaleFactor = 1; mobile = $false
    } | Out-Null
    Invoke-Cdp "Emulation.setCPUThrottlingRate" @{ rate = $CpuThrottle } | Out-Null
    if ($EmulateReducedMotion) {
      Invoke-Cdp "Emulation.setEmulatedMedia" @{
        features = @(@{ name = "prefers-reduced-motion"; value = "reduce" })
      } | Out-Null
    }
    Invoke-Cdp "Page.navigate" @{ url = $Url } | Out-Null
    Wait-CdpEvent "Page.loadEventFired" -TimeoutMs 60000 | Out-Null

    $capture = Invoke-PageScript $captureScript
    $bootMetrics = Get-PerformanceMetrics

    [void](Invoke-PageScript "window.__PR_SCROLL_STEPS__ = $([Math]::Round($ScrollSteps)); true;")
    $scrollBefore = Get-PerformanceMetrics
    $scrollPosition = Invoke-PageScript $scrollScript
    $scrollAfter = Get-PerformanceMetrics

    $themeBefore = Get-PerformanceMetrics
    $theme = Invoke-PageScript $themeFrameScript
    $themeAfter = Get-PerformanceMetrics
    [void](Invoke-PageScript $anchorSettleScript)
    [void](Invoke-PageScript "document.getElementById('theme-toggle').click(); true;")
    [void](Invoke-PageScript $settleScript)

    $anchorBefore = Get-PerformanceMetrics
    $anchor = Invoke-PageScript @'
(function () {
  var link = document.querySelector('.nav-topic-link[data-anchor="topic-12"]');
  link.click();
  return { hashAfterClick: location.hash };
}());
'@
    [void](Invoke-PageScript $anchorSettleScript)
    $anchorAfter = Get-PerformanceMetrics
    $anchorPosition = Invoke-PageScript @'
(function () {
  var target = document.getElementById("topic-12");
  var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
  return { hash: location.hash, top: target.getBoundingClientRect().top, scrollMarginTop: margin,
    deviation: target.getBoundingClientRect().top - margin };
}());
'@

    $fingerprint = Invoke-PageScript $fingerprintScript
    $boundary = $null
    if ($BoundaryChecks) {
      $boundaryBeforeReload = Invoke-PageScript $boundaryScript
      Invoke-Cdp "Page.reload" @{} | Out-Null
      Wait-CdpEvent "Page.loadEventFired" -TimeoutMs 60000 | Out-Null
      $boundaryAfterReload = Invoke-PageScript $persistenceScript
      $boundary = [ordered]@{
        beforeReload = $boundaryBeforeReload
        afterReload = $boundaryAfterReload
        pageUrl = $Url
      }
    }
    $structure = [ordered]@{
      normalization = $fingerprint.normalization
      algorithm = "SHA-256 over UTF-8 normalized outerHTML"
      contentSha256 = Get-Sha256Text $fingerprint.contentHtml
      navigationSha256 = Get-Sha256Text $fingerprint.navigationHtml
      contentBytes = [System.Text.Encoding]::UTF8.GetByteCount($fingerprint.contentHtml)
      navigationBytes = [System.Text.Encoding]::UTF8.GetByteCount($fingerprint.navigationHtml)
      anchors = $fingerprint.anchors
      anchorMethod = $fingerprint.anchorMethod
      directScrollIntoView = $fingerprint.directScrollIntoView
    }
    $console = @(Get-ConsoleEntries)
    return [ordered]@{
      run = $Index
      boot = [ordered]@{
        fcpMs = $capture.boot.fcpMs
        cls = $capture.boot.cls
        navigation = $capture.boot.navigation
        longtasks = @($capture.boot.longtasks)
        longtaskCount = $capture.boot.longtaskCount
        longtaskTotalMs = $capture.boot.longtaskTotalMs
        longtaskMaxMs = $capture.boot.longtaskMaxMs
        metrics = $bootMetrics
      }
      counts = $capture.counts
      console = $console
      scroll = [ordered]@{
        steps = [Math]::Round($ScrollSteps)
        stepPixels = 600
        requestedDelayMs = 16
        before = $scrollBefore
        after = $scrollAfter
        delta = Get-MetricDelta $scrollBefore $scrollAfter
        position = $scrollPosition
      }
      interaction = [ordered]@{
        themeToggle = [ordered]@{
          state = [ordered]@{ before = $theme.before; after = $theme.after }
          frames = $theme.frames
          longTasksDuringTheme = $theme.longTasksDuringTheme
          legacyThemeTransitionScope = $theme.legacyThemeTransitionScope
          viewTransitionApiAvailable = $theme.viewTransitionApiAvailable
          viewTransitionAnimations = $theme.viewTransitionAnimations
          viewTransitionFramesWithAnimations = $theme.viewTransitionFramesWithAnimations
          viewTransitionFirstSeenMs = $theme.viewTransitionFirstSeenMs
          viewTransitionAnimationNames = $theme.viewTransitionAnimationNames
          viewTransitionAfterSettle = $theme.viewTransitionAfterSettle
          themeAnimations = $theme.themeAnimations
          before = $themeBefore
          after = $themeAfter
          delta = Get-MetricDelta $themeBefore $themeAfter
        }
        anchorJump = [ordered]@{
          target = "topic-12"
          click = $anchor
          position = $anchorPosition
          before = $anchorBefore
          after = $anchorAfter
          delta = Get-MetricDelta $anchorBefore $anchorAfter
        }
      }
      structureFingerprint = $structure
      boundary = $boundary
    }
  } finally {
    if ($script:CdpSocket) {
      try {
        if ($script:CdpSocket.State -eq [System.Net.WebSockets.WebSocketState]::Open) {
          Invoke-Cdp "Browser.close" -TimeoutMs 3000 | Out-Null
        }
      } catch {}
      try { $script:CdpSocket.Dispose() } catch {}
      $script:CdpSocket = $null
    }
    if ($process) {
      try { if (-not $process.HasExited) { $process.Kill() } } catch {}
      $process.Dispose()
    }
    if (Test-Path -LiteralPath $profile) {
      $resolvedProfile = (Resolve-Path -LiteralPath $profile).Path
      $resolvedTemp = (Resolve-Path -LiteralPath $env:TEMP).Path
      if ((Split-Path -Parent $resolvedProfile) -eq $resolvedTemp -and
          (Split-Path -Leaf $resolvedProfile).StartsWith("pr-perf-edge-")) {
        Remove-Item -LiteralPath $resolvedProfile -Recurse -Force -ErrorAction SilentlyContinue
      }
    }
  }
}

function Get-AggregateResult {
  param($Runs, $Environment)
  $medianRun = @($Runs | Sort-Object { [double]$_.boot.navigation.loadMs })[([int][Math]::Floor($Runs.Count / 2))]
  $boot = [ordered]@{
    fcpMs = Get-Median ($Runs | ForEach-Object { $_.boot.fcpMs })
    cls = Get-Median ($Runs | ForEach-Object { $_.boot.cls })
    navigation = [ordered]@{
      responseEndMs = Get-Median ($Runs | ForEach-Object { $_.boot.navigation.responseEndMs })
      domInteractiveMs = Get-Median ($Runs | ForEach-Object { $_.boot.navigation.domInteractiveMs })
      domContentLoadedMs = Get-Median ($Runs | ForEach-Object { $_.boot.navigation.domContentLoadedMs })
      loadMs = Get-Median ($Runs | ForEach-Object { $_.boot.navigation.loadMs })
    }
    longtaskCount = Get-Median ($Runs | ForEach-Object { $_.boot.longtaskCount })
    longtaskTotalMs = Get-Median ($Runs | ForEach-Object { $_.boot.longtaskTotalMs })
    longtaskMaxMs = Get-Median ($Runs | ForEach-Object { $_.boot.longtaskMaxMs })
    longtasks = $medianRun.boot.longtasks
    metrics = Get-MedianMetrics $Runs "boot" "metrics"
  }
  $scroll = [ordered]@{
    steps = [Math]::Round($ScrollSteps)
    stepPixels = 600
    requestedDelayMs = 16
    delta = Get-MedianMetrics $Runs "scroll" "delta"
    medianRun = $medianRun.run
  }
  $interaction = [ordered]@{
    themeToggle = [ordered]@{
      state = $medianRun.interaction.themeToggle.state
      frames = $null
      longTasksDuringTheme = $null
      legacyThemeTransitionScope = $medianRun.interaction.themeToggle.legacyThemeTransitionScope
      viewTransitionApiAvailable = $medianRun.interaction.themeToggle.viewTransitionApiAvailable
      viewTransitionAnimations = $null
      viewTransitionFramesWithAnimations = $null
      viewTransitionFirstSeenMs = $null
      viewTransitionAnimationNames = $medianRun.interaction.themeToggle.viewTransitionAnimationNames
      viewTransitionAfterSettle = $null
      themeAnimations = $null
      delta = $null
      medianRun = $medianRun.run
    }
    anchorJump = [ordered]@{
      target = "topic-12"
      position = $medianRun.interaction.anchorJump.position
      delta = $null
      medianRun = $medianRun.run
    }
  }
  $themeDeltas = [ordered]@{}
  foreach ($name in $Runs[0].interaction.themeToggle.delta.Keys) {
    $themeDeltas[$name] = Get-Median ($Runs | ForEach-Object { $_.interaction.themeToggle.delta[$name] })
  }
  $interaction.themeToggle.delta = $themeDeltas
  $themeFrameFields = @(
    "count", "measuredMs", "firstFrameDelayMs", "meanGapMs", "p50GapMs", "p95GapMs",
    "maxGapMs", "over16Ms", "over33Ms", "over50Ms", "over100Ms", "classActiveFrames"
  )
  $themeFrames = [ordered]@{}
  foreach ($field in $themeFrameFields) {
    $themeFrames[$field] = Get-Median ($Runs | ForEach-Object { $_.interaction.themeToggle.frames.$field })
  }
  $interaction.themeToggle.frames = $themeFrames
  $themeLongtaskFields = @("count", "totalMs", "maxMs")
  $themeLongtasks = [ordered]@{}
  foreach ($field in $themeLongtaskFields) {
    $themeLongtasks[$field] = Get-Median ($Runs | ForEach-Object { $_.interaction.themeToggle.longTasksDuringTheme.$field })
  }
  $interaction.themeToggle.longTasksDuringTheme = $themeLongtasks
  $viewTransitionFields = @(
    "viewTransitionAnimations", "viewTransitionFramesWithAnimations",
    "viewTransitionFirstSeenMs", "viewTransitionAfterSettle"
  )
  foreach ($field in $viewTransitionFields) {
    $interaction.themeToggle[$field] = Get-Median ($Runs | ForEach-Object { $_.interaction.themeToggle.$field })
  }
  $themeAnimationFields = @("maxCount", "framesWithAnimations", "firstSeenMs", "afterSettle")
  $themeAnimations = [ordered]@{}
  foreach ($field in $themeAnimationFields) {
    $themeAnimations[$field] = Get-Median ($Runs | ForEach-Object { $_.interaction.themeToggle.themeAnimations.$field })
  }
  $themeAnimations.labels = $medianRun.interaction.themeToggle.themeAnimations.labels
  $interaction.themeToggle.themeAnimations = $themeAnimations
  $anchorDeltas = [ordered]@{}
  foreach ($name in $Runs[0].interaction.anchorJump.delta.Keys) {
    $anchorDeltas[$name] = Get-Median ($Runs | ForEach-Object { $_.interaction.anchorJump.delta[$name] })
  }
  $interaction.anchorJump.delta = $anchorDeltas
  $fingerprintStable = @($Runs.structureFingerprint.contentSha256 | Select-Object -Unique).Count -eq 1 -and
    @($Runs.structureFingerprint.navigationSha256 | Select-Object -Unique).Count -eq 1
  return [ordered]@{
    schemaVersion = 1
    status = "ok"
    environment = $Environment
    aggregation = [ordered]@{
      method = "Independent numeric medians; arrays and categorical values from the run with median boot.navigation.loadMs"
      repeat = $Runs.Count
      medianRun = $medianRun.run
    }
    boot = $boot
    counts = $medianRun.counts
    console = [ordered]@{
      count = $medianRun.console.Count
      entries = $medianRun.console
      allRunCounts = @($Runs | ForEach-Object { $_.console.Count })
    }
    scroll = $scroll
    interaction = $interaction
    structureFingerprint = [ordered]@{
      stableAcrossRuns = $fingerprintStable
      normalization = $medianRun.structureFingerprint.normalization
      algorithm = $medianRun.structureFingerprint.algorithm
      contentSha256 = $medianRun.structureFingerprint.contentSha256
      navigationSha256 = $medianRun.structureFingerprint.navigationSha256
      contentBytes = $medianRun.structureFingerprint.contentBytes
      navigationBytes = $medianRun.structureFingerprint.navigationBytes
      anchors = $medianRun.structureFingerprint.anchors
      anchorMethod = $medianRun.structureFingerprint.anchorMethod
      directScrollIntoView = $medianRun.structureFingerprint.directScrollIntoView
    }
    boundary = $medianRun.boundary
    runs = $Runs
  }
}

$outPath = [System.IO.Path]::GetFullPath($Out)
$outDirectory = Split-Path -Parent $outPath
if (-not (Test-Path -LiteralPath $outDirectory)) { New-Item -ItemType Directory -Path $outDirectory -Force | Out-Null }
$startedAt = (Get-Date).ToString("o")
$environment = [ordered]@{
  capturedAt = $startedAt
  url = $Url
  os = [System.Environment]::OSVersion.VersionString
  powerShell = $PSVersionTable.PSVersion.ToString()
  cpuThrottle = $CpuThrottle
  width = $Width
  height = $Height
  scrollSteps = [Math]::Round($ScrollSteps)
  scrollStepPixels = 600
  scrollStepDelayMs = 16
  repeat = $Repeat
  protocol = "Chrome DevTools Protocol over System.Net.WebSockets.ClientWebSocket"
  boundaryChecks = [bool]$BoundaryChecks
  emulatedReducedMotion = [bool]$EmulateReducedMotion
  disableViewTransition = [bool]$DisableViewTransition
  harness = [ordered]@{
    path = $PSCommandPath
    sha256 = (Get-FileHash -LiteralPath $PSCommandPath -Algorithm SHA256).Hash.ToLowerInvariant()
    bytes = (Get-Item -LiteralPath $PSCommandPath).Length
    lastWriteTimeUtc = (Get-Item -LiteralPath $PSCommandPath).LastWriteTimeUtc.ToString("o")
  }
  trackedSources = @(foreach ($trackedPath in $TrackedSources) {
    $fullPath = [System.IO.Path]::GetFullPath($trackedPath)
    $exists = Test-Path -LiteralPath $fullPath
    [ordered]@{
      path = $trackedPath
      fullPath = $fullPath
      exists = $exists
      bytes = if ($exists) { (Get-Item -LiteralPath $fullPath).Length } else { $null }
      sha256 = if ($exists) { (Get-FileHash -LiteralPath $fullPath -Algorithm SHA256).Hash.ToLowerInvariant() } else { $null }
      lastWriteTimeUtc = if ($exists) { (Get-Item -LiteralPath $fullPath).LastWriteTimeUtc.ToString("o") } else { $null }
    }
  })
  themeProbe = [ordered]@{
    windowMs = 600
    settleMs = 250
    method = "requestAnimationFrame timestamps for at least 600 ms after the theme button click; inter-frame gap statistics; firstFrameDelayMs clamped to 0; long tasks filtered by startTime; View Transition animations and every running CSS transition/animation are polled with document.getAnimations() each frame (themeAnimations); legacyThemeTransitionScope is the retired .theme-transition selector count and is only meaningful on pre-fix trees"
  }
}
try {
  if ($Repeat -lt 1) { throw "-Repeat must be at least 1." }
  if ($CpuThrottle -lt 1) { throw "-CpuThrottle must be at least 1." }
  $edge = Get-EdgePath
  $environment.edgePath = $edge
  $environment.edgeVersion = (Get-Item -LiteralPath $edge).VersionInfo.ProductVersion
  $runs = @()
  for ($index = 1; $index -le $Repeat; $index += 1) {
    $runs += Invoke-MeasurementRun -Index $index -Executable $edge
  }
  $result = Get-AggregateResult -Runs $runs -Environment $environment
} catch {
  $result = [ordered]@{
    schemaVersion = 1
    status = "harness-unavailable"
    environment = $environment
    error = [ordered]@{ message = $_.Exception.Message; details = $_.ScriptStackTrace }
  }
  $json = $result | ConvertTo-Json -Depth 40
  [System.IO.File]::WriteAllText($outPath, $json, (New-Object System.Text.UTF8Encoding($false)))
  throw
}
$json = $result | ConvertTo-Json -Depth 40
[System.IO.File]::WriteAllText($outPath, $json, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Wrote $outPath"
