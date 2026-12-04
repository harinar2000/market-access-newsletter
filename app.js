(function () {
  var SEGMENT_ORDER = ["Specialty", "Primary Care", "Oncology", "Cross-segment"];
  var CATEGORIES = ["Payer & Pricing", "Policy & Regulatory", "Competitor Access"];

  var state = {
    manifest: [],
    issue: null,
    segment: "All",
    category: "All"
  };

  var app = document.getElementById("app");
  var picker = document.getElementById("issue-picker");

  function formatLong(iso) {
    var parts = iso.split("-").map(Number);
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    });
  }

  function formatShort(iso) {
    var parts = iso.split("-").map(Number);
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  function formatMenu(iso) {
    var parts = iso.split("-").map(Number);
    return new Date(Date.UTC(parts[0], parts[1] - 1, parts[2])).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC"
    });
  }

  function segmentClass(segment) {
    if (segment === "Specialty") return "specialty";
    if (segment === "Primary Care") return "primary";
    if (segment === "Oncology") return "oncology";
    return "cross";
  }

  function showError(message) {
    app.textContent = "";
    var p = document.createElement("p");
    p.className = "error";
    p.textContent = message;
    app.appendChild(p);
  }

  function stories() {
    return (state.issue && state.issue.stories) || [];
  }

  function matches(story) {
    if (state.segment !== "All" && story.segment !== state.segment) return false;
    if (state.category !== "All" && story.category !== state.category) return false;
    return true;
  }

  function fillPicker() {
    picker.textContent = "";
    state.manifest.forEach(function (entry, index) {
      var option = document.createElement("option");
      option.value = entry.date;
      option.textContent = formatMenu(entry.date) + (index === 0 ? " · Latest" : "");
      picker.appendChild(option);
    });
    if (state.issue) picker.value = state.issue.date;
  }

  function button(label, pressed, onClick) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = label;
    btn.setAttribute("aria-pressed", pressed ? "true" : "false");
    btn.addEventListener("click", onClick);
    return btn;
  }

  function render() {
    var issue = state.issue;
    app.textContent = "";

    var article = document.createElement("article");

    var date = document.createElement("p");
    date.className = "issue-date";
    date.textContent = formatLong(issue.date);
    article.appendChild(date);

    var title = document.createElement("h1");
    title.textContent = issue.title;
    article.appendChild(title);

    if (state.manifest.length && issue.date !== state.manifest[0].date) {
      var back = document.createElement("a");
      back.className = "latest-link";
      back.href = issueHref(state.manifest[0].date);
      back.textContent = "Back to the latest issue";
      back.addEventListener("click", function (event) {
        event.preventDefault();
        loadIssue(state.manifest[0], true);
      });
      article.appendChild(back);
    }

    var note = document.createElement("section");
    note.className = "note";
    note.setAttribute("aria-label", "Editor's note");
    var noteHeading = document.createElement("h2");
    noteHeading.textContent = "Editor's note";
    var noteBody = document.createElement("p");
    noteBody.textContent = issue.summary;
    note.append(noteHeading, noteBody);
    article.appendChild(note);

    var filters = document.createElement("div");
    filters.className = "filters";

    var segmentGroup = document.createElement("div");
    segmentGroup.className = "filter-group";
    var segmentLabel = document.createElement("span");
    segmentLabel.className = "filter-label";
    segmentLabel.id = "segment-filter-label";
    segmentLabel.textContent = "Segment";
    var segmentRow = document.createElement("div");
    segmentRow.className = "filter-row";
    segmentRow.setAttribute("role", "group");
    segmentRow.setAttribute("aria-labelledby", "segment-filter-label");
    ["All"].concat(segmentsInIssue()).forEach(function (name) {
      segmentRow.appendChild(button(name === "All" ? "All segments" : name, state.segment === name, function () {
        state.segment = name;
        render();
      }));
    });
    segmentGroup.append(segmentLabel, segmentRow);

    var categoryGroup = document.createElement("div");
    categoryGroup.className = "filter-group";
    var categoryLabel = document.createElement("span");
    categoryLabel.className = "filter-label";
    categoryLabel.id = "category-filter-label";
    categoryLabel.textContent = "Category";
    var categoryRow = document.createElement("div");
    categoryRow.className = "filter-row";
    categoryRow.setAttribute("role", "group");
    categoryRow.setAttribute("aria-labelledby", "category-filter-label");
    ["All"].concat(CATEGORIES).forEach(function (name) {
      categoryRow.appendChild(button(name === "All" ? "All categories" : name, state.category === name, function () {
        state.category = name;
        render();
      }));
    });
    categoryGroup.append(categoryLabel, categoryRow);
    filters.append(segmentGroup, categoryGroup);
    article.appendChild(filters);

    var visible = stories().filter(matches);
    var results = document.createElement("p");
    results.className = "results";
    results.setAttribute("aria-live", "polite");
    results.textContent = resultText(visible.length, stories().length);
    article.appendChild(results);

    var storiesRoot = document.createElement("div");
    storiesRoot.id = "stories";

    if (!visible.length) {
      var empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No stories match these filters.";
      storiesRoot.appendChild(empty);
    } else {
      sectionOrder().forEach(function (segment) {
        var group = visible.filter(function (story) { return story.segment === segment; });
        if (!group.length) return;
        var section = document.createElement("section");
        section.className = "section section-" + segmentClass(segment);
        var head = document.createElement("div");
        head.className = "section-head";
        var heading = document.createElement("h2");
        heading.textContent = segment;
        var count = document.createElement("span");
        count.className = "section-count";
        count.textContent = group.length === 1 ? "1 story" : group.length + " stories";
        head.append(heading, count);
        var list = document.createElement("div");
        list.className = "stories";
        group.forEach(function (story) { list.appendChild(storyCard(story)); });
        section.append(head, list);
        storiesRoot.appendChild(section);
      });
    }

    article.appendChild(storiesRoot);
    app.appendChild(article);
    document.title = "US Market Access Weekly · " + formatMenu(issue.date);
    picker.value = issue.date;
  }

  function resultText(shown, total) {
    var bits = [];
    if (state.segment !== "All") bits.push(state.segment);
    if (state.category !== "All") bits.push(state.category);
    if (!bits.length) {
      return shown === 1 ? "1 story" : shown + " stories";
    }
    var scope = bits.join(" · ");
    return (shown === 1 ? "1 story" : shown + " stories") + " · " + scope + " (" + total + " this week)";
  }

  function segmentsInIssue() {
    var present = {};
    stories().forEach(function (story) { present[story.segment] = true; });
    var ordered = SEGMENT_ORDER.filter(function (name) { return present[name]; });
    Object.keys(present).forEach(function (name) {
      if (ordered.indexOf(name) === -1) ordered.push(name);
    });
    return ordered;
  }

  function sectionOrder() {
    return segmentsInIssue();
  }

  function storyCard(story) {
    var card = document.createElement("article");
    card.className = "story";
    card.dataset.segment = story.segment;
    card.dataset.category = story.category;

    var heading = document.createElement("h3");
    heading.textContent = story.headline;
    card.appendChild(heading);

    var tags = document.createElement("div");
    tags.className = "tags";
    var segmentTag = document.createElement("span");
    segmentTag.className = "tag tag-" + segmentClass(story.segment);
    segmentTag.textContent = story.segment;
    var categoryTag = document.createElement("span");
    categoryTag.className = "tag tag-category";
    categoryTag.textContent = story.category;
    tags.append(segmentTag, categoryTag);
    card.appendChild(tags);

    var summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = story.summary;
    card.appendChild(summary);

    var why = document.createElement("div");
    why.className = "why";
    var whyLabel = document.createElement("p");
    whyLabel.className = "why-label";
    whyLabel.textContent = "Why it matters";
    var whyText = document.createElement("p");
    whyText.textContent = story.why_it_matters;
    why.append(whyLabel, whyText);
    card.appendChild(why);

    var source = document.createElement("p");
    source.className = "source";
    if (story.source_url) {
      var link = document.createElement("a");
      link.href = story.source_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = story.source_name;
      source.appendChild(link);
    } else {
      source.appendChild(document.createTextNode(story.source_name || "Source"));
    }
    if (story.published) {
      source.appendChild(document.createTextNode(" · " + formatShort(story.published)));
    }
    card.appendChild(source);
    return card;
  }

  function issueHref(date) {
    var url = new URL(window.location.href);
    if (!state.manifest.length || date === state.manifest[0].date) url.searchParams.delete("issue");
    else url.searchParams.set("issue", date);
    url.hash = "";
    return url.pathname + url.search;
  }

  function syncUrl(entry, push) {
    var href = issueHref(entry.date);
    if (push) history.pushState({ date: entry.date }, "", href);
    else history.replaceState({ date: entry.date }, "", href);
  }

  function loadIssue(entry, push) {
    return fetch("issues/" + entry.file)
      .then(function (response) {
        if (!response.ok) throw new Error("Could not load the " + entry.date + " issue.");
        return response.json();
      })
      .then(function (issue) {
        state.issue = issue;
        state.segment = "All";
        state.category = "All";
        syncUrl(entry, push);
        render();
      });
  }

  function requestedDate() {
    return new URLSearchParams(window.location.search).get("issue");
  }

  function entryFor(date) {
    for (var i = 0; i < state.manifest.length; i++) {
      if (state.manifest[i].date === date) return state.manifest[i];
    }
    return null;
  }

  picker.addEventListener("change", function () {
    var entry = entryFor(picker.value);
    if (entry) {
      loadIssue(entry, true).catch(function (error) { showError(error.message); });
    }
  });

  window.addEventListener("popstate", function () {
    var entry = entryFor(requestedDate()) || state.manifest[0];
    if (!entry || (state.issue && state.issue.date === entry.date)) return;
    loadIssue(entry, false).catch(function (error) { showError(error.message); });
  });

  fetch("issues/index.json")
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load the issue list.");
      return response.json();
    })
    .then(function (manifest) {
      if (!Array.isArray(manifest) || !manifest.length) throw new Error("No issues are published yet.");
      state.manifest = manifest;
      fillPicker();
      var entry = entryFor(requestedDate()) || manifest[0];
      return loadIssue(entry, false);
    })
    .catch(function (error) {
      showError(error.message || "Something went wrong loading the newsletter.");
    });
})();
