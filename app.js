const STORAGE_KEY = "englishku-state-v1";

const DEFAULT_LESSONS = [
  {
    id: 1,
    title: "Salam dan Perkenalan",
    description: "Belajar cara menyapa dan memperkenalkan diri dalam bahasa Inggris.",
    category: "conversation",
    level: "beginner",
    duration: 15,
    vocabularies: [
      ["Hello", "Halo atau salam", "Hello, my name is Budi."],
      ["Goodbye", "Selamat tinggal", "Goodbye! See you tomorrow."],
      ["Nice to meet you", "Senang bertemu Anda", "Nice to meet you, Sarah."],
      ["My name is", "Nama saya", "My name is Rina."]
    ],
    grammar: [
      ["Subject + to be", "Digunakan untuk mendeskripsikan seseorang atau sesuatu.", "I am a student. She is a teacher."]
    ],
    conversation:
      "Alex: Hi! My name is Alex. Nice to meet you!\nBudi: Hi Alex! I'm Budi. Nice to meet you too!\nAlex: Where are you from, Budi?\nBudi: I'm from Jakarta. And you?"
  },
  {
    id: 2,
    title: "Angka dan Waktu",
    description: "Menguasai angka, jam, dan ekspresi waktu dalam bahasa Inggris.",
    category: "vocabulary",
    level: "beginner",
    duration: 20,
    vocabularies: [
      ["One, two, three", "Satu, dua, tiga", "I have three cats."],
      ["O'clock", "Pukul tepat", "It's three o'clock."],
      ["Half past", "Lewat setengah jam", "It's half past two."],
      ["Quarter to", "Kurang seperempat", "It's quarter to five."]
    ],
    grammar: [["What time is it?", "Frasa untuk menanyakan waktu.", "What time is it? It's 3 o'clock."]],
    conversation:
      "Sari: Excuse me, what time is it?\nTom: It's quarter past ten.\nSari: Oh! I'm late for school!\nTom: Don't worry, school starts at half past ten."
  },
  {
    id: 3,
    title: "Simple Present Tense",
    description: "Memahami dan menggunakan Simple Present Tense dengan benar.",
    category: "grammar",
    level: "intermediate",
    duration: 25,
    vocabularies: [
      ["Always", "Selalu", "She always wakes up early."],
      ["Usually", "Biasanya", "I usually eat breakfast."],
      ["Sometimes", "Kadang-kadang", "He sometimes plays football."],
      ["Never", "Tidak pernah", "They never arrive late."]
    ],
    grammar: [
      ["Subject + Verb (+s/es)", "Untuk he, she, dan it, tambahkan -s atau -es.", "He works every day."],
      ["Subject + do/does not + Verb", "Bentuk negatif Simple Present Tense.", "She doesn't speak French."]
    ],
    conversation:
      "Maya: What do you usually do on weekends?\nRiko: I usually go hiking or read books.\nMaya: I sometimes cook for my family."
  },
  {
    id: 4,
    title: "Kehidupan Sehari-hari",
    description: "Kosakata dan frasa untuk aktivitas sehari-hari.",
    category: "vocabulary",
    level: "beginner",
    duration: 20,
    vocabularies: [
      ["Wake up", "Bangun tidur", "I wake up at 6 AM every day."],
      ["Have breakfast", "Makan pagi", "We have breakfast together."],
      ["Go to work", "Pergi bekerja", "My father goes to work early."],
      ["Come home", "Pulang ke rumah", "She comes home at 6 PM."]
    ],
    grammar: [["Verbs of routine", "Kata kerja untuk aktivitas rutin.", "I eat, sleep, work, study, and play."]],
    conversation:
      "Dino: What time do you wake up?\nLina: I wake up at 5:30 and have breakfast at 6.\nDino: That's early!\nLina: I need to commute to work."
  },
  {
    id: 5,
    title: "Di Restoran",
    description: "Belajar memesan makanan dan berbicara di restoran.",
    category: "conversation",
    level: "intermediate",
    duration: 25,
    vocabularies: [
      ["Menu", "Daftar menu", "Can I see the menu, please?"],
      ["Order", "Memesan", "I'd like to order a coffee."],
      ["Bill", "Tagihan", "Can I have the bill, please?"],
      ["Recommend", "Merekomendasikan", "What do you recommend?"]
    ],
    grammar: [["I'd like", "Cara sopan untuk memesan atau meminta sesuatu.", "I'd like a glass of water."]],
    conversation:
      "Waiter: Good evening! Are you ready to order?\nCustomer: Yes, I'd like the grilled chicken, please.\nWaiter: Any drinks?\nCustomer: Could I have orange juice?"
  },
  {
    id: 6,
    title: "Simple Past Tense",
    description: "Menggunakan Simple Past Tense untuk menceritakan kejadian lampau.",
    category: "grammar",
    level: "advanced",
    duration: 30,
    vocabularies: [
      ["Yesterday", "Kemarin", "I went to the market yesterday."],
      ["Last week", "Minggu lalu", "She visited her parents last week."],
      ["Ago", "Yang lalu", "He moved here two years ago."],
      ["When", "Ketika", "When I was young, I played football."]
    ],
    grammar: [
      ["Subject + Verb 2", "Kata kerja berubah ke bentuk lampau.", "She ate lunch."],
      ["Subject + did not + Verb 1", "Bentuk negatif Simple Past Tense.", "He didn't come."]
    ],
    conversation:
      "Andi: Did you enjoy the concert last night?\nSiti: Yes! It was amazing.\nAndi: I wanted to go but I was sick.\nSiti: Maybe next time!"
  }
];

