(function () {
  "use strict";

  // KaTeX is vendored and loaded by index.html before this script, so
  // window.katex and window.renderMathInElement are already available.
  var RENDER_OPTIONS = {
    throwOnError: false,
    strict: false,
    trust: true,
  };

  var DELIMITERS = [
    { left: "$$", right: "$$", display: true },
    { left: "$", right: "$", display: false },
  ];

  // KaTeX string generation is a pure function of (source, displayMode) for the
  // fixed options below, and the syllabus repeats short formulas such as
  // "\mathrm{m}" or "\mathrm{N}" in many units lines. Memoizing the generated
  // markup turns every repeat into a Map lookup instead of a full parse and
  // serialization. The cache is bounded, so no future content source can grow it
  // without limit.
  var TEX_CACHE_LIMIT = 512;
  var texCache = new Map();

  function texCacheKey(source, displayMode) {
    // A single-letter prefix keeps the two display modes apart without a
    // separator that could collide with a TeX source of its own.
    return (displayMode ? "D" : "I") + source;
  }

  function renderTex(tex, displayMode) {
    var source = typeof tex === "string" ? tex : "";
    if (!source.trim()) return "";

    var key = texCacheKey(source, displayMode);
    var cached = texCache.get(key);
    if (cached !== undefined) return cached;

    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        var markup = window.katex.renderToString(source, {
          throwOnError: RENDER_OPTIONS.throwOnError,
          strict: RENDER_OPTIONS.strict,
          trust: RENDER_OPTIONS.trust,
          displayMode: Boolean(displayMode),
        });
        if (texCache.size >= TEX_CACHE_LIMIT) texCache.clear();
        texCache.set(key, markup);
        return markup;
      } catch (error) {
        console.warn("[math] KaTeX could not render a formula; keeping the TeX source visible.", error);
      }
    }

    // The fallback is not cached: a failed render keeps warning on each call.
    var raw = window.PR_HTML.escapeHtml(source);
    return displayMode ? "$$" + raw + "$$" : "$" + raw + "$";
  }

  function renderMathIn(element) {
    if (!element || element.dataset.mathRendered === "true") return false;
    if (typeof window.renderMathInElement !== "function") {
      console.warn("[math] auto-render is unavailable; formulas stay as plain TeX.");
      return false;
    }

    window.renderMathInElement(element, {
      delimiters: DELIMITERS,
      ignoredClasses: ["katex", "katex-display"],
      throwOnError: false,
      strict: false,
      trust: true,
    });

    element.dataset.mathRendered = "true";
    return true;
  }

  window.PR_MATH = Object.freeze({
    renderTex: renderTex,
    renderMathIn: renderMathIn,
  });
})();
