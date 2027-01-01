(function () {
  "use strict";

  // Dynamic smooth scrolling for anchor jumps. The destination is re-measured
  // on every frame, so content-visibility chapters that settle from estimated
  // heights to real heights while the page flies past cannot leave the landing
  // off target (native smooth scrolling computes its destination only once).
  //
  // Speed over time is a quick-start, fast-cruise, linear-deceleration profile:
  // it ramps up over the first ACCEL_END of the flight, holds its top speed
  // through the middle, then slows along a straight line (constant
  // deceleration) over the final 42% of the time (BUFFER_START..1) so the jump eases
  // into the destination instead of stopping dead. Position follows the
  // normalized integral of that speed; the buffer covers about 29% of the
  // distance.
  var ACCEL_END = 0.12;     // share of the flight spent ramping up to cruise
  var BUFFER_START = 0.58;  // linear deceleration runs from here to arrival
  var MIN_DURATION_MS = 260;
  var MAX_DURATION_MS = 1100;
  var DURATION_GAIN = 0.0035;
  var MAX_STEP_MS = 64;     // a slow frame advances the clock by at most this much
  var EPSILON_PX = 1;       // within one device pixel the jump has arrived

  // Area under the speed profile at cruise speed 1; dividing by it keeps the
  // total travelled distance equal to the remaining distance.
  var PROFILE_AREA =
    0.5 * ACCEL_END + (BUFFER_START - ACCEL_END) + 0.5 * (1 - BUFFER_START);

  function travelProgress(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    if (u < ACCEL_END) return (u * u) / (2 * ACCEL_END * PROFILE_AREA);
    if (u <= BUFFER_START) {
      return (0.5 * ACCEL_END + (u - ACCEL_END)) / PROFILE_AREA;
    }
    // Constant deceleration: speed falls linearly from cruise to zero, so the
    // remaining share of the distance shrinks with the square of the time left
    // and the final approach has no abrupt stop.
    var remainingSpeed = (1 - u) / (1 - BUFFER_START);
    return 1 - ((1 - BUFFER_START) * remainingSpeed * remainingSpeed) / (2 * PROFILE_AREA);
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
      // Advance the speed profile on a clamped clock: a layout hitch pauses the
      // flight instead of turning into one huge catch-up jump on the next frame.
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
      // Land directly when the profile has run its course, when only a pixel
      // is left, or when the target has moved past us (a chapter near the
      // destination settled while we arrived): creeping back through the
      // tail would only add a visible drift.
      if (Math.abs(remaining) <= EPSILON_PX || remaining * direction < 0 || elapsed >= nominal) {
        window.scrollTo({ top: y + remaining, behavior: "instant" });
        settle(true);
        return;
      }
      // Move the same fraction of what is left that the speed profile still
      // has to cover. With a steady target this is exactly the integrated
      // curve; if a chapter above settles mid-flight the remaining distance is
      // absorbed without jumping.
      var next = travelProgress(elapsed / nominal);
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