const QUIZZES = {
  1: [
    ["Bagaimana cara menyapa seseorang pertama kali?", ["How are you?", "Nice to meet you!", "See you later!", "Thank you!"], 1],
    ["Apa arti dari 'My name is'?", ["Nama Anda", "Nama saya", "Dia bernama", "Kami bernama"], 1],
    ["Bagaimana cara berpamitan?", ["Hello!", "Good morning!", "Goodbye!", "Please!"], 2]
  ],
  2: [
    ["Bagaimana mengatakan jam 3 tepat?", ["Three past", "It's three o'clock", "Half three", "Quarter three"], 1],
    ["Apa arti 'half past two'?", ["Jam 2 tepat", "Jam 2 kurang 30", "Jam 2 lewat 30 menit", "Jam 2 kurang 15"], 2],
    ["Bagaimana cara menanyakan waktu?", ["What day is it?", "What time is it?", "What date is it?", "What month is it?"], 1]
  ],
  3: [
    ["Mana bentuk yang benar untuk orang ketiga tunggal?", ["He work every day", "He works every day", "He working every day", "He worked every day"], 1],
    ["Mana bentuk negatif yang benar?", ["She not drink coffee", "She don't drink coffee", "She doesn't drink coffee", "She didn't drink coffee"], 2],
    ["Kata apa yang biasanya digunakan dengan Simple Present Tense?", ["Yesterday", "Tomorrow", "Always", "Last week"], 2]
  ],
  4: [
    ["Apa arti 'wake up'?", ["Tidur", "Bangun tidur", "Pergi tidur", "Bermimpi"], 1],
    ["Kapan seseorang biasanya 'have breakfast'?", ["Siang hari", "Malam hari", "Pagi hari", "Tengah malam"], 2],
    ["Apa arti 'come home'?", ["Pergi ke kantor", "Pergi belanja", "Pulang ke rumah", "Pergi sekolah"], 2]
  ],
  5: [
    ["Bagaimana cara memesan makanan dengan sopan?", ["Give me food!", "I want food!", "I'd like the pasta, please.", "Food now!"], 2],
    ["Apa arti 'bill' dalam konteks restoran?", ["Makanan", "Minuman", "Menu", "Tagihan"], 3],
    ["Bagaimana meminta rekomendasi kepada pelayan?", ["What do you recommend?", "Cook for me!", "What's cheap?", "Food please!"], 0]
  ],
  6: [
    ["Mana bentuk past tense yang benar?", ["I go to school yesterday", "I went to school yesterday", "I goes to school yesterday", "I going to school yesterday"], 1],
    ["Bagaimana bentuk negatif past tense?", ["She not came", "She didn't came", "She didn't come", "She don't come"], 2],
    ["Kata apa yang menunjukkan waktu lampau?", ["Tomorrow", "Now", "Yesterday", "Soon"], 2]
  ]
};

const CATEGORY = {
  vocabulary: ["Kosakata", "blue"],
  grammar: ["Tata Bahasa", "violet"],
  conversation: ["Percakapan", "coral"]
};

