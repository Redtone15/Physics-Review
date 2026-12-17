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
      if (window.PR_THEME) window.PR_THEME.init();
    } catch (error) {
      console.warn("[main] Theme control failed to initialise.", error);
    }

    try {
      var manifest = window.PR_MANIFEST;
      var schema = window.PR_SCHEMA;
      // The sidebar is built from the manifest alone, so fill it before the
      // content renderer starts and the reader does not stare at an empty
      // sidebar until every chapter and formula has rendered.
      try {
        if (window.PR_NAV) window.PR_NAV.fill(manifest);
      } catch (error) {
        console.warn("[main] Navigation markup failed to fill early.", error);
      }
      var normalized = manifest.topics.map(function (topic) {
        return schema.normalizeTopic(topic);
      });
      window.PR_RENDER.renderAll(normalized);
    } catch (error) {
      showRenderError(content, error);
    }

    window.PR_RENDER.whenComplete(function () {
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
    });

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
