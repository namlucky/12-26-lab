/* =========================================================
   12/26 LAB — Parent Portal Interactive Controller
   Subject > Grade > Topic > Module explorer + Live Progress Sync
   ========================================================= */

(function () {
  const CATALOG = window.LAB_1226_CATALOG || [];
  const THEME_KEY = "html_lab_theme_v1"; // Shared with child modules for seamless theme persistence!

  let activeSubjectId = "tin-hoc";
  let activeGrade = "all"; // "all" | 10 | 11 | 12
  let searchQuery = "";

  const subjectGrid = document.getElementById("subject-grid");
  const gradePills = document.getElementById("grade-pills");
  const liveBreadcrumb = document.getElementById("live-breadcrumb");
  const topicsStage = document.getElementById("topics-stage");
  const searchInput = document.getElementById("catalog-search");
  const heroStats = document.getElementById("hero-live-stats");
  const themeBtn = document.getElementById("portal-theme-btn");

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // -------------------------------------------------------
  // Theme Sync (Shared with HTML Lab child module)
  // -------------------------------------------------------
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(THEME_KEY, theme); } catch {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY) || "light"; } catch { return "light"; }
  })();
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  // -------------------------------------------------------
  // Read Live Progress from Child Module's localStorage
  // -------------------------------------------------------
  function readModuleProgress(mod) {
    if (!mod.storageKey || !mod.totalLessons) return null;
    try {
      const raw = JSON.parse(localStorage.getItem(mod.storageKey) || "{}");
      let completed = 0;
      for (let i = 1; i <= mod.totalLessons; i++) {
        const rec = raw[i] || {};
        const partsDone = ["quiz", "blank", "code", "puzzle"].filter(k => rec[k]).length;
        if (partsDone >= 2 || rec.manualDone) completed++;
      }
      return {
        completed,
        total: mod.totalLessons,
        pct: Math.round((completed / mod.totalLessons) * 100)
      };
    } catch {
      return { completed: 0, total: mod.totalLessons, pct: 0 };
    }
  }

  function countSubjectModules(subj) {
    let ready = 0, total = 0;
    subj.grades.forEach(g => {
      g.topics.forEach(t => {
        t.modules.forEach(m => {
          total++;
          if (m.status === "ready") ready++;
        });
      });
    });
    return { ready, total };
  }

  function renderHeroStats() {
    let totalSubjects = CATALOG.length;
    let readyModules = 0;
    let totalModules = 0;
    let htmlProg = null;

    CATALOG.forEach(s => {
      const c = countSubjectModules(s);
      readyModules += c.ready;
      totalModules += c.total;
      s.grades.forEach(g => g.topics.forEach(t => t.modules.forEach(m => {
        if (m.id === "html-co-ban") htmlProg = readModuleProgress(m);
      })));
    });

    heroStats.innerHTML = `
      <div class="hero-stat">
        <strong>${totalSubjects} Môn học</strong>
        <span>Tin học • Toán học • Vật lí</span>
      </div>
      <div class="hero-stat">
        <strong>${readyModules} Chuyên đề sẵn sàng</strong>
        <span>${totalModules} chuyên đề trong lộ trình</span>
      </div>
      <div class="hero-stat">
        <strong>${htmlProg ? htmlProg.pct + "%" : "0%"} Tiến độ HTML 12</strong>
        <span>${htmlProg ? `${htmlProg.completed}/${htmlProg.total} bài đã làm chủ` : "Bắt đầu ngay hôm nay"}</span>
      </div>
    `;
  }

  // -------------------------------------------------------
  // Render Subject Selector (Level 1)
  // -------------------------------------------------------
  function renderSubjects() {
    subjectGrid.innerHTML = CATALOG.map(subj => {
      const counts = countSubjectModules(subj);
      const isActive = subj.id === activeSubjectId && !searchQuery.trim();
      return `
        <button class="subject-card ${isActive ? "active" : ""}" data-subj="${subj.id}" type="button">
          <div class="subject-card-top">
            <span class="subject-icon">${subj.icon}</span>
            <span class="status-pill ${counts.ready > 0 ? "ready" : "soon"}">
              ${counts.ready > 0 ? `✅ ${counts.ready} chuyên đề mở` : `🗓️ ${counts.total} dự kiến`}
            </span>
          </div>
          <h3>${esc(subj.name)}</h3>
          <p>${esc(subj.tagline)}</p>
        </button>
      `;
    }).join("");

    subjectGrid.querySelectorAll("[data-subj]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubjectId = btn.getAttribute("data-subj");
        activeGrade = "all";
        searchQuery = "";
        searchInput.value = "";
        renderAll();
      });
    });
  }

  // -------------------------------------------------------
  // Render Grade Filter (Level 2) & Breadcrumb
  // -------------------------------------------------------
  function renderGradesAndBreadcrumb() {
    const subj = CATALOG.find(s => s.id === activeSubjectId) || CATALOG[0];
    const grades = subj.grades;

    gradePills.innerHTML = `
      <button class="grade-pill ${activeGrade === "all" ? "active" : ""}" data-grade="all" type="button">Tất cả các lớp</button>
      ${grades.map(g => `
        <button class="grade-pill ${activeGrade === g.grade ? "active" : ""}" data-grade="${g.grade}" type="button">${esc(g.label)}</button>
      `).join("")}
    `;

    gradePills.querySelectorAll("[data-grade]").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-grade");
        activeGrade = val === "all" ? "all" : Number(val);
        renderAll();
      });
    });

    if (searchQuery.trim()) {
      liveBreadcrumb.innerHTML = `<span>12/26 Lab</span> › <strong>Kết quả tìm kiếm: "${esc(searchQuery.trim())}"</strong>`;
    } else {
      const gradeText = activeGrade === "all" ? "Tất cả các lớp" : `Lớp ${activeGrade}`;
      liveBreadcrumb.innerHTML = `<span>12/26 Lab</span> › <strong>${esc(subj.name)}</strong> › <strong>${esc(gradeText)}</strong>`;
    }
  }

  // -------------------------------------------------------
  // Render Topics (Level 3) & Modules (Level 4)
  // -------------------------------------------------------
  function renderTopics() {
    const q = searchQuery.trim().toLowerCase();
    const groups = [];

    if (q) {
      // Search across ALL subjects, grades, topics, modules
      CATALOG.forEach(subj => {
        subj.grades.forEach(g => {
          g.topics.forEach(t => {
            const matchedMods = t.modules.filter(m => {
              const hay = `${subj.name} ${g.label} ${t.name} ${t.description} ${m.name} ${m.summary} ${(m.highlights || []).join(" ")}`.toLowerCase();
              return hay.includes(q);
            });
            if (matchedMods.length > 0) {
              groups.push({ subj, grade: g, topic: t, modules: matchedMods });
            }
          });
        });
      });
    } else {
      const subj = CATALOG.find(s => s.id === activeSubjectId) || CATALOG[0];
      subj.grades.forEach(g => {
        if (activeGrade !== "all" && g.grade !== activeGrade) return;
        g.topics.forEach(t => {
          groups.push({ subj, grade: g, topic: t, modules: t.modules });
        });
      });
    }

    if (groups.length === 0) {
      topicsStage.innerHTML = `
        <div class="empty-state">
          <div style="font-size:1.8rem;margin-bottom:8px;">🔎</div>
          <strong>Không tìm thấy chuyên đề phù hợp với "${esc(searchQuery)}"</strong>
          <p style="margin:6px 0 0;font-size:0.86rem;">Hãy thử từ khóa khác như <em>HTML</em>, <em>Lớp 12</em>, <em>Toán</em> hoặc <em>Vật lí</em>.</p>
        </div>
      `;
      return;
    }

    topicsStage.innerHTML = groups.map(({ subj, grade, topic, modules }) => `
      <article class="topic-group">
        <div class="topic-group-header">
          <div>
            <div class="topic-crumb">${subj.icon} ${esc(subj.name)} &nbsp;›&nbsp; ${esc(grade.label)} &nbsp;›&nbsp; ${esc(topic.name)}</div>
            <h3>${esc(topic.name)}</h3>
            <p>${esc(topic.description)}</p>
          </div>
          <span class="status-pill ${modules.some(m => m.status === "ready") ? "ready" : "soon"}">
            ${modules.length} chuyên đề
          </span>
        </div>

        <div class="modules-grid">
          ${modules.map(m => {
            const isLive = m.status === "ready";
            const prog = isLive ? readModuleProgress(m) : null;
            return `
              <div class="module-card ${isLive ? "is-live" : "is-soon"}">
                <div class="module-card-top">
                  <span class="module-tag">${esc(grade.label)} • ${esc(subj.name)}</span>
                  <span class="status-pill ${isLive ? "ready" : "soon"}">
                    ${isLive ? "✅ Đang mở học" : "🗓️ Sắp ra mắt"}
                  </span>
                </div>
                <h4>${esc(m.name)}</h4>
                <p>${esc(m.summary)}</p>
                <div class="module-highlights">
                  ${(m.highlights || []).map(h => `<span class="mini-tag">${esc(h)}</span>`).join("")}
                </div>
                ${prog ? `
                  <div class="module-progress">
                    <div class="module-progress-top">
                      <span>Tiến độ của bạn</span>
                      <span>${prog.pct}% (${prog.completed}/${prog.total} bài)</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${prog.pct}%"></div>
                    </div>
                  </div>
                ` : ""}
                <div style="margin-top:4px;">
                  ${isLive
                    ? `<a href="${esc(m.href)}" class="btn btn-primary" style="width:100%;">
                        ${prog && prog.completed > 0 ? "▶ Tiếp tục học chuyên đề" : "🚀 Vào học chuyên đề ngay"} →
                      </a>`
                    : `<button class="btn btn-ghost" style="width:100%;cursor:default;" type="button" disabled>⏳ Đang phát triển trong lộ trình 12/26 Lab</button>`}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </article>
    `).join("");
  }

  function renderAll() {
    renderHeroStats();
    renderSubjects();
    renderGradesAndBreadcrumb();
    renderTopics();
  }

  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderAll();
  });

  renderAll();
})();
