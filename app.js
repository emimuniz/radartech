(function () {
  "use strict";

  var DATA = window.RADAR_TECH_DATA || { posts: [], lessons: [] };
  var PLATFORMS = [
    { id: "todos", label: "Todos" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "google", label: "Google" },
    { id: "youtube", label: "YouTube" },
    { id: "x", label: "X" }
  ];
  var PLATFORM_LABEL = {
    linkedin: "LinkedIn",
    google: "Google",
    youtube: "YouTube",
    x: "X"
  };
  var LEVEL_LABEL = {
    basico: "Básico",
    intermediario: "Intermediário",
    avancado: "Avançado"
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function summaryPreview(summary) {
    var first = String(summary || "").split(/\n\s*\n/)[0].trim();
    if (first.length <= 180) { return first; }
    var cut = first.slice(0, 180);
    var lastSpace = cut.lastIndexOf(" ");
    return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trim() + "…";
  }

  function summaryParagraphs(summary) {
    return String(summary || "").split(/\n\s*\n/).map(function (paragraph) {
      return '<p class="modal-summary">' + escapeHtml(paragraph.trim()) + "</p>";
    }).join("");
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function storageGet(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Navegador sem armazenamento disponível: a página continua funcionando.
    }
  }

  // ---------- Datas e lição do dia ----------

  function dateKey(date) {
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function parseDateKey(key) {
    var parts = key.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function addDays(date, days) {
    var copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    copy.setDate(copy.getDate() + days);
    return copy;
  }

  function lessonIndexForDate(date) {
    var anchor = parseDateKey(DATA.lessonAnchorDate || dateKey(new Date()));
    var diffDays = Math.round((addDays(date, 0) - anchor) / 86400000);
    var total = DATA.lessons.length;
    return ((diffDays % total) + total) % total;
  }

  function formatDateLong(date) {
    return date.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
  }

  var today = addDays(new Date(), 0);
  var selectedDate = today;
  var learned = storageGet("radarTech.learned", {});
  var favorites = storageGet("radarTech.favorites", {});

  function computeStreak() {
    var streak = 0;
    var cursor = today;
    if (!learned[dateKey(cursor)]) {
      cursor = addDays(cursor, -1);
    }
    while (learned[dateKey(cursor)]) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  function renderStreak() {
    var streak = computeStreak();
    var label = streak === 1 ? "Sequência: 1 dia" : "Sequência: " + streak + " dias";
    document.getElementById("streak-text").textContent = label;
  }

  function renderLesson() {
    var lesson = DATA.lessons[lessonIndexForDate(selectedDate)];
    var key = dateKey(selectedDate);
    var isToday = key === dateKey(today);
    var isLearned = Boolean(learned[key]);
    var isFavorite = Boolean(favorites[lesson.id]);

    document.getElementById("lesson-date-label").textContent = isToday
      ? "Lição de hoje, " + formatDateLong(selectedDate)
      : "Lição de " + formatDateLong(selectedDate);

    var paragraphs = lesson.explanation
      .map(function (paragraph) { return "<p>" + escapeHtml(paragraph) + "</p>"; })
      .join("");

    var source = lesson.sourceUrl
      ? '<p class="source-line">Para ir além: <a href="' + escapeHtml(lesson.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(lesson.sourceTitle || lesson.sourceUrl) + "</a></p>"
      : "";

    var backButton = isToday
      ? ""
      : '<button class="btn" id="back-today" type="button">Voltar para a lição de hoje</button>';

    document.getElementById("lesson-card").innerHTML =
      '<div class="badges">' +
        '<span class="badge level-' + escapeHtml(lesson.level) + '">Nível ' + escapeHtml(LEVEL_LABEL[lesson.level] || lesson.level) + "</span>" +
        '<span class="badge topic">' + escapeHtml(lesson.category) + "</span>" +
      "</div>" +
      '<h2 class="lesson-title">' + escapeHtml(lesson.title) + "</h2>" +
      '<p class="hook">' + escapeHtml(lesson.hook) + "</p>" +
      '<div class="lesson-section"><h3>Entendendo o conceito</h3>' + paragraphs + "</div>" +
      '<div class="lesson-section callout example"><h3>Exemplo do dia a dia</h3><p>' + escapeHtml(lesson.example) + "</p></div>" +
      '<div class="lesson-section callout observe"><h3>Observe na sua rotina</h3><p>' + escapeHtml(lesson.observe) + "</p></div>" +
      '<div class="quiz">' +
        "<h3>Quiz rápido</h3>" +
        '<p class="quiz-question">' + escapeHtml(lesson.quiz.question) + "</p>" +
        '<div class="quiz-options">' +
          lesson.quiz.options.map(function (option, index) {
            return '<button class="quiz-option" type="button" data-quiz-index="' + index + '">' + escapeHtml(option) + "</button>";
          }).join("") +
        "</div>" +
        '<div id="quiz-feedback"></div>' +
      "</div>" +
      '<div class="lesson-actions">' +
        '<button class="btn primary' + (isLearned ? " is-on" : "") + '" id="toggle-learned" type="button" aria-pressed="' + isLearned + '">' +
          (isLearned ? "✓ Aprendida" : "Marcar como aprendida") +
        "</button>" +
        '<button class="btn' + (isFavorite ? " is-fav" : "") + '" id="toggle-favorite" type="button" aria-pressed="' + isFavorite + '">' +
          (isFavorite ? "♥ Favorita" : "♡ Favoritar") +
        "</button>" +
        backButton +
      "</div>" +
      source;

    var optionButtons = document.querySelectorAll("[data-quiz-index]");
    optionButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        answerQuiz(lesson, Number(button.getAttribute("data-quiz-index")), optionButtons);
      });
    });

    document.getElementById("toggle-learned").addEventListener("click", function () {
      if (learned[key]) {
        delete learned[key];
      } else {
        learned[key] = lesson.id;
      }
      storageSet("radarTech.learned", learned);
      renderLesson();
      renderHistory();
      renderStreak();
    });

    document.getElementById("toggle-favorite").addEventListener("click", function () {
      if (favorites[lesson.id]) {
        delete favorites[lesson.id];
      } else {
        favorites[lesson.id] = true;
      }
      storageSet("radarTech.favorites", favorites);
      renderLesson();
      renderHistory();
    });

    var back = document.getElementById("back-today");
    if (back) {
      back.addEventListener("click", function () {
        selectedDate = today;
        renderLesson();
        renderHistory();
      });
    }
  }

  function answerQuiz(lesson, chosenIndex, buttons) {
    var correct = chosenIndex === lesson.quiz.answerIndex;
    buttons.forEach(function (button) {
      var index = Number(button.getAttribute("data-quiz-index"));
      button.disabled = true;
      if (index === lesson.quiz.answerIndex) {
        button.classList.add("is-correct");
      } else if (index === chosenIndex) {
        button.classList.add("is-wrong");
      }
    });
    document.getElementById("quiz-feedback").innerHTML =
      '<div class="quiz-feedback ' + (correct ? "good" : "bad") + '">' +
        (correct ? "Isso mesmo, você acertou." : "Quase lá. A resposta certa está destacada em verde.") +
        "<p>" + escapeHtml(lesson.quiz.explanation) + "</p>" +
      "</div>";
  }

  function renderHistory() {
    var grid = document.getElementById("history-grid");
    var items = [];
    for (var offset = 1; offset <= 6; offset += 1) {
      var date = addDays(today, -offset);
      var lesson = DATA.lessons[lessonIndexForDate(date)];
      var key = dateKey(date);
      var flags = [];
      if (learned[key]) { flags.push("✓ aprendida"); }
      if (favorites[lesson.id]) { flags.push("♥ favorita"); }
      items.push(
        '<button class="history-item' + (key === dateKey(selectedDate) ? " is-current" : "") + '" type="button" data-history-date="' + key + '">' +
          '<span class="when">' + escapeHtml(formatDateLong(date)) + "</span>" +
          '<span class="name">' + escapeHtml(lesson.title) + "</span>" +
          '<span class="flags">Nível ' + escapeHtml(LEVEL_LABEL[lesson.level] || lesson.level) +
            (flags.length ? " · " + escapeHtml(flags.join(" · ")) : "") +
          "</span>" +
        "</button>"
      );
    }
    grid.innerHTML = items.join("");
    grid.querySelectorAll("[data-history-date]").forEach(function (button) {
      button.addEventListener("click", function () {
        selectedDate = parseDateKey(button.getAttribute("data-history-date"));
        renderLesson();
        renderHistory();
        document.getElementById("lesson-card").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  // ---------- Posts ----------

  var activeFilter = "todos";
  var searchTerm = "";
  var postFavorites = storageGet("radarTech.postFavorites", {});
  var postRead = storageGet("radarTech.postRead", {});
  var modalPost = null;

  function youtubeId(url) {
    var match = String(url).match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : null;
  }

  function renderCounters() {
    var counts = { linkedin: 0, google: 0, youtube: 0, x: 0 };
    DATA.posts.forEach(function (post) {
      if (counts.hasOwnProperty(post.platform)) {
        counts[post.platform] += 1;
      }
    });
    document.getElementById("counters").innerHTML = ["linkedin", "google", "youtube", "x"]
      .map(function (platform) {
        return '<div class="counter"><strong>' + counts[platform] + "</strong><span>" + PLATFORM_LABEL[platform] + "</span></div>";
      })
      .join("");
  }

  function renderFilters() {
    document.getElementById("filters").innerHTML = PLATFORMS.map(function (platform) {
      return '<button class="filter-btn' + (platform.id === activeFilter ? " is-active" : "") +
        '" type="button" data-filter="' + platform.id + '" aria-pressed="' + (platform.id === activeFilter) + '">' +
        platform.label + "</button>";
    }).join("");
    document.querySelectorAll("[data-filter]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter");
        renderFilters();
        renderPosts();
      });
    });
  }

  function postMatches(post) {
    if (activeFilter !== "todos" && post.platform !== activeFilter) {
      return false;
    }
    if (!searchTerm) {
      return true;
    }
    var haystack = normalizeText([post.title, post.summary, post.author || "", post.topic, PLATFORM_LABEL[post.platform]].join(" "));
    return haystack.indexOf(normalizeText(searchTerm)) !== -1;
  }

  function renderPosts() {
    var visible = DATA.posts.filter(postMatches);
    document.getElementById("result-count").textContent =
      visible.length === 1 ? "1 item encontrado" : visible.length + " itens encontrados";
    document.getElementById("posts-empty").hidden = visible.length !== 0;

    document.getElementById("posts-grid").innerHTML = visible.map(function (post) {
      var index = DATA.posts.indexOf(post);
      var author = post.author ? '<p class="post-author">Por ' + escapeHtml(post.author) + "</p>" : "";
      var videoId = post.platform === "youtube" ? youtubeId(post.url) : null;
      var watchButton = videoId
        ? '<button class="btn" type="button" data-watch="' + index + '" data-video="' + escapeHtml(videoId) + '">▶ Assistir aqui</button>'
        : "";
      var openLabel = post.platform === "youtube" ? "Abrir no YouTube" : (post.platform === "x" ? "Abrir no X" : "Ler na fonte");
      var flags = [];
      if (postFavorites[post.url]) { flags.push("♥ favorito"); }
      if (postRead[post.url]) { flags.push(post.platform === "youtube" ? "✓ visto" : "✓ lido"); }
      return '<article class="post-card" data-open-post="' + index + '" tabindex="0" role="button" aria-label="Abrir resumo: ' + escapeHtml(post.title) + '">' +
        '<div class="post-top">' +
          '<span class="platform ' + escapeHtml(post.platform) + '">' + escapeHtml(PLATFORM_LABEL[post.platform] || post.platform) + "</span>" +
          '<span class="post-topic">' + escapeHtml(post.topic) + "</span>" +
        "</div>" +
        '<h3 class="post-title">' + escapeHtml(post.title) + "</h3>" +
        author +
        '<p class="post-summary">' + escapeHtml(summaryPreview(post.summary)) + "</p>" +
        (flags.length ? '<p class="post-flags">' + escapeHtml(flags.join(" · ")) + "</p>" : "") +
        '<div data-video-slot="' + index + '"></div>' +
        '<div class="post-actions">' +
          '<button class="btn primary" type="button" data-summary="' + index + '">Resumo</button>' +
          watchButton +
          '<a class="btn" href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer">' + openLabel + " ↗</a>" +
        "</div>" +
      "</article>";
    }).join("");

    document.querySelectorAll("[data-watch]").forEach(function (button) {
      button.addEventListener("click", function () {
        var slot = document.querySelector('[data-video-slot="' + button.getAttribute("data-watch") + '"]');
        if (!slot) { return; }
        if (slot.innerHTML) {
          slot.innerHTML = "";
          button.textContent = "▶ Assistir aqui";
          return;
        }
        slot.innerHTML = '<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/' +
          encodeURIComponent(button.getAttribute("data-video")) +
          '" title="Vídeo do YouTube" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
        button.textContent = "Fechar vídeo";
      });
    });

    document.querySelectorAll("[data-open-post]").forEach(function (card) {
      card.addEventListener("click", function (event) {
        if (event.target.closest("a, button")) { return; }
        openPostModal(DATA.posts[Number(card.getAttribute("data-open-post"))]);
      });
      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openPostModal(DATA.posts[Number(card.getAttribute("data-open-post"))]);
        }
      });
    });
    document.querySelectorAll("[data-summary]").forEach(function (button) {
      button.addEventListener("click", function () {
        openPostModal(DATA.posts[Number(button.getAttribute("data-summary"))]);
      });
    });
  }

  function openPostModal(post) {
    if (!post) { return; }
    modalPost = post;
    var videoId = post.platform === "youtube" ? youtubeId(post.url) : null;
    var openLabel = post.platform === "youtube" ? "Abrir no YouTube" : (post.platform === "x" ? "Abrir no X" : "Abrir na fonte");
    var isFav = Boolean(postFavorites[post.url]);
    var isRead = Boolean(postRead[post.url]);
    document.getElementById("modal-content").innerHTML =
      '<div class="post-top">' +
        '<span class="platform ' + escapeHtml(post.platform) + '">' + escapeHtml(PLATFORM_LABEL[post.platform] || post.platform) + "</span>" +
        '<span class="post-topic">' + escapeHtml(post.topic) + "</span>" +
      "</div>" +
      '<h3 class="modal-title" id="modal-title">' + escapeHtml(post.title) + "</h3>" +
      (post.author ? '<p class="post-author">Por ' + escapeHtml(post.author) + "</p>" : "") +
      '<h4 class="modal-summary-title">Resumo pra você</h4>' +
      summaryParagraphs(post.summary) +
      (videoId ? '<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '" title="Vídeo do YouTube" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>' : "") +
      '<div class="post-actions">' +
        '<a class="btn primary" href="' + escapeHtml(post.url) + '" target="_blank" rel="noopener noreferrer">' + openLabel + " ↗</a>" +
        '<button class="btn' + (isFav ? " is-fav" : "") + '" type="button" id="modal-fav" aria-pressed="' + isFav + '">' + (isFav ? "♥ Favorito" : "♡ Favoritar") + "</button>" +
        '<button class="btn' + (isRead ? " is-on" : "") + '" type="button" id="modal-read" aria-pressed="' + isRead + '">' + (isRead ? "✓ " + (post.platform === "youtube" ? "Visto" : "Lido") : "Marcar como " + (post.platform === "youtube" ? "visto" : "lido")) + "</button>" +
      "</div>";
    document.getElementById("post-modal").hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modal-close").focus();
    document.getElementById("modal-fav").addEventListener("click", function () {
      if (postFavorites[post.url]) { delete postFavorites[post.url]; } else { postFavorites[post.url] = true; }
      storageSet("radarTech.postFavorites", postFavorites);
      renderPosts();
      openPostModal(post);
    });
    document.getElementById("modal-read").addEventListener("click", function () {
      if (postRead[post.url]) { delete postRead[post.url]; } else { postRead[post.url] = true; }
      storageSet("radarTech.postRead", postRead);
      renderPosts();
      openPostModal(post);
    });
  }

  function closePostModal() {
    document.getElementById("post-modal").hidden = true;
    document.getElementById("modal-content").innerHTML = "";
    document.body.classList.remove("modal-open");
    modalPost = null;
  }

  document.getElementById("modal-close").addEventListener("click", closePostModal);
  document.getElementById("post-modal").addEventListener("click", function (event) {
    if (event.target === this) { closePostModal(); }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalPost) { closePostModal(); }
  });

  // ---------- Abas ----------

  function selectTab(name) {
    document.querySelectorAll(".tab").forEach(function (tab) {
      var active = tab.getAttribute("data-tab") === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.getElementById("panel-lesson").hidden = name !== "lesson";
    document.getElementById("panel-posts").hidden = name !== "posts";
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", name === "posts" ? "#posts" : "#voce-sabia");
    }
  }

  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      selectTab(tab.getAttribute("data-tab"));
    });
  });

  document.getElementById("search-input").addEventListener("input", function (event) {
    searchTerm = event.target.value.trim();
    renderPosts();
  });

  // ---------- Inicialização ----------

  document.getElementById("week-label").textContent = DATA.weekLabel || "Curadoria semanal";
  document.getElementById("x-notice").innerHTML =
    "<strong>Sobre o X nesta semana:</strong> " + escapeHtml(DATA.xNote || "");

  renderLesson();
  renderHistory();
  renderStreak();
  renderCounters();
  renderFilters();
  renderPosts();

  if (window.location.hash === "#posts") {
    selectTab("posts");
  }
})();
