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
  var HIGHLIGHT_MS = 3000;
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
        if (node.matches && node.matches(SKIP_TEXT)) return;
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

  function buildIndex() {
    INDEX = [];
    [].slice.call(document.querySelectorAll(".subtopic")).forEach(function (subtopic) {
      var numberEl = subtopic.querySelector(".subtopic__number");
      var titleEl = subtopic.querySelector(".subtopic__heading h3");
      var title = titleEl ? clean(titleEl.textContent) : subtopic.id;
      var raw = plainText(subtopic);
      INDEX.push({
        id: subtopic.id,
        number: numberEl ? clean(numberEl.textContent) : "",
        crumbs: [chapterTitleFor(subtopic), title],
        titleNorm: normalise(title),
        raw: raw,
        norm: normalise(raw),
      });
    });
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
      html += '<span class="pr-search-crumb">' + escapeHtml(crumb) + "</span>";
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

  // Normalised text plus a per-character map back to the original text nodes.
  // TreeWalker order keeps an inline match inside one DOM range.
  function textStream(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var text = "";
    var map = [];
    while (walker.nextNode()) {
      var node = walker.currentNode;
      if (skippedText(node, root)) continue;
      var value = node.nodeValue;
      for (var i = 0; i < value.length; i++) {
        var piece = value.charAt(i).toLowerCase();
        for (var k = 0; k < piece.length; k++) {
          text += piece.charAt(k);
          map.push({ node: node, offset: i });
        }
      }
    }
    return { text: text, map: map };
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
    var first = found.stream.map[found.start];
    var last = found.stream.map[found.start + found.length - 1];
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

  function jumpToSection(id) {
    var target = document.getElementById(id);
    if (!target) return false;
    setRouteHash(id);
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
    return true;
  }

  // Landing the exact hit in the reading area: about 20% from the top, above
  // the navigation reading line (30% of the viewport, capped at 220px), so the
  // scrollspy also settles on the containing subtopic.
  function jumpToMatch(id, mark) {
    var target = document.getElementById(id);
    if (!target || !mark) return false;
    var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
    var landing = Math.max(72, Math.min(viewport * 0.2, 180));
    var scrollY = window.scrollY === undefined ? window.pageYOffset : window.scrollY;
    var maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
    var top = mark.getBoundingClientRect().top + scrollY - landing;
    top = Math.max(0, Math.min(maxScroll, top));
    setRouteHash(id);
    window.scrollTo({
      top: top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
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
    lastFocused = document.activeElement;
    clearHighlights();
    ensureIndex();
    overlay.hidden = false;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    input.value = "";
    render("");
    input.focus();
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
  }

  function close() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    document.body.style.overflow = previousBodyOverflow;
    previousBodyOverflow = "";
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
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
    });
  }
})();