const LEVEL = {
  beginner: ["Pemula", "teal"],
  intermediate: ["Menengah", "amber"],
  advanced: ["Lanjutan", "red"]
};

const state = loadState();

function loadState() {
  const fallback = {
    user: null,
    lessons: DEFAULT_LESSONS,
    progress: { 2: { status: "completed", score: 90 }, 4: { status: "completed", score: 75 } },
    settings: { reminderTime: "08:00" },
    route: { name: "dashboard", lessonId: null },
    quiz: null,
    filters: { query: "", category: "all", level: "all" },
    flash: null,
    menuOpen: false
  };

  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return parsed ? { ...fallback, ...parsed, route: fallback.route, quiz: null, flash: null, menuOpen: false } : fallback;
  } catch {
    return fallback;
  }
}

function persist() {
  const { user, lessons, progress, settings, filters } = state;
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, lessons, progress, settings, filters }));
}

function setState(patch) {
  Object.assign(state, patch);
  persist();
  render();
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function badge(config) {
  return `<span class="badge ${config[1]}">${config[0]}</span>`;
}

function icon(label) {
  return `<span aria-hidden="true">${label}</span>`;
}

function route(name, lessonId = null) {
  state.route = { name, lessonId };
  state.quiz = null;
  state.menuOpen = false;
  render();
}

function progressStats() {
  const values = Object.values(state.progress);
  const completed = values.filter((item) => item.status === "completed");
  const scores = completed.map((item) => item.score).filter(Boolean);
  const average = scores.length ? Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length) : 0;
  const minutes = completed.reduce((sum, item) => {
    const lesson = state.lessons.find((entry) => String(entry.id) === String(item.lessonId));
    return sum + (lesson?.duration || 0);
  }, 0);

  return {
    completed: completed.length,
    remaining: Math.max(state.lessons.length - completed.length, 0),
    average,
    percent: state.lessons.length ? Math.round((completed.length / state.lessons.length) * 100) : 0,
    minutes
  };
}

function categoryOptions(selected = "") {
  return Object.entries(CATEGORY)
    .map(([value, [label]]) => `<option value="${value}" ${selected === value ? "selected" : ""}>${label}</option>`)
    .join("");
}

function levelOptions(selected = "") {
  return Object.entries(LEVEL)
    .map(([value, [label]]) => `<option value="${value}" ${selected === value ? "selected" : ""}>${label}</option>`)
    .join("");
}

function authPage() {
  const isRegister = state.authMode === "register";
  return `
    <main class="auth-page">
      <section class="auth-wrap">
        <div class="auth-header">
          <div class="brand-mark">EK</div>
          <h1>EnglishKu</h1>
          <p class="muted">Belajar bahasa Inggris dengan materi singkat, kuis, dan progress yang jelas.</p>
        </div>
        <div class="auth-card">
          <div class="tabs" role="tablist">
            <button class="tab-button ${!isRegister ? "active" : ""}" data-auth-mode="login">Masuk</button>
            <button class="tab-button ${isRegister ? "active" : ""}" data-auth-mode="register">Daftar</button>
          </div>
          ${state.flash ? `<div class="alert error">${escapeHtml(state.flash)}</div>` : ""}
          <form class="form-stack" id="auth-form">
            ${
              isRegister
                ? `<div class="field">
                    <label for="name">Nama Lengkap</label>
                    <input id="name" name="name" autocomplete="name" placeholder="Nama Anda" />
                  </div>`
                : ""
            }
            <div class="field">
              <label for="email">Email</label>
              <input id="email" name="email" type="email" autocomplete="email" placeholder="email@contoh.com" required />
            </div>
            <div class="field">
              <label for="password">Password</label>
              <input id="password" name="password" type="password" autocomplete="${isRegister ? "new-password" : "current-password"}" placeholder="Minimal 6 karakter" required />
            </div>
            ${
              isRegister
                ? `<div class="field">
                    <label for="role">Role</label>
                    <select id="role" name="role">
                      <option value="student">Siswa</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>`
                : ""
            }
            <button class="primary-button" type="submit">${isRegister ? "Buat Akun" : "Masuk"}</button>
          </form>
        </div>
      </section>
    </main>
  `;
}

