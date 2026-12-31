(function () {
  "use strict";

  var manifest = window.KAVIRO_GAMES_MANIFEST || { games: [] };
  var games = manifest.games || [];
  var featuredGrid = document.getElementById("featured-grid");
  var gameGrid = document.getElementById("game-grid");
  var featuredSection = document.getElementById("featured-section");
  var search = document.getElementById("search");
  var chips = document.getElementById("category-chips");
  var categorySelect = document.getElementById("category-select");
  var favouritesToggle = document.getElementById("favourites-toggle");
  var resultCount = document.getElementById("result-count");
  var empty = document.getElementById("empty");
  var reset = document.getElementById("reset");
  var surprise = document.getElementById("surprise");
  var count = document.getElementById("game-count");

  var activeCategory = "All";
  var favouritesOnly = false;
  var visibleGames = games.slice();
  var storageKey = "kaviro-games-favourites-v1";
  var favourites = loadFavourites();

  count.textContent = String(games.length);

  function loadFavourites() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      return new Set();
    }
  }

  function saveFavourites() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(Array.from(favourites)));
    } catch (error) {
      // Favourites still work for this page view if storage is unavailable.
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function gameUrl(game) {
    return game.path;
  }

  if (/github\.io$/.test(window.location.hostname)) {
    var notice = document.createElement("p");
    notice.className = "migration-notice";
    notice.innerHTML = 'The arcade has a new home: <a href="https://kavirostudio.com/games/">kavirostudio.com/games/</a>. These older links keep working.';
    document.querySelector("main").prepend(notice);
  }

  function cardHtml(game, featured) {
    var isFavourite = favourites.has(game.slug);
    return (
      '<article class="card' + (featured ? " featured-card" : "") + '">' +
        '<button class="favourite" type="button" data-favourite="' + escapeHtml(game.slug) + '" ' +
          'aria-pressed="' + String(isFavourite) + '" ' +
          'aria-label="' + (isFavourite ? "Remove " : "Save ") + escapeHtml(game.title) + ' ' +
          (isFavourite ? "from" : "to") + ' favourites">' + (isFavourite ? "★" : "☆") + "</button>" +
        '<a class="card-link" href="' + escapeHtml(gameUrl(game)) + '">' +
          '<img class="cover" src="' + escapeHtml(game.cover) + '" width="640" height="400" ' +
            'alt="" loading="' + (featured ? "eager" : "lazy") + '" decoding="async">' +
          '<div class="card-body">' +
            '<p class="tag">' + escapeHtml(game.genre) + "</p>" +
            "<h3>" + escapeHtml(game.title) + "</h3>" +
            "<p>" + escapeHtml(game.description) + "</p>" +
            '<span class="play">Play now →</span>' +
          "</div>" +
        "</a>" +
      "</article>"
    );
  }

  function renderFeatured() {
    var featured = games
      .filter(function (game) { return game.featured; })
      .sort(function (a, b) { return (a.featuredOrder || 99) - (b.featuredOrder || 99); });
    featuredGrid.innerHTML = featured.map(function (game) { return cardHtml(game, true); }).join("");
  }

  // Built once: chips and the select are never re-rendered, so a
  // focused filter control keeps focus. refresh() only syncs state.
  function renderCategories() {
    var categories = ["All"].concat(Array.from(new Set(games.map(function (game) { return game.category; }))));
    chips.innerHTML = categories.map(function (category) {
      return '<button class="chip" type="button" data-category="' + escapeHtml(category) + '" aria-pressed="' +
        String(category === activeCategory) + '">' + escapeHtml(category) + "</button>";
    }).join("");
    if (categorySelect) {
      categorySelect.innerHTML = categories.map(function (category) {
        return '<option value="' + escapeHtml(category) + '"' +
          (category === activeCategory ? " selected" : "") + ">" +
          escapeHtml(category === "All" ? "All categories" : category) + "</option>";
      }).join("");
      categorySelect.value = activeCategory;
    }
  }

  function syncCategoryControls() {
    if (categorySelect) categorySelect.value = activeCategory;
    var buttons = chips.querySelectorAll("[data-category]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed",
        String(buttons[i].getAttribute("data-category") === activeCategory));
    }
  }

  function focusElement(el) {
    if (!el) return false;
    try { el.focus({ preventScroll: true }); } catch (error) { el.focus(); }
    return document.activeElement === el;
  }

  function matches(game, query) {
    if (activeCategory !== "All" && game.category !== activeCategory) return false;
    if (favouritesOnly && !favourites.has(game.slug)) return false;
    if (!query) return true;
    var haystack = (game.title + " " + game.genre + " " + game.category + " " + game.description).toLowerCase();
    return query.split(/\s+/).every(function (word) { return haystack.indexOf(word) !== -1; });
  }

  function renderGames() {
    var query = search.value.trim().toLowerCase();
    visibleGames = games.filter(function (game) { return matches(game, query); });
    gameGrid.innerHTML = visibleGames.map(function (game) { return cardHtml(game, false); }).join("");
    empty.hidden = visibleGames.length !== 0;
    gameGrid.hidden = visibleGames.length === 0;
    featuredSection.hidden = Boolean(query || activeCategory !== "All" || favouritesOnly);
    surprise.disabled = visibleGames.length === 0;
    resultCount.textContent = visibleGames.length === games.length
      ? games.length + " games, ready to play"
      : visibleGames.length + " of " + games.length + " games";
  }

  function refresh() {
    syncCategoryControls();
    renderFeatured();
    renderGames();
    favouritesToggle.setAttribute("aria-pressed", String(favouritesOnly));
  }

  document.addEventListener("click", function (event) {
    var favouriteButton = event.target.closest("[data-favourite]");
    if (favouriteButton) {
      var slug = favouriteButton.getAttribute("data-favourite");
      var grid = favouriteButton.closest("#featured-grid") ? featuredGrid : gameGrid;
      var starsBefore = grid.querySelectorAll("[data-favourite]");
      var index = Array.prototype.indexOf.call(starsBefore, favouriteButton);
      if (favourites.has(slug)) favourites.delete(slug);
      else favourites.add(slug);
      saveFavourites();
      refresh();
      // Cards are re-rendered, so put focus back: same game if it is
      // still listed, otherwise the star that took its place (e.g.
      // un-starring while "Favourites" is on), otherwise the toggle.
      var stars = grid.querySelectorAll("[data-favourite]");
      var target = null;
      for (var i = 0; i < stars.length; i++) {
        if (stars[i].getAttribute("data-favourite") === slug) { target = stars[i]; break; }
      }
      if (!target && stars.length) target = stars[Math.min(Math.max(index, 0), stars.length - 1)];
      if (!target || !focusElement(target)) focusElement(favouritesToggle);
      return;
    }

    var categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
      activeCategory = categoryButton.getAttribute("data-category");
      refresh();
    }
  });

  search.addEventListener("input", renderGames);
  if (categorySelect) {
    categorySelect.addEventListener("change", function () {
      activeCategory = categorySelect.value;
      refresh();
    });
  }
  favouritesToggle.addEventListener("click", function () {
    favouritesOnly = !favouritesOnly;
    refresh();
  });
  reset.addEventListener("click", function () {
    search.value = "";
    activeCategory = "All";
    favouritesOnly = false;
    refresh();
    search.focus();
  });
  surprise.addEventListener("click", function () {
    if (!visibleGames.length) return;
    var game = visibleGames[Math.floor(Math.random() * visibleGames.length)];
    window.location.href = gameUrl(game);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "/" && document.activeElement !== search && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  // Store the view in this entry only. Direct visits to All games stay clean.
  function rememberView() {
    var view = {query:search.value, category:activeCategory, saved:favouritesOnly};
    try {
      history.replaceState(Object.assign({},history.state,{arcadeView:view}), "");
    } catch (e) { /* Navigation still works when state changes are disabled. */ }
  }
  function restoreView() {
    var view = history.state && history.state.arcadeView;
    if (view) {
      search.value = typeof view.query === "string" ? view.query : "";
      activeCategory = games.some(function(g){return g.category === view.category;})
        ? view.category : "All";
      favouritesOnly = view.saved === true;
    } else {
      search.value = "";
      activeCategory = "All";
      favouritesOnly = false;
    }
    favourites = loadFavourites();
    refresh();
  }
  document.addEventListener("click", function(event) {
    if (event.target.closest(".card-link, #surprise")) rememberView();
  }, true);
  // A browser can repopulate form controls after pageshow. Resync the
  // select, chips, result count and cards together on a history return.
  window.addEventListener("pageshow", function(event) {
    var nav = performance.getEntriesByType("navigation")[0];
    if (event.persisted || (nav && nav.type === "back_forward")) {
      setTimeout(restoreView, 0);
    }
  });
  renderCategories();
  restoreView();
})();
