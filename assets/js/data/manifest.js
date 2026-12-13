(function () {
  "use strict";

  // Fixed syllabus order. The data scripts run before this file and register
  // themselves on window.PR_TOPICS.
  var ORDER = [
    "topic-01",
    "topic-02",
    "topic-03",
    "topic-04",
    "topic-05",
    "topic-06",
    "topic-07",
    "topic-08",
    "topic-09",
    "topic-10",
    "topic-11",
    "topic-12",
    "topic-13",
    "topic-14",
    "topic-15",
    "topic-16",
    "topic-17",
    "topic-18",
    "topic-19",
    "topic-20",
    "topic-21",
    "topic-22",
    "topic-23",
    "topic-24",
    "topic-25",
    "appendix-practical",
  ];

  var registry = window.PR_TOPICS || {};
  var topics = [];

  ORDER.forEach(function (id) {
    var topic = registry[id];
    if (!topic) {
      console.warn('[manifest] Missing topic data for "' + id + '".');
      return;
    }
    topics.push(topic);
  });

  function toNavigationItem(topic) {
    return {
      id: topic.id,
      number: topic.number,
      title: topic.title,
      level: topic.level,
      papers: Array.isArray(topic.papers) ? topic.papers.slice() : [],
      href: "#" + topic.id,
    };
  }

  function itemsForLevels(levels) {
    return topics
      .filter(function (topic) {
        return levels.indexOf(topic.level) !== -1;
      })
      .map(toNavigationItem);
  }

  var navigation = [
    {
      id: "as-level",
      label: "AS Level — Papers 1-3",
      items: itemsForLevels(["AS"]),
    },
    {
      id: "a-level",
      label: "A Level — Papers 4-5",
      items: itemsForLevels(["AL", "AP"]),
    },
  ];

  function getTopic(id) {
    var found = null;
    topics.forEach(function (topic) {
      if (!found && topic.id === id) found = topic;
    });
    return found;
  }

  window.PR_MANIFEST = Object.freeze({
    order: Object.freeze(ORDER.slice()),
    topics: Object.freeze(topics),
    navigation: Object.freeze(navigation),
    getTopic: getTopic,
  });
})();
