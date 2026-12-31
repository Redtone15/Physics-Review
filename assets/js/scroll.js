(function () {
  "use strict";

  // Dynamic smooth scrolling for anchor jumps. The destination is re-measured
  // on every frame, so content-visibility chapters that settle from estimated
  // heights to real heights while the page flies past cannot leave the landing
  // off target (native smooth scrolling computes its destination only once).
  var RAMP_MS = 130;        // ease-in: speed ceiling ramps up from zero
  var SETTLE_MS = 34;       // ease-out: speed shrinks in proportion to what is left
  var MIN_DURATION_MS = 300;
  var MAX_DURATION_MS = 1350;
  var DURATION_GAIN = 0.0042;
  var CRUISE_SHARE = 0.8;   // share of the nominal duration spent at cruise speed
  var EPSILON_PX = 1;       // within one device pixel the jump has arrived

  var active = null;

  function stopSilently() {
    if (!active) return;
    var running = active;
    active = null;
    running.abort();
  }

  function smoothScrollTo(getTargetTop, options) {
    var settings = options || {};
    var onDone = typeof settings.onDone === "function" ? settings.onDone : null;
    stopSilently();

    var root = document.documentElement;
    var previousAnchor = root.style.overflowAnchor;

    function targetTop() {
      var value = Number(getTargetTop());
      return isFinite(value) ? value : window.scrollY;
    }

    var finished = false;
    var frame = 0;
    var started = 0;
    var last = 0;
    var cruise = 0;
    var stalled = 0;

    function detach() {
      window.removeEventListener("wheel", onInterrupt, true);
      window.removeEventListener("touchstart", onInterrupt, true);
      window.removeEventListener("keydown", onKeyDown, true);
      root.style.overflowAnchor = previousAnchor;
    }

    function settle(completed) {
      if (finished) return;
      finished = true;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      detach();
      if (active === handle) active = null;
      if (onDone) onDone(completed);
    }

    function onInterrupt() {
      settle(false);
    }

    function onKeyDown(event) {
      var key = event.key;
      if (
        key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight" ||
        key === "PageUp" || key === "PageDown" || key === "Home" || key === "End" || key === " "
      ) {
        settle(false);
      }
    }

    var handle = {
      abort: function () {
        finished = true;
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        detach();
      },
    };
    active = handle;

    if (settings.reducedMotion) {
      window.scrollTo({ top: targetTop(), behavior: "instant" });
      settle(true);
      return;
    }

    var startY = window.scrollY;
    var placedY = startY;
    var distance = targetTop() - startY;
    if (Math.abs(distance) <= EPSILON_PX) {
      settle(true);
      return;
    }
    // Scroll anchoring would adjust the offset behind our back whenever a
    // chapter above the viewport settles its height mid-flight; the jump
    // already tracks the destination itself, so switch anchoring off for the
    // flight and restore it on arrival.
    root.style.overflowAnchor = "none";

    var nominal = Math.min(
      MAX_DURATION_MS,
      Math.max(MIN_DURATION_MS, MIN_DURATION_MS + Math.abs(distance) * DURATION_GAIN)
    );
    cruise = Math.abs(distance) / (nominal * 0.001 * CRUISE_SHARE);

    function step(now) {
      frame = 0;
      if (finished) return;
      if (!started) {
        started = now;
        last = now;
      }
      var elapsed = now - started;
      var dt = Math.max(1, Math.min(64, now - last));
      last = now;

      var y = window.scrollY;
      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      // A scrollbar drag or another script can move the offset between our
      // frames; hand control back instead of fighting it. Clamping at the end
      // of the document is ours, not an outside move.
      if (Math.abs(y - placedY) > 8 && placedY < maxScroll - 2) {
        settle(false);
        return;
      }
      var remaining = targetTop() - y;
      if (Math.abs(remaining) <= EPSILON_PX) {
        window.scrollTo({ top: y + remaining, behavior: "instant" });
        settle(true);
        return;
      }
      var ramp = Math.min(1, elapsed / RAMP_MS);
      ramp = ramp * ramp * (3 - 2 * ramp);
      var speed = Math.min(cruise * ramp, Math.abs(remaining) / (SETTLE_MS * 0.001));
      var stepPx = speed * dt * 0.001;
      if (stepPx > Math.abs(remaining)) stepPx = Math.abs(remaining);
      window.scrollTo({ top: y + (remaining < 0 ? -stepPx : stepPx), behavior: "instant" });
      placedY = window.scrollY;
      // Scroll offsets round to whole pixels, so a sub-pixel step can stall
      // just outside the epsilon. Then land directly instead of looping.
      if (Math.abs(placedY - y) < 0.01) {
        stalled += 1;
        if (stalled >= 2) {
          window.scrollTo({ top: y + remaining, behavior: "instant" });
          settle(true);
          return;
        }
      } else {
        stalled = 0;
      }
      frame = window.requestAnimationFrame(step);
    }

    window.addEventListener("wheel", onInterrupt, { capture: true, passive: true });
    window.addEventListener("touchstart", onInterrupt, { capture: true, passive: true });
    window.addEventListener("keydown", onKeyDown, true);
    frame = window.requestAnimationFrame(step);
  }

  window.PR_SCROLL = Object.freeze({ smoothScrollTo: smoothScrollTo });
})();
