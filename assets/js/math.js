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

  function renderTex(tex, displayMode) {
    var source = typeof tex === "string" ? tex : "";
    if (!source.trim()) return "";

    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(source, {
          throwOnError: RENDER_OPTIONS.throwOnError,
          strict: RENDER_OPTIONS.strict,
          trust: RENDER_OPTIONS.trust,
          displayMode: Boolean(displayMode),
        });
      } catch (error) {
        console.warn("[math] KaTeX could not render a formula; keeping the TeX source visible.", error);
      }
    }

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
