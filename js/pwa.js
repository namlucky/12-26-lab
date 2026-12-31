/* =========================================================
   12/26 LAB — PWA Manager, Mobile Install Popup & Bottom App Bar
   - Registers Service Worker cleanly on HTTPS / localhost
   - Detects mobile users (Android + iPhone/iPad Safari)
   - Shows friendly bottom-sheet install popup ONLY on mobile
     (1-click native install on Android, visual guide on iOS)
   - Renders native-like Mobile Bottom Navigation Bar on phones
   ========================================================= */

(function () {
  const DISMISS_KEY = "lab_1226_pwa_dismiss_ts";
  const DISMISS_DAYS = 7;

  // Compute root relative prefix (works both at portal root and inside nested modules!)
  const scriptEl = document.currentScript;
  const rootPrefix = (scriptEl && scriptEl.getAttribute("data-root")) || "./";

  // 1. Register Service Worker (requires http/https, silently skipped on file://)
  if ("serviceWorker" in navigator && /^https?:$/i.test(window.location.protocol)) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(rootPrefix + "sw.js", { scope: rootPrefix }).catch(() => {});
    });
  }

  // 2. Environment & Device Detection
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isMobileDevice = isIOS || isAndroid || /Mobi|Mobile/i.test(ua) || (window.innerWidth <= 820 && ("ontouchstart" in window || navigator.maxTouchPoints > 0));
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  function wasDismissedRecently() {
    try {
      const ts = Number(localStorage.getItem(DISMISS_KEY) || "0");
      if (!ts) return false;
      return Date.now() - ts < DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch {
      return false;
    }
  }

  function markDismissed() {
    try { localStorage.setItem(DISMISS_KEY, String(Date.now())); } catch {}
  }

  // 3. Inject Mobile Bottom App Navigation Bar (for portal root pages: index, mon-hoc, tai-lieu)
  function injectMobileBottomBar() {
    if (rootPrefix !== "./") return; // Only on portal pages (nested HTML module already has its own sidebar drawer)
    if (document.getElementById("mobile-bottom-nav")) return;

    const path = window.location.pathname.toLowerCase();
    const isMonHoc = path.endsWith("mon-hoc.html");
    const isTaiLieu = path.endsWith("tai-lieu.html");
    const isHome = !isMonHoc && !isTaiLieu;

    const nav = document.createElement("nav");
    nav.id = "mobile-bottom-nav";
    nav.className = "mobile-bottom-nav";
    nav.setAttribute("aria-label", "Điều hướng nhanh điện thoại");
    nav.innerHTML = `
      <a href="index.html" class="mbn-item ${isHome ? "active" : ""}">
        <span class="mbn-icon">🏠</span>
        <span>Trang chủ</span>
      </a>
      <a href="mon-hoc.html" class="mbn-item ${isMonHoc ? "active" : ""}">
        <span class="mbn-icon">🧭</span>
        <span>Môn học</span>
      </a>
      <a href="tai-lieu.html" class="mbn-item ${isTaiLieu ? "active" : ""}">
        <span class="mbn-icon">📚</span>
        <span>Tài liệu</span>
      </a>
      <a href="2027.html" class="mbn-item mbn-2027">
        <span class="mbn-icon">🎆</span>
        <span>2027</span>
      </a>
      <a href="index.html#about" class="mbn-item">
        <span class="mbn-icon">👤</span>
        <span>Tác giả</span>
      </a>
    `;
    document.body.appendChild(nav);
    document.body.classList.add("has-mobile-bottom-nav");
  }

  // 4. Smart Mobile Install Bottom-Sheet Popup
  let deferredPrompt = null;
  let popupEl = null;

  function removePopup() {
    if (popupEl) {
      popupEl.classList.remove("open");
      setTimeout(() => { popupEl?.remove(); popupEl = null; }, 220);
    }
  }

  function showInstallPopup(forceManual) {
    if (isStandalone) return;
    if (!forceManual && (!isMobileDevice || wasDismissedRecently())) return;
    if (popupEl) return;

    const hasNativePrompt = !!deferredPrompt;

    popupEl = document.createElement("div");
    popupEl.className = "pwa-install-sheet";
    popupEl.setAttribute("role", "dialog");
    popupEl.setAttribute("aria-label", "Cài đặt ứng dụng 12/26 Lab");

    let actionArea = "";
    if (hasNativePrompt) {
      actionArea = `
        <div class="pwa-sheet-actions">
          <button id="pwa-install-now" class="btn btn-primary" style="flex:1;" type="button">📲 Cài đặt ứng dụng ngay</button>
          <button id="pwa-install-later" class="btn btn-ghost" type="button">Để sau</button>
        </div>
      `;
    } else if (isIOS) {
      actionArea = `
        <div class="pwa-ios-steps">
          <div><strong>Bước 1:</strong> Bấm biểu tượng <strong>Chia sẻ (⬆)</strong> ở thanh dưới trình duyệt Safari.</div>
          <div><strong>Bước 2:</strong> Cuộn xuống chọn <strong>“Thêm vào MH chính” (Add to Home Screen)</strong> → bấm <strong>Thêm</strong>.</div>
        </div>
        <div class="pwa-sheet-actions">
          <button id="pwa-install-later" class="btn btn-primary" style="flex:1;" type="button">👌 Đã hiểu</button>
        </div>
      `;
    } else {
      actionArea = `
        <div class="pwa-ios-steps">
          <div><strong>Cách cài trên điện thoại:</strong> Bấm biểu tượng menu <strong>⋮</strong> (góc trên bên phải trình duyệt) → chọn <strong>“Cài đặt ứng dụng”</strong> hoặc <strong>“Thêm vào màn hình chính”</strong>.</div>
        </div>
        <div class="pwa-sheet-actions">
          <button id="pwa-install-later" class="btn btn-primary" style="flex:1;" type="button">👌 Đã hiểu</button>
        </div>
      `;
    }

    popupEl.innerHTML = `
      <div class="pwa-sheet-card">
        <button id="pwa-close-x" class="pwa-close-x" type="button" aria-label="Đóng">✕</button>
        <div class="pwa-sheet-head">
          <img src="${rootPrefix}assets/icon-192.png" alt="12/26 Lab App Icon" class="pwa-sheet-icon" />
          <div>
            <div class="pwa-sheet-badge">📱 Ứng dụng Web (PWA) • Siêu nhẹ</div>
            <h3 class="pwa-sheet-title">Cài 12/26 Lab lên màn hình chính</h3>
          </div>
        </div>
        <p class="pwa-sheet-desc">
          Mở nhanh chỉ với 1 chạm như app thật, học toàn màn hình không vướng thanh địa chỉ, vào tra tài liệu &amp; làm bài tập mượt hơn!
        </p>
        ${actionArea}
      </div>
    `;

    document.body.appendChild(popupEl);
    requestAnimationFrame(() => popupEl && popupEl.classList.add("open"));

    const dismissHandler = () => {
      markDismissed();
      removePopup();
    };
    popupEl.querySelector("#pwa-close-x")?.addEventListener("click", dismissHandler);
    popupEl.querySelector("#pwa-install-later")?.addEventListener("click", dismissHandler);

    const installNowBtn = popupEl.querySelector("#pwa-install-now");
    if (installNowBtn && deferredPrompt) {
      installNowBtn.addEventListener("click", async () => {
        try {
          deferredPrompt.prompt();
          const choice = await deferredPrompt.userChoice;
          if (choice && choice.outcome === "accepted") {
            markDismissed();
            removePopup();
          }
        } catch {}
        deferredPrompt = null;
      });
    }
  }

  // Capture Android/Chrome native install prompt
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    // If on mobile and not recently dismissed, show popup smoothly
    if (isMobileDevice && !isStandalone && !wasDismissedRecently()) {
      setTimeout(() => showInstallPopup(false), 1800);
    }
    // Also expose optional manual install trigger in footer if present
    const manualBtn = document.getElementById("pwa-manual-install-btn");
    if (manualBtn) manualBtn.classList.remove("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    markDismissed();
    removePopup();
    const manualBtn = document.getElementById("pwa-manual-install-btn");
    if (manualBtn) manualBtn.classList.add("hidden");
  });

  // On iOS Safari (or mobile browsers where beforeinstallprompt doesn't fire), gently show mobile popup after 2.6s
  window.addEventListener("DOMContentLoaded", () => {
    injectMobileBottomBar();

    // Add a subtle "📲 Cài App" trigger in footer for mobile or installable desktop browsers
    const footerInner = document.querySelector(".footer-inner");
    if (footerInner && !isStandalone && !document.getElementById("pwa-manual-install-btn")) {
      const btn = document.createElement("button");
      btn.id = "pwa-manual-install-btn";
      btn.type = "button";
      btn.className = "btn btn-ghost btn-sm" + (!isMobileDevice && !deferredPrompt ? " hidden" : "");
      btn.style.cssText = "padding:4px 10px;font-size:0.78rem;";
      btn.textContent = "📲 Cài Web App";
      btn.addEventListener("click", () => showInstallPopup(true));
      footerInner.appendChild(btn);
    }

    if (isMobileDevice && !isStandalone && !wasDismissedRecently()) {
      setTimeout(() => {
        if (!popupEl) showInstallPopup(false);
      }, 2800);
    }
  });
})();