function shell(content) {
  const nav = [
    ["dashboard", "Beranda", "H"],
    ["catalog", "Materi", "M"],
    ["progress", "Progress", "P"],
    ["settings", "Pengaturan", "S"]
  ];

  if (state.user?.role === "admin") nav.push(["admin", "Admin", "A"]);

  return `
    <div class="mobile-topbar">
      <button class="ghost-button" data-menu-toggle>${state.menuOpen ? "Tutup" : "Menu"}</button>
      <strong>EnglishKu</strong>
    </div>
    <div class="app-shell">
      <aside class="sidebar ${state.menuOpen ? "open" : ""}">
        <div class="brand">
          <div class="brand-mark">EK</div>
          <div>
            <div class="brand-title">EnglishKu</div>
            <div class="brand-subtitle">Belajar Bahasa Inggris</div>
          </div>
        </div>
        <nav class="nav" aria-label="Navigasi utama">
          ${nav
            .map(
              ([id, label, mark]) => `
                <button class="nav-button ${state.route.name === id ? "active" : ""}" data-route="${id}">
                  <span class="icon-box" style="width:26px;height:26px">${mark}</span>
                  <span>${label}</span>
                </button>`
            )
            .join("")}
        </nav>
        <div class="sidebar-footer">
          <div class="user-card">
            <div class="avatar">${escapeHtml(state.user.name.charAt(0).toUpperCase())}</div>
            <div>
              <strong>${escapeHtml(state.user.name)}</strong>
              <div class="meta">${state.user.role === "admin" ? "Admin" : "Siswa"}</div>
            </div>
          </div>
          <button class="ghost-button" data-logout style="width:100%">Keluar</button>
        </div>
      </aside>
      <main class="main">
        ${content}
      </main>
    </div>
  `;
}

function dashboardPage() {
  const stats = progressStats();
  const nextLesson =
    state.lessons.find((lesson) => state.progress[lesson.id]?.status !== "completed") || state.lessons[0];

  return `
    <section class="page">
      <div class="hero-band">
        <div class="hero-copy">
          <p class="muted">Halo, ${escapeHtml(state.user.name)}</p>
          <h1>Bangun kebiasaan belajar Inggris yang terasa ringan.</h1>
          <p class="muted">Lanjutkan materi berikutnya, selesaikan kuis, dan pantau capaian harian dalam satu tempat.</p>
          <div class="actions">
            <button class="primary-button" data-open-lesson="${nextLesson.id}">Lanjut Belajar</button>
            <button class="ghost-button" data-route="catalog">Lihat Semua Materi</button>
          </div>
        </div>
        <div class="panel">
          <h2>Progress Belajar</h2>
          <div class="stat-value">${stats.percent}%</div>
          <p class="muted">${stats.completed} dari ${state.lessons.length} materi selesai</p>
          <div class="progress-track"><div class="progress-fill" style="width:${stats.percent}%"></div></div>
        </div>
      </div>
      <div class="grid stats-grid">
        ${statCard("Selesai", stats.completed, "var(--teal-100)", "var(--teal-700)")}
        ${statCard("Tersisa", stats.remaining, "var(--amber-100)", "var(--amber-700)")}
        ${statCard("Rata-rata Skor", stats.average ? `${stats.average}%` : "-", "var(--blue-100)", "var(--blue-500)")}
        ${statCard("Pengingat", state.settings.reminderTime, "var(--violet-100)", "var(--violet-500)")}
      </div>
      <div class="page-header" style="margin-top:28px">
        <div>
          <h2>Rekomendasi Materi</h2>
          <p class="muted">Materi yang cocok untuk dilanjutkan hari ini.</p>
        </div>
      </div>
      <div class="grid lesson-grid">
        ${state.lessons.slice(0, 3).map(lessonCard).join("")}
      </div>
    </section>
  `;
}

function statCard(label, value, bg, color) {
  return `
    <article class="card stat-card">
      <div class="icon-box" style="background:${bg};color:${color}">${label.charAt(0)}</div>
      <div class="stat-value">${escapeHtml(value)}</div>
      <div class="meta">${label}</div>
    </article>
  `;
}

