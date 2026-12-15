(function () {
  "use strict";

  var STORAGE_KEY = "pr:theme";
  var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
  var root = document.documentElement;
  var themeButton = null;
  var reducedMotion = null;
  var transitionTimer = 0;

  function currentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  // Resolved once; the lookup only repeats while the control is still missing.
  function themeControl() {
    if (!themeButton) themeButton = document.getElementById("theme-toggle");
    return themeButton;
  }

  function setTextIfChanged(element, text) {
    if (element.textContent !== text) element.textContent = text;
  }

  function setAttributeIfChanged(element, name, value) {
    if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  }

  function syncControl(value) {
    var button = themeControl();
    if (!button) return;
    var light = value === "light";
    setTextIfChanged(button, light ? "Dark" : "Light");
    setAttributeIfChanged(button, "aria-pressed", String(light));
    setAttributeIfChanged(button, "aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }

  function applyTheme(name, persist) {
    var value = name === "light" ? "light" : "dark";
    // The <head> script already set the attribute before paint; re-setting it
    // would still invalidate the root style for the whole document.
    if (root.getAttribute("data-theme") !== value) root.setAttribute("data-theme", value);
    if (persist !== false) {
      try {
        localStorage.setItem(STORAGE_KEY, value);
      } catch (error) {
        // The choice still applies for this session when storage is unavailable.
      }
    }
    syncControl(value);
  }

  function prefersReducedMotion() {
    if (!reducedMotion && typeof window.matchMedia === "function") {
      reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    }
    return Boolean(reducedMotion && reducedMotion.matches);
  }

  function init() {
    // The inline <head> script already applied the stored theme before paint.
    applyTheme(currentTheme(), false);
    var button = themeControl();
    if (!button || button.dataset.themeBound === "true") return;
    button.dataset.themeBound = "true";
    button.addEventListener("click", function () {
      var next = currentTheme() === "light" ? "dark" : "light";
      if (!prefersReducedMotion()) {
        root.classList.add("theme-transition");
        // One timer at a time: a second switch inside the window restarts it
        // instead of letting the earlier timer cut the new cross-fade short.
        if (transitionTimer) window.clearTimeout(transitionTimer);
        transitionTimer = window.setTimeout(function () {
          transitionTimer = 0;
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
