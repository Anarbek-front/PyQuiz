/* PyQuiz — тесты по Python. Чистый JS, без сборки. */
(() => {
  "use strict";

  /* ---------- Конфиг ---------- */
  const LS_KEY = "pyquiz.v1";
  // Порядок тем = порядок прохождения («Следующий тест» идёт по этому списку)
  const TOPICS = ["basics", "conditions", "loops", "functions", "lists", "strings", "collections", "theory", "tricky", "logic"];
  const MIX_COUNT = 30;
  const EXAM_COUNT = 20;
  const EXAM_SECONDS = 15 * 60;
  const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";

  /* ---------- Переводы (добавьте "ky" для кыргызского) ---------- */
  const I18N = {
    ru: {
      title: "Тесты по Python",
      lead: "Короткие тесты для тех, кто только начал изучать Python. Один вопрос на экран, разбор после каждого ответа.",
      streak: "Серия", days: "дн.", answered: "Ответов", accuracy: "Точность",
      practice: "Тренировка", allTopics: "Все темы", nQuestions: "{n} вопросов",
      modes: "Режимы", exam: "Экзамен", examDesc: "{n} вопросов за {m} минут",
      review: "Повтор ошибок", reviewDesc: "Вопросов для повторения: {n}", reviewNone: "Ошибок пока нет",
      stats: "Статистика", statsDesc: "Прогресс, слабые темы, история",
      "topic.basics": "Основы", "topic.loops": "Циклы", "topic.functions": "Функции",
      "topic.lists": "Списки", "topic.strings": "Строки", "topic.all": "Все темы",
      "topic.conditions": "Условия", "topic.collections": "Словари и множества", "topic.theory": "Теория",
      "topic.tricky": "С подвохом", "topic.logic": "Логика",
      mix: "Микс", mixDesc: "{n} случайных вопросов из всех тем",
      nextTest: "Следующий тест: {name}", allDone: "Это был последний тест. Вы прошли все темы!",
      confirmExit: "Выйти из теста? Он не засчитается, придётся пройти его заново.",
      "mode.practice": "Тренировка", "mode.exam": "Экзамен", "mode.review": "Повтор ошибок",
      question: "Вопрос {i} из {n}", next: "Далее", finish: "Завершить",
      check: "Проверить", run: "Запустить и проверить", giveUp: "Сдаться",
      correct: "Верно!", wrong: "Неверно.", rightAnswer: "Правильный ответ:",
      typeAnswer: "Введите ответ", writeCode: "Напишите код ниже",
      loadingPy: "Загружаю Python…", running: "Выполняю…",
      allPassed: "Все тесты пройдены", someFailed: "Не все тесты пройдены",
      codeError: "Ошибка: {e}", got: "получено", expected: "ожидалось",
      codeHint: "Python выполняется прямо в вашем браузере.",
      result: "Результат", again: "Ещё раз", home: "На главную", share: "Сохранить карточку",
      mistakes: "Разбор ошибок", noMistakesMsg: "Ни одной ошибки. Отличная работа!",
      msg0: "Не страшно, ошибки — часть обучения. Загляните в разбор ниже.",
      msg1: "Хороший результат. Повторите ошибки, и будет ещё лучше.",
      msg2: "Отлично! Вы уверенно знаете эту тему.",
      timeUp: "Время вышло", weakTopics: "Точность по темам", history: "Последние попытки",
      noData: "Пока нет данных", reset: "Сбросить статистику", confirmReset: "Удалить всю статистику и список ошибок?",
      loadError: "Не удалось загрузить вопросы.",
      loadErrorHint: "Если вы открыли index.html двойным кликом, запустите локальный сервер в папке проекта:",
      back: "Назад", yourScore: "Ваш результат", cardTitle: "Тест по Python", cardNote: "Попробуйте и вы"
    },
    en: {
      title: "Python quizzes",
      lead: "Short quizzes for people who just started learning Python. One question per screen, explanation after every answer.",
      streak: "Streak", days: "d", answered: "Answered", accuracy: "Accuracy",
      practice: "Practice", allTopics: "All topics", nQuestions: "{n} questions",
      modes: "Modes", exam: "Exam", examDesc: "{n} questions in {m} minutes",
      review: "Review mistakes", reviewDesc: "Questions to review: {n}", reviewNone: "No mistakes yet",
      stats: "Statistics", statsDesc: "Progress, weak topics, history",
      "topic.basics": "Basics", "topic.loops": "Loops", "topic.functions": "Functions",
      "topic.lists": "Lists", "topic.strings": "Strings", "topic.all": "All topics",
      "topic.conditions": "Conditions", "topic.collections": "Dicts & sets", "topic.theory": "Theory",
      "topic.tricky": "Tricky", "topic.logic": "Logic",
      mix: "Mix", mixDesc: "{n} random questions from all topics",
      nextTest: "Next test: {name}", allDone: "That was the last test. You have completed every topic!",
      confirmExit: "Leave the test? It will not count and you will have to start it again.",
      "mode.practice": "Practice", "mode.exam": "Exam", "mode.review": "Review mistakes",
      question: "Question {i} of {n}", next: "Next", finish: "Finish",
      check: "Check", run: "Run & check", giveUp: "Give up",
      correct: "Correct!", wrong: "Wrong.", rightAnswer: "Correct answer:",
      typeAnswer: "Type your answer", writeCode: "Write your code below",
      loadingPy: "Loading Python…", running: "Running…",
      allPassed: "All tests passed", someFailed: "Some tests failed",
      codeError: "Error: {e}", got: "got", expected: "expected",
      codeHint: "Python runs right in your browser.",
      result: "Result", again: "Try again", home: "Home", share: "Save result card",
      mistakes: "Mistakes", noMistakesMsg: "No mistakes. Great job!",
      msg0: "No worries, mistakes are part of learning. Check the review below.",
      msg1: "Good result. Review your mistakes and it will be even better.",
      msg2: "Excellent! You know this topic well.",
      timeUp: "Time is up", weakTopics: "Accuracy by topic", history: "Recent attempts",
      noData: "No data yet", reset: "Reset statistics", confirmReset: "Delete all statistics and the mistakes list?",
      loadError: "Could not load the questions.",
      loadErrorHint: "If you opened index.html by double-click, start a local server in the project folder:",
      back: "Back", yourScore: "Your score", cardTitle: "Python quiz", cardNote: "Try it yourself"
    }
  };

  /* ---------- Состояние и хранилище ---------- */
  // Каждый раз новый объект, чтобы сброс статистики не делил массивы со старым состоянием
  const fresh = () => ({ theme: null, lang: "ru", history: [], wrong: [], days: [], topics: {}, done: {}, total: { c: 0, t: 0 } });
  let store = load();
  let QUESTIONS = [];
  let quiz = null;
  let timerId = null;
  let rerender = () => {};

  function load() {
    try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(LS_KEY) || "{}")); }
    catch { return fresh(); }
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch { /* приватный режим */ }
  }

  /* ---------- Утилиты ---------- */
  const $app = document.getElementById("app");
  const $barFill = document.getElementById("barFill");

  function t(key, vars = {}) {
    const dict = I18N[store.lang] || I18N.ru;
    let s = dict[key] ?? I18N.ru[key] ?? key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, v);
    return s;
  }

  function el(tag, props = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, "");
      else e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(kid));
    }
    return e;
  }

  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const today = () => new Date().toLocaleDateString("sv-SE");
  const pct = (c, n) => (n ? Math.round((c / n) * 100) : 0);
  const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function codeBlock(code) {
    const c = el("code", { class: "language-python" });
    c.textContent = code;
    const pre = el("pre", {}, c);
    if (window.hljs) { try { window.hljs.highlightElement(c); } catch { /* ignore */ } }
    return pre;
  }

  function calcStreak() {
    const set = new Set(store.days);
    const d = new Date();
    if (!set.has(d.toLocaleDateString("sv-SE"))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (set.has(d.toLocaleDateString("sv-SE"))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

  function view(fn, progress = 0) {
    stopTimer();
    rerender = fn;
    $barFill.style.width = `${progress}%`;
    $app.replaceChildren();
    fn();
    window.scrollTo({ top: 0 });
  }

  /* ---------- Тема и язык ---------- */
  function applyTheme() {
    const theme = store.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    document.getElementById("themeBtn").textContent = theme === "dark" ? "☀" : "☾";
  }
  function applyLang() {
    document.documentElement.lang = store.lang;
    document.getElementById("langBtn").textContent = store.lang.toUpperCase();
  }
  document.getElementById("themeBtn").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    store.theme = cur === "dark" ? "light" : "dark";
    save(); applyTheme();
  });
  document.getElementById("langBtn").addEventListener("click", () => {
    const langs = Object.keys(I18N);
    store.lang = langs[(langs.indexOf(store.lang) + 1) % langs.length];
    save(); applyLang(); rerender();
  });
  document.getElementById("logo").addEventListener("click", (e) => { e.preventDefault(); if (!quiz || confirmLeave()) showHome(); });

  // Тест нужно пройти до конца: выход посреди теста требует подтверждения
  function confirmLeave() {
    return !quiz || quiz.finished || confirm(t("confirmExit"));
  }
  window.addEventListener("beforeunload", (e) => {
    if (quiz && !quiz.finished && quiz.results.length) { e.preventDefault(); e.returnValue = ""; }
  });

  /* ---------- Главная ---------- */
  function showHome() {
    quiz = null;
    view(() => {
      const total = store.total;
      $app.append(
        el("h1", { text: t("title") }),
        el("p", { class: "lead", text: t("lead") }),
        el("div", { class: "stats-strip" },
          stat(`${calcStreak()} ${t("days")}`, t("streak")),
          stat(total.t, t("answered")),
          stat(`${pct(total.c, total.t)}%`, t("accuracy"))
        ),

        el("h2", { text: t("practice") }),
        el("div", { class: "grid" },
          ...TOPICS.map((tp) => {
            const n = QUESTIONS.filter((q) => q.topic === tp).length;
            const s = store.topics[tp] || { c: 0, t: 0 };
            const done = store.done[tp] != null;
            return card(`${t(`topic.${tp}`)}${done ? " ✓" : ""}`, t("nQuestions", { n }), s.t ? pct(s.c, s.t) : 0, () => startQuiz("practice", tp));
          }),
          card(t("mix"), t("mixDesc", { n: Math.min(MIX_COUNT, QUESTIONS.length) }), null, () => startQuiz("practice", "all"))
        ),

        el("h2", { text: t("modes") }),
        el("div", { class: "grid" },
          card(t("exam"), t("examDesc", { n: Math.min(EXAM_COUNT, QUESTIONS.length), m: EXAM_SECONDS / 60 }), null, () => startQuiz("exam", "all")),
          card(t("review"), store.wrong.length ? t("reviewDesc", { n: store.wrong.length }) : t("reviewNone"), null,
            () => startQuiz("review", "all"), store.wrong.length === 0),
          card(t("stats"), t("statsDesc"), null, showStats)
        )
      );
    });
  }

  const stat = (value, label) => el("div", { class: "stat" }, el("b", { text: String(value) }), el("span", { text: label }));

  function card(title, sub, meter, onClick, disabled = false) {
    return el("button", { class: "card", onclick: onClick, disabled },
      el("div", { class: "title", text: title }),
      el("div", { class: "sub", text: sub }),
      meter != null && el("div", { class: "meter" }, el("i", { style: `width:${meter}%` }))
    );
  }

  /* ---------- Запуск теста ---------- */
  function startQuiz(mode, topic) {
    let pool = QUESTIONS;
    if (mode === "review") pool = QUESTIONS.filter((q) => store.wrong.includes(q.id));
    else if (topic !== "all") pool = QUESTIONS.filter((q) => q.topic === topic);
    let list = shuffle(pool);
    if (mode === "exam") list = list.slice(0, EXAM_COUNT);
    else if (mode === "practice" && topic === "all") list = list.slice(0, MIX_COUNT);
    if (!list.length) return;

    quiz = { mode, topic, list, i: 0, correct: 0, results: [], finished: false, endAt: mode === "exam" ? Date.now() + EXAM_SECONDS * 1000 : 0 };
    showQuestion();
  }

  function showQuestion() {
    const q = quiz.list[quiz.i];
    const n = quiz.list.length;
    view(() => {
      const timer = quiz.mode === "exam" ? el("span", { class: "timer", id: "timer" }) : null;
      $app.append(
        el("button", { class: "back-btn", text: `← ${t("back")}`, onclick: () => { if (confirmLeave()) showHome(); } }),
        el("div", { class: "meta" },
          el("span", { text: `${t("question", { i: quiz.i + 1, n })} · ${t(`topic.${q.topic}`)}` }),
          timer
        ),
        el("h1", { class: "question", text: q.question })
      );
      if (q.code) $app.append(codeBlock(q.code));

      const area = el("div", { id: "area" });
      $app.append(area);
      if (q.type === "fill") renderFill(q, area);
      else if (q.type === "code") renderCode(q, area);
      else renderChoice(q, area);

      if (timer) startTimer(timer);
    }, (quiz.i / n) * 100);
  }

  function startTimer(node) {
    const tick = () => {
      const left = Math.max(0, Math.round((quiz.endAt - Date.now()) / 1000));
      node.textContent = mmss(left);
      node.classList.toggle("low", left <= 60);
      if (left <= 0) { stopTimer(); finishQuiz(true); }
    };
    tick();
    timerId = setInterval(tick, 500);
  }

  /* ---------- Типы вопросов ---------- */
  function renderChoice(q, area) {
    const opts = shuffle(q.options.map((text, idx) => ({ text, correct: idx === q.answer })));
    const mono = q.type === "output" || q.options.every((o) => o.length < 28);
    const wrap = el("div", { class: "options" });
    const buttons = opts.map((o) => {
      const b = el("button", { class: `option${mono ? " mono" : ""}`, text: o.text });
      b.addEventListener("click", () => {
        buttons.forEach((x, i) => { x.disabled = true; if (opts[i].correct) x.classList.add("correct"); });
        if (!o.correct) b.classList.add("wrong");
        answered(q, o.correct, q.options[q.answer]);
      });
      return b;
    });
    wrap.append(...buttons);
    area.append(wrap);
  }

  function renderFill(q, area) {
    const input = el("input", { class: "input", type: "text", placeholder: t("typeAnswer"), autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
    const btn = el("button", { class: "btn primary", text: t("check") });
    const submit = () => {
      const val = input.value.trim().toLowerCase();
      if (!val) return;
      input.disabled = true; btn.disabled = true;
      const ok = q.accept.some((a) => a.toLowerCase() === val);
      input.style.borderColor = ok ? "var(--ok)" : "var(--bad)";
      answered(q, ok, q.accept[0]);
    };
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") submit(); });
    area.append(input, el("div", { class: "btn-row" }, btn));
    input.focus();
  }

  /* ---- Задачи с кодом (Pyodide) ---- */
  let pyodidePromise = null;
  function ensurePyodide() {
    if (!pyodidePromise) {
      pyodidePromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = PYODIDE_URL;
        s.onload = () => window.loadPyodide().then(resolve, reject);
        s.onerror = () => { pyodidePromise = null; reject(new Error("Pyodide failed to load")); };
        document.head.append(s);
      });
    }
    return pyodidePromise;
  }

  const lastLine = (e) => String(e && e.message ? e.message : e).trim().split("\n").filter(Boolean).pop();

  async function runTests(q, code) {
    const py = await ensurePyodide();
    const ns = py.globals.get("dict")();
    try {
      try { py.runPython(code, { globals: ns }); }
      catch (e) { return { ok: false, error: lastLine(e), rows: [] }; }
      const rows = q.tests.map((tc) => {
        try {
          const got = String(py.runPython(`repr(${tc.call})`, { globals: ns }));
          return { call: tc.call, expected: tc.expected, got, pass: got === tc.expected };
        } catch (e) {
          return { call: tc.call, expected: tc.expected, got: lastLine(e), pass: false };
        }
      });
      return { ok: rows.every((r) => r.pass), rows };
    } finally { ns.destroy(); }
  }

  function renderCode(q, area) {
    const editor = el("textarea", { class: "editor", spellcheck: "false", autocapitalize: "off", "aria-label": t("writeCode") });
    editor.value = q.starter || "";
    editor.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: en } = editor;
        editor.setRangeText("    ", s, en, "end");
      }
    });
    const out = el("div", { id: "codeOut" });
    const runBtn = el("button", { class: "btn primary", text: t("run") });
    const giveBtn = el("button", { class: "btn ghost", text: t("giveUp") });
    let done = false;

    runBtn.addEventListener("click", async () => {
      if (done) return;
      runBtn.disabled = true;
      out.replaceChildren(el("p", { class: "hint", text: pyodidePromise ? t("running") : t("loadingPy") }));
      try {
        const res = await runTests(q, editor.value);
        out.replaceChildren(renderTestResult(res));
        if (res.ok) {
          done = true; editor.readOnly = true; giveBtn.disabled = true;
          answered(q, true, q.solution, { keepArea: true });
        } else { runBtn.disabled = false; }
      } catch (err) {
        out.replaceChildren(el("p", { class: "hint", text: String(err.message || err) }));
        runBtn.disabled = false;
      }
    });
    giveBtn.addEventListener("click", () => {
      if (done) return;
      done = true; editor.readOnly = true; runBtn.disabled = true; giveBtn.disabled = true;
      answered(q, false, q.solution, { keepArea: true });
    });

    area.append(editor, el("div", { class: "btn-row" }, runBtn, giveBtn), el("p", { class: "hint", text: t("codeHint") }), out);
  }

  function renderTestResult(res) {
    const box = el("div", { class: `feedback ${res.ok ? "ok" : "bad"}` },
      el("b", { text: res.ok ? t("allPassed") : t("someFailed") })
    );
    if (res.error) box.append(el("p", { class: "mono", text: t("codeError", { e: res.error }) }));
    if (res.rows.length) {
      box.append(el("ul", { class: "tests" },
        ...res.rows.map((r) => el("li", { class: r.pass ? "pass" : "fail" },
          r.pass ? `${r.call} → ${r.got}` : `${r.call}: ${t("got")} ${r.got}, ${t("expected")} ${r.expected}`))
      ));
    }
    return box;
  }

  /* ---------- Ответ, обратная связь, переход ---------- */
  function answered(q, ok, correctText, opts = {}) {
    quiz.results.push({ id: q.id, ok });
    if (ok) quiz.correct++;

    // Статистика
    const ts = store.topics[q.topic] || (store.topics[q.topic] = { c: 0, t: 0 });
    ts.t++; store.total.t++;
    if (ok) { ts.c++; store.total.c++; }
    const w = store.wrong.indexOf(q.id);
    if (ok && w >= 0) store.wrong.splice(w, 1);
    if (!ok && w < 0) store.wrong.push(q.id);
    if (!store.days.includes(today())) store.days.push(today());
    save();

    const last = quiz.i === quiz.list.length - 1;
    $barFill.style.width = `${((quiz.i + 1) / quiz.list.length) * 100}%`;

    // В экзамене подсказок нет: сразу дальше
    if (quiz.mode === "exam") {
      setTimeout(() => { if (quiz && !quiz.finished) advance(); }, opts.keepArea ? 600 : 250);
      return;
    }

    const area = document.getElementById("area");
    const fb = el("div", { class: `feedback ${ok ? "ok" : "bad"}` },
      el("b", { text: ok ? t("correct") : t("wrong") }),
      !ok && correctText && q.type !== "code" && el("p", {}, `${t("rightAnswer")} `, el("code", { text: correctText })),
      q.explanation && el("p", { text: q.explanation })
    );
    if (!ok && q.type === "code" && q.solution) fb.append(codeBlock(q.solution));
    const nextBtn = el("button", { class: "btn primary", text: last ? t("finish") : t("next"), onclick: advance });
    area.append(fb, el("div", { class: "btn-row" }, nextBtn));
    nextBtn.focus({ preventScroll: true });
  }

  function advance() {
    if (quiz.i >= quiz.list.length - 1) finishQuiz(false);
    else { quiz.i++; showQuestion(); }
  }

  /* ---------- Результат ---------- */
  function finishQuiz(timeUp) {
    if (quiz.finished) return;
    quiz.finished = true;
    stopTimer();
    const total = quiz.list.length;
    const done = quiz.results.length;
    store.history.unshift({ date: new Date().toISOString(), mode: quiz.mode, topic: quiz.topic, c: quiz.correct, n: timeUp ? total : total });
    store.history = store.history.slice(0, 30);
    // Тема считается пройденной, когда тест завершён целиком
    if (quiz.mode === "practice" && quiz.topic !== "all" && !timeUp) {
      store.done[quiz.topic] = Math.max(store.done[quiz.topic] || 0, pct(quiz.correct, total));
    }
    save();

    const nextTopic = quiz.mode === "practice" && quiz.topic !== "all" ? TOPICS[TOPICS.indexOf(quiz.topic) + 1] : null;
    const lastTopic = quiz.mode === "practice" && quiz.topic === TOPICS[TOPICS.length - 1];
    const score = pct(quiz.correct, total);
    const answeredIds = new Set(quiz.results.map((r) => r.id));
    const wrongList = quiz.list.filter((q) => {
      const r = quiz.results.find((x) => x.id === q.id);
      return !r || !r.ok; // неотвеченные при истечении времени тоже в разборе
    });

    view(() => {
      $app.append(
        el("div", { class: "muted", text: `${t(`mode.${quiz.mode}`)} · ${t(`topic.${quiz.topic === "all" ? "all" : quiz.topic}`)}${timeUp ? ` · ${t("timeUp")}` : ""}` }),
        el("div", { class: "score" }, `${quiz.correct}`, el("small", { text: ` / ${total}` })),
        el("p", { class: "lead", text: score >= 80 ? t("msg2") : score >= 50 ? t("msg1") : t("msg0") }),
        lastTopic && el("p", { class: "muted", text: t("allDone") }),
        el("div", { class: "btn-row" },
          nextTopic && el("button", { class: "btn primary", text: t("nextTest", { name: t(`topic.${nextTopic}`) }), onclick: () => startQuiz("practice", nextTopic) }),
          el("button", { class: nextTopic ? "btn" : "btn primary", text: t("again"), onclick: () => startQuiz(quiz.mode, quiz.topic) }),
          el("button", { class: "btn", text: t("share"), onclick: () => shareCard(quiz.correct, total) }),
          el("button", { class: "btn ghost", text: t("home"), onclick: showHome })
        ),
        el("h2", { text: t("mistakes") })
      );
      if (!wrongList.length) $app.append(el("p", { class: "muted", text: t("noMistakesMsg") }));
      else {
        $app.append(el("div", { class: "review" },
          ...wrongList.map((q) => el("div", { class: "review-item" },
            el("div", { class: "q", text: q.question }),
            q.code && codeBlock(q.code),
            el("div", { class: "a" }, `${t("rightAnswer")} `,
              q.type === "code" ? null : el("b", { text: q.type === "fill" ? q.accept[0] : q.options[q.answer] })),
            q.type === "code" && codeBlock(q.solution),
            q.explanation && el("div", { class: "a", text: q.explanation })
          ))
        ));
      }
    }, 100);
    void answeredIds;
  }

  /* ---------- Карточка результата (canvas) ---------- */
  function shareCard(correct, total) {
    const size = 1080;
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const g = c.getContext("2d");
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    const css = getComputedStyle(document.documentElement);
    const bg = dark ? "#0e0f11" : "#fafafa";
    const fg = dark ? "#ececee" : "#111214";
    const muted = dark ? "#8b919b" : "#6b7280";
    const accent = css.getPropertyValue("--accent").trim() || "#4f46e5";

    g.fillStyle = bg; g.fillRect(0, 0, size, size);
    g.fillStyle = accent; g.fillRect(0, 0, size, 14);

    g.textBaseline = "alphabetic";
    g.font = "600 44px 'JetBrains Mono', monospace";
    g.fillStyle = fg; g.fillText("py", 90, 140);
    const w = g.measureText("py").width;
    g.fillStyle = accent; g.fillText("quiz", 90 + w, 140);

    g.fillStyle = muted; g.font = "500 40px Inter, sans-serif";
    g.fillText(`${t("cardTitle")} · ${t(`topic.${quiz.topic === "all" ? "all" : quiz.topic}`)}`, 90, 480);

    g.fillStyle = fg; g.font = "700 300px Inter, sans-serif";
    g.fillText(String(correct), 90, 760);
    const nw = g.measureText(String(correct)).width;
    g.fillStyle = muted; g.font = "500 110px Inter, sans-serif";
    g.fillText(`/ ${total}`, 90 + nw + 30, 760);

    g.fillStyle = accent; g.fillRect(90, 830, Math.max(8, (size - 180) * (correct / total)), 14);
    g.fillStyle = muted; g.fillRect(90 + Math.max(8, (size - 180) * (correct / total)), 830, (size - 180) - Math.max(8, (size - 180) * (correct / total)), 14);

    g.fillStyle = muted; g.font = "500 36px Inter, sans-serif";
    g.fillText(`${pct(correct, total)}% · ${t("cardNote")}`, 90, 960);

    c.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], "pyquiz-result.png", { type: "image/png" });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "PyQuiz" });
          return;
        }
      } catch { /* пользователь закрыл меню — скачиваем */ }
      const a = el("a", { href: URL.createObjectURL(blob), download: "pyquiz-result.png" });
      document.body.append(a); a.click(); a.remove();
    });
  }

  /* ---------- Статистика ---------- */
  function showStats() {
    view(() => {
      const total = store.total;
      const topics = TOPICS.map((tp) => {
        const s = store.topics[tp] || { c: 0, t: 0 };
        return { tp, s, p: pct(s.c, s.t) };
      }).sort((a, b) => (a.s.t ? a.p : 101) - (b.s.t ? b.p : 101)); // слабые темы сверху

      $app.append(
        el("h1", { text: t("stats") }),
        el("div", { class: "stats-strip" },
          stat(`${calcStreak()} ${t("days")}`, t("streak")),
          stat(total.t, t("answered")),
          stat(`${pct(total.c, total.t)}%`, t("accuracy"))
        ),
        el("h2", { text: t("weakTopics") }),
        el("div", { class: "rows" },
          ...topics.map(({ tp, s, p }) => el("div", { class: "row" },
            el("span", { text: t(`topic.${tp}`) }),
            el("div", { class: "track" }, el("i", { style: `width:${p}%` })),
            el("span", { class: "pct", text: s.t ? `${p}%` : "—" })
          ))
        ),
        el("h2", { text: t("history") }),
        store.history.length
          ? el("div", { class: "hist" },
              ...store.history.slice(0, 15).map((h) => el("div", { class: "hist-item" },
                el("span", { text: `${new Date(h.date).toLocaleDateString(store.lang === "ru" ? "ru-RU" : "en-US")} · ${t(`mode.${h.mode}`)} · ${t(`topic.${h.topic === "all" ? "all" : h.topic}`)}` }),
                el("span", { text: `${h.c}/${h.n}` })
              )))
          : el("p", { class: "muted", text: t("noData") }),
        el("div", { class: "btn-row" },
          el("button", { class: "btn", text: t("back"), onclick: showHome }),
          el("button", { class: "btn ghost", text: t("reset"), onclick: () => {
            if (confirm(t("confirmReset"))) { store = Object.assign(fresh(), { theme: store.theme, lang: store.lang }); save(); showStats(); }
          } })
        )
      );
    });
  }

  /* ---------- Старт ---------- */
  async function init() {
    applyTheme(); applyLang();
    try {
      const res = await fetch("questions.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(res.status);
      QUESTIONS = await res.json();
      showHome();
    } catch {
      view(() => {
        $app.append(el("div", { class: "error-box" },
          el("b", { text: t("loadError") }),
          el("p", { text: t("loadErrorHint") }),
          el("code", { text: "python -m http.server 8000" }),
          el("p", { class: "muted", text: "→ http://localhost:8000" })
        ));
      });
    }
  }
  init();
})();