function lessonCard(lesson) {
  const current = state.progress[lesson.id];
  return `
    <button class="card lesson-card" data-open-lesson="${lesson.id}">
      <div class="badge-row" style="justify-content:space-between;margin-bottom:14px">
        ${badge(CATEGORY[lesson.category])}
        ${current?.status === "completed" ? badge(["Selesai", "teal"]) : ""}
      </div>
      <h3>${escapeHtml(lesson.title)}</h3>
      <p class="muted">${escapeHtml(lesson.description)}</p>
      <div class="badge-row" style="justify-content:space-between">
        ${badge(LEVEL[lesson.level])}
        <span class="meta">${lesson.duration} menit</span>
      </div>
      ${
        current?.score
          ? `<div style="margin-top:14px"><div class="progress-track"><div class="progress-fill" style="width:${current.score}%"></div></div><div class="meta" style="margin-top:6px">Skor ${current.score}%</div></div>`
          : ""
      }
    </button>
  `;
}

function catalogPage() {
  const { query, category, level } = state.filters;
  const filtered = state.lessons.filter((lesson) => {
    const text = `${lesson.title} ${lesson.description}`.toLowerCase();
    return (
      text.includes(query.toLowerCase()) &&
      (category === "all" || lesson.category === category) &&
      (level === "all" || lesson.level === level)
    );
  });

  return `
    <section class="page">
      <div class="page-header">
        <div>
          <h1>Katalog Materi</h1>
          <p class="muted">Pilih materi berdasarkan level, kategori, atau kata kunci.</p>
        </div>
        <div class="filter-row">
          <input class="search-input" data-filter="query" value="${escapeHtml(query)}" placeholder="Cari materi" />
          <select data-filter="category">
            <option value="all">Semua kategori</option>
            ${categoryOptions(category)}
          </select>
          <select data-filter="level">
            <option value="all">Semua level</option>
            ${levelOptions(level)}
          </select>
        </div>
      </div>
      ${
        filtered.length
          ? `<div class="grid lesson-grid">${filtered.map(lessonCard).join("")}</div>`
          : `<div class="empty-state">Tidak ada materi yang cocok dengan filter saat ini.</div>`
      }
    </section>
  `;
}

