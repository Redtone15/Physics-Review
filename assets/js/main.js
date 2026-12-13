(function () {
  "use strict";

  function showRenderError(container, error) {
    console.error("Unable to render the syllabus reference.", error);
    if (!container || container.querySelector(".render-error")) return;
    var message = document.createElement("p");
    message.className = "render-error";
    message.setAttribute("role", "alert");
    message.textContent = "Some content could not be displayed. Reload the page to try again.";
    container.prepend(message);
  }

  function start() {
    var content = document.getElementById("content");
    if (!content) return;

    try {
      var manifest = window.PR_MANIFEST;
      var schema = window.PR_SCHEMA;
      var normalized = manifest.topics.map(function (topic) {
        return schema.normalizeTopic(topic);
      });
      window.PR_RENDER.renderAll(normalized);
    } catch (error) {
      showRenderError(content, error);
    }

    // KaTeX was loaded before these scripts, so display formulas are already
    // rendered; this pass covers inline math in prose, facts and tables.
    try {
      window.PR_MATH.renderMathIn(content);
    } catch (error) {
      console.warn("[main] Math rendering failed; formulas stay as plain TeX.", error);
    }

    try {
      window.PR_NAV.init(window.PR_MANIFEST);
    } catch (error) {
      console.warn("[main] Navigation failed to initialise.", error);
    }

    try {
      window.PR_PRINT.init();
    } catch (error) {
      console.warn("[main] Print support failed to initialise.", error);
    }

    // Shell transitions are disabled until the first paint is complete.
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        document.documentElement.classList.remove("no-transition");
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
