/* =========================================================
   12/26 LAB — Documents Library & Smart Upload Helper
   8 Subjects: Toán, Lí, Tin, Anh, Ngữ văn, KTPL, Sử, Địa
   Supports local files (docs/<mon>/) + Google Drive smart links
   ========================================================= */

(function () {
  const THEME_KEY = "html_lab_theme_v1";
  const DRAFT_KEY = "lab_1226_custom_docs_v1";
  const ADMIN_SESSION_KEY = "lab_1226_admin_auth_v1";
  const ADMIN_SALT = "12-26-lab::";
  // Salted SHA-256 hash — không lưu mật khẩu thô trong mã nguồn!
  const ADMIN_PWD_HASH = "8a0d8b8e7be39a72d5f016eec822d400718e2670a6f7367e10fd6e58b03ea938";

  // Compact pure-JS SHA-256 (works identically on https://, http://localhost, and file://)
  function sha256Hex(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32);
    let result = "";
    const words = [];
    const bytes = new TextEncoder().encode(ascii);
    const bitLen = bytes.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    const padded = new Uint8Array(((bytes.length + 9 + 63) >> 6) << 6);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 4, bitLen, false);
    for (let i = 0; i < padded.length; i += 4) words.push(view.getUint32(i, false));

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = (hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] + (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0)) | 0;
        const temp2 = ((rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]))) | 0;
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? "0" : "") + b.toString(16);
      }
    }
    return result;
  }

  const SUBJECTS = [
    { id: "toan", name: "Toán", full: "Toán học", icon: "📐", color: "#10b981", folder: "docs/toan/" },
    { id: "li", name: "Lí", full: "Vật lí", icon: "⚛️", color: "#f59e0b", folder: "docs/li/" },
    { id: "tin", name: "Tin", full: "Tin học", icon: "💻", color: "#4f46e5", folder: "docs/tin/" },
    { id: "anh", name: "Anh", full: "Tiếng Anh", icon: "🇬🇧", color: "#0284c7", folder: "docs/anh/" },
    { id: "ngu-van", name: "Ngữ văn", full: "Ngữ văn", icon: "📖", color: "#e11d48", folder: "docs/ngu-van/" },
    { id: "ktpl", name: "KTPL", full: "GD Kinh tế & Pháp luật", icon: "⚖️", color: "#8b5cf6", folder: "docs/ktpl/" },
    { id: "su", name: "Sử", full: "Lịch sử", icon: "🏛️", color: "#d97706", folder: "docs/su/" },
    { id: "dia", name: "Địa", full: "Địa lí", icon: "🌍", color: "#059669", folder: "docs/dia/" }
  ];

  const CATEGORIES = {
    "ly-thuyet": { label: "📘 Tóm tắt lý thuyết", short: "Lý thuyết" },
    "de-thi": { label: "📝 Đề thi & Đáp án", short: "Đề thi" },
    "bai-tap": { label: "✏️ Bài tập chuyên đề", short: "Bài tập" },
    "slide": { label: "🎞️ Slide / Sơ đồ tư duy", short: "Slide" }
  };

  const TYPE_STYLES = {
    PDF: { bg: "#fee2e2", fg: "#b91c1c", icon: "📕" },
    DOCX: { bg: "#dbeafe", fg: "#1d4ed8", icon: "📘" },
    PPTX: { bg: "#ffedd5", fg: "#c2410c", icon: "📙" },
    XLSX: { bg: "#dcfce7", fg: "#15803d", icon: "📗" },
    ZIP: { bg: "#f3e8ff", fg: "#7e22ce", icon: "🗜️" },
    HTML: { bg: "#e0e7ff", fg: "#4338ca", icon: "🌐" },
    IMG: { bg: "#e0f2fe", fg: "#0369a1", icon: "🖼️" },
    TXT: { bg: "#f1f5f9", fg: "#334155", icon: "📄" },
    DRIVE: { bg: "#ccfbf1", fg: "#0f766e", icon: "☁️" }
  };

  // State
  let activeSubject = "all";
  let currentFolder = []; // Nested subfolder trail inside activeSubject, e.g. ["Phần viết văn giữa kì 1", "Đề 1"]
  let activeGrade = "all";
  let activeCategory = "all";
  let searchQuery = "";
  let uploadTab = "drive"; // drive | local | export

  // Admin Mode: Requires password login (stored only for current browser tab session)
  let isAdminMode = (() => {
    try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === ADMIN_PWD_HASH; } catch { return false; }
  })();
  let failedAttempts = 0;
  let lockUntil = 0;

  // Load base documents from documents-data.js + drafts & pending deletes (only in Admin Mode)
  const DELETED_KEY = "lab_1226_deleted_docs_v1";
  const baseDocs = Array.isArray(window.LAB_1226_DOCUMENTS) ? window.LAB_1226_DOCUMENTS : [];
  let customDocs = [];
  let deletedIds = [];
  try {
    customDocs = JSON.parse(localStorage.getItem(DRAFT_KEY) || "[]");
    if (!Array.isArray(customDocs)) customDocs = [];
  } catch {
    customDocs = [];
  }
  try {
    deletedIds = JSON.parse(localStorage.getItem(DELETED_KEY) || "[]");
    if (!Array.isArray(deletedIds)) deletedIds = [];
    // Clean up deletedIds that are already gone from baseDocs
    const liveBaseIds = new Set(baseDocs.map(d => d.id));
    deletedIds = deletedIds.filter(id => liveBaseIds.has(id));
  } catch {
    deletedIds = [];
  }

  function saveCustomDocs() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(customDocs)); } catch {}
  }

  function saveDeletedIds() {
    try { localStorage.setItem(DELETED_KEY, JSON.stringify(deletedIds)); } catch {}
  }

  function getAllDocs() {
    if (!isAdminMode) return baseDocs;
    const delSet = new Set(deletedIds);
    const activeBase = baseDocs.filter(d => !delSet.has(d.id));
    const ids = new Set(activeBase.map(d => d.id));
    const extras = customDocs.filter(d => !ids.has(d.id));
    return [...extras, ...activeBase];
  }

  // DOM Refs
  const themeBtn = document.getElementById("portal-theme-btn");
  const summaryPills = document.getElementById("docs-summary-pills");
  const subjectGrid = document.getElementById("docs-subject-grid");
  const searchInput = document.getElementById("docs-search-input");
  const gradeSelect = document.getElementById("docs-grade-select");
  const catSelect = document.getElementById("docs-cat-select");
  const resultBar = document.getElementById("docs-result-bar");
  const folderNav = document.getElementById("docs-folder-nav");
  const foldersGrid = document.getElementById("docs-folders-grid");
  const filesGrid = document.getElementById("docs-files-grid");
  const previewModal = document.getElementById("preview-modal");
  const uploadModal = document.getElementById("upload-modal");
  const uploadModalBody = document.getElementById("upload-modal-body");
  const toastEl = document.getElementById("portal-toast");

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3400);
  }

  // Theme Sync
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
    try { localStorage.setItem(THEME_KEY, t); } catch {}
  }
  applyTheme((() => { try { return localStorage.getItem(THEME_KEY) || "light"; } catch { return "light"; } })());
  themeBtn.addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // -------------------------------------------------------
  // Smart Google Drive URL Parser
  // Converts any Google Drive share URL into Direct Download + Embed Preview URLs!
  // -------------------------------------------------------
  function parseDriveUrl(rawUrl) {
    const url = (rawUrl || "").trim();
    // Patterns: /file/d/FILE_ID/view, ?id=FILE_ID, /open?id=FILE_ID
    const m1 = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
    const m2 = url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/i);
    const fileId = m1?.[1] || m2?.[1] || null;
    if (fileId) {
      return {
        isDriveFile: true,
        fileId,
        downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
        previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        openUrl: `https://drive.google.com/file/d/${fileId}/view`
      };
    }
    const isDriveFolder = /drive\.google\.com\/drive\/(?:u\/\d+\/)?folders\//i.test(url);
    return {
      isDriveFile: false,
      isDriveFolder,
      downloadUrl: url,
      previewUrl: url,
      openUrl: url
    };
  }

  function encodeLocalPath(relPath) {
    return String(relPath || "")
      .split("/")
      .map(seg => encodeURIComponent(seg))
      .join("/");
  }

  function getDocLinks(doc) {
    if (doc.source === "local") {
      const encoded = encodeLocalPath(doc.url);
      const canIframePreview = /\.(pdf|html|htm|txt|png|jpg|jpeg|webp|svg)$/i.test(doc.url || "");
      return {
        downloadUrl: encoded,
        previewUrl: encoded,
        canPreview: canIframePreview,
        isExternal: false
      };
    }
    const parsed = parseDriveUrl(doc.url);
    return {
      downloadUrl: parsed.downloadUrl,
      previewUrl: parsed.previewUrl,
      canPreview: parsed.isDriveFile || /\.pdf$/i.test(doc.url || ""),
      isExternal: true,
      isDriveFolder: parsed.isDriveFolder
    };
  }

  function getDocFolderPath(doc) {
    if (Array.isArray(doc.folderPath)) return doc.folderPath.filter(Boolean);
    if (doc.source === "local" && typeof doc.url === "string") {
      // Fallback: derive from docs/<subject>/... if folderPath wasn't saved yet
      const parts = doc.url.split("/");
      if (parts.length > 3 && parts[0] === "docs") {
        return parts.slice(2, -1);
      }
    }
    return [];
  }

  // -------------------------------------------------------
  // Render Subject Cards & Summary
  // -------------------------------------------------------
  function renderSummary() {
    const all = getAllDocs();
    const activeSubjectsCount = new Set(all.map(d => d.subject)).size;
    summaryPills.innerHTML = `
      <span class="docs-stat-pill">📚 <strong>${all.length}</strong> tài liệu sẵn sàng</span>
      <span class="docs-stat-pill">🗂️ <strong>8</strong> môn học phân loại rõ</span>
      <span class="docs-stat-pill">✅ <strong>${activeSubjectsCount}/8</strong> môn đã có tài liệu</span>
    `;
  }

  function renderSubjects() {
    const all = getAllDocs();
    const counts = {};
    SUBJECTS.forEach(s => (counts[s.id] = 0));
    all.forEach(d => { if (counts[d.subject] !== undefined) counts[d.subject]++; });

    subjectGrid.innerHTML = SUBJECTS.map(s => {
      const isAct = activeSubject === s.id;
      const c = counts[s.id];
      return `
        <button class="doc-subj-card ${isAct ? "active" : ""}" data-doc-subj="${s.id}" type="button" style="--subj-color:${s.color};">
          <div class="doc-subj-top">
            <span class="doc-subj-icon">${s.icon}</span>
            <span class="doc-subj-count ${c > 0 ? "has-files" : ""}">${c} tệp</span>
          </div>
          <div class="doc-subj-name">${esc(s.name)}</div>
          <div class="doc-subj-full">${esc(s.full)}</div>
        </button>
      `;
    }).join("");

    subjectGrid.querySelectorAll("[data-doc-subj]").forEach(btn => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-doc-subj");
        activeSubject = activeSubject === sid ? "all" : sid;
        currentFolder = [];
        renderAll();
      });
    });
  }

  // -------------------------------------------------------
  // Render Nested Folders & Visual File Cards
  // -------------------------------------------------------
  function renderFiles() {
    const all = getAllDocs();
    const q = searchQuery.trim().toLowerCase();

    const filtered = all.filter(d => {
      if (activeSubject !== "all" && d.subject !== activeSubject) return false;
      if (activeGrade !== "all" && String(d.grade) !== String(activeGrade)) return false;
      if (activeCategory !== "all" && d.category !== activeCategory) return false;
      if (q) {
        const subj = SUBJECTS.find(s => s.id === d.subject);
        const fp = getDocFolderPath(d).join(" ");
        const hay = `${d.title} ${d.description} ${fp} ${d.type} ${subj?.name || ""} ${subj?.full || ""} lop ${d.grade}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const subjObj = SUBJECTS.find(s => s.id === activeSubject);
    const useFolderBrowser = activeSubject !== "all" && !q;

    // Validate currentFolder still exists
    if (!useFolderBrowser) {
      currentFolder = [];
    }

    let childFolders = [];
    let visibleFiles = filtered;

    if (useFolderBrowser) {
      const folderMap = new Map();
      const directFiles = [];
      const depth = currentFolder.length;

      filtered.forEach(doc => {
        const fp = getDocFolderPath(doc);
        // Must match currentFolder prefix
        for (let i = 0; i < depth; i++) {
          if (fp[i] !== currentFolder[i]) return;
        }
        if (fp.length === depth) {
          directFiles.push(doc);
        } else {
          const nextName = fp[depth];
          if (!folderMap.has(nextName)) {
            folderMap.set(nextName, { name: nextName, fileCount: 0, subFolders: new Set() });
          }
          const entry = folderMap.get(nextName);
          entry.fileCount++;
          if (fp.length > depth + 1) {
            entry.subFolders.add(fp[depth + 1]);
          }
        }
      });

      childFolders = [...folderMap.values()].sort((a, b) => a.name.localeCompare(b.name, "vi"));
      visibleFiles = directFiles;
    }

    // Status bar
    const totalPending = customDocs.length + deletedIds.length;
    resultBar.innerHTML = `
      <div>
        ${useFolderBrowser
          ? `Môn <strong>${subjObj.icon} ${esc(subjObj.full)}</strong>: <strong>${childFolders.length}</strong> thư mục • <strong>${visibleFiles.length}</strong> tệp ở cấp này <span class="muted">(tổng ${filtered.length} tệp cả môn)</span>`
          : `Hiển thị <strong>${filtered.length}</strong> tài liệu ${subjObj ? `cho môn <strong>${subjObj.icon} ${esc(subjObj.full)}</strong>` : "trên <strong>tất cả 8 môn học</strong>"}`}
      </div>
      ${isAdminMode && totalPending > 0 ? `<span class="draft-indicator">⚡ Chế độ Tác giả: Có ${totalPending} thay đổi chưa đẩy — bấm "Quản lý &amp; Đăng tài liệu" để lưu lên GitHub!</span>` : ""}
    `;

    // Folder Breadcrumb Navigation Bar
    if (useFolderBrowser && (currentFolder.length > 0 || childFolders.length > 0)) {
      folderNav.classList.remove("hidden");
      folderNav.innerHTML = `
        <div class="folder-crumb-trail">
          <button class="folder-crumb-btn ${currentFolder.length === 0 ? "active" : ""}" data-crumb-depth="0" type="button">
            ${subjObj.icon} ${esc(subjObj.full)}
          </button>
          ${currentFolder.map((seg, i) => `
            <span class="folder-crumb-sep">›</span>
            <button class="folder-crumb-btn ${i === currentFolder.length - 1 ? "active" : ""}" data-crumb-depth="${i + 1}" type="button">
              📁 ${esc(seg)}
            </button>
          `).join("")}
        </div>
        ${currentFolder.length > 0 ? `<button id="folder-up-btn" class="btn btn-ghost btn-sm" type="button">← Quay lên 1 cấp</button>` : ""}
      `;
      folderNav.querySelectorAll("[data-crumb-depth]").forEach(btn => {
        btn.addEventListener("click", () => {
          currentFolder = currentFolder.slice(0, Number(btn.getAttribute("data-crumb-depth")));
          renderFiles();
        });
      });
      const upBtn = folderNav.querySelector("#folder-up-btn");
      if (upBtn) {
        upBtn.addEventListener("click", () => {
          currentFolder = currentFolder.slice(0, -1);
          renderFiles();
        });
      }
    } else {
      folderNav.classList.add("hidden");
      folderNav.innerHTML = "";
    }

    // Folders Grid (Folders & Subfolders!)
    if (useFolderBrowser && childFolders.length > 0) {
      foldersGrid.classList.remove("hidden");
      foldersGrid.innerHTML = childFolders.map(f => {
        const subCount = f.subFolders.size;
        return `
          <button class="folder-browser-card" data-open-folder="${esc(f.name)}" type="button">
            <div class="folder-browser-icon">📁</div>
            <div class="folder-browser-info">
              <div class="folder-browser-name">${esc(f.name)}</div>
              <div class="folder-browser-meta">
                ${subCount > 0 ? `<span>${subCount} thư mục con</span> • ` : ""}<span>${f.fileCount} tệp</span>
              </div>
            </div>
            <span class="folder-browser-arrow">→</span>
          </button>
        `;
      }).join("");

      foldersGrid.querySelectorAll("[data-open-folder]").forEach(btn => {
        btn.addEventListener("click", () => {
          currentFolder = [...currentFolder, btn.getAttribute("data-open-folder")];
          renderFiles();
        });
      });
    } else {
      foldersGrid.classList.add("hidden");
      foldersGrid.innerHTML = "";
    }

    // Empty state (only if BOTH no folders AND no direct files)
    if (visibleFiles.length === 0 && childFolders.length === 0) {
      filesGrid.innerHTML = `
        <div class="docs-empty-card">
          <div style="font-size:2.2rem;margin-bottom:8px;">${subjObj ? subjObj.icon : "📂"}</div>
          <h3>${subjObj ? `Tài liệu môn ${esc(subjObj.full)} đang được cập nhật` : "Không tìm thấy tài liệu phù hợp"}</h3>
          <p class="muted" style="max-width:520px;margin:6px auto 14px;">
            ${subjObj
              ? "Tác giả sẽ sớm bổ sung đề cương, tóm tắt lý thuyết và đề thi cho môn học này. Bạn hãy thử chọn môn khác hoặc quay lại sau nhé!"
              : "Hãy thử từ khóa khác hoặc bấm 'Hiện tất cả 8 môn' để xem toàn bộ kho tài liệu."}
          </p>
          ${isAdminMode ? `<button id="empty-add-doc-btn" class="btn btn-primary btn-sm" type="button">🛠️ Thêm tài liệu ${subjObj ? `môn ${esc(subjObj.name)}` : ""} (Admin)</button>` : ""}
        </div>
      `;
      const emptyBtn = filesGrid.querySelector("#empty-add-doc-btn");
      if (emptyBtn) emptyBtn.addEventListener("click", () => openUploadModal(subjObj?.id || "toan"));
      return;
    }

    if (visibleFiles.length === 0) {
      filesGrid.innerHTML = "";
      return;
    }

    filesGrid.innerHTML = visibleFiles.map(doc => {
      const subj = SUBJECTS.find(s => s.id === doc.subject) || { name: doc.subject, icon: "📄", color: "#4f46e5" };
      const cat = CATEGORIES[doc.category] || { short: "Tài liệu" };
      const tKey = (doc.type || "PDF").toUpperCase();
      const tStyle = TYPE_STYLES[tKey] || TYPE_STYLES.TXT;
      const links = getDocLinks(doc);
      const isDraft = customDocs.some(c => c.id === doc.id);
      const fp = getDocFolderPath(doc);

      return `
        <article class="file-card">
          <div class="file-card-head">
            <div class="file-type-badge" style="background:${tStyle.bg};color:${tStyle.fg};">
              <span>${tStyle.icon}</span>
              <span>${esc(tKey)}</span>
            </div>
            <div class="file-pills">
              <span class="mini-tag" style="border-color:${subj.color}44;">${subj.icon} ${esc(subj.name)}</span>
              <span class="mini-tag">Lớp ${esc(doc.grade)}</span>
              <span class="mini-tag">${esc(cat.short)}</span>
              ${isDraft ? `<span class="mini-tag" style="background:var(--warm-soft);color:var(--warm);">Mới thêm</span>` : ""}
            </div>
          </div>

          ${!useFolderBrowser && fp.length > 0 ? `
            <button class="file-folder-jump" data-jump-subj="${esc(doc.subject)}" data-jump-path="${esc(fp.join("||"))}" type="button" title="Mở thư mục chứa tài liệu này">
              📁 ${esc(fp.join(" › "))}
            </button>
          ` : ""}

          <h3 class="file-title">${esc(doc.title)}</h3>
          <p class="file-desc">${esc(doc.description || "Tài liệu học tập từ kho 12/26 Lab.")}</p>

          <div class="file-meta">
            <span>${doc.source === "local" ? "📁 Tệp trực tiếp" : "☁️ Google Drive / Link"}</span>
            ${doc.size ? `<span>• 💾 ${esc(doc.size)}</span>` : ""}
            ${doc.updated ? `<span>• 🗓️ ${esc(doc.updated)}</span>` : ""}
          </div>

          <div class="file-actions">
            ${links.canPreview
              ? `<button class="btn btn-ghost btn-sm" data-preview-id="${esc(doc.id)}" type="button">👁 Xem trước</button>`
              : ""}
            ${links.isExternal
              ? `<a href="${esc(links.downloadUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="flex:1;">
                  ${links.isDriveFolder ? "📂 Mở thư mục Drive ↗" : "⬇ Tải xuống ngay"}
                </a>`
              : `<a href="${esc(links.downloadUrl)}" download class="btn btn-primary btn-sm" style="flex:1;">⬇ Tải xuống ngay</a>`}
          </div>
        </article>
      `;
    }).join("");

    filesGrid.querySelectorAll("[data-preview-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const doc = getAllDocs().find(d => d.id === btn.getAttribute("data-preview-id"));
        if (doc) openPreviewModal(doc);
      });
    });

    filesGrid.querySelectorAll("[data-jump-subj]").forEach(btn => {
      btn.addEventListener("click", () => {
        activeSubject = btn.getAttribute("data-jump-subj");
        currentFolder = btn.getAttribute("data-jump-path").split("||").filter(Boolean);
        searchQuery = "";
        searchInput.value = "";
        renderAll();
      });
    });
  }

  // -------------------------------------------------------
  // Document Preview Modal
  // -------------------------------------------------------
  function openPreviewModal(doc) {
    const links = getDocLinks(doc);
    const subj = SUBJECTS.find(s => s.id === doc.subject);
    document.getElementById("preview-modal-title").textContent = doc.title;
    document.getElementById("preview-modal-sub").textContent = `${subj ? subj.full : doc.subject} • Lớp ${doc.grade} • ${doc.type}${doc.size ? " • " + doc.size : ""}`;

    const dlBtn = document.getElementById("preview-modal-dl");
    dlBtn.href = links.downloadUrl;
    if (links.isExternal) {
      dlBtn.removeAttribute("download");
      dlBtn.target = "_blank";
      dlBtn.rel = "noopener noreferrer";
    } else {
      dlBtn.setAttribute("download", "");
      dlBtn.removeAttribute("target");
    }

    const body = document.getElementById("preview-modal-body");
    if (/\.(png|jpg|jpeg|webp|svg)$/i.test(links.previewUrl)) {
      body.innerHTML = `<div style="height:100%;display:grid;place-items:center;padding:20px;background:var(--surface-2);overflow:auto;"><img src="${esc(links.previewUrl)}" alt="${esc(doc.title)}" style="max-width:100%;max-height:100%;border-radius:10px;" /></div>`;
    } else {
      body.innerHTML = `<iframe src="${esc(links.previewUrl)}" title="${esc(doc.title)}" style="width:100%;height:100%;border:none;background:#fff;"></iframe>`;
    }
    previewModal.classList.remove("hidden");
  }

  function closePreviewModal() {
    previewModal.classList.add("hidden");
    document.getElementById("preview-modal-body").innerHTML = "";
  }

  previewModal.querySelectorAll("[data-close-preview='true']").forEach(el => el.addEventListener("click", closePreviewModal));

  // -------------------------------------------------------
  // Smart Upload & Document Manager Modal (For Author)
  // -------------------------------------------------------
  let formPreselectSubject = "toan";

  function openUploadModal(preSubject) {
    if (preSubject) formPreselectSubject = preSubject;
    renderUploadModal();
    uploadModal.classList.remove("hidden");
  }

  function closeUploadModal() {
    uploadModal.classList.add("hidden");
  }

  function generateDataJsString() {
    const merged = getAllDocs();
    return `/* =========================================================
   12/26 LAB — Kho Tài Liệu Học Tập (8 Môn Học)
   - File nội bộ trong thư mục docs/<mon>/ được tự động cập nhật
     khi bạn chạy cap-nhat-tai-lieu.bat (hoặc node scripts/sync-docs.js)
   - Link Google Drive / link ngoài được giữ nguyên tự động!
   ========================================================= */

window.LAB_1226_DOCUMENTS = ${JSON.stringify(merged, null, 2)};
`;
  }

  function renderUploadModal() {
    const all = getAllDocs();
    let tabHtml = "";

    if (uploadTab === "drive") {
      tabHtml = `
        <div class="upload-callout">
          <strong>☁️ Khuyên dùng cho file nặng (&gt; 20MB) hoặc đăng nhanh từ điện thoại:</strong><br>
          1) Up file lên <strong>Google Drive</strong> → Bấm <em>Chia sẻ</em> → Chọn <strong>Bất kỳ ai có đường liên kết</strong> (Người xem).<br>
          2) Dán link vào ô bên dưới — <strong>12/26 Lab tự động chuyển thành cả nút Xem trước lẫn nút Tải thẳng 1 chạm!</strong>
        </div>

        <form id="add-doc-form" class="upload-form">
          <div class="form-row-2">
            <label class="form-field">
              <span>Môn học *</span>
              <select name="subject" required>
                ${SUBJECTS.map(s => `<option value="${s.id}" ${s.id === formPreselectSubject ? "selected" : ""}>${s.icon} ${esc(s.name)} (${esc(s.full)})</option>`).join("")}
              </select>
            </label>
            <label class="form-field">
              <span>Khối lớp *</span>
              <select name="grade" required>
                <option value="12">Lớp 12</option>
                <option value="11">Lớp 11</option>
                <option value="10">Lớp 10</option>
              </select>
            </label>
          </div>

          <div class="form-row-2">
            <label class="form-field">
              <span>Phân loại tài liệu *</span>
              <select name="category" required>
                <option value="ly-thuyet">📘 Tóm tắt lý thuyết</option>
                <option value="de-thi">📝 Đề thi &amp; Đáp án</option>
                <option value="bai-tap">✏️ Bài tập chuyên đề</option>
                <option value="slide">🎞️ Slide / Sơ đồ tư duy</option>
              </select>
            </label>
            <label class="form-field">
              <span>Định dạng file *</span>
              <select name="type" required>
                <option value="PDF">📕 PDF</option>
                <option value="DOCX">📘 Word (DOCX)</option>
                <option value="PPTX">📙 PowerPoint (PPTX)</option>
                <option value="XLSX">📗 Excel (XLSX)</option>
                <option value="ZIP">🗜️ Bộ nén (ZIP/RAR)</option>
                <option value="DRIVE">☁️ Thư mục Google Drive</option>
              </select>
            </label>
          </div>

          <label class="form-field">
            <span>Thư mục / Thư mục con (tuỳ chọn — dùng dấu <code>/</code> để lồng nhiều cấp)</span>
            <input name="folder" type="text" value="${esc(currentFolder.join(" / "))}" placeholder="Ví dụ: Giữa kì 1 / Đề tự luyện (để trống nếu đặt ngoài cùng)" />
          </label>

          <label class="form-field">
            <span>Tên tài liệu hiển thị cho bạn bè *</span>
            <input name="title" type="text" required placeholder="Ví dụ: Đề cương Ôn thi Giữa kỳ 1 Toán 12 (Có đáp án chi tiết)" />
          </label>

          <label class="form-field">
            <span>Mô tả ngắn gọn</span>
            <input name="description" type="text" placeholder="Ví dụ: Gồm 5 đề tự luyện + lời giải từng bước cực dễ hiểu." />
          </label>

          <div class="form-row-2">
            <label class="form-field" style="grid-column: span 2;">
              <span>Đường dẫn Google Drive hoặc Link tải *</span>
              <input id="doc-url-input" name="url" type="url" required placeholder="https://drive.google.com/file/d/..." />
              <small id="drive-detect-hint" class="muted"></small>
            </label>
          </div>

          <label class="form-field">
            <span>Dung lượng (tuỳ chọn)</span>
            <input name="size" type="text" placeholder="Ví dụ: 4.5 MB" />
          </label>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
            <button type="submit" class="btn btn-primary">✨ Thêm vào Kho Tài Liệu ngay</button>
            <button type="button" id="goto-export-tab" class="btn btn-ghost">⬇ Xuất file lưu vĩnh viễn (${all.length} tệp)</button>
          </div>
        </form>
      `;
    } else if (uploadTab === "local") {
      tabHtml = `
        <div class="upload-callout">
          <strong>📁 Cách siêu nhanh khi file nằm sẵn trên máy tính (Không cần sửa 1 dòng code nào!):</strong>
        </div>
        <ol class="guide-steps">
          <li>
            <strong>Bước 1 — Kéo thả tài liệu vào đúng thư mục môn học trong <code>12-26-lab/docs/</code>:</strong>
            <div class="folder-chips-grid">
              ${SUBJECTS.map(s => `<div class="folder-chip"><span>${s.icon} ${esc(s.name)}</span><code>${esc(s.folder)}</code></div>`).join("")}
            </div>
            <p class="muted" style="font-size:0.82rem;margin:6px 0 0;">Mẹo: Có thể tạo thêm thư mục con <code>lop-10/</code>, <code>lop-11/</code>, <code>lop-12/</code> bên trong — hệ thống tự nhận diện lớp luôn!</p>
          </li>
          <li>
            <strong>Bước 2 — Nhấp đúp tệp <code>cap-nhat-tai-lieu.bat</code></strong> nằm ngay trong thư mục gốc <code>12-26-lab/</code>.<br>
            <span class="muted" style="font-size:0.84rem;">Script tự động quét cả 8 thư mục, tính dung lượng, định dạng file, giữ nguyên link Google Drive cũ và cập nhật <code>js/documents-data.js</code> trong 0.1 giây!</span>
          </li>
          <li>
            <strong>Bước 3 — Đẩy lên GitHub Pages (<code>git push</code>):</strong> Toàn bộ bạn bè mở trang <code>tai-lieu.html</code> sẽ thấy ngay tài liệu mới và tải về được liền!
          </li>
        </ol>
      `;
    } else {
      tabHtml = `
        <div class="upload-callout">
          <strong>🚀 Cách lưu VĨNH VIỄN lên GitHub Pages để tab ẩn danh &amp; cả lớp đều thấy:</strong><br>
          Web tĩnh không tự sửa file trên GitHub được (đây chính là lý do người lạ không thể phá web bạn!). Chỉ cần đúng <strong>2 bấm chuột (10 giây)</strong>:<br>
          <strong>Bước 1:</strong> Bấm <strong>📋 Sao chép mã mới</strong> (hoặc tải file <code>documents-data.js</code>).<br>
          <strong>Bước 2:</strong> Bấm <strong>🐙 Mở trang sửa trên GitHub</strong> → <code>Ctrl+A</code> → <code>Ctrl+V</code> → bấm <strong>Commit changes</strong> là xong vĩnh viễn!
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
          <button id="export-copy-btn" class="btn btn-primary" type="button">📋 1. Sao chép mã mới</button>
          <a href="https://github.com/namlucky/12-26-lab/edit/main/js/documents-data.js" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="background:linear-gradient(135deg,#0f172a,#334155);">
            🐙 2. Mở GitHub dán &amp; Lưu ↗
          </a>
          <button id="export-dl-btn" class="btn btn-ghost" type="button">⬇ Tải file documents-data.js</button>
          ${deletedIds.length > 0 ? `<button id="export-undo-del" class="btn btn-ghost" type="button">↩ Hoàn tác xóa (${deletedIds.length})</button>` : ""}
        </div>

        <div style="font-size:0.82rem;font-weight:700;color:var(--text-muted);margin-bottom:8px;">Danh sách hiện tại (${all.length} tài liệu — bấm 🗑️ để xóa khỏi danh sách rồi Lưu lên GitHub):</div>
        <div class="manage-list">
          ${all.map(d => {
            const subj = SUBJECTS.find(s => s.id === d.subject);
            const isDraft = customDocs.some(c => c.id === d.id);
            return `
              <div class="manage-row">
                <div>
                  <strong>${subj ? subj.icon : "📄"} ${esc(d.title)}</strong>
                  <div class="muted" style="font-size:0.78rem;">${subj ? subj.name : d.subject} • Lớp ${d.grade} • ${d.type} • ${isDraft ? "Mới thêm (nháp)" : "Đã công khai"}</div>
                </div>
                <button class="btn btn-ghost btn-sm" data-del-any="${esc(d.id)}" type="button" style="color:#dc2626;border-color:rgba(220,38,38,0.3);">🗑️ Xóa</button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    uploadModalBody.innerHTML = `
      <div class="modal-tab-row">
        <button class="grade-pill ${uploadTab === "drive" ? "active" : ""}" data-utab="drive" type="button">☁️ Thêm bằng Google Drive / Link</button>
        <button class="grade-pill ${uploadTab === "local" ? "active" : ""}" data-utab="local" type="button">📁 Up file máy tính (1-Click Sync)</button>
        <button class="grade-pill ${uploadTab === "export" ? "active" : ""}" data-utab="export" type="button">🚀 Xuất &amp; Quản lý (${all.length})</button>
      </div>
      ${tabHtml}
    `;

    uploadModalBody.querySelectorAll("[data-utab]").forEach(btn => {
      btn.addEventListener("click", () => {
        uploadTab = btn.getAttribute("data-utab");
        renderUploadModal();
      });
    });

    const urlInput = uploadModalBody.querySelector("#doc-url-input");
    const driveHint = uploadModalBody.querySelector("#drive-detect-hint");
    if (urlInput && driveHint) {
      urlInput.addEventListener("input", () => {
        const parsed = parseDriveUrl(urlInput.value);
        if (parsed.isDriveFile) {
          driveHint.style.color = "var(--success)";
          driveHint.textContent = "✅ Đã nhận diện tệp Google Drive! Hệ thống tự bật cả Xem trước trực tiếp lẫn Tải xuống 1 chạm.";
        } else if (parsed.isDriveFolder) {
          driveHint.style.color = "var(--primary)";
          driveHint.textContent = "📂 Đã nhận diện thư mục Google Drive — bạn bè sẽ bấm để mở toàn bộ thư mục.";
        } else {
          driveHint.textContent = "";
        }
      });
    }

    const form = uploadModalBody.querySelector("#add-doc-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const fd = new FormData(form);
        const now = new Date();
        const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
        const rawUrl = String(fd.get("url") || "").trim();
        const parsed = parseDriveUrl(rawUrl);

        const folderSegments = String(fd.get("folder") || "")
          .split(/[\/\\]+/)
          .map(s => s.trim())
          .filter(Boolean);

        const newDoc = {
          id: "doc-" + Date.now(),
          subject: String(fd.get("subject")),
          folderPath: folderSegments,
          grade: Number(fd.get("grade")),
          category: String(fd.get("category")),
          title: String(fd.get("title")).trim(),
          description: String(fd.get("description") || "").trim() || "Tài liệu học tập chia sẻ trên 12/26 Lab.",
          type: String(fd.get("type")),
          size: String(fd.get("size") || "").trim() || (parsed.isDriveFolder ? "Thư mục Drive" : ""),
          updated: dateStr,
          source: parsed.isDriveFile || parsed.isDriveFolder ? "drive" : "link",
          url: rawUrl
        };

        customDocs.unshift(newDoc);
        saveCustomDocs();
        activeSubject = newDoc.subject;
        renderAll();
        uploadTab = "export";
        renderUploadModal();
        showToast("✅ Đã thêm tài liệu! Bấm 'Tải file documents-data.js mới' để lưu vĩnh viễn cho bạn bè nhé.");
      });
    }

    const gotoExp = uploadModalBody.querySelector("#goto-export-tab");
    if (gotoExp) gotoExp.addEventListener("click", () => { uploadTab = "export"; renderUploadModal(); });

    const dlBtn = uploadModalBody.querySelector("#export-dl-btn");
    if (dlBtn) {
      dlBtn.addEventListener("click", () => {
        const blob = new Blob([generateDataJsString()], { type: "application/javascript;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "documents-data.js";
        a.click();
        URL.revokeObjectURL(url);
        showToast("⬇ Đã tải documents-data.js! Hãy copy đè vào thư mục 12-26-lab/js/ nhé.");
      });
    }

    const cpBtn = uploadModalBody.querySelector("#export-copy-btn");
    if (cpBtn) {
      cpBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(generateDataJsString());
        showToast("📋 Đã sao chép toàn bộ mã documents-data.js!");
      });
    }

    const undoDelBtn = uploadModalBody.querySelector("#export-undo-del");
    if (undoDelBtn) {
      undoDelBtn.addEventListener("click", () => {
        deletedIds = [];
        saveDeletedIds();
        renderAll();
        renderUploadModal();
        showToast("↩ Đã hoàn tác toàn bộ các mục vừa xóa!");
      });
    }

    uploadModalBody.querySelectorAll("[data-del-any]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-any");
        const isDraft = customDocs.some(c => c.id === id);
        if (isDraft) {
          customDocs = customDocs.filter(c => c.id !== id);
          saveCustomDocs();
        } else if (!deletedIds.includes(id)) {
          deletedIds.push(id);
          saveDeletedIds();
        }
        renderAll();
        renderUploadModal();
        showToast("🗑️ Đã gỡ khỏi danh sách! Bấm '1. Sao chép mã mới' → '2. Mở GitHub dán & Lưu' để xóa vĩnh viễn.");
      });
    });
  }

  const adminActionBar = document.getElementById("admin-action-bar");
  const uploadBtn = document.getElementById("open-upload-modal-btn");
  const logoutBtn = document.getElementById("admin-logout-btn");
  const loginModal = document.getElementById("admin-login-modal");
  const loginForm = document.getElementById("admin-login-form");
  const pwdInput = document.getElementById("admin-pwd-input");
  const togglePwdBtn = document.getElementById("toggle-pwd-btn");
  const loginErr = document.getElementById("admin-login-err");
  const openLoginBtn = document.getElementById("open-admin-login-btn");

  function syncAdminUI() {
    if (adminActionBar) adminActionBar.classList.toggle("hidden", !isAdminMode);
    if (openLoginBtn) {
      openLoginBtn.textContent = isAdminMode ? "🔓 Đang ở chế độ Quản trị (Mở bảng)" : "🔐 Đăng nhập quản trị";
    }
  }
  syncAdminUI();

  function openLoginModal() {
    if (isAdminMode) {
      openUploadModal(activeSubject === "all" ? "toan" : activeSubject);
      return;
    }
    loginErr.textContent = "";
    pwdInput.value = "";
    pwdInput.type = "password";
    loginModal.classList.remove("hidden");
    setTimeout(() => pwdInput.focus(), 60);
  }

  function closeLoginModal() {
    loginModal.classList.add("hidden");
    pwdInput.value = "";
  }

  openLoginBtn.addEventListener("click", openLoginModal);
  loginModal.querySelectorAll("[data-close-login='true']").forEach(el => el.addEventListener("click", closeLoginModal));

  togglePwdBtn.addEventListener("click", () => {
    pwdInput.type = pwdInput.type === "password" ? "text" : "password";
  });

  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const now = Date.now();
    if (now < lockUntil) {
      const waitSec = Math.ceil((lockUntil - now) / 1000);
      loginErr.textContent = `⏳ Nhập sai quá nhiều lần. Vui lòng thử lại sau ${waitSec} giây.`;
      return;
    }
    const candidateHash = sha256Hex(ADMIN_SALT + pwdInput.value);
    if (candidateHash === ADMIN_PWD_HASH) {
      failedAttempts = 0;
      isAdminMode = true;
      try { sessionStorage.setItem(ADMIN_SESSION_KEY, ADMIN_PWD_HASH); } catch {}
      closeLoginModal();
      syncAdminUI();
      renderAll();
      showToast("🔓 Đăng nhập Quản trị thành công! Chào Nguyễn Bảo Nam.");
      openUploadModal(activeSubject === "all" ? "toan" : activeSubject);
    } else {
      failedAttempts++;
      if (failedAttempts >= 5) {
        lockUntil = Date.now() + 30000;
        failedAttempts = 0;
        loginErr.textContent = "🚫 Sai mật khẩu 5 lần — tạm khóa đăng nhập trong 30 giây.";
      } else {
        loginErr.textContent = `❌ Mật khẩu không đúng (còn ${5 - failedAttempts} lần thử).`;
      }
      pwdInput.select();
    }
  });

  logoutBtn.addEventListener("click", () => {
    isAdminMode = false;
    try { sessionStorage.removeItem(ADMIN_SESSION_KEY); } catch {}
    syncAdminUI();
    renderAll();
    showToast("🔒 Đã đăng xuất khỏi chế độ Quản trị.");
  });

  uploadModal.querySelectorAll("[data-close-upload='true']").forEach(el => el.addEventListener("click", closeUploadModal));
  uploadBtn.addEventListener("click", () => openUploadModal(activeSubject === "all" ? "toan" : activeSubject));

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!previewModal.classList.contains("hidden")) closePreviewModal();
      if (!uploadModal.classList.contains("hidden")) closeUploadModal();
      if (!loginModal.classList.contains("hidden")) closeLoginModal();
    }
  });

  // Toolbar bindings
  searchInput.addEventListener("input", e => { searchQuery = e.target.value; renderFiles(); });
  gradeSelect.addEventListener("change", e => { activeGrade = e.target.value; renderFiles(); });
  catSelect.addEventListener("change", e => { activeCategory = e.target.value; renderFiles(); });
  document.getElementById("reset-all-filters").addEventListener("click", () => {
    activeSubject = "all";
    currentFolder = [];
    activeGrade = "all";
    activeCategory = "all";
    searchQuery = "";
    searchInput.value = "";
    gradeSelect.value = "all";
    catSelect.value = "all";
    renderAll();
  });

  function renderAll() {
    renderSummary();
    renderSubjects();
    renderFiles();
  }

  renderAll();
})();
