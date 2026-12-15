(function () {
  "use strict";

  var STORAGE_KEY = "pr:theme";
  var root = document.documentElement;

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function syncControl(value) {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    button.textContent = value === "light" ? "Dark" : "Light";
    button.setAttribute("aria-pressed", String(value === "light"));
    button.setAttribute("aria-label", value === "light" ? "Switch to dark theme" : "Switch to light theme");
  }

  function applyTheme(name, persist) {
    var value = name === "light" ? "light" : "dark";
    root.setAttribute("data-theme", value);
    if (persist !== false) {
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        // The choice still applies for this session when storage is unavailable.
      }
    }
    syncControl(value);
  }

  function init() {
    // The inline <head> script already applied the stored theme before paint.
    applyTheme(currentTheme(), false);
    var button = document.getElementById("theme-toggle");
    if (!button || button.dataset.themeBound === "true") return;
    button.dataset.themeBound = "true";
    button.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        root.classList.add("theme-transition");
        window.setTimeout(function () {
          root.classList.remove("theme-transition");
        }, 200);
      }
      applyTheme(next);
    });
  }

  window.PR_THEME = Object.freeze({
    init: init,
    applyTheme: function (name) {
      applyTheme(name);
    },
    currentTheme: currentTheme,
  });
})();