function lessonPage() {
  const lesson = state.lessons.find((entry) => String(entry.id) === String(state.route.lessonId));
  if (!lesson) return catalogPage();

  return `
    <section class="page">
      <div class="page-header">
        <div>
          <button class="ghost-button" data-route="catalog">Kembali</button>
          <h1 style="margin-top:16px">${escapeHtml(lesson.title)}</h1>
          <p class="muted">${escapeHtml(lesson.description)}</p>
          <div class="badge-row">${badge(CATEGORY[lesson.category])}${badge(LEVEL[lesson.level])}<span class="meta">${lesson.duration} menit</span></div>
        </div>
        <div class="actions">
          <button class="primary-button" data-start-quiz="${lesson.id}">Mulai Kuis</button>
        </div>
      </div>
      <div class="grid two-column">
        <div>
          <section class="panel lesson-section">
            <h2>Kosakata</h2>
            <div class="grid definition-grid">
              ${lesson.vocabularies
                .map(
                  ([word, definition, example]) => `
                    <article class="card">
                      <h3>${escapeHtml(word)}</h3>
                      <p>${escapeHtml(definition)}</p>
                      <p class="muted">${escapeHtml(example)}</p>
                    </article>`
                )
                .join("")}
            </div>
          </section>
          <section class="panel lesson-section">
            <h2>Tata Bahasa</h2>
            <div class="list">
              ${lesson.grammar
                .map(
                  ([rule, explanation, example]) => `
                    <article class="list-item">
                      <div>
                        <h3>${escapeHtml(rule)}</h3>
                        <p class="muted">${escapeHtml(explanation)}</p>
                        <strong>${escapeHtml(example)}</strong>
                      </div>
                    </article>`
                )
                .join("")}
            </div>
          </section>
        </div>
        <aside class="panel">
          <h2>Percakapan</h2>
          <div class="quote">${escapeHtml(lesson.conversation)}</div>
          <div style="margin-top:18px">
            <button class="primary-button" data-mark-started="${lesson.id}" style="width:100%">Tandai Dipelajari</button>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function quizPage() {
  const lesson = state.lessons.find((entry) => String(entry.id) === String(state.route.lessonId));
  const questions = QUIZZES[lesson?.id] || [];
  if (!lesson || !questions.length) return lessonPage();

  if (!state.quiz) state.quiz = { index: 0, answers: [], selected: null, submitted: false };

  const current = questions[state.quiz.index];
  const [question, options, correct] = current;
  const progress = Math.round(((state.quiz.index + 1) / questions.length) * 100);

  return `
    <section class="page quiz-wrap">
      <div class="page-header">
        <button class="ghost-button" data-open-lesson="${lesson.id}">Kembali</button>
        <span class="meta">Soal ${state.quiz.index + 1} dari ${questions.length}</span>
      </div>
      <div class="progress-track" style="margin-bottom:18px"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="panel">
        <div class="badge-row" style="justify-content:space-between;margin-bottom:16px">
          ${badge(CATEGORY[lesson.category])}
          ${badge(LEVEL[lesson.level])}
        </div>
        <h1>${escapeHtml(question)}</h1>
        <div class="grid">
          ${options
            .map((option, index) => {
              let className = "choice-button";
              if (state.quiz.selected === index) className += " selected";
              if (state.quiz.submitted && index === correct) className += " correct";
              if (state.quiz.submitted && state.quiz.selected === index && index !== correct) className += " wrong";
              return `<button class="${className}" data-choice="${index}" ${state.quiz.submitted ? "disabled" : ""}>
                <span class="option-key">${String.fromCharCode(65 + index)}</span>
                <span>${escapeHtml(option)}</span>
              </button>`;
            })
            .join("")}
        </div>
        <div class="actions" style="justify-content:flex-end;margin-top:22px">
          <button class="primary-button" data-submit-quiz ${state.quiz.selected === null ? "disabled" : ""}>
            ${state.quiz.submitted ? "Lanjut" : "Jawab"}
          </button>
        </div>
      </div>
    </section>
  `;
}

function progressPage() {
  const stats = progressStats();

  return `
    <section class="page">
      <div class="page-header">
        <div>
          <h1>Kemajuan Belajar</h1>
          <p class="muted">Pantau capaian materi dan skor kuis kamu.</p>
        </div>
      </div>
      ${state.flash ? `<div class="alert success" style="margin-bottom:16px">${escapeHtml(state.flash)}</div>` : ""}
      <div class="grid stats-grid">
        ${statCard("Selesai", stats.completed, "var(--teal-100)", "var(--teal-700)")}
        ${statCard("Tersisa", stats.remaining, "var(--amber-100)", "var(--amber-700)")}
        ${statCard("Rata-rata", stats.average ? `${stats.average}%` : "-", "var(--blue-100)", "var(--blue-500)")}
        ${statCard("Total Materi", state.lessons.length, "var(--violet-100)", "var(--violet-500)")}
      </div>
      <div class="panel" style="margin-top:22px">
        <h2>Detail per Materi</h2>
        <div class="list">
          ${state.lessons
            .map((lesson) => {
              const current = state.progress[lesson.id];
              return `
                <article class="list-item">
                  <div>
                    <h3>${escapeHtml(lesson.title)}</h3>
                    <div class="badge-row">
                      ${badge(CATEGORY[lesson.category])}
                      ${current?.status === "completed" ? badge(["Selesai", "teal"]) : badge(["Belum selesai", "amber"])}
                      ${current?.score ? `<span class="meta">Skor ${current.score}%</span>` : ""}
                    </div>
                  </div>
                  <button class="ghost-button" data-open-lesson="${lesson.id}">Buka</button>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function settingsPage() {
  return `
    <section class="page">
      <div class="page-header">
        <div>
          <h1>Pengaturan</h1>
          <p class="muted">Kelola profil lokal dan pengingat belajar.</p>
        </div>
      </div>
      ${state.flash ? `<div class="alert success" style="margin-bottom:16px">${escapeHtml(state.flash)}</div>` : ""}
      <div class="grid two-column">
        <section class="panel">
          <h2>Profil</h2>
          <div class="form-stack">
            <div class="field"><label>Nama</label><input value="${escapeHtml(state.user.name)}" disabled /></div>
            <div class="field"><label>Email</label><input value="${escapeHtml(state.user.email)}" disabled /></div>
            <div class="field"><label>Role</label><input value="${state.user.role === "admin" ? "Admin" : "Siswa"}" disabled /></div>
          </div>
        </section>
        <section class="panel">
          <h2>Pengingat Harian</h2>
          <p class="muted">Waktu ini disimpan di browser dan bisa dipakai untuk kebiasaan belajar harian.</p>
          <form id="settings-form" class="form-stack">
            <div class="field">
              <label for="reminderTime">Waktu Pengingat</label>
              <input id="reminderTime" name="reminderTime" type="time" value="${escapeHtml(state.settings.reminderTime)}" />
            </div>
            <button class="primary-button" type="submit">Simpan Pengaturan</button>
          </form>
        </section>
      </div>
    </section>
  `;
}

function adminPage() {
  return `
    <section class="page">
      <div class="page-header">
        <div>
          <h1>Panel Admin</h1>
          <p class="muted">Tambah, edit, dan hapus materi pembelajaran lokal.</p>
        </div>
      </div>
      ${state.flash ? `<div class="alert success" style="margin-bottom:16px">${escapeHtml(state.flash)}</div>` : ""}
      <div class="grid two-column">
        <section class="panel">
          <h2>Form Materi</h2>
          <form id="lesson-form" class="form-stack">
            <input type="hidden" name="id" />
            <div class="field"><label>Judul</label><input name="title" required placeholder="Contoh: Asking for Directions" /></div>
            <div class="field"><label>Deskripsi</label><textarea name="description" required placeholder="Ringkasan singkat materi"></textarea></div>
            <div class="grid definition-grid">
              <div class="field"><label>Kategori</label><select name="category">${categoryOptions()}</select></div>
              <div class="field"><label>Level</label><select name="level">${levelOptions()}</select></div>
            </div>
            <div class="field"><label>Durasi Menit</label><input name="duration" type="number" min="5" value="20" required /></div>
            <button class="primary-button" type="submit">Simpan Materi</button>
          </form>
        </section>
        <section class="panel">
          <h2>${state.lessons.length} Materi Terdaftar</h2>
          <div class="list">
            ${state.lessons
              .map(
                (lesson) => `
                  <article class="list-item">
                    <div>
                      <h3>${escapeHtml(lesson.title)}</h3>
                      <div class="badge-row">${badge(CATEGORY[lesson.category])}${badge(LEVEL[lesson.level])}</div>
                    </div>
                    <div class="actions">
                      <button class="ghost-button" data-edit-lesson="${lesson.id}">Edit</button>
                      <button class="danger-button" data-delete-lesson="${lesson.id}">Hapus</button>
                    </div>
                  </article>
                `
              )
              .join("")}
          </div>
        </section>
      </div>
    </section>
  `;
}

function render() {
  const root = document.querySelector("#app");
  if (!state.user) {
    root.innerHTML = authPage();
    bindEvents();
    return;
  }

  const pages = {
    dashboard: dashboardPage,
    catalog: catalogPage,
    lesson: lessonPage,
    quiz: quizPage,
    progress: progressPage,
    settings: settingsPage,
    admin: adminPage
  };

  root.innerHTML = shell((pages[state.route.name] || dashboardPage)());
  bindEvents();
}

function bindEvents() {
  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.authMode = button.dataset.authMode;
      state.flash = null;
      render();
    });
  });

  document.querySelector("#auth-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const isRegister = state.authMode === "register";
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const name = String(data.get("name") || "").trim();
    const role = String(data.get("role") || "student");

    if (!email || !password || password.length < 6) {
      state.flash = "Email wajib diisi dan password minimal 6 karakter.";
      render();
      return;
    }

    if (isRegister && !name) {
      state.flash = "Nama lengkap wajib diisi.";
      render();
      return;
    }

    setState({
      user: { name: name || email.split("@")[0] || "Pengguna", email, role: isRegister ? role : "student" },
      route: { name: "dashboard", lessonId: null },
      flash: null
    });
  });

  document.querySelectorAll("[data-route]").forEach((button) => {
    button.addEventListener("click", () => route(button.dataset.route));
  });

  document.querySelector("[data-menu-toggle]")?.addEventListener("click", () => setState({ menuOpen: !state.menuOpen }));
  document.querySelector("[data-logout]")?.addEventListener("click", () => setState({ user: null, route: { name: "dashboard", lessonId: null } }));

  document.querySelectorAll("[data-open-lesson]").forEach((button) => {
    button.addEventListener("click", () => route("lesson", button.dataset.openLesson));
  });

  document.querySelectorAll("[data-mark-started]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.markStarted;
      state.progress[id] = state.progress[id] || { status: "started", score: 0, lessonId: Number(id) };
      setState({ progress: state.progress, flash: "Materi ditandai sedang dipelajari." });
    });
  });

  document.querySelectorAll("[data-start-quiz]").forEach((button) => {
    button.addEventListener("click", () => {
      state.quiz = { index: 0, answers: [], selected: null, submitted: false };
      route("quiz", button.dataset.startQuiz);
    });
  });

  document.querySelectorAll("[data-filter]").forEach((input) => {
    input.addEventListener("input", () => {
      state.filters[input.dataset.filter] = input.value;
      setState({ filters: state.filters });
    });
    input.addEventListener("change", () => {
      state.filters[input.dataset.filter] = input.value;
      setState({ filters: state.filters });
    });
  });

  document.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!state.quiz.submitted) {
        state.quiz.selected = Number(button.dataset.choice);
        render();
      }
    });
  });

  document.querySelector("[data-submit-quiz]")?.addEventListener("click", submitQuiz);
  document.querySelector("#settings-form")?.addEventListener("submit", saveSettings);
  document.querySelector("#lesson-form")?.addEventListener("submit", saveLesson);

  document.querySelectorAll("[data-edit-lesson]").forEach((button) => {
    button.addEventListener("click", () => fillLessonForm(button.dataset.editLesson));
  });

  document.querySelectorAll("[data-delete-lesson]").forEach((button) => {
    button.addEventListener("click", () => deleteLesson(button.dataset.deleteLesson));
  });
}

function submitQuiz() {
  const lessonId = state.route.lessonId;
  const questions = QUIZZES[lessonId] || [];
  const current = questions[state.quiz.index];
  if (!current) return;

  if (!state.quiz.submitted) {
    state.quiz.answers[state.quiz.index] = state.quiz.selected;
    state.quiz.submitted = true;
    render();
    return;
  }

  if (state.quiz.index < questions.length - 1) {
    state.quiz.index += 1;
    state.quiz.selected = null;
    state.quiz.submitted = false;
    render();
    return;
  }

  const correct = questions.filter((question, index) => question[2] === state.quiz.answers[index]).length;
  const score = Math.round((correct / questions.length) * 100);
  state.progress[lessonId] = { status: "completed", score, lessonId: Number(lessonId), completedAt: new Date().toISOString() };
  state.quiz = null;
  setState({
    progress: state.progress,
    route: { name: "progress", lessonId: null },
    flash: `Kuis selesai. Skor kamu ${score}%.`
  });
}

function saveSettings(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  state.settings.reminderTime = String(data.get("reminderTime") || "08:00");
  setState({ settings: state.settings, flash: "Pengaturan berhasil disimpan." });
}

function saveLesson(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const id = data.get("id") ? Number(data.get("id")) : Date.now();
  const existing = state.lessons.find((lesson) => Number(lesson.id) === id);
  const lesson = {
    id,
    title: String(data.get("title") || "").trim(),
    description: String(data.get("description") || "").trim(),
    category: String(data.get("category") || "vocabulary"),
    level: String(data.get("level") || "beginner"),
    duration: Number(data.get("duration") || 20),
    vocabularies: existing?.vocabularies?.length ? existing.vocabularies : [["Practice", "Latihan", "Practice makes progress."]],
    grammar: existing?.grammar?.length ? existing.grammar : [["Pattern", "Gunakan pola dasar sesuai konteks.", "I practice English every day."]],
    conversation: existing?.conversation || "Student: I want to practice English.\nTeacher: Great. Let's start with simple sentences."
  };

  if (!lesson.title || !lesson.description) return;

  const next = state.lessons.some((entry) => Number(entry.id) === id)
    ? state.lessons.map((entry) => (Number(entry.id) === id ? lesson : entry))
    : [...state.lessons, lesson];

  event.currentTarget.reset();
  event.currentTarget.elements.id.value = "";
  setState({ lessons: next, flash: "Materi berhasil disimpan." });
}

function fillLessonForm(id) {
  const lesson = state.lessons.find((entry) => String(entry.id) === String(id));
  const form = document.querySelector("#lesson-form");
  if (!lesson || !form) return;

  form.elements.id.value = lesson.id;
  form.elements.title.value = lesson.title;
  form.elements.description.value = lesson.description;
  form.elements.category.value = lesson.category;
  form.elements.level.value = lesson.level;
  form.elements.duration.value = lesson.duration;
  form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteLesson(id) {
  const nextLessons = state.lessons.filter((lesson) => String(lesson.id) !== String(id));
  delete state.progress[id];
  setState({ lessons: nextLessons, progress: state.progress, flash: "Materi berhasil dihapus." });
}

render();
