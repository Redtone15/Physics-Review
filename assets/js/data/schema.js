(function () {
  "use strict";

  var BLOCK_TYPES = new Set(["p", "def", "formula", "facts", "table"]);

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function text(value, fallback) {
    return typeof value === "string" ? value : fallback || "";
  }

  function stringList(value) {
    if (!Array.isArray(value)) return [];
    var list = [];
    for (var i = 0; i < value.length; i += 1) {
      if (typeof value[i] === "string") list.push(value[i]);
    }
    return list;
  }

  function numberList(value) {
    if (!Array.isArray(value)) return [];
    var list = [];
    for (var i = 0; i < value.length; i += 1) {
      var item = value[i];
      if (typeof item === "number" && Number.isFinite(item)) list.push(item);
    }
    return list;
  }

  // One pass instead of filter(Array.isArray).map(stringList), which built an
  // intermediate array for every table block.
  function stringRows(value) {
    if (!Array.isArray(value)) return [];
    var rows = [];
    for (var i = 0; i < value.length; i += 1) {
      if (Array.isArray(value[i])) rows.push(stringList(value[i]));
    }
    return rows;
  }

  function warnUnknownBlock(topicId, subtopicId, type) {
    console.warn(
      '[content-schema] Unknown block type "' + String(type) + '" in ' + topicId + "/" + subtopicId + "; block omitted.",
    );
  }

  function normalizeBlock(block, topicId, subtopicId) {
    if (!isRecord(block) || !BLOCK_TYPES.has(block.type)) {
      warnUnknownBlock(topicId, subtopicId, block && block.type);
      return null;
    }

    switch (block.type) {
      case "p":
        return { type: "p", text: text(block.text) };
      case "def":
        return { type: "def", term: text(block.term), text: text(block.text) };
      case "formula":
        return {
          type: "formula",
          tex: text(block.tex),
          label: text(block.label),
          units: text(block.units),
        };
      case "facts":
        return { type: "facts", items: stringList(block.items) };
      case "table":
        return {
          type: "table",
          head: stringList(block.head),
          rows: stringRows(block.rows),
        };
      default:
        return null;
    }
  }

  function normalizeSubtopic(subtopic, index, topicId) {
    var subtopicId = text(subtopic.id, topicId + "-subtopic-" + (index + 1));
    var blocks = [];
    if (Array.isArray(subtopic.blocks)) {
      for (var i = 0; i < subtopic.blocks.length; i += 1) {
        var block = normalizeBlock(subtopic.blocks[i], topicId, subtopicId);
        if (block) blocks.push(block);
      }
    }
    return {
      id: subtopicId,
      number: text(subtopic.number),
      title: text(subtopic.title),
      blocks: blocks,
    };
  }

  // Filtering and normalizing happen in one pass, so no intermediate array is
  // allocated per subtopic list. The fallback subtopic id counts records only,
  // which matches the filter-then-map index the previous implementation used.
  function normalizeSubtopics(value, topicId) {
    if (!Array.isArray(value)) return [];
    var subtopics = [];
    var recordIndex = 0;
    for (var i = 0; i < value.length; i += 1) {
      if (!isRecord(value[i])) continue;
      subtopics.push(normalizeSubtopic(value[i], recordIndex, topicId));
      recordIndex += 1;
    }
    return subtopics;
  }

  /**
   * Return a render-safe copy without mutating the source object.
   * Missing fields degrade to empty values; unsupported blocks are omitted.
   */
  function normalizeTopic(topic) {
    var source = isRecord(topic) ? topic : {};
    var id = text(source.id, "topic-unknown");

    return {
      id: id,
      number: typeof source.number === "number" && Number.isFinite(source.number) ? source.number : 0,
      title: text(source.title, "Untitled topic"),
      level: text(source.level),
      papers: numberList(source.papers),
      summary: stringList(source.summary),
      subtopics: normalizeSubtopics(source.subtopics, id),
    };
  }

  /**
   * Report contract problems without throwing. Intended for development checks.
   * Returns { valid, errors } and never requires a DOM.
   */
  function assertTopic(topic) {
    var errors = [];
    function error(path, message) {
      errors.push(path + ": " + message);
    }

    if (!isRecord(topic)) {
      return { valid: false, errors: ["topic: expected an object"] };
    }

    if (typeof topic.id !== "string" || !topic.id) error("id", "expected a non-empty string");
    if (!Number.isInteger(topic.number) || topic.number < 0) {
      error("number", "expected a non-negative integer");
    }
    if (typeof topic.title !== "string" || !topic.title) {
      error("title", "expected a non-empty string");
    }
    if (["AS", "AL", "AP"].indexOf(topic.level) === -1) {
      error("level", 'expected "AS", "AL", or "AP"');
    }
    if (!Array.isArray(topic.papers) || !topic.papers.every(Number.isInteger)) {
      error("papers", "expected an array of integers");
    }
    if (!Array.isArray(topic.summary) || !topic.summary.every(function (item) {
      return typeof item === "string";
    })) {
      error("summary", "expected an array of strings");
    }
    if (!Array.isArray(topic.subtopics)) {
      error("subtopics", "expected an array");
      return { valid: false, errors: errors };
    }

    var subtopicIds = new Set();
    topic.subtopics.forEach(function (subtopic, subtopicIndex) {
      var path = "subtopics[" + subtopicIndex + "]";
      if (!isRecord(subtopic)) {
        error(path, "expected an object");
        return;
      }
      if (typeof subtopic.id !== "string" || !subtopic.id) {
        error(path + ".id", "expected a non-empty string");
      } else if (subtopicIds.has(subtopic.id)) {
        error(path + ".id", "duplicate subtopic id");
      } else {
        subtopicIds.add(subtopic.id);
      }
      if (typeof subtopic.number !== "string" || !subtopic.number) {
        error(path + ".number", "expected a non-empty string");
      }
      if (typeof subtopic.title !== "string" || !subtopic.title) {
        error(path + ".title", "expected a non-empty string");
      }
      if (!Array.isArray(subtopic.blocks)) {
        error(path + ".blocks", "expected an array");
        return;
      }

      subtopic.blocks.forEach(function (block, blockIndex) {
        var blockPath = path + ".blocks[" + blockIndex + "]";
        if (!isRecord(block) || !BLOCK_TYPES.has(block.type)) {
          error(blockPath, "expected one of p, def, formula, facts, table");
          return;
        }

        if (block.type === "p" && typeof block.text !== "string") {
          error(blockPath + ".text", "expected a string");
        }
        if (block.type === "def") {
          if (typeof block.term !== "string") error(blockPath + ".term", "expected a string");
          if (typeof block.text !== "string") error(blockPath + ".text", "expected a string");
        }
        if (block.type === "formula") {
          if (typeof block.tex !== "string") error(blockPath + ".tex", "expected a string");
          if (block.label !== undefined && typeof block.label !== "string") {
            error(blockPath + ".label", "expected a string when provided");
          }
          if (block.units !== undefined && typeof block.units !== "string") {
            error(blockPath + ".units", "expected a string when provided");
          }
        }
        if (
          block.type === "facts" &&
          (!Array.isArray(block.items) || !block.items.every(function (item) {
            return typeof item === "string";
          }))
        ) {
          error(blockPath + ".items", "expected an array of strings");
        }
        if (block.type === "table") {
          if (!Array.isArray(block.head) || !block.head.every(function (item) {
            return typeof item === "string";
          })) {
            error(blockPath + ".head", "expected an array of strings");
          }
          if (
            !Array.isArray(block.rows) ||
            !block.rows.every(function (row) {
              return Array.isArray(row) && row.every(function (cell) {
                return typeof cell === "string";
              });
            })
          ) {
            error(blockPath + ".rows", "expected an array of string arrays");
          }
        }
      });
    });

    return { valid: errors.length === 0, errors: errors };
  }

  window.PR_SCHEMA = Object.freeze({
    normalizeTopic: normalizeTopic,
    assertTopic: assertTopic,
    // Frozen snapshot of the accepted block type names. No page script reads
    // it, but it is part of the documented PR_SCHEMA surface (Agent.MD), so
    // the registry keeps exporting it.
    blockTypes: Object.freeze(Array.from(BLOCK_TYPES)),
  });
})();
