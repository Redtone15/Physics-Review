(function () {
  "use strict";

  var warnedBlockTypes = new Set();

  function escapeHtml(value) {
    return window.PR_HTML.escapeHtml(value);
  }

  function renderTex(tex, displayMode) {
    return window.PR_MATH.renderTex(tex, displayMode);
  }

  function nonempty(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function stringValue(value) {
    return typeof value === "string" ? value : "";
  }

  function renderParagraph(block) {
    if (!nonempty(block.text)) return "";
    return '<p class="content-paragraph">' + escapeHtml(block.text) + "</p>";
  }

  function renderDefinition(block) {
    if (!nonempty(block.term) && !nonempty(block.text)) return "";
    var term = nonempty(block.term)
      ? '<dt class="definition__term">' + escapeHtml(block.term) + "</dt>"
      : "";
    var text = nonempty(block.text)
      ? '<dd class="definition__text">' + escapeHtml(block.text) + "</dd>"
      : "";
    return '<dl class="content-card definition">' + term + text + "</dl>";
  }

  function renderFormula(block) {
    if (!nonempty(block.tex)) return "";
    var label = nonempty(block.label)
      ? '<div class="formula__label">' + escapeHtml(block.label) + "</div>"
      : "";
    var units = nonempty(block.units)
      ? '<div class="formula__units"><span class="formula__units-label">Units</span><span class="formula__units-value math-rendered">' +
        renderTex(block.units, false) +
        "</span></div>"
      : "";
    return (
      '<figure class="content-card formula">' +
      label +
      '<div class="formula__expression math-rendered">' +
      renderTex(block.tex, true) +
      "</div>" +
      units +
      "</figure>"
    );
  }

  function renderFacts(block) {
    var items = Array.isArray(block.items) ? block.items.filter(nonempty) : [];
    if (!items.length) return "";
    return (
      '<ul class="content-card facts">' +
      items
        .map(function (item) {
          return '<li class="facts__item">' + escapeHtml(item) + "</li>";
        })
        .join("") +
      "</ul>"
    );
  }

  function renderTable(block) {
    var head = Array.isArray(block.head) ? block.head : [];
    var rows = Array.isArray(block.rows) ? block.rows : [];
    if (!head.length && !rows.length) return "";

    var header = head.length
      ? "<thead><tr>" +
        head
          .map(function (cell) {
            return '<th scope="col">' + escapeHtml(cell) + "</th>";
          })
          .join("") +
        "</tr></thead>"
      : "";
    var body = rows.length
      ? "<tbody>" +
        rows
          .filter(Array.isArray)
          .map(function (row) {
            return (
              "<tr>" +
              row
                .map(function (cell) {
                  return "<td>" + escapeHtml(stringValue(cell)) + "</td>";
                })
                .join("") +
              "</tr>"
            );
          })
          .join("") +
        "</tbody>"
      : "";
    return (
      '<div class="content-card table-wrap"><table class="content-table">' +
      header +
      body +
      "</table></div>"
    );
  }

  function renderBlock(block) {
    if (!block || typeof block !== "object") return "";
    switch (block.type) {
      case "p":
        return renderParagraph(block);
      case "def":
        return renderDefinition(block);
      case "formula":
        return renderFormula(block);
      case "facts":
        return renderFacts(block);
      case "table":
        return renderTable(block);
      default:
        if (!warnedBlockTypes.has(block.type)) {
          warnedBlockTypes.add(block.type);
          console.warn('[renderer] Unknown block type "' + String(block.type) + '"; block omitted.');
        }
        return "";
    }
  }

  function chapterMarker(topic) {
    if (topic.level === "AP") return "Appendix · Practical";
    var number = "Topic " + String(topic.number == null ? 0 : topic.number).padStart(2, "0");
    return topic.level ? number + " · " + topic.level : number;
  }

  function renderSubtopic(subtopic) {
    var blocks = Array.isArray(subtopic.blocks) ? subtopic.blocks : [];
    return (
      '<section class="subtopic" id="' +
      escapeHtml(subtopic.id) +
      '">\n    <div class="subtopic__heading">\n      <span class="subtopic__number">' +
      escapeHtml(subtopic.number) +
      "</span>\n      <h3>" +
      escapeHtml(subtopic.title) +
      '</h3>\n    </div>\n    <div class="subtopic__blocks">' +
      blocks.map(renderBlock).join("") +
      "</div>\n  </section>"
    );
  }

  function renderSummary(topic) {
    var items = Array.isArray(topic.summary) ? topic.summary.filter(nonempty) : [];
    if (!items.length) return "";
    var labelId = topic.id + "-summary-label";
    return (
      '<section class="content-card chapter-summary" aria-labelledby="' +
      escapeHtml(labelId) +
      '">\n    <h3 class="chapter-summary__label" id="' +
      escapeHtml(labelId) +
      '">Summary</h3>\n    <ul class="chapter-summary__list">' +
      items
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("") +
      "</ul>\n  </section>"
    );
  }

  // A chapter is emitted in two halves so its subtopics can be appended one per
  // unit of work. Concatenating this prefix, one renderSubtopic() result per
  // subtopic and then this suffix yields exactly the markup the former
  // single-shot renderChapter() produced.
  function renderChapterStart(topic) {
    return (
      '<section class="chapter" id="' +
      escapeHtml(topic.id) +
      '" aria-labelledby="' +
      escapeHtml(topic.id) +
      '-title">\n    <header class="chapter__header">\n      <p class="chapter__marker">' +
      escapeHtml(chapterMarker(topic)) +
      '</p>\n      <div class="chapter__title-row">\n        <h2 id="' +
      escapeHtml(topic.id) +
      '-title">' +
      escapeHtml(topic.title) +
      '</h2>\n        <button class="chapter-print" type="button" data-print-chapter="' +
      escapeHtml(topic.id) +
      '" aria-label="' +
      escapeHtml("Print " + topic.title) +
      '">Print</button>\n      </div>\n    </header>\n    <div class="chapter__body"></div>'
    );
  }

  function renderChapterEnd(topic) {
    return "\n    " + renderSummary(topic) + "\n  ";
  }

  var CHUNK_BUDGET_MS = 8;
  var PENDING_BODY_MARKUP = '<p class="content-pending">Content pending</p>';
  var container = null;
  var queue = [];
  var queueIndex = 0;
  var insertedCount = 0;
  var chapterJob = null;
  var callbacks = [];
  var complete = false;
  var failed = false;
  var scheduled = false;
  var scheduledKind = "";
  var scheduledHandle = null;

  function readHash() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch (error) {
      return "";
    }
  }

  function chapterForAnchor(topics) {
    var anchorId = readHash();
    if (!anchorId) return null;
    for (var i = 0; i < topics.length; i += 1) {
      var topic = topics[i];
      if (!topic || typeof topic !== "object") continue;
      if (topic.id === anchorId) return topic;
      var subtopics = Array.isArray(topic.subtopics) ? topic.subtopics : [];
      for (var j = 0; j < subtopics.length; j += 1) {
        if (subtopics[j] && subtopics[j].id === anchorId) return topic;
      }
    }
    return null;
  }

  // A chapter is built in three steps so no single task has to build, parse and
  // typeset a whole chapter: the shell, one subtopic per unit of work, then the
  // summary. Appending those pieces one after another produces the same DOM as
  // inserting the former single-shot chapter markup once.
  function openChapter(topic) {
    container.insertAdjacentHTML("beforeend", renderChapterStart(topic));
    // The new chapter is appended last; reading firstChild.nextElementSibling
    // would keep selecting the second chapter after the third insertion.
    var chapter = container.lastElementChild;
    if (!chapter) throw new Error("The chapter element was not created.");
    var body = chapter.lastElementChild;
    if (!body) throw new Error("The chapter body element was not created.");
    var subtopics = Array.isArray(topic.subtopics) ? topic.subtopics : [];
    if (!subtopics.length) body.insertAdjacentHTML("beforeend", PENDING_BODY_MARKUP);
    // Only the header exists at this point, so this pass covers the header text the
    // former chapter-wide pass also covered, and the chapter keeps its readiness
    // marker without render.js writing it.
    window.PR_MATH.renderMathIn(chapter);
    chapterJob = {
      topic: topic,
      chapter: chapter,
      body: body,
      subtopics: subtopics,
      nextSubtopic: 0,
    };
  }

  function appendSubtopic(job) {
    var subtopic = job.subtopics[job.nextSubtopic];
    job.nextSubtopic += 1;
    job.body.insertAdjacentHTML("beforeend", renderSubtopic(subtopic));
    var subtopicElement = job.body.lastElementChild;
    if (subtopicElement) window.PR_MATH.renderMathIn(subtopicElement);
  }

  function closeChapter(job) {
    job.chapter.insertAdjacentHTML("beforeend", renderChapterEnd(job.topic));
    var summary = job.chapter.lastElementChild;
    // Math is typeset per subtopic, so the summary needs its own pass.
    if (summary && summary !== job.body) window.PR_MATH.renderMathIn(summary);
  }

  function drainCallbacks() {
    var pending = callbacks;
    callbacks = [];
    pending.forEach(function (callback) {
      try {
        callback();
      } catch (error) {
        console.warn("[renderer] Completion callback failed.", error);
      }
    });
  }

  function markComplete() {
    if (complete || failed || insertedCount !== queue.length) return;
    complete = true;
    document.documentElement.dataset.prBoot = "complete";
    drainCallbacks();
  }

  function failAsync(error) {
    if (failed) return;
    failed = true;
    cancelScheduled();
    console.error("[renderer] Unable to finish rendering the syllabus reference.", error);
  }

  function hasPendingWork() {
    return chapterJob !== null || queueIndex < queue.length;
  }

  // One bounded unit of work: open the next chapter, append one subtopic to the
  // open chapter, or close the open chapter with its summary. Chapters are taken
  // in queue order and their subtopics in source order, so the finished document
  // keeps exactly the order the queue defines.
  function performUnit() {
    var job = chapterJob;
    if (job) {
      if (job.nextSubtopic < job.subtopics.length) {
        appendSubtopic(job);
        return;
      }
      closeChapter(job);
      chapterJob = null;
      insertedCount += 1;
      return;
    }
    if (queueIndex >= queue.length) return;
    var topic = queue[queueIndex];
    queue[queueIndex] = null;
    queueIndex += 1;
    openChapter(topic);
  }

  function runChunks(force) {
    if (complete || failed) return;
    scheduled = false;
    scheduledKind = "";
    scheduledHandle = null;
    var started = performance.now();
    try {
      while (hasPendingWork()) {
        performUnit();
        if (!force && hasPendingWork() && performance.now() - started >= CHUNK_BUDGET_MS) {
          scheduleChunks();
          return;
        }
      }
      markComplete();
    } catch (error) {
      if (force) throw error;
      failAsync(error);
    }
  }

  function scheduleChunks() {
    if (scheduled || complete || failed) return;
    scheduled = true;
    function run() {
      runChunks(false);
    }
    if (window.scheduler && typeof window.scheduler.postTask === "function") {
      scheduledKind = "postTask";
      try {
        window.scheduler.postTask(run, { priority: "background" });
        return;
      } catch (error) {
        // Continue in this task so a failed postTask call cannot consume the budget.
      }
    }
    if (typeof window.requestIdleCallback === "function") {
      scheduledKind = "idle";
      scheduledHandle = window.requestIdleCallback(run, { timeout: 1000 });
      return;
    }
    scheduledKind = "timeout";
    scheduledHandle = window.setTimeout(run, 0);
  }

  function cancelScheduled() {
    if (!scheduled) return;
    if (scheduledKind === "postTask") {
      // The scheduled callback checks failed/complete and will not mutate the DOM.
    } else if (scheduledKind === "idle" && typeof window.cancelIdleCallback === "function") {
      window.cancelIdleCallback(scheduledHandle);
    } else if (scheduledKind === "timeout") {
      window.clearTimeout(scheduledHandle);
    }
    scheduled = false;
    scheduledKind = "";
    scheduledHandle = null;
  }

  function renderAll(topics) {
    if (container) return;
    container = document.getElementById("content");
    if (!container) return;
    var list = Array.isArray(topics) ? topics : [];
    var anchorTopic = chapterForAnchor(list);
    var firstTopic = null;
    var remaining = [];
    list.forEach(function (topic) {
      if (!firstTopic && topic !== anchorTopic) firstTopic = topic;
      else if (topic !== anchorTopic) remaining.push(topic);
    });
    queue = firstTopic ? [firstTopic] : [];
    if (anchorTopic) queue.push(anchorTopic);
    queue = queue.concat(remaining);
    container.textContent = "";
    if (!queue.length) {
      markComplete();
      return;
    }
    // The first chapter shell and its first subtopic go in synchronously so the
    // first paint carries real content; every remaining unit is budgeted.
    performUnit();
    performUnit();
    if (hasPendingWork()) scheduleChunks();
    else markComplete();
  }

  function whenComplete(callback) {
    if (typeof callback !== "function") return;
    if (complete) {
      try {
        callback();
      } catch (error) {
        console.warn("[renderer] Completion callback failed.", error);
      }
      return;
    }
    callbacks.push(callback);
  }

  function isComplete() {
    return complete;
  }

  function forceComplete() {
    if (complete || failed || !container) return;
    cancelScheduled();
    runChunks(true);
  }

  window.PR_RENDER = Object.freeze({
    renderAll: renderAll,
    whenComplete: whenComplete,
    isComplete: isComplete,
    forceComplete: forceComplete,
  });
})();
