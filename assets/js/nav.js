(function () {
  "use strict";

  var STORAGE_KEY = "pr:sidebar-collapsed";
  var OPEN_KEY = "pr:sidebar-open-chapter";
  var MOBILE_QUERY = "(max-width: 860px)";
  var REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
  var INSTANT_CLASS = "is-instant";

  function escapeHtml(value) {
    return window.PR_HTML.escapeHtml(value);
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

  // The chapter and entry the sidebar should show as current on the very first
  // paint. The hash names the section the reader is heading to; without one
  // the page starts at the top, which belongs to the first topic with
  // subtopics. The same chapter's subtopic list is the one pre-opened.
  function initialNavState(navData) {
    var data = navData || {};
    var topics = Array.isArray(data.topics) ? data.topics : [];
    var hash = readHash();
    var firstWithSubtopics = "";
    var firstSubtopicId = "";
    for (var i = 0; i < topics.length; i += 1) {
      var topic = topics[i];
      if (!topic) continue;
      var subtopics = Array.isArray(topic.subtopics) ? topic.subtopics : [];
      if (!subtopics.length) continue;
      if (!firstWithSubtopics) {
        firstWithSubtopics = topic.id;
        firstSubtopicId = subtopics[0] && subtopics[0].id ? subtopics[0].id : "";
      }
      if (hash && topic.id === hash) {
        return {
          topicId: topic.id,
          subtopicId: subtopics[0] && subtopics[0].id ? subtopics[0].id : "",
        };
      }
      for (var j = 0; j < subtopics.length; j += 1) {
        if (hash && subtopics[j] && subtopics[j].id === hash) {
          return { topicId: topic.id, subtopicId: subtopics[j].id };
        }
      }
    }
    return { topicId: firstWithSubtopics, subtopicId: firstSubtopicId };
  }

  // The sidebar markup depends only on the manifest, not on the rendered
  // chapters, so it can be built before rendering starts. init() needs the
  // finished document to capture its sections and links, which is why the
  // markup is filled first and init() only wires up behaviour afterwards.
  function navigationMarkup(navData, initial) {
    var data = navData || {};
    var navigation = Array.isArray(data.navigation) ? data.navigation : [];
    var topics = Array.isArray(data.topics) ? data.topics : [];
    var openTopicId = initial ? initial.topicId : "";
    var activeSubtopicId = initial ? initial.subtopicId : "";
    var topicById = new Map();
    topics.forEach(function (topic) {
      if (topic && topic.id) topicById.set(topic.id, topic);
    });

    function buildSubtopicList(topic, listId, open, activeSubtopicId) {
      var subtopics = topic && Array.isArray(topic.subtopics) ? topic.subtopics : [];
      if (!subtopics.length) return "";
      return (
        '<ol class="nav-subtopics' +
        (open ? " is-open" : "") +
        '" id="' +
        escapeHtml(listId) +
        '">' +
        subtopics
          .map(function (subtopic) {
            var active = Boolean(subtopic) && subtopic.id === activeSubtopicId;
            return (
              '<li><a class="nav-subtopic-link' +
              (active ? " is-active" : "") +
              '" href="#' +
              escapeHtml(subtopic.id) +
              '" data-anchor="' +
              escapeHtml(subtopic.id) +
              '"' +
              (active ? ' aria-current="location"' : "") +
              '><span class="nav-subtopic-link__number">' +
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
      // Pre-open the chapter that is already being read, so the first paint
      // shows its subtopics instead of waiting for init() after the whole
      // document has rendered.
      var open = subtopics.length > 0 && item.id === openTopicId;
      var topicActive = item.id === openTopicId;
      var toggleButton = subtopics.length
        ? '<button class="nav-topic__toggle" type="button" data-toggle="' +
          escapeHtml(item.id) +
          '" aria-expanded="' +
          (open ? "true" : "false") +
          '" aria-controls="' +
          escapeHtml(listId) +
          '" aria-label="' +
          escapeHtml((open ? "Hide" : "Show") + " subtopics for " + item.title) +
          '"><span class="nav-topic__chevron" aria-hidden="true"></span></button>'
        : "";
      return (
        '<li class="nav-topic' +
        (open ? " is-open" : "") +
        '" data-nav-topic="' +
        escapeHtml(item.id) +
        '">\n    <div class="nav-topic__row">\n      <a class="nav-topic-link' +
        (topicActive ? " is-active" : "") +
        '" href="' +
        escapeHtml(item.href) +
        '" data-anchor="' +
        escapeHtml(item.id) +
        '"' +
        (topicActive && !activeSubtopicId ? ' aria-current="location"' : "") +
        '>\n        <span class="nav-topic-link__number">' +
        escapeHtml(topicNumberLabel(topic)) +
        '</span>\n        <span class="nav-topic-link__title">' +
        escapeHtml(item.title) +
        "</span>\n      </a>\n      " +
        toggleButton +
        "\n    </div>\n    " +
        buildSubtopicList(topic, listId, open, activeSubtopicId) +
        "\n  </li>"
      );
    }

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

  // Fill the sidebar as soon as the manifest is available instead of waiting
  // for rendering to finish. The collapsed preference and the closed mobile
  // drawer are applied here too, so a reader who prefers the collapsed
  // sidebar never sees it open and a closed drawer exposes no hidden links.
  function fillNavigation(navData) {
    var nav = document.getElementById("navigation");
    if (!nav || nav.firstElementChild) return;
    nav.innerHTML = navigationMarkup(navData, initialNavState(navData));
    var collapsed = readCollapsed();
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    var sidebar = document.getElementById("sidebar");
    var mobile = window.matchMedia(MOBILE_QUERY).matches;
    if (sidebar && (mobile || collapsed)) {
      sidebar.inert = true;
      if (mobile) sidebar.setAttribute("aria-hidden", "true");
    }
    if (sidebar) sidebar.classList.toggle("is-collapsed", collapsed && !mobile);
    var expandButton = document.getElementById("sidebar-expand");
    if (expandButton) expandButton.classList.toggle("is-visible", collapsed && !mobile);
    // While the document is still being rendered a stored collapsed state
    // needs the reading column at its unshifted position from the first
    // chapter on. This temporary rule does that until init() hands the same
    // value over to inline transforms.
    if (collapsed && !mobile && !document.getElementById("sidebar-initial-shift")) {
      var initialShift = document.createElement("style");
      initialShift.id = "sidebar-initial-shift";
      initialShift.textContent =
        "@media (min-width: 861px) {" +
        "body.sidebar-collapsed .landing," +
        "body.sidebar-collapsed .chapter," +
        "body.sidebar-collapsed .render-error," +
        "body.sidebar-collapsed .site-footer p" +
        "{transform:translateX(0px);}" +
        "}";
      document.head.appendChild(initialShift);
    }
    // init() syncs these controls once rendering finishes; setting their initial
    // state here keeps the visible control consistent during the wait.
    var collapseButton = document.getElementById("sidebar-collapse");
    var toggleButton = document.getElementById("sidebar-toggle");
    if (mobile) {
      if (toggleButton) {
        toggleButton.textContent = "Contents";
        toggleButton.setAttribute("aria-expanded", "false");
        toggleButton.setAttribute("aria-label", "Open contents");
      }
    } else if (collapseButton) {
      collapseButton.textContent = collapsed ? "Show contents" : "Hide contents";
      collapseButton.setAttribute("aria-expanded", String(!collapsed));
      collapseButton.setAttribute("aria-label", collapsed ? "Expand contents" : "Collapse contents");
    }
  }

  function init(navData) {
    var nav = document.getElementById("navigation");
    var sidebar = document.getElementById("sidebar");
    var toggle = document.getElementById("sidebar-toggle");
    var collapse = document.getElementById("sidebar-collapse");
    var expand = document.getElementById("sidebar-expand");
    var backdrop = document.getElementById("sidebar-backdrop");
    if (!nav || !sidebar || !toggle || !backdrop) return;

    var data = navData || {};
    var topics = Array.isArray(data.topics) ? data.topics : [];
    var topicById = new Map();
    topics.forEach(function (topic) {
      if (topic && topic.id) topicById.set(topic.id, topic);
    });

    // Normally fillNavigation() already built the markup before rendering
    // started; build it here only when that call was skipped or failed.
    if (!nav.firstElementChild) nav.innerHTML = navigationMarkup(data, initialNavState(data));

    // One-time index of the rendered links: scrolling then touches only the
    // links whose state actually changes instead of every link in the tree.
    function indexLinks(selector) {
      var index = new Map();
      [].slice.call(nav.querySelectorAll(selector)).forEach(function (link) {
        var id = link.dataset.anchor;
        if (id) index.set(id, link);
      });
      return index;
    }

    var topicLinkById = indexLinks(".nav-topic-link");
    var subtopicLinkById = indexLinks(".nav-subtopic-link");
    var firstTopicLink = nav.querySelector(".nav-topic-link");

    // The topic rows are indexed once for the same reason: expanding or
    // collapsing a chapter used to rescan the whole navigation subtree for its
    // row, its list and its toggle, and rebuilt the same ARIA labels each time.
    var topicIndex = new Map();
    [].slice.call(nav.querySelectorAll("[data-nav-topic]")).forEach(function (item) {
      var id = item.dataset.navTopic;
      if (!id || topicIndex.has(id)) return;
      var topic = topicById.get(id);
      var title = topic ? topic.title : id;
      topicIndex.set(id, {
        item: item,
        list: item.querySelector(".nav-subtopics"),
        toggle: item.querySelector(".nav-topic__toggle"),
        showLabel: "Show subtopics for " + title,
        hideLabel: "Hide subtopics for " + title,
      });
    });

    var media = window.matchMedia(MOBILE_QUERY);
    var reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
    var sections = [].slice.call(document.querySelectorAll(".chapter, .subtopic"));
    var chapters = sections.filter(function (section) {
      return section.classList.contains("chapter");
    });
    var navScroller = sidebar.querySelector(".sidebar__nav");
    var shiftTargets = [].slice.call(
      document.querySelectorAll(".landing, .chapter, .render-error, .site-footer p")
    );

    // The markup may already contain one pre-opened chapter (see
    // navigationMarkup). Adopt it as the initial open/current chapter so the
    // later scroll-driven setActive() calls close it again correctly when the
    // reader is actually in a different chapter.
    var openTopicItem = nav.querySelector(".nav-topic.is-open");
    var preOpenTopicId = openTopicItem ? openTopicItem.dataset.navTopic : "";
    if (!preOpenTopicId || !topicIndex.has(preOpenTopicId)) preOpenTopicId = "";

    var collapsed = readCollapsed();
    var drawerOpen = false;
    var currentTopicId = preOpenTopicId;
    var activeTopicId = "";
    var activeSubtopicId = "";
    var activeTopicLink = null;
    var activeSubtopicLink = null;
    var openTopicIds = new Set();
    if (preOpenTopicId) openTopicIds.add(preOpenTopicId);
    var documentHeight = 0;
    var lastScrollY = -1;
    var contentObserver = null;
    var programmaticJump = false;
    var sidebarHideTimer = 0;

    function refreshDocumentHeight() {
      documentHeight = document.documentElement.scrollHeight;
    }

    function setAttributeIfChanged(element, name, value) {
      if (element.getAttribute(name) !== value) element.setAttribute(name, value);
    }

    function setTextIfChanged(element, text) {
      if (element.textContent !== text) element.textContent = text;
    }

    var instantLists = new Set();
    var instantPassPending = false;

    // The hook class removes the list transition for the frame that commits the
    // new height, so a scroll-driven switch neither animates nor needs the
    // synchronous reflow that used to adopt the state. It is dropped in a later
    // frame, after that commit: the removal frame changes no value, so no
    // transition can start from it.
    function scheduleInstantClear() {
      if (instantPassPending) return;
      instantPassPending = true;
      // Two frames, because the frame callback list is snapshotted per frame: a
      // list marked during the clearing frame is never cleared by that pass.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          instantPassPending = false;
          instantLists.forEach(function (list) {
            list.classList.remove(INSTANT_CLASS);
          });
          instantLists.clear();
        });
      });
    }

    function markInstant(list) {
      list.classList.add(INSTANT_CLASS);
      instantLists.add(list);
      scheduleInstantClear();
    }

    function setAriaCurrent(link, active) {
      if (!link) return;
      if (active) {
        if (link.getAttribute("aria-current") !== "location") {
          link.setAttribute("aria-current", "location");
        }
      } else if (link.hasAttribute("aria-current")) {
        link.removeAttribute("aria-current");
      }
    }

    function clearActiveState(link) {
      if (!link) return;
      link.classList.remove("is-active");
      setAriaCurrent(link, false);
    }

    refreshDocumentHeight();

    function setTopicOpen(topicId, open, options) {
      var exclusive = Boolean(options && options.exclusive);
      var persist = Boolean(options && options.persist);
      var instant = Boolean(options && options.instant);
      if (exclusive && open) {
        openTopicIds.forEach(function (otherId) {
          if (otherId !== topicId) setTopicOpen(otherId, false, { instant: instant });
        });
      }
      var entry = topicIndex.get(topicId);
      if (!entry || !entry.list) return;
      var list = entry.list;
      if (instant) {
        // The list eases its max-height, and every frame of that animation costs
        // a style recalculation. A scroll-driven switch opens or closes instantly
        // so sweeping the page does not queue one animation per chapter; clicks
        // and deep links keep the eased expansion.
        markInstant(list);
      } else if (list.classList.contains(INSTANT_CLASS)) {
        // A direct toggle must animate even when a scroll-driven switch marked
        // the same list within the last frames.
        list.classList.remove(INSTANT_CLASS);
      }
      list.classList.toggle("is-open", open);
      entry.item.classList.toggle("is-open", open);
      if (open) openTopicIds.add(topicId);
      else openTopicIds.delete(topicId);
      if (persist) saveOpenTopic(open ? topicId : "");
      var button = entry.toggle;
      if (button) {
        setAttributeIfChanged(button, "aria-expanded", String(open));
        setAttributeIfChanged(button, "aria-label", open ? entry.hideLabel : entry.showLabel);
      }
    }

    function syncToggle() {
      if (media.matches) {
        setTextIfChanged(toggle, drawerOpen ? "Close" : "Contents");
        setAttributeIfChanged(toggle, "aria-expanded", String(drawerOpen));
        setAttributeIfChanged(toggle, "aria-label", drawerOpen ? "Close contents" : "Open contents");
        return;
      }
      setAttributeIfChanged(toggle, "aria-expanded", "false");
      if (!collapse) return;
      setTextIfChanged(collapse, collapsed ? "Show contents" : "Hide contents");
      setAttributeIfChanged(collapse, "aria-expanded", String(!collapsed));
      setAttributeIfChanged(collapse, "aria-label", collapsed ? "Expand contents" : "Collapse contents");
      if (expand) setAttributeIfChanged(expand, "aria-expanded", String(!collapsed));
    }

    function focusControl() {
      if (media.matches) toggle.focus({ preventScroll: true });
      else if (collapse) collapse.focus({ preventScroll: true });
    }

    function isSidebarHidden() {
      return media.matches ? !drawerOpen : collapsed;
    }

    // One source of truth for the hidden state: the desktop collapse and the
    // closed mobile drawer both keep the sidebar out of the tab order and the
    // accessibility tree.
    function syncSidebarHidden() {
      var hidden = isSidebarHidden();
      if (media.matches) {
        // The closed mobile drawer keeps its synchronous aria-hidden marker.
        window.clearTimeout(sidebarHideTimer);
        sidebarHideTimer = 0;
        sidebar.inert = hidden;
        if (hidden) sidebar.setAttribute("aria-hidden", "true");
        else sidebar.removeAttribute("aria-hidden");
        return;
      }
      if (sidebar.hasAttribute("aria-hidden")) {
        sidebar.removeAttribute("aria-hidden");
      }
      if (!hidden) {
        window.clearTimeout(sidebarHideTimer);
        sidebarHideTimer = 0;
        sidebar.inert = false;
        return;
      }
      // Desktop: apply inert only after the slide-out has finished. Setting
      // it inside the collapse click, while focus is moving to the expand
      // button, stalls the animation on this large navigation subtree.
      if (!sidebar.inert && !sidebarHideTimer) {
        sidebarHideTimer = window.setTimeout(function () {
          sidebarHideTimer = 0;
          if (!media.matches && collapsed) sidebar.inert = true;
        }, 320);
      }
    }

    var SHIFT_ANIMATION_CLASS = "is-shift-animating";
    var shiftAnimationTimer = 0;

    function clearShiftAnimation() {
      shiftAnimationTimer = 0;
      for (var i = 0; i < shiftTargets.length; i += 1) {
        shiftTargets[i].classList.remove(SHIFT_ANIMATION_CLASS);
      }
    }

    // Only the shift targets that are on screen during a toggle need the slide
    // transition. Offscreen chapters are skipped by content-visibility, so
    // moving them in one step is invisible and avoids promoting every chapter
    // to a layer and repainting it for the length of the transition.
    function markVisibleShiftTargets() {
      var margin = 160;
      for (var i = 0; i < shiftTargets.length; i += 1) {
        var rect = shiftTargets[i].getBoundingClientRect();
        if (rect.bottom > -margin && rect.top < window.innerHeight + margin) {
          shiftTargets[i].classList.add(SHIFT_ANIMATION_CLASS);
        }
      }
    }

    // The desktop collapse is expressed as inline transforms on the reading
    // column plus element-level state classes. Keeping it off <body> means
    // only these elements are restyled when the state changes, instead of
    // the whole document.
    function syncShellShift(animate) {
      var shifted = !media.matches && collapsed;
      sidebar.classList.toggle("is-collapsed", shifted);
      if (expand) expand.classList.toggle("is-visible", shifted);
      var slide = Boolean(animate) && !media.matches && !reducedMotion.matches;
      if (slide) markVisibleShiftTargets();
      for (var i = 0; i < shiftTargets.length; i += 1) {
        shiftTargets[i].style.transform = shifted ? "translateX(0px)" : "";
      }
      if (slide) {
        if (shiftAnimationTimer) window.clearTimeout(shiftAnimationTimer);
        shiftAnimationTimer = window.setTimeout(clearShiftAnimation, 420);
      } else if (shiftAnimationTimer) {
        window.clearTimeout(shiftAnimationTimer);
        clearShiftAnimation();
      }
    }

    function applyCollapsed(value, animate) {
      var next = Boolean(value);
      var changed = next !== collapsed;
      collapsed = next;
      document.body.classList.toggle("sidebar-collapsed", collapsed);
      // Only a real change needs the storage write; the initial call re-applies
      // the preference that was just read back.
      if (changed) saveCollapsed(collapsed);
      // Move focus out before the sidebar subtree becomes inert/aria-hidden,
      // otherwise the browser blocks aria-hidden on the focused descendant.
      if (collapsed && !media.matches) {
        var focused = document.activeElement;
        if (sidebar.contains(focused) && typeof focused.blur === "function") focused.blur();
      }
      syncSidebarHidden();
      syncShellShift(animate);
      syncToggle();
    }

    function setDrawer(open, options) {
      var returnFocus = Boolean(options && options.returnFocus);
      if (!media.matches) {
        drawerOpen = false;
        document.body.classList.toggle("drawer-open", false);
        backdrop.classList.toggle("is-visible", false);
        setAttributeIfChanged(backdrop, "aria-hidden", "true");
        sidebar.classList.toggle("sidebar--open", false);
        syncSidebarHidden();
        syncToggle();
        return;
      }

      if (open) {
        drawerOpen = true;
        document.body.classList.toggle("drawer-open", true);
        backdrop.classList.toggle("is-visible", true);
        setAttributeIfChanged(backdrop, "aria-hidden", "false");
        sidebar.classList.toggle("sidebar--open", true);
        syncSidebarHidden();
        syncToggle();
        if (firstTopicLink) firstTopicLink.focus({ preventScroll: true });
        return;
      }

      drawerOpen = false;
      var focused = document.activeElement;
      if (sidebar.contains(focused) && typeof focused.blur === "function") focused.blur();
      syncSidebarHidden();
      document.body.classList.toggle("drawer-open", false);
      backdrop.classList.toggle("is-visible", false);
      setAttributeIfChanged(backdrop, "aria-hidden", "true");
      sidebar.classList.toggle("sidebar--open", false);
      syncToggle();
      if (returnFocus) focusControl();
    }

    function ensureActiveVisible(link) {
      if (!link || !navScroller || isSidebarHidden()) return;
      // The scroll port never changes identity, so resolving it per call was a
      // subtree query on the sidebar for every active-section change.
      var linkRect = link.getBoundingClientRect();
      var panelRect = navScroller.getBoundingClientRect();
      if (linkRect.top < panelRect.top + 8 || linkRect.bottom > panelRect.bottom - 8) {
        // Scrolls only the sidebar's own scroll port, never the page.
        link.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    }

    // The rendered chapters and subtopics never move once rendering completes,
    // so the ancestor walk behind the active state is memoized per anchor id
    // instead of running on every scroll update.
    var anchorStateById = new Map();

    function anchorState(anchor, anchorId) {
      var known = anchorStateById.get(anchorId);
      if (known) return known;
      var chapter = anchor.closest(".chapter");
      var subtopicId = anchor.classList.contains("subtopic") ? anchor.id : "";
      if (!subtopicId && chapter) {
        // A chapter anchor (for example #topic-12) stands for the start of
        // that chapter, so the first subtopic is the entry to highlight.
        var firstSubtopic = chapter.querySelector(".subtopic");
        if (firstSubtopic) subtopicId = firstSubtopic.id;
      }
      var state = {
        topicId: chapter ? chapter.id : "",
        subtopicId: subtopicId,
      };
      // Only resolved anchors are remembered; anything else keeps the original
      // per-call lookup.
      if (state.topicId) anchorStateById.set(anchorId, state);
      return state;
    }

    function setActive(anchorId, options) {
      if (programmaticJump) return;
      var anchor = anchorId ? document.getElementById(anchorId) : null;
      if (!anchor) return;

      var state = anchorState(anchor, anchorId);
      var topicId = state.topicId;
      if (!topicId) return;

      var subtopicId = state.subtopicId;
      var force = Boolean(options && options.force);
      var scroll = Boolean(options && options.scroll);
      // Nothing to repaint: leave the DOM untouched.
      if (!force && topicId === activeTopicId && subtopicId === activeSubtopicId) return;

      var opensChapter = topicId !== currentTopicId;
      if (!opensChapter) {
        // The styles below only change the paint of the active entries, never
        // their boxes, so the sidebar geometry is already final and can be read
        // before those writes instead of flushing the styles they invalidate.
        ensureActiveVisible(
          (subtopicId ? subtopicLinkById.get(subtopicId) : null) || topicLinkById.get(topicId) || null,
        );
      }

      if (opensChapter) {
        currentTopicId = topicId;
        setTopicOpen(topicId, true, { exclusive: true, instant: scroll });
      }

      if (force || topicId !== activeTopicId) {
        var topicLink = topicLinkById.get(topicId) || null;
        if (activeTopicLink && activeTopicLink !== topicLink) clearActiveState(activeTopicLink);
        activeTopicLink = topicLink;
        activeTopicId = topicId;
        if (topicLink) topicLink.classList.add("is-active");
      }

      if (force || subtopicId !== activeSubtopicId) {
        var subtopicLink = subtopicId ? subtopicLinkById.get(subtopicId) || null : null;
        if (activeSubtopicLink && activeSubtopicLink !== subtopicLink) {
          clearActiveState(activeSubtopicLink);
        }
        activeSubtopicLink = subtopicLink;
        activeSubtopicId = subtopicId;
        if (subtopicLink) subtopicLink.classList.add("is-active");
      }

      // The chapter link only carries aria-current while no subtopic is current.
      if (activeTopicLink) setAriaCurrent(activeTopicLink, !activeSubtopicId);
      if (activeSubtopicLink) setAriaCurrent(activeSubtopicLink, true);

      // An expanded or collapsed list moves the links, so this read has to come
      // after that write.
      if (opensChapter) ensureActiveVisible(activeSubtopicLink || activeTopicLink);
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

    function isAtBottom() {
      var scrollY = window.scrollY;
      if (window.innerHeight + scrollY < documentHeight - 2) return false;
      // The cached height can lag one layout change behind, so confirm it
      // before committing to the bottom state. This read only runs near the end.
      refreshDocumentHeight();
      return window.innerHeight + scrollY >= documentHeight - 2;
    }

    function updateFromScroll(force) {
      if (!sections.length) return;
      var scrollY = window.scrollY;
      // Layout cannot move without a scroll or a resize/font change, which call
      // back with force; skip the geometry probe when nothing moved.
      if (!force && scrollY === lastScrollY) return;
      lastScrollY = scrollY;
      if (isAtBottom() && chapters.length) {
        setActive(chapters[chapters.length - 1].id, { scroll: true });
        return;
      }
      var readingLine = Math.min(window.innerHeight * 0.3, 220);
      var current = findCurrentSection(readingLine);
      if (current) setActive(current.id, { scroll: true });
    }

    var pendingFrame = 0;
    var pendingForce = false;
    function scheduleUpdate(force) {
      pendingForce = pendingForce || Boolean(force);
      if (pendingFrame) return;
      pendingFrame = requestAnimationFrame(function () {
        pendingFrame = 0;
        var forced = pendingForce;
        pendingForce = false;
        // Without a ResizeObserver the cached height can go stale, so fall back
        // to reading it once per painted frame.
        if (forced || !contentObserver) refreshDocumentHeight();
        updateFromScroll(forced);
      });
    }

    // Layout changes that do not move the reader only need a fresh height; the
    // active entry is rebuilt on the next scroll or resize, as it always was.
    var pendingHeightFrame = 0;
    function scheduleHeightRefresh() {
      if (pendingHeightFrame) return;
      pendingHeightFrame = requestAnimationFrame(function () {
        pendingHeightFrame = 0;
        refreshDocumentHeight();
      });
    }

    var jumpSequence = 0;

    function scrollToAnchor(anchorId) {
      var target = document.getElementById(anchorId);
      if (!target) return false;
      jumpSequence += 1;
      beginAnchorJump();
      try {
        history.replaceState(null, "", "#" + encodeURIComponent(anchorId));
      } catch (error) {
        // Deep links keep working even when the history API is restricted.
      }
      if (reducedMotion.matches) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            endAnchorJump(target, false);
          });
        });
        return true;
      }
      // Dynamic smooth scroll: the destination is re-measured every frame so
      // chapters that settle from estimates while the page flies past cannot
      // pull the landing off target the way a one-shot native smooth scroll
      // does under content-visibility.
      var sequence = jumpSequence;
      var margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      window.PR_SCROLL.smoothScrollTo(function () {
        if (!target.isConnected) return window.scrollY;
        return target.getBoundingClientRect().top + window.scrollY - margin;
      }, {
        onDone: function (completed) {
          if (sequence !== jumpSequence) return;
          if (!completed) {
            document.documentElement.classList.remove(ANCHOR_JUMP_CLASS);
            programmaticJump = false;
            refreshDocumentHeight();
            updateFromScroll(true);
            return;
          }
          endAnchorJump(target, true);
        },
      });
      return true;
    }

    var ANCHOR_JUMP_CLASS = "anchor-jump";

    function beginAnchorJump() {
      programmaticJump = true;
      document.documentElement.classList.add(ANCHOR_JUMP_CLASS);
      // Settle pending layout before scrollIntoView reads positions.
      void document.documentElement.offsetHeight;
    }

    // animate=true lets a residual realign glide; false snaps (initial load,
    // reduced motion).
    function endAnchorJump(target, animate) {
      document.documentElement.classList.remove(ANCHOR_JUMP_CLASS);
      settleAnchorJump(target, animate ? 2 : 0, Boolean(animate));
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

    function anchorDelta(target) {
      if (!target || !target.isConnected) return 0;
      var expected = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      return target.getBoundingClientRect().top - expected;
    }

    // A long smooth jump flies past chapters whose heights were still
    // content-visibility estimates, so the browser can come to rest a little
    // short of (or past) the destination once those chapters lay out for real.
    // Settle the remaining distance with a short glide and finish the jump
    // when nothing is left to correct.
    function settleAnchorJump(target, attempts, animate) {
      if (!target || !target.isConnected) {
        finalizeAnchorJump(null);
        return;
      }
      var delta = anchorDelta(target);
      if (Math.abs(delta) <= 0.5) {
        finalizeAnchorJump(target);
        return;
      }
      // Sub-pixel and rounding residuals snap: a smooth scroll cannot move by
      // less than a pixel, and waiting on one would delay the jump.
      if (!animate || attempts <= 0 || reducedMotion.matches || Math.abs(delta) <= 1.5) {
        window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
        finalizeAnchorJump(target);
        return;
      }
      var destination = window.scrollY + delta;
      window.scrollTo({ top: destination, behavior: "smooth" });
      whenScrollSettled(function () {
        if (Math.abs(window.scrollY - destination) > 2) {
          // The reader scrolled away while the correction was running.
          finalizeAnchorJump(null);
          refreshDocumentHeight();
          updateFromScroll(true);
          return;
        }
        settleAnchorJump(target, attempts - 1, true);
      });
    }

    // Run the callback once the scroll position rests: either the browser
    // fires scrollend or the offset stays within half a pixel for three frames.
    function whenScrollSettled(callback) {
      var finished = false;
      var last = window.scrollY;
      var stable = 0;
      var moved = false;
      var frames = 0;

      function finish() {
        if (finished) return;
        finished = true;
        window.removeEventListener("scrollend", finish);
        callback();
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
    if (expand) {
      expand.addEventListener("click", function () {
        if (media.matches) return;
        applyCollapsed(false, true);
        // Let the slide finish, then bring the current entry into the
        // sidebar's own scroll view.
        window.setTimeout(function () {
          ensureActiveVisible(activeSubtopicLink || activeTopicLink);
        }, 300);
        if (collapse) collapse.focus({ preventScroll: true });
      });
    }
    if (collapse) {
      collapse.addEventListener("click", function () {
        if (media.matches) return;
        var next = !collapsed;
        applyCollapsed(next, true);
        // The collapse control slides off-screen; hand focus to the button
        // that replaced it without letting the browser scroll the page.
        if (next && expand) expand.focus({ preventScroll: true });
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
        var entry = topicIndex.get(topicId);
        if (entry && entry.list) {
          setTopicOpen(topicId, !entry.list.classList.contains("is-open"), {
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
      // A click always refreshes the highlight so ensureActiveVisible still runs
      // when the reader re-picks the anchor that is already current.
      setActive(anchorId, { force: true });
      scrollToAnchor(anchorId);
    });

    function readHashFallback(href) {
      try {
        return decodeURIComponent(href.slice(1));
      } catch (error) {
        return "";
      }
    }

    window.addEventListener("scroll", function () {
      scheduleUpdate();
    }, { passive: true });
    window.addEventListener("resize", function () {
      refreshDocumentHeight();
      scheduleUpdate(true);
    });

    media.addEventListener("change", function () {
      setDrawer(false);
      syncShellShift();
      updateFromScroll(true);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(scheduleHeightRefresh)
        .catch(function () {});
    }

    var content = document.getElementById("content");
    if (content && typeof ResizeObserver === "function") {
      // Chunked rendering inserts chapters and subtopics over several frames,
      // and KaTeX fonts settle afterwards, so the document height changes
      // while the page is open. Refresh the cached value after layout rather
      // than reading it on every frame.
      contentObserver = new ResizeObserver(scheduleHeightRefresh);
      contentObserver.observe(content);
    }

    applyCollapsed(readCollapsed());
    setDrawer(false);
    var initialShiftStyle = document.getElementById("sidebar-initial-shift");
    if (initialShiftStyle) initialShiftStyle.remove();

    function jumpToElement(target) {
      if (!target) return;
      jumpSequence += 1;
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

    // The pre-rendered markup may already highlight the current entry (see
    // navigationMarkup). The hash/scroll handling below applies the active
    // state synchronously, so let it own the classes from here on and avoid
    // leaving a pre-highlighted link behind when the reader's position differs.
    [].slice.call(nav.querySelectorAll(".nav-topic-link.is-active, .nav-subtopic-link.is-active")).forEach(function (link) {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });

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
    if (storedOpenTopic && topicIndex.has(storedOpenTopic)) {
      setTopicOpen(storedOpenTopic, true);
    }
  }

  window.PR_NAV = Object.freeze({ fill: fillNavigation, init: init });
})();
