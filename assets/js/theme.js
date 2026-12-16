(function () {
  "use strict";

  var STORAGE_KEY = "pr:theme";
  var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
  var THEME_FADE_CLASS = "theme-fade";
  // Surfaces fade for 200ms; borders finish in 80ms. The class is cleared on
  // the first scope-level surface transitionend plus one frame, with a 400ms
  // safety timeout, so a slow device can never leave it stuck (T19c causes C/D).
  var THEME_FADE_TIMEOUT_MS = 400;
  var VIEWPORT_MARGIN = 200;
  var root = document.documentElement;
  var themeButton = null;
  var reducedMotion = null;
  var fadingScopes = [];
  var fadeTimer = 0;
  var fadeRaf = 0;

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

  // Only subtopics, chapter headers, chapter summaries, the footer and the
  // sidebar that currently intersect the viewport (plus a 200px margin) receive
  // the transition class. Text colour is transitioned here, never on the
  // inheritable body colour, and the rest of the document switches instantly.
  function visibleScopes() {
    var scopes = [];
    var marginTop = -VIEWPORT_MARGIN;
    var marginBottom = window.innerHeight + VIEWPORT_MARGIN;
    var minX = 0;
    var maxX = window.innerWidth;
    var nodes = document.querySelectorAll(".subtopic, .chapter__header, .chapter-summary, .site-footer");
    var i;
    var rect;
    for (i = 0; i < nodes.length; i += 1) {
      rect = nodes[i].getBoundingClientRect();
      if (rect.bottom >= marginTop && rect.top <= marginBottom && rect.right > minX && rect.left < maxX) {
        scopes.push(nodes[i]);
      }
    }
    var sidebar = document.querySelector(".sidebar__inner");
    if (sidebar) {
      rect = sidebar.getBoundingClientRect();
      if (rect.bottom >= marginTop && rect.top <= marginBottom && rect.right > minX && rect.left < maxX) {
        scopes.push(sidebar);
      }
    }
    return scopes;
  }

  function isFadeScope(target) {
    for (var i = 0; i < fadingScopes.length; i += 1) {
      if (fadingScopes[i] === target) return true;
    }
    return false;
  }

  function detachFadeListeners() {
    document.removeEventListener("transitionend", onFadeEnd, false);
  }

  function scheduleFadeClear() {
    if (fadeRaf) return;
    fadeRaf = window.requestAnimationFrame(function () {
      fadeRaf = 0;
      clearFade();
    });
  }

  // Only a surface property on the scope element itself ends the fade.
  // transitioncancel is deliberately not listened for: a second toggle cancels
  // the running transition while starting a new one, and clearing on that
  // cancel would cut the new fade short (T24 double-click flash).
  function onFadeEnd(event) {
    if (!event || !isFadeScope(event.target)) return;
    if (event.propertyName !== "color" && event.propertyName !== "background-color") {
      return;
    }
    detachFadeListeners();
    scheduleFadeClear();
  }

  function resetFade() {
    if (fadeTimer) {
      window.clearTimeout(fadeTimer);
      fadeTimer = 0;
    }
    if (fadeRaf) {
      window.cancelAnimationFrame(fadeRaf);
      fadeRaf = 0;
    }
    detachFadeListeners();
  }

  // Keep the class on scopes that are still in view so a second click retargets
  // their running transitions instead of cancelling them (T24 double-click flash).
  function keepScopes(scopes) {
    for (var i = 0; i < fadingScopes.length; i += 1) {
      var visible = false;
      for (var j = 0; j < scopes.length; j += 1) {
        if (fadingScopes[i] === scopes[j]) {
          visible = true;
          break;
        }
      }
      if (!visible) fadingScopes[i].classList.remove(THEME_FADE_CLASS);
    }
  }

  function clearFade() {
    resetFade();
    for (var i = 0; i < fadingScopes.length; i += 1) {
      fadingScopes[i].classList.remove(THEME_FADE_CLASS);
    }
    fadingScopes = [];
  }

  // Read the viewport scopes BEFORE mutating any class. The old scopes that are
  // still in view keep the class, so their running transitions retarget to the
  // new theme instead of being cancelled by a class removal. Add the class
  // before the data-theme write so the colour change starts the transition.
  function toggleTheme() {
    var next = currentTheme() === "light" ? "dark" : "light";
    var scopes = prefersReducedMotion() ? [] : visibleScopes();
    keepScopes(scopes);
    resetFade();
    if (scopes.length) {
      for (var i = 0; i < scopes.length; i += 1) {
        scopes[i].classList.add(THEME_FADE_CLASS);
      }
      fadingScopes = scopes;
      document.addEventListener("transitionend", onFadeEnd, false);
      fadeTimer = window.setTimeout(clearFade, THEME_FADE_TIMEOUT_MS);
    } else {
      fadingScopes = [];
    }
    applyTheme(next);
  }

  function init() {
    // The inline <head> script already applied the stored theme before paint.
    applyTheme(currentTheme(), false);
    var button = themeControl();
    if (!button || button.dataset.themeBound === "true") return;
    button.dataset.themeBound = "true";
    button.addEventListener("click", toggleTheme);
  }

  window.PR_THEME = Object.freeze({
    init: init,
    applyTheme: function (name) {
      applyTheme(name);
    },
    currentTheme: currentTheme,
  });
})();
