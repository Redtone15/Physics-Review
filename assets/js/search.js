(function () {
  "use strict";

  var overlay = document.getElementById("searchOverlay");
  var input = document.getElementById("searchInput");
  var resultsEl = document.getElementById("searchResults");
  var emptyEl = document.getElementById("searchEmpty");
  var totalEl = document.getElementById("searchTotal");
  var openBtn = document.getElementById("openSearch");
  if (!overlay || !input || !resultsEl) return;

  var escapeHtml = window.PR_HTML.escapeHtml;
  var INDEX = [];
  var indexBuilt = false;
  var initialized = false;
  var results = [];
  var selected = -1;
  var currentTerms = [];
  var lastFocused = null;
  var previousBodyOverflow = "";
  var highlightTimer = null;
  var HIGHLIGHT_MS = 2600;
  var MAX_RESULTS = 14;

  // Search what a reader sees: KaTeX's hidden MathML duplicate and the
  // separate subtopic number are skipped; the visible KaTeX HTML stays.
  var SKIP_TEXT = ".katex-mathml, .subtopic__number, script, style, noscript, template, svg, [hidden]";
  var BLOCK_TAGS = /^(ADDRESS|ARTICLE|ASIDE|BLOCKQUOTE|BR|DD|DETAILS|DIALOG|DIV|DL|DT|FIELDSET|FIGCAPTION|FIGURE|FOOTER|FORM|H[1-6]|HEADER|HR|LI|MAIN|NAV|OL|P|PRE|SECTION|SUMMARY|TABLE|TBODY|TD|TFOOT|TH|THEAD|TR|UL)$/;

  function normalise(str) {
    return str.toLowerCase();
  }

  function clean(str) {
    return str.replace(/\s+/g, " ").trim();
  }

  // Equivalent to element.matches(SKIP_TEXT) for the fixed skip list above,
  // without running the selector engine on every element of the document.
  function isSkippedElement(node) {
    var tag = node.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEMPLATE" || tag === "svg" || tag === "SVG") return true;
    if (node.hasAttribute && node.hasAttribute("hidden")) return true;
    var classes = node.classList;
    return !!(classes && (classes.contains("katex-mathml") || classes.contains("subtopic__number")));
  }

  function skippedText(node, root) {
    var parent = node.parentElement;
    if (!parent) return true;
    var skip = parent.closest(SKIP_TEXT);
    return !!(skip && (skip === root || root.contains(skip)));
  }

  // Read the same text nodes the highlighter can wrap. Block boundaries become
  // spaces for readable snippets; inline tags stay glued so one formula or
  // styled phrase remains one searchable stream.
  function plainText(root) {
    var out = "";
    function walk(node) {
      if (node.nodeType === 3) {
        out += node.nodeValue;
        return;
      }
      if (node.nodeType !== 1) return;
      var isBlock = node !== root && BLOCK_TAGS.test(node.tagName);
      if (node !== root) {
        if (isSkippedElement(node)) return;
        if (isBlock) out += " ";
      }
      for (var child = node.firstChild; child; child = child.nextSibling) walk(child);
      if (isBlock) out += " ";
    }
    walk(root);
    return clean(out);
  }

  function chapterTitleFor(subtopic) {
    var chapter = subtopic.closest(".chapter");
    if (!chapter) return "";
    var title = chapter.querySelector(".chapter__header h2");
    return title ? clean(title.textContent) : "";
  }

  function indexEntryFor(subtopic) {
    var numberEl = subtopic.querySelector(".subtopic__number");
    var titleEl = subtopic.querySelector(".subtopic__heading h3");
    var title = titleEl ? clean(titleEl.textContent) : subtopic.id;
    var raw = plainText(subtopic);
    return {
      id: subtopic.id,
      number: numberEl ? clean(numberEl.textContent) : "",
      crumbs: [chapterTitleFor(subtopic), title],
      titleNorm: normalise(title),
      raw: raw,
      norm: normalise(raw),
    };
  }

  // The index is built lazily. After the page has finished rendering it is
  // prewarmed in short idle slices so the first search opens without a long
  // synchronous walk of the whole document. Opening the palette while the
  // prewarm is still running finishes the index synchronously instead.
  var prewarmHandle = 0;
  var prewarmKind = "";
  var prewarmNodes = null;
  var prewarmEntries = null;
  var prewarmNext = 0;

  function nowMs() {
    return window.performance && typeof window.performance.now === "function" ? window.performance.now() : Date.now();
  }

  function cancelPrewarm() {
    if (!prewarmKind) return;
    if (prewarmKind === "idle" && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(prewarmHandle);
    else window.clearTimeout(prewarmHandle);
    prewarmKind = "";
    prewarmHandle = 0;
    prewarmNodes = null;
    prewarmEntries = null;
    prewarmNext = 0;
  }

  function schedulePrewarmStep() {
    if (typeof window.requestIdleCallback === "function") {
      prewarmKind = "idle";
      prewarmHandle = window.requestIdleCallback(prewarmStep, { timeout: 300 });
      return;
    }
    prewarmKind = "timeout";
    prewarmHandle = window.setTimeout(function () {
      prewarmStep(null);
    }, 50);
  }

  function prewarmStep(deadline) {
    prewarmKind = "";
    prewarmHandle = 0;
    var started = nowMs();
    while (prewarmNext < prewarmNodes.length) {
      prewarmEntries.push(indexEntryFor(prewarmNodes[prewarmNext]));
      prewarmNext += 1;
      var used = nowMs() - started;
      if (used >= 4 || (deadline && typeof deadline.timeRemaining === "function" && deadline.timeRemaining() < 2)) break;
    }
    if (prewarmNext >= prewarmNodes.length) {
      INDEX = prewarmEntries;
      indexBuilt = true;
      prewarmNodes = null;
      prewarmEntries = null;
      prewarmNext = 0;
      return;
    }
    schedulePrewarmStep();
  }

  function prewarmIndex() {
    if (indexBuilt || prewarmKind) return;
    prewarmNodes = [].slice.call(document.querySelectorAll(".subtopic"));
    prewarmEntries = [];
    prewarmNext = 0;
    schedulePrewarmStep();
  }

  function buildIndex() {
    cancelPrewarm();
    var subtopics = document.querySelectorAll(".subtopic");
    var built = [];
    for (var i = 0; i < subtopics.length; i += 1) built.push(indexEntryFor(subtopics[i]));
    INDEX = built;
    indexBuilt = true;
  }

  function ensureIndex() {
    if (!indexBuilt) buildIndex();
  }

  function queryTerms(query) {
    return normalise(query).split(/\s+/).filter(function (term) {
      return term.length > 0;
    });
  }

  function scoreItem(item, terms) {
    var score = 0;
    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      var inTitle = item.titleNorm.indexOf(term);
      var inBody = item.norm.indexOf(term);
      if (inTitle === -1 && inBody === -1) return -1;
      if (inTitle !== -1) score += 12 + Math.max(0, 8 - inTitle);
      if (inBody !== -1) score += 3;
      var count = 0;
      var pos = item.norm.indexOf(term);
      while (pos !== -1 && count < 30) {
        count += 1;
        pos = item.norm.indexOf(term, pos + term.length);
      }
      score += Math.min(count, 12);
    }
    return score;
  }

  function snippetFor(item, terms) {
    var idx = -1;
    for (var i = 0; i < terms.length && idx === -1; i++) idx = item.norm.indexOf(terms[i]);
    if (idx === -1) return item.raw.slice(0, 140) + (item.raw.length > 140 ? "..." : "");
    var start = Math.max(0, idx - 55);
    var end = Math.min(item.raw.length, idx + 110);
    return (start > 0 ? "..." : "") + item.raw.slice(start, end).trim() + (end < item.raw.length ? "..." : "");
  }

  // Highlight the original-case snippet by locating lower-case terms in a
  // parallel normalised copy. All matching terms are marked, without nesting.
  function markedSnippet(raw, terms) {
    var hay = normalise(raw);
    var spans = [];
    terms.forEach(function (term) {
      if (!term) return;
      var pos = hay.indexOf(term);
      while (pos !== -1) {
        spans.push([pos, pos + term.length]);
        pos = hay.indexOf(term, pos + term.length);
      }
    });
    if (!spans.length) return escapeHtml(raw);
    spans.sort(function (a, b) {
      return a[0] - b[0] || a[1] - b[1];
    });
    var merged = [];
    spans.forEach(function (span) {
      var last = merged[merged.length - 1];
      if (last && span[0] <= last[1]) {
        if (span[1] > last[1]) last[1] = span[1];
      } else {
        merged.push([span[0], span[1]]);
      }
    });
    var html = "";
    var at = 0;
    merged.forEach(function (span) {
      html += escapeHtml(raw.slice(at, span[0])) +
        "<mark>" + escapeHtml(raw.slice(span[0], span[1])) + "</mark>";
      at = span[1];
    });
    return html + escapeHtml(raw.slice(at));
  }

  function pathHtml(item) {
    var html = "";
    item.crumbs.forEach(function (crumb, i) {
      if (i) html += '<span class="pr-search-sep" aria-hidden="true">&rsaquo;</span>';
      // The first crumb is the chapter/topic; give it the neon-blue topic class.
      html += '<span class="pr-search-crumb' + (i ? "" : " pr-search-crumb--topic") + '">' +
        escapeHtml(crumb) + "</span>";
    });
    return html;
  }

  function render(query) {
    var terms = queryTerms(query);
    currentTerms = terms.slice();
    resultsEl.innerHTML = "";
    results = [];
    selected = -1;

    if (!terms.length) {
      if (emptyEl) emptyEl.hidden = true;
      if (totalEl) totalEl.textContent = INDEX.length + " entries indexed";
      return;
    }

    var scored = [];
    for (var i = 0; i < INDEX.length; i++) {
      var score = scoreItem(INDEX[i], terms);
      if (score > 0) scored.push({ item: INDEX[i], score: score });
    }
    scored.sort(function (a, b) {
      return b.score - a.score;
    });
    scored = scored.slice(0, MAX_RESULTS);

    if (!scored.length) {
      if (emptyEl) emptyEl.hidden = false;
      if (totalEl) totalEl.textContent = "0 matches";
      return;
    }
    if (emptyEl) emptyEl.hidden = true;

    scored.forEach(function (entry, i) {
      var item = entry.item;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pr-search-result";
      btn.dataset.index = String(i);
      btn.innerHTML =
        '<span class="pr-search-unit">' + escapeHtml(item.number) + "</span>" +
        '<span class="pr-search-path">' + pathHtml(item) + "</span>" +
        '<span class="pr-search-snippet">' + markedSnippet(snippetFor(item, terms), terms) + "</span>";
      btn.addEventListener("click", function () {
        openResult(i);
      });
      resultsEl.appendChild(btn);
      results.push(item);
    });

    if (totalEl) {
      totalEl.textContent = scored.length + (scored.length === 1 ? " match" : " matches");
    }
  }

  // ---------- precise destination highlighting ----------
  function clearHighlights() {
    if (highlightTimer !== null) {
      window.clearTimeout(highlightTimer);
      highlightTimer = null;
    }
    var marks = document.querySelectorAll("mark.pr-search-hit");
    [].slice.call(marks).forEach(function (mark) {
      var parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) parent.insertBefore(mark.firstChild, mark);
      parent.removeChild(mark);
      if (parent.normalize) parent.normalize();
    });
  }

  // Normalised text plus segments back to the original text nodes. Segments
  // avoid allocating one map entry per character; a segment whose lower-case
  // form expands to more than one code unit is flagged and resolved by
  // scanning that node when a hit lands inside it.
  function textStream(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var text = "";
    var segments = [];
    while (walker.nextNode()) {
      var node = walker.currentNode;
      if (skippedText(node, root)) continue;
      var value = node.nodeValue;
      var start = text.length;
      var expanded = false;
      for (var i = 0; i < value.length; i++) {
        var piece = value.charAt(i).toLowerCase();
        if (piece.length !== 1) expanded = true;
        text += piece;
      }
      if (text.length > start) {
        segments.push({ node: node, start: start, end: text.length, expanded: expanded });
      }
    }
    return { text: text, segments: segments };
  }

  function locateIndex(stream, index) {
    var segments = stream.segments;
    var low = 0;
    var high = segments.length - 1;
    var segment = null;
    while (low <= high) {
      var middle = (low + high) >> 1;
      var candidate = segments[middle];
      if (index < candidate.start) high = middle - 1;
      else if (index >= candidate.end) low = middle + 1;
      else {
        segment = candidate;
        break;
      }
    }
    if (!segment) return null;
    if (!segment.expanded) return { node: segment.node, offset: index - segment.start };
    var value = segment.node.nodeValue;
    var at = segment.start;
    for (var i = 0; i < value.length; i++) {
      var length = value.charAt(i).toLowerCase().length;
      if (index < at + length) return { node: segment.node, offset: i };
      at += length;
    }
    return null;
  }

  function locateMatch(root, terms) {
    var stream = textStream(root);
    var best = -1;
    var bestLength = 0;
    terms.forEach(function (term) {
      if (!term) return;
      var idx = stream.text.indexOf(term);
      if (idx !== -1 && (best === -1 || idx < best)) {
        best = idx;
        bestLength = term.length;
      }
    });
    if (best === -1) return null;
    return { stream: stream, start: best, length: bestLength };
  }

  // Wrap the first occurrence in a real <mark>. extractContents keeps nested
  // inline formatting (strong, em, KaTeX spans, ...) intact.
  function highlightAt(root, terms) {
    var found = locateMatch(root, terms);
    if (!found) return null;
    var first = locateIndex(found.stream, found.start);
    var last = locateIndex(found.stream, found.start + found.length - 1);
    if (!first || !last) return null;
    var range = document.createRange();
    range.setStart(first.node, first.offset);
    range.setEnd(last.node, last.offset + 1);
    var mark = document.createElement("mark");
    mark.className = "pr-search-hit";
    try {
      mark.appendChild(range.extractContents());
      range.insertNode(mark);
    } catch (error) {
      return null;
    }
    return mark;
  }

  function getJumpMode() {
    var checked = document.querySelector('input[name="searchJumpMode"]:checked');
    return checked ? checked.value : "word";
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function setRouteHash(id) {
    if (!window.history || !window.history.replaceState) return;
    try {
      window.history.replaceState(null, "", "#" + encodeURIComponent(id));
    } catch (error) {
      // Navigation still works when history is restricted.
    }
  }

  // Run the callback once the scroll position rests: either the browser fires
  // scrollend or the offset stays within half a pixel for three frames.
  function whenScrollSettled(callback) {
    var finished = false;
    var last = window.scrollY;
    var stable = 0;
    var moved = false;
    var frames = 0;

    function finish() {
      if (finished) return;
      finished = true;
      window.removeEventListener("scrollend", finish);
      callback();
    }

    window.addEventListener("scrollend", finish, { once: true });
    (function tick() {
      if (finished) return;
      frames += 1;
      var now = window.scrollY;
      if (Math.abs(now - last) >= 0.5) {
        moved = true;
        stable = 0;
        last = now;
      } else if (moved) {
        stable += 1;
      } else if (frames > 45) {
        finish();
        return;
      }
      if (moved && stable >= 3) {
        finish();
        return;
      }
      requestAnimationFrame(tick);
    })();
  }

  // Chapters read as content-visibility estimates while a long smooth jump
  // flies past, so the browser can come to rest slightly off the destination
  // once those chapters lay out. Glide the residual distance into place when
  // the scroll rests; reduced motion and the last attempt snap instead.
  function settleScroll(target, attempts) {
    if (!target || !target.isConnected) return;
    var expected = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    var delta = target.getBoundingClientRect().top - expected;
    if (Math.abs(delta) <= 0.5) return;
    // Sub-pixel and rounding residuals snap immediately; smooth scrolling
    // cannot move less than a pixel and would only delay the landing.
    if (attempts <= 0 || prefersReducedMotion() || Math.abs(delta) <= 1.5) {
      window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      return;
    }
    var destination = window.scrollY + delta;
    window.scrollTo({ top: destination, behavior: "smooth" });
    whenScrollSettled(function () {
      // Respect a reader who scrolled away while the correction was running.
      if (Math.abs(window.scrollY - destination) > 2) return;
      settleScroll(target, attempts - 1);
    });
  }

  function jumpToSection(id) {
    var target = document.getElementById(id);
    if (!target) return false;
    setRouteHash(id);
    if (prefersReducedMotion()) {
      target.scrollIntoView({ behavior: "auto", block: "start" });
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          settleScroll(target, 0);
        });
      });
      return true;
    }
    // Re-measure the destination every frame: content-visibility chapters
    // settle from estimates to real heights while the jump flies past them.
    var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    window.PR_SCROLL.smoothScrollTo(function () {
      if (!target.isConnected) return window.scrollY;
      return target.getBoundingClientRect().top + window.scrollY - margin;
    }, {
      onDone: function (completed) {
        if (completed) settleScroll(target, 2);
      },
    });
    return true;
  }

  // Landing the exact hit in the reading area: about 20% from the top, above
  // the navigation reading line (30% of the viewport, capped at 220px), so the
  // scrollspy also settles on the containing subtopic.
  function landingOffset() {
    var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
    return Math.max(72, Math.min(viewport * 0.2, 180));
  }

  function markTargetTop(mark) {
    var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
    var scrollY = window.scrollY === undefined ? window.pageYOffset : window.scrollY;
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
    var top = mark.getBoundingClientRect().top + scrollY - landingOffset();
    return Math.max(0, Math.min(maxScroll, top));
  }

  function settleMark(mark, attempts) {
    if (!mark || !mark.isConnected) return;
    var delta = markTargetTop(mark) - window.scrollY;
    if (Math.abs(delta) <= 0.5) return;
    if (attempts <= 0 || prefersReducedMotion() || Math.abs(delta) <= 1.5) {
      window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      return;
    }
    var destination = window.scrollY + delta;
    window.scrollTo({ top: destination, behavior: "smooth" });
    whenScrollSettled(function () {
      if (Math.abs(window.scrollY - destination) > 2) return;
      settleMark(mark, attempts - 1);
    });
  }

  function jumpToMatch(id, mark) {
    var target = document.getElementById(id);
    if (!target || !mark) return false;
    setRouteHash(id);
    if (prefersReducedMotion()) {
      window.scrollTo({ top: markTargetTop(mark), behavior: "instant" });
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          settleMark(mark, 0);
        });
      });
      return true;
    }
    window.PR_SCROLL.smoothScrollTo(function () {
      return markTargetTop(mark);
    }, {
      onDone: function (completed) {
        if (completed) settleMark(mark, 2);
      },
    });
    return true;
  }

  function openResult(i) {
    var item = results[i];
    if (!item) return;
    var mode = getJumpMode();
    var terms = currentTerms.slice();
    close();
    clearHighlights();

    if (mode !== "word") {
      jumpToSection(item.id);
      return;
    }

    var root = document.getElementById(item.id);
    if (!root) return;
    var mark = highlightAt(root, terms);
    if (!mark) {
      jumpToSection(item.id);
      return;
    }
    jumpToMatch(item.id, mark);
    highlightTimer = window.setTimeout(clearHighlights, HIGHLIGHT_MS);
  }

  function moveSelection(delta) {
    var nodes = resultsEl.querySelectorAll(".pr-search-result");
    if (!nodes.length) return;
    if (selected < 0) {
      selected = delta > 0 ? 0 : nodes.length - 1;
    } else {
      selected = (selected + delta + nodes.length) % nodes.length;
    }
    [].slice.call(nodes).forEach(function (node, i) {
      node.classList.toggle("is-selected", i === selected);
    });
    if (nodes[selected]) nodes[selected].scrollIntoView({ block: "nearest" });
  }

  function open() {
    if (!initialized) return;
    // Cancel an in-flight exit so reopening mid-close is seamless.
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    overlay.classList.remove("is-closing");
    // While closing, previousBodyOverflow already holds the pre-open value;
    // only snapshot it when coming from a fully hidden overlay, otherwise a
    // reopen mid-close would capture the locked "hidden" and restore it.
    if (overlay.hidden) {
      previousBodyOverflow = document.body.style.overflow;
    }
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    lastFocused = document.activeElement;
    clearHighlights();
    ensureIndex();
    input.value = "";
    render("");
    input.focus();
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
  }

  // Exit effect: close() adds .is-closing, waits for the CSS float-down
  // animation to end (with a timeout fallback), then hides the overlay.
  var closeTimer = null;

  function finishClose() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    overlay.classList.remove("is-closing");
    overlay.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
    previousBodyOverflow = "";
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  // Persistent: the float-down animationend bubbles up from the panel;
  // the result-hit pulse has a different animationName and is ignored.
  overlay.addEventListener("animationend", function (event) {
    if (event.animationName !== "pr-search-float-down") return;
    if (!overlay.classList.contains("is-closing")) return;
    finishClose();
  });

  function close() {
    if (overlay.hidden) return;
    if (overlay.classList.contains("is-closing")) return;
    var reduceMotion = false;
    try {
      reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (error) {
      reduceMotion = false;
    }
    if (reduceMotion) {
      finishClose();
      return;
    }
    overlay.classList.add("is-closing");
    // Safety net in case animationend never fires (hidden tab, etc.).
    closeTimer = window.setTimeout(finishClose, 420);
  }

  function rebuild() {
    buildIndex();
    if (!overlay.hidden) render(input.value);
  }

  input.addEventListener("input", function () {
    render(input.value);
  });

  input.addEventListener("keydown", function (event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveSelection(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveSelection(-1);
    }
  });

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) close();
  });

  if (openBtn) {
    openBtn.addEventListener("click", open);
  }

  // Capture phase: Escape closes the palette before the mobile drawer's own
  // document-level Escape handler can also react to the same keystroke.
  document.addEventListener("keydown", function (event) {
    if (!overlay.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close();
      }
      return;
    }
    if (!initialized) return;
    var target = event.target;
    var tag = target && target.tagName ? target.tagName : "";
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || !!(target && target.isContentEditable);
    if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      open();
    } else if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open();
    }
  }, true);

  window.PR_SEARCH = Object.freeze({ open: open, close: close, rebuild: rebuild });

  if (window.PR_RENDER && typeof window.PR_RENDER.whenComplete === "function") {
    window.PR_RENDER.whenComplete(function () {
      initialized = true;
      prewarmIndex();
    });
  }
})();
