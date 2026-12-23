/*
 * app.js
 * Kalıcı S-kodu oturumu, konu/soru akışı, öz değerlendirme ve yanlışları tekrarlama.
 * Tüm kayıtlar yalnızca bu cihazın localStorage alanındadır; ağ isteği yapılmaz.
 */
(function () {
  "use strict";

  const TTS = window.TTSService;

  /* ---------- Müfredat ---------- */

  const LEVELS = [
    { id: "A1", name: "Temel Düzey" },
    { id: "A2", name: "Temel-Orta Düzey" },
    { id: "B1", name: "Orta Düzey" },
    { id: "B2", name: "Orta-Üstü Düzey" }
  ];

  const CURRICULUM = [
    { id: "t01", level: "A1", title: "Daily Routines & Study Habits", titleTr: "Günlük Rutinler ve Ders Çalışma Alışkanlıkları" },
    { id: "t02", level: "A1", title: "School Life, Friends & Classroom Environment", titleTr: "Okul Hayatı, Arkadaşlar ve Sınıf Ortamı" },
    { id: "t03", level: "A1", title: "Free Time, Hobbies & Stress Relief", titleTr: "Boş Zaman, Hobiler ve Stres Atma" },
    { id: "t04", level: "A2", title: "Goals, Dreams & University Preferences", titleTr: "Hedefler, Hayaller ve Üniversite Tercihleri" },
    { id: "t05", level: "A2", title: "Time Management & Exam Preparation", titleTr: "Zaman Yönetimi ve Sınava Hazırlık" },
    { id: "t06", level: "A2", title: "Technology, Social Media & Study Focus", titleTr: "Teknoloji, Sosyal Medya ve Odaklanma" },
    { id: "t07", level: "A2", title: "Family Expectations & Communication", titleTr: "Aile Beklentileri ve İletişim" },
    { id: "t08", level: "B1", title: "Career Choices in Equal Weight Fields", titleTr: "Eşit Ağırlık Meslekleri: Hukuk, İşletme, İktisat, Psikoloji, PDR" },
    { id: "t09", level: "B1", title: "History, Society & Cultural Heritage", titleTr: "Tarih, Toplum ve Kültürel Miras" },
    { id: "t10", level: "B1", title: "Reading Habits, Literature & Critical Thinking", titleTr: "Okuma Alışkanlıkları, Edebiyat ve Eleştirel Düşünme" },
    { id: "t11", level: "B1", title: "Ethics, Justice & Rules in Daily Life", titleTr: "Etik, Adalet ve Günlük Hayatta Kurallar" },
    { id: "t12", level: "B2", title: "Psychology, Motivation & Decision-Making", titleTr: "Psikoloji, Motivasyon ve Karar Alma Süreçleri" },
    { id: "t13", level: "B2", title: "Economy, Inequality & Youth Employment", titleTr: "Ekonomi, Fırsat Eşitliği ve Genç İstihdamı" },
    { id: "t14", level: "B2", title: "Education Systems, Meritocracy & Future Skills", titleTr: "Eğitim Sistemleri, Liyakat ve Geleceğin Becerileri" },
    { id: "t15", level: "B2", title: "Philosophy, Personal Freedom & Social Responsibility", titleTr: "Felsefe, Bireysel Özgürlük ve Toplumsal Sorumluluk" }
  ].map(function (topic, index) {
    return Object.assign({ number: String(index + 1).padStart(2, "0"), questions: [] }, topic);
  });

  // Yüklenemeyen dosya birkaç kez yeniden denenir; yine olmazsa yalnızca onun konuları kapalı kalır.
  const DATA_FILES = [
    "data/topics-01-03.js",
    "data/topics-04-06.js",
    "data/topics-07-09.js",
    "data/topics-10-12.js",
    "data/topics-13-15.js"
  ];

  const ANSWER_LABELS = {
    1: ["Örnek"],
    2: ["Kısa", "Gelişmiş"],
    3: ["Kısa", "Standart", "Gelişmiş"]
  };

  /* ---------- Yardımcılar ---------- */

  function $(id) {
    return document.getElementById(id);
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function icon(name) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  /* ---------- Kayıt ---------- */

  const ACTIVE_KEY = "speaking_app_active_user";
  const PROGRESS_KEY = "speaking_app_progress";
  const CODE_PATTERN = /^S[1-9]\d*$/;

  const store = (function () {
    const memory = {};
    let available = true;
    try {
      localStorage.setItem("speaking_app_test", "1");
      localStorage.removeItem("speaking_app_test");
    } catch (error) {
      available = false;
    }
    return {
      available: available,
      get: function (key) {
        return available ? localStorage.getItem(key) : key in memory ? memory[key] : null;
      },
      set: function (key, value) {
        if (!available) {
          memory[key] = value;
          return;
        }
        try {
          localStorage.setItem(key, value);
        } catch (error) {
          $("storage-warning").hidden = false;
        }
      },
      remove: function (key) {
        if (available) localStorage.removeItem(key);
        else delete memory[key];
      }
    };
  })();

  function readActiveCode() {
    const code = store.get(ACTIVE_KEY);
    return code && CODE_PATTERN.test(code) ? code : null;
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function readAllProgress() {
    try {
      const parsed = JSON.parse(store.get(PROGRESS_KEY) || "{}");
      return isPlainObject(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function readMarks(topicId) {
    const user = readAllProgress()[activeCode];
    const marks = isPlainObject(user) ? user[topicId] : null;
    return isPlainObject(marks) ? marks : {};
  }

  function saveMark(topicId, questionId, value) {
    const all = readAllProgress();
    if (!isPlainObject(all[activeCode])) all[activeCode] = {};
    if (!isPlainObject(all[activeCode][topicId])) all[activeCode][topicId] = {};
    all[activeCode][topicId][questionId] = value;
    store.set(PROGRESS_KEY, JSON.stringify(all));
  }

  function clearActiveProgress() {
    const all = readAllProgress();
    delete all[activeCode];
    store.set(PROGRESS_KEY, JSON.stringify(all));
  }

  /* ---------- Durum ---------- */

  let activeCode = null;
  let view = "";
  let levelFilter = "all";
  // Soru oturumu: { topic, mode: "all" | "wrong", ids: [...], index }
  let session = null;
  let answersOpen = false;
  let hintOpen = false;
  const speakItems = new Map(); // oynatıcı kimliği -> { id, text, audioSrc }

  function getTopic(topicId) {
    return CURRICULUM.find(function (topic) { return topic.id === topicId; });
  }

  function isAvailable(topic) {
    return topic.questions.length > 0;
  }

  function topicStats(topic) {
    const marks = readMarks(topic.id);
    const stats = { total: topic.questions.length, correct: 0, wrong: 0 };
    topic.questions.forEach(function (question) {
      if (marks[question.id] === "correct") stats.correct += 1;
      else if (marks[question.id] === "wrong") stats.wrong += 1;
    });
    stats.answered = stats.correct + stats.wrong;
    stats.blank = stats.total - stats.answered;
    return stats;
  }

  function wrongIds(topic) {
    const marks = readMarks(topic.id);
    return topic.questions
      .filter(function (question) { return marks[question.id] === "wrong"; })
      .map(function (question) { return question.id; });
  }

  function firstBlankIndex(topic) {
    const marks = readMarks(topic.id);
    const index = topic.questions.findIndex(function (question) { return !marks[question.id]; });
    return index === -1 ? 0 : index;
  }

  /* ---------- Veri yükleme ---------- */

  const LOAD_ATTEMPTS = 4;

  function loadScript(src, attempt) {
    return new Promise(function (resolve) {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = function () {
        script.remove();
        if (attempt >= LOAD_ATTEMPTS) {
          resolve(); // Uygulama kalan konularla açılır.
          return;
        }
        setTimeout(function () { resolve(loadScript(src, attempt + 1)); }, attempt * 500);
      };
      document.head.appendChild(script);
    });
  }

  async function loadQuestionData() {
    window.SPEAKING_TOPICS = window.SPEAKING_TOPICS || [];
    await Promise.all(DATA_FILES.map(function (src) { return loadScript(src, 1); }));
    window.SPEAKING_TOPICS.forEach(function (entry) {
      const topic = entry && getTopic(entry.id);
      if (!topic || !Array.isArray(entry.questions)) return;
      topic.questions = entry.questions.filter(isValidQuestion);
      const skipped = entry.questions.length - topic.questions.length;
      if (skipped > 0) console.warn(entry.id + ": biçimi hatalı " + skipped + " soru atlandı.");
    });
  }

  function isValidQuestion(question) {
    return Boolean(
      question && question.id && question.q && question.hint &&
      Array.isArray(question.answers) && question.answers.length > 0 &&
      Array.isArray(question.phrases)
    );
  }

  /* ---------- Ekran geçişi ve tarayıcı geçmişi ---------- */

  function showScreen(name, focusId) {
    view = name;
    document.body.dataset.view = name;
    ["login", "topics", "question", "summary"].forEach(function (screen) {
      $("screen-" + screen).hidden = screen !== name;
    });
    $("session-bar").hidden = !activeCode;
    $("active-code").textContent = activeCode || "";
    window.scrollTo(0, 0);
    if (focusId) $(focusId).focus({ preventScroll: true });
  }

  function historyState() {
    if (view === "question" || view === "summary") {
      return { view: view, topicId: session.topic.id, mode: session.mode, ids: session.ids, index: session.index };
    }
    return { view: view };
  }

  function recordHistory(push) {
    try {
      if (push) history.pushState(historyState(), "");
      else history.replaceState(historyState(), "");
    } catch (error) {
      /* Safari çok hızlı geçişte geçmiş kaydını sınırlar; ekran yine doğru gösterilir. */
    }
  }

  window.addEventListener("popstate", function (event) {
    TTS.stop();
    const state = event.state || {};
    const topic = state.topicId ? getTopic(state.topicId) : null;
    if (!activeCode) {
      showLogin();
    } else if (topic && isAvailable(topic) && Array.isArray(state.ids)) {
      session = { topic: topic, mode: state.mode, ids: state.ids, index: state.index };
      if (state.view === "summary") renderSummary();
      else renderQuestion();
    } else {
      renderTopics();
    }
  });

  /* ---------- 1) Giriş ---------- */

  function renderPreview() {
    $("preview-levels").innerHTML = LEVELS.map(function (level) {
      const topics = CURRICULUM.filter(function (topic) { return topic.level === level.id; });
      return '<div class="preview-level"><h3><span class="level-badge level-' + level.id + '">' + level.id + "</span> " + level.name +
        '</h3><ol start="' + Number(topics[0].number) + '">' +
        topics.map(function (topic) { return "<li>" + esc(topic.titleTr) + "</li>"; }).join("") + "</ol></div>";
    }).join("");
  }

  function showLogin() {
    renderPreview();
    $("code-input").value = "";
    setLoginError("");
    showScreen("login", "code-input");
  }

  function setLoginError(message) {
    $("login-error").textContent = message;
    if (message) $("code-input").setAttribute("aria-invalid", "true");
    else $("code-input").removeAttribute("aria-invalid");
  }

  $("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const code = $("code-input").value.trim().toUpperCase();
    if (!CODE_PATTERN.test(code)) {
      setLoginError("Lütfen yalnızca size verilen S1, S2, S3... formatındaki kodu giriniz.");
      $("code-input").focus();
      return;
    }
    activeCode = code;
    store.set(ACTIVE_KEY, code);
    renderTopics();
    recordHistory(false);
  });

  $("code-input").addEventListener("input", function () {
    setLoginError("");
  });

  /* ---------- 2) Konu seçimi ---------- */

  function renderTopics() {
    renderOverview();
    renderEnginePanel(TTS.getState().engine);
    renderFilters();
    renderTopicList();
    showScreen("topics", "topics-title");
  }

  function goTopics() {
    TTS.stop();
    renderTopics();
    recordHistory(true);
  }

  function statItem(label, value, className, extra) {
    return '<div class="' + (className || "") + '"><dt>' + label + "</dt><dd>" + value +
      (extra ? " <small>" + extra + "</small>" : "") + "</dd></div>";
  }

  function nextTopicToStudy() {
    return CURRICULUM.find(function (topic) {
      return isAvailable(topic) && topicStats(topic).blank > 0;
    });
  }

  function renderOverview() {
    const sum = { total: 0, correct: 0, wrong: 0 };
    CURRICULUM.forEach(function (topic) {
      const stats = topicStats(topic);
      sum.total += stats.total;
      sum.correct += stats.correct;
      sum.wrong += stats.wrong;
    });
    const answered = sum.correct + sum.wrong;

    $("overview-stats").innerHTML =
      statItem("Çözülen", answered, "", "/ " + sum.total) +
      statItem("Doğru", sum.correct, "is-correct") +
      statItem("Yanlış", sum.wrong, "is-wrong");

    const next = nextTopicToStudy();
    if (next) {
      const position = firstBlankIndex(next) + 1;
      $("overview-actions").innerHTML =
        '<button type="button" class="btn btn-primary" data-action="open-topic" data-topic="' + next.id + '">Sıradaki Konuya Devam Et</button>' +
        "<p>" + next.number + '. <span lang="en">' + esc(next.title) + "</span>, soru " + position + "</p>";
    } else if (sum.total > 0) {
      $("overview-actions").innerHTML = "<p>Eklenmiş tüm konuları tamamladın. İstediğin konuyu açıp yeniden çalışabilirsin.</p>";
    } else {
      $("overview-actions").innerHTML = "<p>Soru dosyaları bulunamadı. <code>data</code> klasörünün uygulamayla aynı yerde olduğunu kontrol ediniz.</p>";
    }
    $("reset-progress").hidden = answered === 0;
  }

  function renderFilters() {
    const options = [{ id: "all", label: "Tümü" }].concat(
      LEVELS.map(function (level) { return { id: level.id, label: level.id }; })
    );
    $("level-filters").innerHTML = options.map(function (option) {
      return '<button type="button" class="btn" data-action="filter" data-level="' + option.id +
        '" aria-pressed="' + (levelFilter === option.id) + '">' + option.label + "</button>";
    }).join("");
  }

  function renderTopicList() {
    $("topic-list").innerHTML = LEVELS
      .filter(function (level) { return levelFilter === "all" || levelFilter === level.id; })
      .map(function (level) {
        const topics = CURRICULUM.filter(function (topic) { return topic.level === level.id; });
        return '<section class="level-group" aria-labelledby="level-' + level.id + '">' +
          '<div class="level-heading"><span class="level-badge level-' + level.id + '">' + level.id + "</span>" +
          '<h2 id="level-' + level.id + '">' + level.name + "</h2></div>" +
          '<ol class="topic-list">' + topics.map(topicCard).join("") + "</ol></section>";
      }).join("");
  }

  function topicCard(topic) {
    const heading =
      '<span class="topic-number">' + topic.number + "</span>" +
      '<div><h3 lang="en">' + esc(topic.title) + '</h3><p class="topic-tr">' + esc(topic.titleTr) + "</p></div>";

    if (!isAvailable(topic)) {
      return '<li class="card topic-card is-locked">' + heading +
        '<p class="topic-locked-note">Bu konunun soruları yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p></li>';
    }

    const stats = topicStats(topic);
    const percent = Math.round((stats.answered / stats.total) * 100);
    const label = stats.answered === 0 ? "Başla" : stats.blank === 0 ? "Yeniden Aç" : "Devam Et";
    return '<li class="card topic-card">' + heading +
      '<div class="topic-progress">' +
        '<p class="topic-meta"><span>' + stats.answered + " / " + stats.total + " soru</span>" +
        '<span><span class="correct">' + stats.correct + ' doğru</span>, <span class="wrong">' + stats.wrong + " yanlış</span></span></p>" +
        '<div class="meter" role="progressbar" aria-label="Tamamlanan sorular" aria-valuemin="0" aria-valuemax="' + stats.total +
        '" aria-valuenow="' + stats.answered + '"><span style="width:' + percent + '%"></span></div>' +
      "</div>" +
      '<button type="button" class="btn btn-secondary" data-action="open-topic" data-topic="' + topic.id +
      '" aria-label="' + topic.number + ". konu, " + esc(topic.title) + ": " + label + '">' + label + "</button></li>";
  }

  function renderEnginePanel(engine) {
    const size = TTS.downloadSizeMB();
    const prepareButton = function (label) {
      return '<button type="button" class="btn btn-secondary" data-action="prepare-engine">' + label + "</button>";
    };
    let html = "";

    if (engine.status === "ready") {
      html = '<p class="engine-state is-ready">Hazır</p><p class="engine-text">' +
        (engine.persisted
          ? "Ses modeli bu cihazda kayıtlı. Seslendirme internet kullanmadan cihazınızda yapılır."
          : "Seslendirme cihazınızda yapılır. Tarayıcı kalıcı kayda izin vermediği için model bir sonraki açılışta yeniden yüklenir.") + "</p>";
    } else if (engine.status === "loading") {
      html = progressHtml(engine, "engine-state") +
        (engine.starting ? "" : '<p class="engine-text engine-note">İndirme bitene kadar sayfayı açık tut. Bu sırada soruları okumaya başlayabilirsin.</p>');
    } else if (engine.status === "unsupported") {
      html = '<p class="engine-state is-error">Kullanılamıyor</p><p class="engine-text">' + esc(engine.message) + "</p>";
    } else if (engine.status === "error") {
      html = '<p class="engine-state is-error">Hazırlanamadı</p><p class="engine-text">' + esc(engine.message) + "</p>" + prepareButton("Yeniden Dene");
    } else if (engine.status === "idle") {
      html = '<p class="engine-text">Doğal İngilizce ses modeli bu cihaza bir kez yüklenir (yaklaşık ' + size +
        " MB, Wi-Fi önerilir). Sonraki kullanımlarda yeniden indirilmez.</p>" + prepareButton("Ses Modelini Hazırla");
    } else {
      html = '<p class="engine-text">Kontrol ediliyor…</p>';
    }
    $("engine-panel").innerHTML = html;
  }

  function progressHtml(engine, className) {
    const text = engine.starting
      ? "Ses motoru başlatılıyor…"
      : "Ses modeli bu cihaz için hazırlanıyor: %" + engine.percent;
    return '<p class="' + className + '">' + text + "</p>" +
      '<div class="meter" role="progressbar" aria-label="Ses modeli hazırlanıyor" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
      engine.percent + '"><span style="width:' + engine.percent + '%"></span></div>';
  }

  /* ---------- 3) Soru ekranı ---------- */

  function openTopic(topicId) {
    const topic = getTopic(topicId);
    if (!topic || !isAvailable(topic)) return;
    startSession(topic, "all", topic.questions.map(function (question) { return question.id; }), firstBlankIndex(topic));
  }

  function openWrongReview(topic) {
    const ids = wrongIds(topic);
    if (ids.length > 0) startSession(topic, "wrong", ids, 0);
  }

  function startSession(topic, mode, ids, index) {
    TTS.stop();
    session = { topic: topic, mode: mode, ids: ids, index: index };
    renderQuestion();
    recordHistory(true);
  }

  function currentQuestion() {
    const id = session.ids[session.index];
    return session.topic.questions.find(function (question) { return question.id === id; });
  }

  function answerItem(answer) {
    return typeof answer === "string" ? { text: answer } : answer;
  }

  function renderQuestion() {
    const topic = session.topic;
    const question = currentQuestion();
    answersOpen = false;
    hintOpen = false;

    $("question-topic").innerHTML =
      '<span class="level-badge level-' + topic.level + '">' + topic.level + '</span><span lang="en">' + esc(topic.title) + "</span>";
    $("question-topic-tr").textContent = topic.number + ". " + topic.titleTr;
    $("question-count").textContent = "Soru " + (session.index + 1) + " / " + session.ids.length;

    $("mode-note").hidden = session.mode !== "wrong";
    $("mode-note").textContent = "Yanlışları Tekrarla modu: yalnızca yanlış işaretlediğin sorular gösteriliyor.";

    $("question-text").textContent = question.q;
    $("hint-panel").textContent = question.hint;

    speakItems.clear();
    speakItems.set("question", { id: question.id, text: question.q, audioSrc: question.audioSrc });
    $("question-player").innerHTML = playerHtml("question", "Soruyu");
    renderAnswers(question);

    $("prev-question").disabled = session.index === 0;
    $("next-question").innerHTML =
      (session.index === session.ids.length - 1 ? "Konu Özetini Gör" : "Sonraki Soru") + icon("right");

    updateDisclosures();
    updateMarks();
    updatePlayers(TTS.getState());
    showScreen("question", "question-text");
  }

  function renderAnswers(question) {
    const labels = ANSWER_LABELS[question.answers.length] || [];
    const items = question.answers.map(function (raw, index) {
      const answer = answerItem(raw);
      const key = "answer-" + index;
      const label = labels[index] || "Örnek " + (index + 1);
      speakItems.set(key, { id: question.id + "_a" + (index + 1), text: answer.text, audioSrc: answer.audioSrc });
      return '<li><p class="answer-label">' + label + '</p><p class="answer-text" lang="en">' + esc(answer.text) + "</p>" +
        playerHtml(key, label + " cevabı") + "</li>";
    }).join("");

    const phrases = question.phrases.map(function (pair) {
      return '<dt lang="en">' + esc(pair[0]) + "</dt><dd>" + esc(pair[1]) + "</dd>";
    }).join("");

    $("answers-panel").innerHTML = '<ol class="answers">' + items + "</ol>" +
      '<div class="phrases"><h4>Faydalı İfadeler (Key Phrases)</h4><dl>' + phrases + "</dl></div>";
  }

  function updateDisclosures() {
    $("answers-panel").hidden = !answersOpen;
    $("answers-toggle").setAttribute("aria-expanded", String(answersOpen));
    $("answers-toggle").innerHTML = (answersOpen ? "Örnek Cevapları Gizle" : "Örnek Cevapları Göster") + icon("down");
    $("hint-panel").hidden = !hintOpen;
    $("hint-toggle").setAttribute("aria-expanded", String(hintOpen));
    $("hint-toggle").innerHTML = (hintOpen ? "Türkçe İpucunu Gizle" : "Türkçe İpucunu Göster") + icon("down");
  }

  function toggleAnswers() {
    answersOpen = !answersOpen;
    const playing = TTS.getState().playback.id;
    if (!answersOpen && playing && playing !== speakItems.get("question").id) TTS.stop();
    updateDisclosures();
  }

  function updateMarks() {
    const marks = readMarks(session.topic.id);
    const current = marks[currentQuestion().id];

    document.querySelectorAll("[data-mark]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.mark === current));
    });
    document.querySelector(".marks").classList.toggle("has-choice", Boolean(current));
    $("mark-feedback").textContent = current
      ? "Kaydedildi: " + (current === "correct" ? "Doğru" : "Yanlış") + ". İstersen işaretini değiştirebilirsin."
      : "";

    let correct = 0;
    let wrong = 0;
    $("question-ticks").innerHTML = session.ids.map(function (id, index) {
      if (marks[id] === "correct") correct += 1;
      if (marks[id] === "wrong") wrong += 1;
      return '<span class="' + (marks[id] || "") + (index === session.index ? " current" : "") + '"></span>';
    }).join("");
    $("question-tally").textContent =
      correct + " doğru, " + wrong + " yanlış, " + (session.ids.length - correct - wrong) + " boş";

    const review = $("review-toggle");
    if (session.mode === "wrong") {
      review.disabled = false;
      review.textContent = "Tüm Sorulara Dön";
    } else {
      const count = wrongIds(session.topic).length;
      review.disabled = count === 0;
      review.innerHTML = icon("repeat") + "Yanlışları Tekrarla (" + count + ")";
    }
  }

  function moveQuestion(step) {
    const target = session.index + step;
    if (target < 0) return;
    TTS.stop();
    if (target >= session.ids.length) {
      renderSummary();
      recordHistory(true);
      return;
    }
    session.index = target;
    renderQuestion();
    recordHistory(false);
  }

  /* ---------- Ses oynatıcı ---------- */

  function playerHtml(key, label) {
    const rates = TTS.rates.map(function (rate) {
      const text = (rate === 1 ? "1.0" : String(rate)) + "x";
      return '<button type="button" data-action="tts-rate" data-rate="' + rate + '" aria-label="Hız ' + text + '">' + text + "</button>";
    }).join("");
    return '<div data-player="' + key + '" data-label="' + esc(label) + '"><div class="player">' +
      '<button type="button" class="btn btn-primary player-main" data-action="tts-toggle"></button>' +
      '<button type="button" class="btn btn-secondary" data-action="tts-stop" aria-label="' + esc(label) + ' durdur">' + icon("stop") + "Durdur</button>" +
      '<div class="rates" role="group" aria-label="Konuşma hızı">' + rates + "</div></div>" +
      '<div class="player-progress" hidden></div><p class="player-message" role="status"></p></div>';
  }

  function updatePlayers(state) {
    document.querySelectorAll("[data-player]").forEach(function (element) {
      const item = speakItems.get(element.dataset.player);
      const isCurrent = Boolean(item) && state.playback.id === item.id;
      const phase = isCurrent ? state.playback.phase : "idle";
      const label = element.dataset.label;

      const texts = {
        idle: [icon("play") + "Dinle", label + " dinle"],
        preparing: ["Hazırlanıyor…", label + " hazırlanıyor"],
        playing: [icon("pause") + "Duraklat", label + " duraklat"],
        paused: [icon("play") + "Devam Et", label + " dinlemeye devam et"]
      }[phase];

      const main = element.querySelector('[data-action="tts-toggle"]');
      if (main.dataset.phase !== phase) {
        main.dataset.phase = phase;
        main.innerHTML = texts[0];
        main.setAttribute("aria-label", texts[1]);
      }
      element.querySelector('[data-action="tts-stop"]').disabled = phase === "idle";
      element.querySelectorAll("[data-rate]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(Number(button.dataset.rate) === state.rate));
      });

      const progress = element.querySelector(".player-progress");
      const showProgress = phase === "preparing" && state.engine.status === "loading";
      progress.hidden = !showProgress;
      progress.innerHTML = showProgress ? progressHtml(state.engine, "") : "";

      const message = element.querySelector(".player-message");
      const text = isCurrent ? state.playback.message : "";
      if (message.textContent !== text) message.textContent = text;
    });
  }

  TTS.subscribe(function (state) {
    if (view === "topics") renderEnginePanel(state.engine);
    if (view === "question") updatePlayers(state);
  });

  /* ---------- 4) Konu sonu özeti ---------- */

  function encouragement(stats, percent) {
    if (stats.answered === 0) return "Bu konuda henüz işaretlenmiş soru yok. Hazır olduğunda ilk sorudan başlayabilirsin.";
    if (percent >= 85) return "Bu konuda kendini rahat ifade ediyorsun. Yeni konuya geçmek için iyi bir an.";
    if (percent >= 60) return "Temelin sağlam. Yanlış işaretlediğin soruları bir kez daha sesli kurarsan konu iyice oturur.";
    return "Bu konu sana gelişim alanlarını gösterdi. Örnek cevapları dinleyip kısa cümlelerle yeniden denemek iyi bir sonraki adım.";
  }

  function renderSummary() {
    const topic = session.topic;
    const stats = topicStats(topic);
    const percent = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;
    const next = CURRICULUM[CURRICULUM.indexOf(topic) + 1];

    let reviewLine = "";
    if (session.mode === "wrong") {
      const marks = readMarks(topic.id);
      const fixed = session.ids.filter(function (id) { return marks[id] === "correct"; }).length;
      reviewLine = "<p>Bu turda " + session.ids.length + " soruyu tekrar ettin; " + fixed + " tanesi artık doğru olarak işaretli.</p>";
    }

    const actions = [];
    if (stats.wrong > 0) {
      actions.push('<button type="button" class="btn btn-secondary btn-large" data-action="review-wrong">' + icon("repeat") +
        "Yanlış İşaretlediğim Soruları Tekrar Et (" + stats.wrong + ")</button>");
    }
    if (stats.blank > 0) {
      actions.push('<button type="button" class="btn btn-secondary btn-large" data-action="open-topic" data-topic="' + topic.id +
        '">Boş Kalan Sorulara Dön (' + stats.blank + ")</button>");
    }
    if (next && isAvailable(next)) {
      actions.unshift('<button type="button" class="btn btn-primary btn-large" data-action="open-topic" data-topic="' + next.id +
        '">Sonraki Konuya Geç' + icon("right") + "</button>");
    } else if (next) {
      actions.unshift('<button type="button" class="btn btn-primary btn-large" disabled>Sonraki Konuya Geç</button>' +
        "<p>Sonraki konunun soruları yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p>");
    }
    actions.push('<button type="button" class="btn btn-quiet btn-large" data-action="go-topics">Konu Listesine Dön</button>');

    $("summary-content").innerHTML =
      '<p class="summary-topic">' + topic.number + '. <span lang="en">' + esc(topic.title) + "</span></p>" +
      '<h1 id="summary-title" tabindex="-1">Konu özeti</h1>' +
      '<div class="summary-message"><p>' + encouragement(stats, percent) + "</p>" + reviewLine + "</div>" +
      '<div class="card summary-card"><dl class="stats">' +
        statItem("Doğru", stats.correct, "is-correct") +
        statItem("Yanlış", stats.wrong, "is-wrong") +
        statItem("Boş", stats.blank) +
        statItem("Başarı", "%" + percent) + "</dl>" +
      '<div class="summary-bar" aria-hidden="true"><span class="correct" style="width:' + (stats.correct / stats.total) * 100 +
        '%"></span><span class="wrong" style="width:' + (stats.wrong / stats.total) * 100 + '%"></span></div>' +
      '<p class="summary-rate">Başarı yüzdesi, işaretlediğin ' + stats.answered + " soru üzerinden hesaplanır.</p></div>" +
      '<div class="summary-actions">' + actions.join("") + "</div>";

    showScreen("summary", "summary-title");
  }

  /* ---------- Onay penceresi ---------- */

  const dialog = $("confirm-dialog");
  let dialogAccept = null;

  function askConfirmation(options) {
    $("confirm-title").textContent = options.title;
    $("confirm-text").textContent = options.text;
    $("confirm-accept").textContent = options.accept;
    dialogAccept = options.onAccept;
    dialog.showModal();
    $("confirm-cancel").focus();
  }

  $("confirm-cancel").addEventListener("click", function () {
    dialog.close();
  });
  $("confirm-accept").addEventListener("click", function () {
    const accept = dialogAccept;
    dialog.close();
    if (accept) accept();
  });

  $("change-code").addEventListener("click", function () {
    askConfirmation({
      title: "Kod değiştirilsin mi?",
      text: "Bunu yalnızca cihazı başka bir öğrenci kullanacaksa yapınız. " + activeCode +
        " kodunun ilerlemesi silinmez; aynı kod yeniden girildiğinde kaldığı yerden devam eder.",
      accept: "Kodu Değiştir",
      onAccept: function () {
        TTS.stop();
        store.remove(ACTIVE_KEY);
        activeCode = null;
        session = null;
        levelFilter = "all";
        showLogin();
        recordHistory(false);
      }
    });
  });

  $("reset-progress").addEventListener("click", function () {
    askConfirmation({
      title: "İlerleme sıfırlansın mı?",
      text: activeCode + " kodunun tüm Doğru/Yanlış işaretleri bu cihazdan silinir. Bu işlem geri alınamaz. Diğer kodlar etkilenmez.",
      accept: "İlerlemeyi Sıfırla",
      onAccept: function () {
        clearActiveProgress();
        renderTopics();
      }
    });
  });

  /* ---------- Tıklamalar ---------- */

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button || button.disabled) return;
    const action = button.dataset.action;

    if (action === "go-topics") {
      goTopics();
    } else if (action === "open-topic") {
      openTopic(button.dataset.topic);
    } else if (action === "review-wrong") {
      openWrongReview(session.topic);
    } else if (action === "filter") {
      levelFilter = button.dataset.level;
      document.querySelectorAll('[data-action="filter"]').forEach(function (option) {
        option.setAttribute("aria-pressed", String(option === button));
      });
      renderTopicList();
    } else if (action === "prepare-engine") {
      TTS.prepare().catch(function () {}); // Hata iletisi durum panelinde gösterilir.
    } else if (action === "tts-toggle") {
      TTS.toggle(speakItems.get(button.closest("[data-player]").dataset.player));
    } else if (action === "tts-stop") {
      TTS.stop();
    } else if (action === "tts-rate") {
      TTS.setRate(Number(button.dataset.rate));
    }
  });

  document.querySelector(".marks").addEventListener("click", function (event) {
    const button = event.target.closest("[data-mark]");
    if (!button) return;
    saveMark(session.topic.id, currentQuestion().id, button.dataset.mark);
    updateMarks();
  });

  $("answers-toggle").addEventListener("click", toggleAnswers);
  $("hint-toggle").addEventListener("click", function () {
    hintOpen = !hintOpen;
    updateDisclosures();
  });
  $("prev-question").addEventListener("click", function () { moveQuestion(-1); });
  $("next-question").addEventListener("click", function () { moveQuestion(1); });
  $("review-toggle").addEventListener("click", function () {
    if (session.mode === "wrong") openTopic(session.topic.id);
    else openWrongReview(session.topic);
  });

  /* ---------- Klavye ---------- */

  document.addEventListener("keydown", function (event) {
    if (view !== "question" || dialog.open) return;
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveQuestion(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveQuestion(1);
    } else if (event.key === " " && !event.target.closest("button, a, input, select, textarea, [data-player]")) {
      event.preventDefault();
      toggleAnswers();
    }
  });

  /* ---------- Diğer sekmelerle uyum ---------- */

  window.addEventListener("storage", function (event) {
    if (event.key === ACTIVE_KEY && readActiveCode() !== activeCode) location.reload();
    else if (event.key === PROGRESS_KEY && activeCode) {
      if (view === "topics") { renderOverview(); renderTopicList(); }
      if (view === "question") updateMarks();
    }
  });

  /* ---------- Başlangıç ---------- */

  async function start() {
    $("storage-warning").hidden = store.available;
    activeCode = readActiveCode();
    if (!activeCode) showLogin(); // Giriş ekranı soru dosyalarını beklemez.
    await loadQuestionData();
    if (activeCode) renderTopics();
    recordHistory(false);
    TTS.init();
  }

  start();
})();
