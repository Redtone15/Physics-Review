(function () {
  "use strict";

  // Dynamic smooth scrolling for anchor jumps. The destination is re-measured
  // on every frame, so content-visibility chapters that settle from estimated
  // heights to real heights while the page flies past cannot leave the landing
  // off target (native smooth scrolling computes its destination only once).
  //
  // The speed over time follows a normal-distribution bell: raw speed is
  // exp(-z^2/2) across -BELL_SIGMA..+BELL_SIGMA, so it starts and ends near
  // zero and rises through Gaussian shoulders. The crest is capped at
  // BELL_CREST so the midpoint cannot outrun layout work; position follows the
  // normalized integral of that capped speed.
  var BELL_SIGMA = 3.5;
  var BELL_CREST = 0.45;
  var BELL_STEPS = 256;
  var MIN_DURATION_MS = 260;
  var MAX_DURATION_MS = 1100;
  var DURATION_GAIN = 0.0035;
  var MAX_STEP_MS = 64;     // a slow frame advances the bell by at most this much
  var EPSILON_PX = 1;       // within one device pixel the jump has arrived

  // Cumulative integral of the capped bell, sampled once at load. The crest
  // cap keeps the peak-to-average speed near 1.9 instead of the 2.8 an
  // uncapped Gaussian needs, so the flight stays smooth without a flat cruise.
  var BELL_CURVE = (function () {
    var table = [0];
    var total = 0;
    for (var i = 0; i < BELL_STEPS; i += 1) {
      var u = (i + 0.5) / BELL_STEPS;
      var z = (2 * u - 1) * BELL_SIGMA;
      total += Math.min(Math.exp(-0.5 * z * z), BELL_CREST);
      table.push(total);
    }
    for (var j = 0; j <= BELL_STEPS; j += 1) table[j] /= total;
    return table;
  })();

  function bellProgress(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    var x = u * BELL_STEPS;
    var i = Math.floor(x);
    return BELL_CURVE[i] + (BELL_CURVE[i + 1] - BELL_CURVE[i]) * (x - i);
  }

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
    var clock = 0;
    var progress = 0;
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
    var direction = distance < 0 ? -1 : 1;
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

    function step(now) {
      frame = 0;
      if (finished) return;
      if (!started) {
        started = now;
        last = now;
      }
      // Advance the bell on a clamped clock: a layout hitch pauses the flight
      // instead of turning into one huge catch-up jump on the next frame.
      clock += Math.max(0, Math.min(MAX_STEP_MS, now - last));
      last = now;
      var elapsed = clock;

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
      // Land directly when the bell has run its course, when only a pixel is
      // left, or when the target has moved past us (a chapter near the
      // destination settled while we arrived): creeping back through the thin
      // tail of the bell would only add a visible drift.
      if (Math.abs(remaining) <= EPSILON_PX || remaining * direction < 0 || elapsed >= nominal) {
        window.scrollTo({ top: y + remaining, behavior: "instant" });
        settle(true);
        return;
      }
      // Move the same fraction of what is left that the bell curve still has
      // to cover. With a steady target this is exactly the normal CDF; if a
      // chapter above settles mid-flight the remaining distance is absorbed
      // without jumping.
      var next = bellProgress(elapsed / nominal);
      var fraction = (next - progress) / (1 - progress);
      progress = next;
      var stepPx = remaining * fraction;
      if (Math.abs(stepPx) > Math.abs(remaining)) stepPx = remaining;
      window.scrollTo({ top: y + stepPx, behavior: "instant" });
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
