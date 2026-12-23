/* =========================================================
   HTML LAB — Main Application Controller
   Navigation, Progress Store, Playground, Mastery Arena, Cheatsheet
   ========================================================= */

(function () {
  const LESSONS = [...(window.HTML_LESSONS_PART1 || []), ...(window.HTML_LESSONS_PART2 || [])];
  const STORAGE_KEY = "html_lab_progress_v1";
  const THEME_KEY = "html_lab_theme_v1";
  try { localStorage.setItem("lab_1226_last_module_v1", "html-co-ban"); } catch {}

  // -------------------------------------------------------
  // Progress Store (localStorage)
  // -------------------------------------------------------
  const progressStore = {
    data: {},
    load() {
      try {
        this.data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      } catch {
        this.data = {};
      }
    },
    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch {}
    },
    getLesson(id) {
      const rec = this.data[id] || {};
      const partsDone = ["quiz", "blank", "code", "puzzle"].filter(k => rec[k]).length;
      return {
        quiz: !!rec.quiz,
        blank: !!rec.blank,
        code: !!rec.code,
        puzzle: !!rec.puzzle,
        partsDone,
        completed: partsDone >= 2 || !!rec.manualDone
      };
    },
    markPart(id, part) {
      if (!this.data[id]) this.data[id] = {};
      this.data[id][part] = true;
      this.save();
    },
    toggleManualDone(id) {
      if (!this.data[id]) this.data[id] = {};
      this.data[id].manualDone = !this.data[id].manualDone;
      this.save();
    },
    getOverall() {
      let completedLessons = 0;
      let totalParts = LESSONS.length * 4;
      let doneParts = 0;
      LESSONS.forEach(l => {
        const p = this.getLesson(l.id);
        if (p.completed) completedLessons++;
        doneParts += p.partsDone;
      });
      const pct = Math.round((completedLessons / LESSONS.length) * 100);
      return { completedLessons, totalLessons: LESSONS.length, doneParts, totalParts, pct };
    },
    resetAll() {
      this.data = {};
      this.save();
    }
  };

  progressStore.load();

  // -------------------------------------------------------
  // DOM References & Toast
  // -------------------------------------------------------
  const sidebar = document.getElementById("sidebar");
  const sidebarBackdrop = document.getElementById("sidebar-backdrop");
  const sidebarNav = document.getElementById("sidebar-nav");
  const mainContent = document.getElementById("main-content");
  const breadcrumb = document.getElementById("topbar-breadcrumb");
  const navPlaygroundBtn = document.getElementById("nav-playground-btn");
  const navArenaBtn = document.getElementById("nav-arena-btn");
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const cheatsheetModal = document.getElementById("cheatsheet-modal");
  const cheatsheetBody = document.getElementById("cheatsheet-body");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3200);
  }
  window.HTML_APP_TOAST = showToast;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Safely escape plain text AND style any literal <tag> mentions as crisp <code> pills
  function renderSafeText(str) {
    return esc(str).replace(/&lt;(\/?[a-zA-Z0-9!-]+(?:\s[^&]{0,40})?)&gt;/g, "<code>&lt;$1&gt;</code>");
  }

  // -------------------------------------------------------
  // Theme Management
  // -------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeToggleBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch { return "light"; }
  })();
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // Mobile sidebar drawer
  function openSidebar() {
    sidebar.classList.add("open");
    sidebarBackdrop.classList.add("open");
  }
  function closeSidebar() {
    sidebar.classList.remove("open");
    sidebarBackdrop.classList.remove("open");
  }
  document.getElementById("sidebar-open-btn").addEventListener("click", openSidebar);
  document.getElementById("sidebar-close-btn").addEventListener("click", closeSidebar);
  sidebarBackdrop.addEventListener("click", closeSidebar);

  // -------------------------------------------------------
  // Current View State
  // -------------------------------------------------------
  let currentView = { type: "home", lessonId: null };

  function updateProgressUI() {
    const ov = progressStore.getOverall();
    document.getElementById("overall-progress-pct").textContent = `${ov.pct}%`;
    document.getElementById("overall-progress-fill").style.width = `${ov.pct}%`;
    document.getElementById("overall-progress-detail").textContent =
      `${ov.completedLessons} / ${ov.totalLessons} bài hoàn thành • ${ov.doneParts}/${ov.totalParts} thử thách`;
  }

  function renderSidebar() {
    const phases = [];
    LESSONS.forEach(l => {
      let group = phases.find(p => p.name === l.phase);
      if (!group) {
        group = { name: l.phase, items: [] };
        phases.push(group);
      }
      group.items.push(l);
    });

    sidebarNav.innerHTML = phases.map(phase => `
      <div class="nav-phase">
        <div class="nav-phase-title">${esc(phase.name)}</div>
        ${phase.items.map(l => {
          const p = progressStore.getLesson(l.id);
          const isActive = currentView.type === "lesson" && currentView.lessonId === l.id;
          return `
            <button class="nav-item ${isActive ? "active" : ""} ${p.completed ? "done" : ""}" data-open-lesson="${l.id}" type="button">
              <span class="nav-num">${p.completed ? "✓" : l.id}</span>
              <span class="nav-label">${esc(l.shortTitle)}</span>
              <span class="nav-badge" title="Số chế độ thực hành đã hoàn thành (Trắc nghiệm • Điền mã • Gõ Code • Săn lỗi)">${p.partsDone}/4 mục</span>
            </button>
          `;
        }).join("")}
      </div>
    `).join("");

    sidebarNav.querySelectorAll("[data-open-lesson]").forEach(btn => {
      btn.addEventListener("click", () => {
        navigateToLesson(Number(btn.getAttribute("data-open-lesson")));
        closeSidebar();
      });
    });

    navPlaygroundBtn.classList.toggle("active", currentView.type === "playground");
    navArenaBtn.classList.toggle("active", currentView.type === "arena");
    updateProgressUI();
  }

  // -------------------------------------------------------
  // VIEW 1: HOME / ROADMAP
  // -------------------------------------------------------
  function navigateToHome() {
    currentView = { type: "home", lessonId: null };
    breadcrumb.textContent = "Tin học 12 › Lập trình Web › HTML Cơ bản";
    renderSidebar();

    const ov = progressStore.getOverall();
    const nextLesson = LESSONS.find(l => !progressStore.getLesson(l.id).completed) || LESSONS[0];

    mainContent.innerHTML = `
      <section class="hero-card">
        <div class="hero-eyebrow">🚀 Giai đoạn 1: Nhập môn &amp; Làm chủ HTML5 từ con số 0</div>
        <h1>Học Lập Trình Web Từ Bản Chất — Trực Quan, Khoa Học &amp; Không Học Vẹt</h1>
        <p>Được thiết kế dành riêng cho người chưa từng viết dòng code nào. Mỗi bài học đi từ <strong>tư duy đời thường</strong> → <strong>phòng thí nghiệm tương tác trực tiếp</strong> → <strong>4 chế độ thực hành có chấm bài tự động</strong>.</p>
        <div class="hero-actions">
          <button id="hero-start-btn" class="btn hero-btn-primary" type="button">
            ${ov.completedLessons > 0 ? `▶ Tiếp tục Bài ${nextLesson.id}: ${esc(nextLesson.shortTitle)}` : "▶ Bắt đầu ngay từ Bài 1"}
          </button>
          <button id="hero-playground-btn" class="btn hero-btn-outline" type="button">⚡ Mở Phòng Thực Hành Tự Do</button>
          <button id="hero-arena-btn" class="btn hero-btn-outline" type="button">🏆 Thi thử Đấu Trường Tổng Ôn</button>
        </div>
      </section>

      <section class="pillars-grid">
        <div class="pillar-card">
          <div class="pillar-icon">🧠</div>
          <h3>Hiểu Bản Chất, Không Học Vẹt</h3>
          <p>Mọi thẻ HTML đều có phép ẩn dụ đời thường và giải thích "tại sao sinh ra", giúp bạn tự suy luận được thay vì cố nhớ máy móc.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">🔬</div>
          <h3>10 Phòng Thí Nghiệm Trực Quan</h3>
          <p>Bấm trực tiếp vào bảng <code>colspan/rowspan</code>, mô phỏng đường dẫn nhiều cấp thư mục, hay thử tắt <code>UTF-8</code> để thấy kết quả ngay.</p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon">🎯</div>
          <h3>4 Chế Độ Luyện Tập &amp; Chấm Tự Động</h3>
          <p>Kết hợp Trắc nghiệm A/B/C/D, Điền mã còn thiếu, Gõ code trực tiếp có chấm bài DOM và Săn lỗi / Xếp khối HTML ở mọi bài học.</p>
        </div>
      </section>

      <div class="section-heading">
        <h2>🗺️ Lộ trình 10 Chủ đề HTML Cốt Lõi</h2>
        <span class="muted" style="font-size:0.86rem;">Hoàn thành ít nhất 2/4 bài tập mỗi bài để đánh dấu Làm chủ</span>
      </div>

      <section class="roadmap-grid">
        ${LESSONS.map(l => {
          const p = progressStore.getLesson(l.id);
          return `
            <button class="lesson-card" data-card-lesson="${l.id}" type="button">
              <div class="lesson-card-top">
                <span class="lesson-card-num">Bài ${l.id} • ${esc(l.difficulty)}</span>
                <span class="pill ${p.completed ? "success" : ""}" style="font-size:0.72rem;">
                  ${p.completed ? "✅ Đã làm chủ" : `${p.partsDone}/4 thực hành`}
                </span>
              </div>
              <h3>${esc(l.shortTitle)}</h3>
              <p>${esc(l.summary)}</p>
              <div class="lesson-card-meta">
                <span>⏱ ${esc(l.duration)}</span>
                <span>• 🔬 Lab tương tác</span>
                <span>• 🎯 4 bài tập</span>
              </div>
            </button>
          `;
        }).join("")}
      </section>
    `;

    mainContent.querySelector("#hero-start-btn").addEventListener("click", () => navigateToLesson(nextLesson.id));
    mainContent.querySelector("#hero-playground-btn").addEventListener("click", navigateToPlayground);
    mainContent.querySelector("#hero-arena-btn").addEventListener("click", navigateToArena);
    mainContent.querySelectorAll("[data-card-lesson]").forEach(card => {
      card.addEventListener("click", () => navigateToLesson(Number(card.getAttribute("data-card-lesson"))));
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------
  // VIEW 2: LESSON VIEW
  // -------------------------------------------------------
  function navigateToLesson(lessonId) {
    const lesson = LESSONS.find(l => l.id === lessonId);
    if (!lesson) return navigateToHome();

    currentView = { type: "lesson", lessonId };
    breadcrumb.textContent = `Tin học 12 › HTML Cơ bản › Bài ${lesson.id}: ${lesson.shortTitle}`;
    renderSidebar();

    const prevLesson = LESSONS.find(l => l.id === lessonId - 1);
    const nextLesson = LESSONS.find(l => l.id === lessonId + 1);
    const prog = progressStore.getLesson(lesson.id);

    mainContent.innerHTML = `
      <article>
        <!-- Lesson Header -->
        <header class="lesson-header">
          <div class="lesson-header-top">
            <span class="pill">Bài ${lesson.id} / ${LESSONS.length}</span>
            <span class="pill teal">⏱ ${esc(lesson.duration)}</span>
            <span class="pill warning">📌 ${esc(lesson.difficulty)}</span>
          </div>
          <h1>${esc(lesson.title)}</h1>
          <p class="lesson-subtitle">${esc(lesson.summary)}</p>
          <div class="objectives-box">
            <div class="objectives-title">🎯 Sau bài học này, bạn sẽ thực sự làm chủ:</div>
            <ul class="objectives-list">
              ${lesson.objectives.map(obj => `<li>${esc(obj)}</li>`).join("")}
            </ul>
          </div>
        </header>

        <!-- Mental Model -->
        <section class="mental-model">
          <div class="mental-model-badge">${esc(lesson.mentalModel.badge)}</div>
          <h3>${renderSafeText(lesson.mentalModel.title)}</h3>
          <p>${lesson.mentalModel.body}</p>
        </section>

        <!-- Core Concept Sections -->
        ${lesson.sections.map(sec => `
          <section class="content-card">
            <h2>${renderSafeText(sec.heading)}</h2>
            ${sec.html}
          </section>
        `).join("")}

        <!-- Interactive Visual Laboratory -->
        <section class="lab-card" id="lesson-lab-mount"></section>

        <!-- Common Mistakes Comparison -->
        <section class="content-card">
          <h2>⚡ Lỗi hay gặp &amp; Cách tư duy đúng bản chất</h2>
          <div class="mistakes-grid">
            <div class="mistake-box wrong">
              <div class="mistake-label">${renderSafeText(lesson.mistakes.wrongTitle)}</div>
              ${lesson.mistakes.wrongHtml}
            </div>
            <div class="mistake-box right">
              <div class="mistake-label">${renderSafeText(lesson.mistakes.rightTitle)}</div>
              ${lesson.mistakes.rightHtml}
            </div>
          </div>
        </section>

        <!-- 4-Mode Practice Suite -->
        <section class="practice-section" id="lesson-practice-mount"></section>

        <!-- Footer Navigation -->
        <nav class="lesson-footer-nav">
          <div>
            ${prevLesson
              ? `<button id="btn-prev-lesson" class="btn btn-secondary" type="button">← Bài ${prevLesson.id}: ${esc(prevLesson.shortTitle)}</button>`
              : `<button id="btn-back-home" class="btn btn-ghost" type="button">← Về trang tổng quan</button>`}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end;">
            <button id="btn-mark-manual" class="btn btn-ghost" type="button">
              ${prog.completed ? "✅ Đã đánh dấu hoàn thành" : "☑ Đánh dấu đã hiểu bài này"}
            </button>
            ${nextLesson
              ? `<button id="btn-next-lesson" class="btn btn-primary" type="button">Bài ${nextLesson.id}: ${esc(nextLesson.shortTitle)} →</button>`
              : `<button id="btn-go-arena" class="btn btn-success" type="button">🏆 Vào Đấu Trường Tổng Ôn →</button>`}
          </div>
        </nav>
      </article>
    `;

    // Mount Interactive Lab
    const labMount = mainContent.querySelector("#lesson-lab-mount");
    window.HTML_LABS.mount(lesson.labId, labMount);

    // Mount 4-Mode Practice Suite
    const practiceMount = mainContent.querySelector("#lesson-practice-mount");
    window.HTML_EXERCISES.renderPracticeSuite(practiceMount, lesson, progressStore, () => {
      renderSidebar();
      const btnManual = mainContent.querySelector("#btn-mark-manual");
      if (btnManual) {
        const updated = progressStore.getLesson(lesson.id);
        btnManual.textContent = updated.completed ? "✅ Đã đánh dấu hoàn thành" : "☑ Đánh dấu đã hiểu bài này";
      }
    });

    // Wire Footer Navigation
    const prevBtn = mainContent.querySelector("#btn-prev-lesson");
    if (prevBtn) prevBtn.addEventListener("click", () => navigateToLesson(prevLesson.id));
    const backHome = mainContent.querySelector("#btn-back-home");
    if (backHome) backHome.addEventListener("click", navigateToHome);
    const nextBtn = mainContent.querySelector("#btn-next-lesson");
    if (nextBtn) nextBtn.addEventListener("click", () => navigateToLesson(nextLesson.id));
    const arenaBtn = mainContent.querySelector("#btn-go-arena");
    if (arenaBtn) arenaBtn.addEventListener("click", navigateToArena);

    mainContent.querySelector("#btn-mark-manual").addEventListener("click", () => {
      progressStore.toggleManualDone(lesson.id);
      renderSidebar();
      const updated = progressStore.getLesson(lesson.id);
      mainContent.querySelector("#btn-mark-manual").textContent =
        updated.completed ? "✅ Đã đánh dấu hoàn thành" : "☑ Đánh dấu đã hiểu bài này";
      const pill = mainContent.querySelector("#lesson-done-pill");
      if (pill) {
        pill.className = `pill ${updated.completed ? "success" : ""}`;
        pill.textContent = updated.completed ? "✅ Đã làm chủ bài này" : "⏳ Đang thực hành";
      }
      showToast(updated.completed ? `✅ Đã đánh dấu hoàn thành Bài ${lesson.id}!` : "Đã bỏ đánh dấu hoàn thành.");
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------
  // VIEW 3: FREE HTML PLAYGROUND + LIVE DOM INSPECTOR
  // -------------------------------------------------------
  const PLAYGROUND_TEMPLATES = {
    cv: {
      name: "📄 Hồ sơ cá nhân",
      code: `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>Hồ sơ của tôi</title>
</head>
<body style="font-family: Arial, sans-serif; padding: 18px; line-height: 1.6;">
  <h1 style="color: #4f46e5;">Nguyễn Minh Anh</h1>
  <p><em>Sinh viên nhập môn Lập trình Web</em> — Đam mê học hiểu từ <strong>bản chất</strong>.</p>
  <hr>
  <h2>Kỹ năng đang rèn luyện</h2>
  <ul>
    <li>Cấu trúc tệp HTML5 chuẩn</li>
    <li>Thiết lập bảng biểu &amp; gộp ô (<code>colspan</code> / <code>rowspan</code>)</li>
    <li>Quản lý đường dẫn tương đối đa thư mục</li>
  </ul>
  <h2>Liên hệ</h2>
  <p>Email: <a href="mailto:minhanh@example.com">minhanh@example.com</a></p>
</body>
</html>`
    },
    table: {
      name: "📊 Thời khóa biểu (Gộp ô)",
      code: `<h2 style="color:#0369a1;">Thời Khóa Biểu Tuần Học Web</h2>
<table border="1" style="border-collapse: collapse; width: 100%; text-align: center;">
  <caption><strong>Lịch học tuần 1 — Làm chủ HTML5</strong></caption>
  <thead style="background:#e0f2fe;">
    <tr>
      <th>Buổi</th>
      <th>Thứ 2</th>
      <th>Thứ 4</th>
      <th>Thứ 6</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2" style="background:#fef9c3;"><strong>Sáng</strong></td>
      <td>Bài 1–2: Thẻ &amp; Phần tử</td>
      <td>Bài 5–6: Văn bản &amp; Chữ</td>
      <td>Bài 8: Bảng &amp; Gộp ô</td>
    </tr>
    <tr>
      <td>Bài 3–4: Cấu trúc &amp; VS Code</td>
      <td>Bài 7: Danh sách</td>
      <td>Bài 9: Đường dẫn</td>
    </tr>
    <tr>
      <td colspan="4" style="background:#ecfdf5;"><strong>🍱 Nghỉ trưa &amp; Ôn tập thực hành</strong></td>
    </tr>
    <tr>
      <td><strong>Chiều</strong></td>
      <td colspan="3">Thực hành gõ code trực tiếp &amp; Chinh phục Đấu Trường Tổng Ôn 🏆</td>
    </tr>
  </tbody>
</table>`
    },
    media: {
      name: "🖼️ Bài viết Đa phương tiện",
      code: `<h1>Khám phá Đa phương tiện HTML5</h1>
<p>Chuyển nhanh đến: <a href="#nhung-khung">Phần Khung nội tuyến ↓</a></p>
<figure>
  <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='360' height='150'><rect width='100%' height='100%' rx='14' fill='%234f46e5'/><text x='50%' y='54%' fill='white' font-size='22' text-anchor='middle' font-family='sans-serif'>HTML5 Multimedia Demo</text></svg>" alt="Ảnh minh họa HTML5 Multimedia" width="320">
  <figcaption>Hình 1: Hình ảnh minh họa kèm thuộc tính alt chuẩn mực.</figcaption>
</figure>

<h2 id="nhung-khung">Khung nội tuyến (&lt;iframe&gt;)</h2>
<iframe title="Trang nhúng thử nghiệm" width="100%" height="100" style="border:2px solid #4f46e5; border-radius:10px;" srcdoc="<body style='font-family:sans-serif;padding:12px;background:#eef2ff;'><h3>Xin chào từ bên trong Iframe!</h3><p>Bạn có thể sửa nội dung này trực tiếp bên trình soạn thảo!</p></body>"></iframe>`
    }
  };

  function navigateToPlayground() {
    currentView = { type: "playground", lessonId: null };
    breadcrumb.textContent = "⚡ Phòng Thực Hành Tự Do (HTML Playground)";
    renderSidebar();

    let currentCode = PLAYGROUND_TEMPLATES.cv.code;

    mainContent.innerHTML = `
      <div class="lesson-header" style="margin-bottom:18px;">
        <div class="lesson-header-top">
          <span class="pill">⚡ Sandbox Tự Do</span>
          <span class="pill teal">Xem trực tiếp + Cây DOM X-Quang</span>
        </div>
        <h1>Phòng Thực Hành HTML Tự Do</h1>
        <p class="lesson-subtitle" style="margin-bottom:0;">Gõ bất kỳ mã HTML nào bạn muốn, thử nghiệm các thẻ vừa học, xem cấu trúc Cây Phần Tử (DOM Tree) mà trình duyệt phân tích, hoặc tải ngay tệp <code>.html</code> về máy!</p>
      </div>

      <div class="content-card">
        <div class="lab-controls" style="justify-content:space-between;">
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${Object.entries(PLAYGROUND_TEMPLATES).map(([k, t], idx) => `
              <button class="lab-chip ${idx === 0 ? "active" : ""}" data-tpl="${k}" type="button">${t.name}</button>
            `).join("")}
          </div>
          <div style="display:flex;gap:8px;">
            <button id="pg-copy-btn" class="btn btn-secondary btn-sm" type="button">📋 Sao chép mã</button>
            <button id="pg-download-btn" class="btn btn-primary btn-sm" type="button">⬇ Tải file index.html</button>
          </div>
        </div>

        <div class="code-challenge-grid">
          <div class="editor-pane">
            <div class="pane-bar"><span>✏️ Mã nguồn HTML</span><span class="muted">Nhấn Tab để thụt lề</span></div>
            <textarea id="pg-editor" class="code-textarea" style="min-height:380px;" spellcheck="false">${esc(currentCode)}</textarea>
          </div>
          <div class="preview-pane">
            <div class="pane-bar"><span>🌐 Trình duyệt hiển thị</span><span class="muted">Tự động cập nhật</span></div>
            <iframe id="pg-preview" class="preview-iframe" style="min-height:380px;" title="Xem trước Playground" sandbox="allow-same-origin"></iframe>
          </div>
        </div>

        <div style="margin-top:18px;">
          <div class="lab-panel-title">🌳 Cây Cấu Trúc Phần Tử (DOM Tree) Trình duyệt đang nhìn thấy:</div>
          <div id="pg-dom-tree" class="code-block" style="margin:0;"><pre style="max-height:220px;overflow:auto;"></pre></div>
        </div>
      </div>
    `;

    const editor = mainContent.querySelector("#pg-editor");
    const preview = mainContent.querySelector("#pg-preview");
    const domTreePre = mainContent.querySelector("#pg-dom-tree pre");

    function buildDomTreeLines(node, depth = 0) {
      if (depth > 6) return [];
      const lines = [];
      const pad = "  ".repeat(depth);
      if (node.nodeType === 1) {
        const tag = node.tagName.toLowerCase();
        const attrs = [...node.attributes]
          .filter(a => a.name !== "style" && a.name !== "srcdoc" && a.value.length < 40)
          .map(a => ` ${a.name}="${a.value}"`)
          .join("");
        const shortText = node.children.length === 0 && node.textContent.trim()
          ? ` → "${node.textContent.trim().slice(0, 38)}${node.textContent.trim().length > 38 ? "…" : ""}"`
          : "";
        lines.push(`${pad}├─ <${tag}${attrs}>${shortText}`);
        [...node.children].forEach(ch => lines.push(...buildDomTreeLines(ch, depth + 1)));
      }
      return lines;
    }

    function refresh() {
      currentCode = editor.value;
      preview.srcdoc = window.HTML_EXERCISES.wrapPreviewDoc(currentCode);
      const parser = new DOMParser();
      const doc = parser.parseFromString(currentCode, "text/html");
      const lines = buildDomTreeLines(doc.body, 0);
      domTreePre.textContent = lines.join("\n") || "(Trống)";
    }

    refresh();
    editor.addEventListener("input", refresh);
    editor.addEventListener("keydown", e => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = editor.selectionStart, end = editor.selectionEnd;
        editor.value = editor.value.slice(0, s) + "  " + editor.value.slice(end);
        editor.selectionStart = editor.selectionEnd = s + 2;
        refresh();
      }
    });

    mainContent.querySelectorAll("[data-tpl]").forEach(btn => {
      btn.addEventListener("click", () => {
        mainContent.querySelectorAll("[data-tpl]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        editor.value = PLAYGROUND_TEMPLATES[btn.getAttribute("data-tpl")].code;
        refresh();
      });
    });

    mainContent.querySelector("#pg-copy-btn").addEventListener("click", () => {
      navigator.clipboard?.writeText(currentCode);
      showToast("📋 Đã sao chép mã HTML vào bộ nhớ tạm!");
    });

    mainContent.querySelector("#pg-download-btn").addEventListener("click", () => {
      const fullHtml = window.HTML_EXERCISES.wrapPreviewDoc(currentCode);
      const blob = new Blob([fullHtml], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "index.html";
      a.click();
      URL.revokeObjectURL(url);
      showToast("⬇ Đã tải tệp index.html về máy! Bạn có thể mở trực tiếp bằng Chrome.");
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------
  // VIEW 4: MASTERY ARENA (5-Mode Comprehensive Hub in arena.js)
  // -------------------------------------------------------
  function navigateToArena() {
    currentView = { type: "arena", lessonId: null };
    breadcrumb.textContent = "🏆 Đấu Trường Tổng Ôn • Thực hành & Rà soát toàn diện";
    renderSidebar();
    window.HTML_ARENA.renderArenaView(mainContent, LESSONS, progressStore, navigateToLesson);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------------------------------------------
  // QUICK CHEATSHEET MODAL
  // -------------------------------------------------------
  function populateCheatsheet() {
    const groups = [
      {
        title: "Cấu trúc tệp HTML5 (Bài 3)",
        rows: [
          ["<!DOCTYPE html>", "Khai báo chuẩn HTML5 ở dòng đầu tiên"],
          ["<html lang='vi'>", "Phần tử gốc của cả trang web"],
          ["<head> / <body>", "Thông tin hậu trường (cho máy) / Nội dung hiển thị (cho người)"],
          ["<meta charset='UTF-8'>", "Hỗ trợ đầy đủ tiếng Việt có dấu"],
          ["<title>", "Tiêu đề hiển thị trên thanh Tab trình duyệt"]
        ]
      },
      {
        title: "Văn bản, Tiêu đề & Kiểu chữ (Bài 5 & 6)",
        rows: [
          ["<h1> ... <h6>", "6 cấp tiêu đề phân cấp theo cấu trúc dàn ý"],
          ["<p>, <br>, <hr>, <pre>", "Đoạn văn / Ngắt dòng / Kẻ ngang / Giữ nguyên khoảng trắng"],
          ["<strong> / <em>", "Nhấn mạnh quan trọng (đậm) / Nhấn mạnh ngữ điệu (nghiêng)"],
          ["<mark>, <del>, <ins>", "Tô sáng dạ quang / Gạch xóa / Chữ mới chèn"],
          ["<sub> / <sup>", "Chỉ số dưới (H₂O) / Chỉ số trên (x²)"],
          ["style='color:...; font-family:...;'", "Định dạng màu sắc, phông chữ, cỡ chữ, căn lề chuẩn HTML5"]
        ]
      },
      {
        title: "Danh sách & Bảng biểu (Bài 7 & 8)",
        rows: [
          ["<ul> / <ol> / <li>", "Danh sách không thứ tự / Có thứ tự (type, start) / Mục con"],
          ["<dl> / <dt> / <dd>", "Danh sách mô tả: Thuật ngữ (dt) và Giải thích (dd)"],
          ["<table>, <caption>, <thead>, <tbody>, <tfoot>", "Khung bảng, tên bảng và 3 vùng Đầu – Thân – Chân"],
          ["<tr>, <th>, <td>", "Hàng ngang / Ô tiêu đề đậm / Ô dữ liệu"],
          ["colspan / rowspan", "Gộp ngang nhiều cột / Gộp dọc nhiều hàng (nhớ trừ ô chiếm chỗ!)"],
          ["style='border: 2px solid blue; width/height'", "Kẻ viền bảng (độ dày px + kiểu viền + màu) & chỉnh kích thước bảng/hàng"],
          ["cellpadding / cellspacing", "Khoảng đệm BÊN TRONG ô (tới chữ) / Khoảng cách GIỮA các ô cạnh nhau"]
        ]
      },
      {
        title: "Liên kết & Đa phương tiện (Bài 9 & 10)",
        rows: [
          ["<a href='...' target='_blank'>", "Siêu liên kết (tuyệt đối https://, tương đối, hoặc #id neo trang)"],
          ["ten-thu-muc/ và ../", "Đi XUỐNG 1 cấp thư mục / Đi LÊN 1 cấp thư mục cha"],
          ["<img src='...' alt='...'>", "Chèn hình ảnh (phần tử rỗng, luôn có alt!)"],
          ["<audio controls> / <video controls>", "Chèn âm thanh & video chuẩn HTML5"],
          ["<a href='...'><img src='...' alt='...'></a>", "Lồng hình ảnh vào thẻ liên kết để biến ảnh/logo thành nút chuyển trang"],
          ["<a target='khung'> + <iframe id/name='khung'>", "Bấm liên kết để đổi trang hiển thị (thethao.html / nghethuat.html) ngay bên trong khung iframe"]
        ]
      }
    ];

    cheatsheetBody.innerHTML = groups.map(g => `
      <h3 style="margin:14px 0 8px;font-size:0.98rem;color:var(--primary);">${g.title}</h3>
      <div class="info-table-wrap" style="margin-top:0;">
        <table class="info-table">
          <tbody>
            ${g.rows.map(([code, desc]) => `
              <tr>
                <td style="width:42%;"><code>${esc(code)}</code></td>
                <td>${desc}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `).join("");
  }

  populateCheatsheet();

  document.getElementById("quick-cheatsheet-btn").addEventListener("click", () => {
    cheatsheetModal.classList.remove("hidden");
  });
  cheatsheetModal.querySelectorAll("[data-close-modal='true']").forEach(el => {
    el.addEventListener("click", () => cheatsheetModal.classList.add("hidden"));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !cheatsheetModal.classList.contains("hidden")) {
      cheatsheetModal.classList.add("hidden");
    }
  });

  // Top-level Nav Buttons
  document.getElementById("brand-home-btn").addEventListener("click", () => {
    navigateToHome();
    closeSidebar();
  });
  navPlaygroundBtn.addEventListener("click", () => {
    navigateToPlayground();
    closeSidebar();
  });
  navArenaBtn.addEventListener("click", () => {
    navigateToArena();
    closeSidebar();
  });

  // Boot App
  navigateToHome();
})();
