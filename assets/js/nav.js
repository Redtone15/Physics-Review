(function () {
  "use strict";

  var STORAGE_KEY = "pr:sidebar-collapsed";
  var OPEN_KEY = "pr:sidebar-open-chapter";
  var MOBILE_QUERY = "(max-width: 860px)";
  var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

  function escapeHtml(value) {
    return window.PR_HTML.escapeHtml(value);
  }

  function escapeSelector(value) {
    return typeof CSS !== "undefined" && CSS.escape
      ? CSS.escape(value)
      : String(value).replace(/["\\]/g, "\\$&");
  }

  function readCollapsed() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch (error) {
      return false;
    }
  }

  function saveCollapsed(value) {
    try {
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch (error) {
      // The preference still applies for this session when storage is unavailable.
    }
  }

  function readOpenTopic() {
    try {
      return localStorage.getItem(OPEN_KEY) || "";
    } catch (error) {
      return "";
    }
  }

  function saveOpenTopic(topicId) {
    try {
      if (topicId) localStorage.setItem(OPEN_KEY, topicId);
      else localStorage.removeItem(OPEN_KEY);
    } catch (error) {
      // The expanded chapter still applies for this session.
    }
  }

  function readHash() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch (error) {
      return "";
    }
  }

  function topicNumberLabel(topic) {
    if (!topic) return "";
    return topic.level === "AP" ? "AP" : String(topic.number == null ? 0 : topic.number).padStart(2, "0");
  }

  function init(navData) {
    var nav = document.getElementById("navigation");
    var sidebar = document.getElementById("sidebar");
    var toggle = document.getElementById("sidebar-toggle");
    var collapse = document.getElementById("sidebar-collapse");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (!nav || !sidebar || !toggle || !backdrop) return;

    var data = navData || {};
    var navigation = Array.isArray(data.navigation) ? data.navigation : [];
    var topics = Array.isArray(data.topics) ? data.topics : [];
    var topicById = new Map();
    topics.forEach(function (topic) {
      if (topic && topic.id) topicById.set(topic.id, topic);
    });

    function buildSubtopicList(topic, listId) {
      var subtopics = topic && Array.isArray(topic.subtopics) ? topic.subtopics : [];
      if (!subtopics.length) return "";
      return (
        '<ol class="nav-subtopics" id="' +
        escapeHtml(listId) +
        '">' +
        subtopics
          .map(function (subtopic) {
            return (
              '<li><a class="nav-subtopic-link" href="#' +
              escapeHtml(subtopic.id) +
              '" data-anchor="' +
              escapeHtml(subtopic.id) +
              '"><span class="nav-subtopic-link__number">' +
              escapeHtml(subtopic.number) +
              '</span><span class="nav-subtopic-link__title">' +
              escapeHtml(subtopic.title) +
              "</span></a></li>"
            );
          })
          .join("") +
        "</ol>"
      );
    }

    function buildTopicItem(item) {
      var topic = topicById.get(item.id);
      var subtopics = topic && Array.isArray(topic.subtopics) ? topic.subtopics : [];
      var listId = "nav-subtopics-" + item.id;
      var toggleButton = subtopics.length
        ? '<button class="nav-topic__toggle" type="button" data-toggle="' +
          escapeHtml(item.id) +
          '" aria-expanded="false" aria-controls="' +
          escapeHtml(listId) +
          '" aria-label="' +
          escapeHtml("Show subtopics for " + item.title) +
          '"><span class="nav-topic__chevron" aria-hidden="true"></span></button>'
        : "";
      return (
        '<li class="nav-topic" data-nav-topic="' +
        escapeHtml(item.id) +
        '">\n    <div class="nav-topic__row">\n      <a class="nav-topic-link" href="' +
        escapeHtml(item.href) +
        '" data-anchor="' +
        escapeHtml(item.id) +
        '">\n        <span class="nav-topic-link__number">' +
        escapeHtml(topicNumberLabel(topic)) +
        '</span>\n        <span class="nav-topic-link__title">' +
        escapeHtml(item.title) +
        "</span>\n      </a>\n      " +
        toggleButton +
        "\n    </div>\n    " +
        buildSubtopicList(topic, listId) +
        "\n  </li>"
      );
    }

    function buildNavigation() {
      return navigation
        .map(function (group) {
          return (
            '<section class="nav-group" aria-labelledby="nav-group-' +
            escapeHtml(group.id) +
            '">\n      <h2 class="nav-group__label" id="nav-group-' +
            escapeHtml(group.id) +
            '">' +
            escapeHtml(group.label) +
            '</h2>\n      <ol class="nav-group__list">' +
            group.items.map(buildTopicItem).join("") +
            "</ol>\n    </section>"
          );
        })
        .join("");
    }

    nav.innerHTML = buildNavigation();

    var media = window.matchMedia(MOBILE_QUERY);
    var reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    var topicLinks = [].slice.call(nav.querySelectorAll(".nav-topic-link"));
    var subtopicLinks = [].slice.call(nav.querySelectorAll(".nav-subtopic-link"));
    var sections = [].slice.call(document.querySelectorAll(".chapter, .subtopic"));
    var chapters = sections.filter(function (section) {
      return section.classList.contains("chapter");
    });

    var collapsed = readCollapsed();
    var drawerOpen = false;
    var currentTopicId = "";
    var programmaticJump = false;

    function topicTitle(topicId) {
      var topic = topicById.get(topicId);
      return topic ? topic.title : topicId;
    }

    function topicItem(topicId) {
      return nav.querySelector('[data-nav-topic="' + escapeSelector(topicId) + '"]');
    }

    function setTopicOpen(topicId, open, options) {
      var exclusive = Boolean(options && options.exclusive);
      var persist = Boolean(options && options.persist);
      if (exclusive && open) {
        [].slice.call(nav.querySelectorAll(".nav-topic.is-open")).forEach(function (item) {
          var otherId = item.dataset.navTopic;
          if (otherId && otherId !== topicId) setTopicOpen(otherId, false);
        });
      }
      var item = topicItem(topicId);
      var list = item ? item.querySelector(".nav-subtopics") : null;
      if (!item || !list) return;
      list.classList.toggle("is-open", open);
      item.classList.toggle("is-open", open);
      if (persist) saveOpenTopic(open ? topicId : "");
      var button = item.querySelector(".nav-topic__toggle");
      if (button) {
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute(
          "aria-label",
          (open ? "Hide" : "Show") + " subtopics for " + topicTitle(topicId),
        );
      }
    }

    function syncToggle() {
      if (media.matches) {
        toggle.textContent = drawerOpen ? "Close" : "Contents";
        toggle.setAttribute("aria-expanded", String(drawerOpen));
        toggle.setAttribute("aria-label", drawerOpen ? "Close contents" : "Open contents");
        return;
      }
      toggle.setAttribute("aria-expanded", "false");
      if (!collapse) return;
      collapse.textContent = collapsed ? "Show contents" : "Hide contents";
      collapse.setAttribute("aria-expanded", String(!collapsed));
      collapse.setAttribute("aria-label", collapsed ? "Expand contents" : "Collapse contents");
    }

    function focusControl() {
      if (media.matches) toggle.focus({ preventScroll: true });
      else if (collapse) collapse.focus({ preventScroll: true });
    }

    function applyCollapsed(value) {
      collapsed = Boolean(value);
      document.body.classList.toggle("sidebar-collapsed", collapsed);
      saveCollapsed(collapsed);
      syncToggle();
    }

    function setDrawer(open, options) {
      var returnFocus = Boolean(options && options.returnFocus);
      if (!media.matches) {
        drawerOpen = false;
        document.body.classList.remove("drawer-open");
        backdrop.classList.remove("is-visible");
        backdrop.setAttribute("aria-hidden", "true");
        sidebar.classList.remove("sidebar--open");
        sidebar.inert = false;
        sidebar.removeAttribute("aria-hidden");
        syncToggle();
        return;
      }

      if (open) {
        drawerOpen = true;
        document.body.classList.add("drawer-open");
        backdrop.classList.add("is-visible");
        backdrop.setAttribute("aria-hidden", "false");
        sidebar.classList.add("sidebar--open");
        sidebar.inert = false;
        sidebar.removeAttribute("aria-hidden");
        syncToggle();
        var firstLink = nav.querySelector(".nav-topic-link");
        if (firstLink) firstLink.focus({ preventScroll: true });
        return;
      }

      drawerOpen = false;
      var focused = document.activeElement;
      if (sidebar.contains(focused) && typeof focused.blur === "function") focused.blur();
      sidebar.inert = true;
      sidebar.setAttribute("aria-hidden", "true");
      document.body.classList.remove("drawer-open");
      backdrop.classList.remove("is-visible");
      backdrop.setAttribute("aria-hidden", "true");
      sidebar.classList.remove("sidebar--open");
      syncToggle();
      if (returnFocus) focusControl();
    }

    function ensureActiveVisible(link) {
      if (!link) return;
      var scroller = sidebar.querySelector(".sidebar__nav");
      if (!scroller) return;
      var linkRect = link.getBoundingClientRect();
      var panelRect = scroller.getBoundingClientRect();
      if (linkRect.top < panelRect.top + 8 || linkRect.bottom > panelRect.bottom - 8) {
        // Scrolls only the sidebar's own scroll port, never the page.
        link.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }

    function setActive(anchorId) {
      if (programmaticJump) return;
      var anchor = anchorId ? document.getElementById(anchorId) : null;
      if (!anchor) return;

      var chapter = anchor.closest(".chapter");
      var topicId = chapter ? chapter.id : "";
      if (!topicId) return;

      if (topicId !== currentTopicId) {
        currentTopicId = topicId;
        setTopicOpen(topicId, true, { exclusive: true });
      }

      var activeSubtopicId = anchor.classList.contains("subtopic") ? anchor.id : "";

      topicLinks.forEach(function (link) {
        var active = link.dataset.anchor === topicId;
        link.classList.toggle("is-active", active);
        if (active && !activeSubtopicId) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      subtopicLinks.forEach(function (link) {
        var active = Boolean(activeSubtopicId) && link.dataset.anchor === activeSubtopicId;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });

      var activeLink = null;
      if (activeSubtopicId) {
        activeLink =
          subtopicLinks.filter(function (link) {
            return link.dataset.anchor === activeSubtopicId;
          })[0] || null;
      } else {
        activeLink =
          topicLinks.filter(function (link) {
            return link.dataset.anchor === topicId;
          })[0] || null;
      }
      ensureActiveVisible(activeLink);
    }

    function findCurrentSection(readingLine) {
      var low = 0;
      var high = sections.length - 1;
      var result = sections[0];
      while (low <= high) {
        var middle = (low + high) >> 1;
        if (sections[middle].getBoundingClientRect().top <= readingLine) {
          result = sections[middle];
          low = middle + 1;
        } else {
          high = middle - 1;
        }
      }
      return result;
    }

    function updateFromScroll() {
      if (!sections.length) return;
      var reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (reachedBottom && chapters.length) {
        setActive(chapters[chapters.length - 1].id);
        return;
      }
      var readingLine = Math.min(window.innerHeight * 0.3, 220);
      var current = findCurrentSection(readingLine);
      if (current) setActive(current.id);
    }

    var pendingFrame = 0;
    function scheduleUpdate() {
      if (pendingFrame) return;
      pendingFrame = requestAnimationFrame(function () {
        pendingFrame = 0;
        updateFromScroll();
      });
    }

    function scrollToAnchor(anchorId) {
      var target = document.getElementById(anchorId);
      if (!target) return false;
      beginAnchorJump();
      try {
        history.replaceState(null, "", "#" + encodeURIComponent(anchorId));
      } catch (error) {
        // Deep links keep working even when the history API is restricted.
      }
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });
      if (reducedMotion.matches) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            endAnchorJump(target);
          });
        });
      } else {
        endAnchorJumpWhenSettled(target);
      }
      return true;
    }

    var ANCHOR_JUMP_CLASS = "anchor-jump";

    function beginAnchorJump() {
      programmaticJump = true;
      document.documentElement.classList.add(ANCHOR_JUMP_CLASS);
      // Force one synchronous layout so estimated chapter heights are replaced
      // by their real heights before scrollIntoView reads positions.
      void document.documentElement.offsetHeight;
    }

    function endAnchorJump(target) {
      document.documentElement.classList.remove(ANCHOR_JUMP_CLASS);
      realignToAnchor(target);
      finalizeAnchorJump(target);
    }

    function finalizeAnchorJump(target) {
      if (!target) {
        programmaticJump = false;
        return;
      }
      var chapter = target.closest(".chapter");
      var topicId = chapter ? chapter.id : "";
      if (topicId) {
        currentTopicId = topicId;
        setTopicOpen(topicId, true, { exclusive: true });
      }
      programmaticJump = false;
      setActive(target.id);
    }

    function realignToAnchor(target) {
      if (!target || !target.isConnected) return;
      var expected = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      var delta = target.getBoundingClientRect().top - expected;
      if (Math.abs(delta) > 0.5) {
        window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      }
    }

    function endAnchorJumpWhenSettled(target) {
      var finished = false;
      var last = window.scrollY;
      var stable = 0;
      var moved = false;
      var frames = 0;

      function finish() {
        if (finished) return;
        finished = true;
        window.removeEventListener("scrollend", finish);
        endAnchorJump(target);
      }

      window.addEventListener("scrollend", finish, { once: true });
      (function tick() {
        if (finished) return;
        frames += 1;
        var now = window.scrollY;
        if (Math.abs(now - last) >= 0.5) {
          moved = true;
          stable = 0;
          last = now;
        } else if (moved) {
          stable += 1;
        } else if (frames > 45) {
          finish();
          return;
        }
        if (moved && stable >= 3) {
          finish();
          return;
        }
        requestAnimationFrame(tick);
      })();
    }

    toggle.addEventListener("click", function () {
      if (media.matches) setDrawer(!drawerOpen);
    });
    if (collapse) {
      collapse.addEventListener("click", function () {
        if (!media.matches) applyCollapsed(!collapsed);
      });
    }
    backdrop.addEventListener("click", function () {
      setDrawer(false, { returnFocus: true });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawerOpen) setDrawer(false, { returnFocus: true });
    });

    window.addEventListener("hashchange", function () {
      var anchorId = readHash();
      var target = anchorId ? document.getElementById(anchorId) : null;
      if (!target) return;
      scrollToAnchor(anchorId);
    });

    sidebar.addEventListener("click", function (event) {
      var toggleButton = event.target.closest("[data-toggle]");
      if (toggleButton && sidebar.contains(toggleButton)) {
        event.preventDefault();
        var topicId = toggleButton.dataset.toggle;
        var list = topicItem(topicId) ? topicItem(topicId).querySelector(".nav-subtopics") : null;
        if (list) {
          setTopicOpen(topicId, !list.classList.contains("is-open"), {
            exclusive: true,
            persist: true,
          });
        }
        return;
      }

      var link = event.target.closest("a[href]");
      if (!link || !sidebar.contains(link)) return;
      var href = link.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      var anchorId = link.dataset.anchor || readHashFallback(href);
      if (!anchorId || !document.getElementById(anchorId)) return;
      event.preventDefault();
      if (media.matches) setDrawer(false, { returnFocus: true });
      setActive(anchorId);
      scrollToAnchor(anchorId);
    });

    function readHashFallback(href) {
      try {
        return decodeURIComponent(href.slice(1));
      } catch (error) {
        return "";
      }
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    media.addEventListener("change", function () {
      setDrawer(false);
      updateFromScroll();
    });

    applyCollapsed(readCollapsed());
    setDrawer(false);

    function jumpToElement(target) {
      if (!target) return;
      // Deep links should land immediately, not animate across the whole document.
      var root = document.documentElement;
      var previousBehavior = root.style.scrollBehavior;
      beginAnchorJump();
      root.style.scrollBehavior = "auto";
      target.scrollIntoView({ block: "start" });
      root.style.scrollBehavior = previousBehavior;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          endAnchorJump(target);
        });
      });
    }

    var initialAnchor = readHash();
    var initialTarget = initialAnchor ? document.getElementById(initialAnchor) : null;
    if (initialTarget) {
      setActive(initialAnchor);
      jumpToElement(initialTarget);
      // KaTeX fonts change equation heights after load; re-align once they settle.
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready
          .then(function () {
            if (readHash() === initialAnchor) jumpToElement(document.getElementById(initialAnchor));
          })
          .catch(function () {});
      }
    } else {
      updateFromScroll();
    }

    // A manually expanded chapter survives reloads; it is restored after the
    // scroll position has chosen the chapter that is currently being read.
    var storedOpenTopic = readOpenTopic();
    if (storedOpenTopic && topicItem(storedOpenTopic)) {
      setTopicOpen(storedOpenTopic, true);
    }
  }

  window.PR_NAV = Object.freeze({ init: init });
})();
