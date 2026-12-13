(function () {
  "use strict";

  var HTML_ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return HTML_ESCAPES[character];
    });
  }

  window.PR_HTML = Object.freeze({ escapeHtml: escapeHtml });
})();
