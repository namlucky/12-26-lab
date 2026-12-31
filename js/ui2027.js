/* =========================================================
   12/26 LAB — ĐÀ NẴNG 2027 INTERACTIVE BOOTHS & UI CONTROLLER
   Direct Red Envelope Unboxing (?to=...), 6-Envelope Lì Xì Picker,
   Rich Custom Greeting Designer, Sky Lanterns, Strict 00:00 GMT+7 Gate
   ========================================================= */

(function () {
  const canvas = document.getElementById("world-canvas");
  const hudCdTime = document.getElementById("hud-cd-time");
  const hudSoundBtn = document.getElementById("hud-sound-btn");
  const hudFsBtn = document.getElementById("hud-fs-btn");
  const hudOnlineBtn = document.getElementById("hud-online-btn");
  const hudOnlineCount = document.getElementById("hud-online-count");
  const hudPyroStatus = document.getElementById("hud-pyro-status");
  const btnQuickFw = document.getElementById("btn-quick-fw");
  const btnQuickDragon = document.getElementById("btn-quick-dragon");
  const interactPrompt = document.getElementById("interact-prompt");
  const interactText = document.getElementById("interact-text");
  const finaleOverlay = document.getElementById("finale-overlay");
  const entryModal = document.getElementById("entry-modal");
  const unboxOverlay = document.getElementById("unbox-overlay");
  const boothModal = document.getElementById("booth-modal");
  const boothCard = document.getElementById("booth-modal-card");
  const toastEl = document.getElementById("game-toast");

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Salted SHA-256 Admin Auth (shared with tai-lieu.html — no plaintext password in code!)
  const ADMIN_SESSION_KEY = "lab_1226_admin_auth_v1";
  const ADMIN_SALT = "12-26-lab::";
  const ADMIN_PWD_HASH = "8a0d8b8e7be39a72d5f016eec822d400718e2670a6f7367e10fd6e58b03ea938";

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

  function isAdminAuthed() {
    try { return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1"; } catch { return false; }
  }

  function setAdminAuthed(on) {
    try {
      if (on) sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {}
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3800);
  }
  window.DANANG_2027_TOAST = showToast;

  // Festive DOM sparkle burst for unboxing red envelopes!
  function spawnDomSparkles() {
    const layer = document.createElement("div");
    layer.className = "sparkle-burst";
    const colors = ["#fde047", "#fb923c", "#f472b6", "#38bdf8", "#fef08a", "#ef4444", "#34d399"];
    for (let i = 0; i < 42; i++) {
      const p = document.createElement("span");
      p.className = "sparkle-piece";
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.25;
      const dist = 110 + Math.random() * 220;
      p.style.left = "50%";
      p.style.top = "48%";
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--tx", `${Math.round(Math.cos(angle) * dist)}px`);
      p.style.setProperty("--ty", `${Math.round(Math.sin(angle) * dist)}px`);
      p.style.animationDelay = `${(Math.random() * 0.14).toFixed(2)}s`;
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1350);
  }

  // Envelope Themes & Seals for Mailbox Customization
  const ENV_THEMES = [
    { id: "royal", label: "🔴 Đỏ Hoàng Gia", cls: "env-theme-royal" },
    { id: "gold", label: "🟡 Vàng Mai Tết", cls: "env-theme-gold" },
    { id: "danang", label: "🎆 Đà Nẵng Neon", cls: "env-theme-danang" },
    { id: "sakura", label: "🌸 Hồng Đào", cls: "env-theme-sakura" }
  ];

  const ENV_SEALS = [
    { id: "🐉", label: "🐉 Rồng Vàng" },
    { id: "🏮", label: "🏮 Đèn Lồng" },
    { id: "🌸", label: "🌸 Hoa Mai" },
    { id: "❤️", label: "❤️ Trái Tim" },
    { id: "🎓", label: "🎓 Đỗ NV1" }
  ];

  const ENV_BONUSES = [
    "",
    "🧧 Lì xì 10 điểm Toán & Tin",
    "🧧 Lì xì Đỗ NV1 Đại học mơ ước",
    "🧧 Lì xì Vạn Sự Bình An & Rực Rỡ",
    "🧧 Lì xì Tiền vào như nước Sông Hàn"
  ];

  const WISH_TEMPLATES = [
    { label: "🤝 Bạn thân", msg: "Chúc mày năm 2027 luôn cháy hết mình, học ít hiểu sâu, ăn ngon ngủ kỹ và mọi dự định đều thành công rực rỡ nha! 🎆" },
    { label: "💖 Crush", msg: "Năm mới 2027 chúc cậu luôn rạng rỡ, bình an và thật hạnh phúc. Mong rằng năm nay chúng mình sẽ có thật nhiều kỷ niệm đẹp bên nhau! 🌸✨" },
    { label: "🎓 Đỗ NV1", msg: "Chúc bạn năm 2027 bứt phá ngoạn mục, thi đâu thắng đó, điểm cao chót vót và hiên ngang bước vào cánh cổng Đại học NV1 mơ ước! 🐉🎓" },
    { label: "🏡 Gia đình / Thầy cô", msg: "Kính chúc năm mới 2027 dồi dào sức khỏe, an khang thịnh vượng, vạn sự như ý và tràn ngập tiếng cười hạnh phúc! 🏮❤️" }
  ];

  const LIXI_ENVELOPES = [
    { char: "Phúc", sub: "Bình An" },
    { char: "Lộc", sub: "Tài Lộc" },
    { char: "Thọ", sub: "Sức Khỏe" },
    { char: "An", sub: "Như Ý" },
    { char: "Tài", sub: "Bứt Phá" },
    { char: "Đỗ", sub: "NV1 2027" }
  ];

  // Fortune / Quẻ & Cosmic Messages for 2027
  const FORTUNES_2027 = [
    { que: "QUẺ THƯỢNG CÁT • LONG VÂN KHÁNH HỘI", keyword: "BỨT PHÁ", lucky: "27", gift: "+999 Điểm May Mắn", msg: "Năm 2027 như Rồng gặp mây! Mọi nỗ lực âm thầm suốt 2026 sẽ nở hoa rực rỡ — thi cử đỗ đạt, học đâu hiểu bản chất tới đó!" },
    { que: "QUẺ ĐẠI CÁT • KHAI MÔN ĐÓN LỘC", keyword: "ĐỖ NV1", lucky: "09", gift: "+100% Buff Đỗ NV1", msg: "Cánh cửa ước mơ đang rộng mở trước mắt. Giữ vững kỷ luật nhẹ nhàng mỗi ngày, kết quả 2027 sẽ vượt xa kỳ vọng của chính bạn!" },
    { que: "QUẺ CÁT TƯỜNG • THÔNG TUỆ MINH MẪN", keyword: "TỈNH THỨC", lucky: "12", gift: "+200% Tập Trung", msg: "Thông điệp vũ trụ: Đừng vội so sánh tốc độ với ai — chỉ cần hôm nay bạn hiểu sâu hơn hôm qua 1%, cuối năm 2027 bạn đã ở đỉnh cao mới!" },
    { que: "QUẺ HỒNG PHÚC • DUYÊN LÀNH HỘI TỤ", keyword: "BÌNH AN", lucky: "26", gift: "+999 Niềm Vui", msg: "Năm 2027 mang đến những người bạn đồng hành cực kỳ đáng quý, gia đình êm ấm và những buổi tối bình yên đầy tiếng cười." },
    { que: "QUẺ PHÚ QUÝ • TIỀN VÀO NHƯ NƯỚC SÔNG HÀN", keyword: "THỊNH VƯỢNG", lucky: "88", gift: "+888K Năng Lượng Tài Lộc", msg: "Lì xì đầy tay, ý tưởng sáng tạo tuôn trào! Một dự án cá nhân nhỏ bạn ấp ủ trong 2027 có thể tạo nên bất ngờ lớn." },
    { que: "QUẺ HỎA LONG • RỒNG PHUN LỬA CHIẾN THẮNG", keyword: "TỰ TIN", lucky: "07", gift: "+500% Khí Thế Cầu Rồng", msg: "Cầu Rồng đã thắp sáng đường đi cho bạn! Mạnh dạn thử những điều mới mẻ trong 2027 — cơ hội luôn mỉm cười với người dám bắt đầu." },
    { que: "QUẺ AN KHANG • VỮNG TÂM BỀN CHÍ", keyword: "BỀN BỈ", lucky: "18", gift: "+100% Sức Khỏe", msg: "Không có bài toán khó nào thắng nổi sự kiên trì thông minh. Năm 2027 hãy chăm sóc giấc ngủ tốt và tin vào năng lực của bản thân nhé!" },
    { que: "QUẺ VŨ TRỤ • ÁNH SAO DẪN LỐI", keyword: "TỎA SÁNG", lucky: "01", gift: "+2027 Ánh Sao Dẫn Lối", msg: "Một chương mới rực rỡ chính thức mở ra từ 00:00 hôm nay. Chúc bạn luôn giữ được ngọn lửa tò mò và trái tim ấm áp suốt 365 ngày 2027!" }
  ];

  function getThemeClass(themeId) {
    return (ENV_THEMES.find(t => t.id === themeId) || ENV_THEMES[0]).cls;
  }

  // Parse incoming personalized New Year letter from URL (?to=&from=&msg=&theme=&seal=&bonus=)
  const params = new URLSearchParams(window.location.search);
  const incomingLetter = params.get("to")
    ? {
        to: params.get("to").slice(0, 40),
        from: (params.get("from") || "Một người bạn từ 12/26 Lab").slice(0, 40),
        msg: (params.get("msg") || "Chúc bạn một năm mới 2027 thật rực rỡ, bình an, học giỏi và mọi điều ước đều thành hiện thực! 🎆").slice(0, 260),
        theme: ENV_THEMES.some(t => t.id === params.get("theme")) ? params.get("theme") : "royal",
        seal: params.get("seal") ? params.get("seal").slice(0, 4) : "🐉",
        bonus: (params.get("bonus") || "").slice(0, 60)
      }
    : null;

  let playerName = incomingLetter ? incomingLetter.to : "Bạn";
  let playerOutfitId = "aodai";

  function syncPyroButtons(unlocked) {
    if (unlocked) {
      hudPyroStatus.classList.remove("locked");
      hudPyroStatus.classList.add("gold");
      hudPyroStatus.innerHTML = `🎆 <span class="hide-sm">Đang khai hỏa 2027!</span>`;
      btnQuickFw.classList.remove("locked");
      btnQuickDragon.classList.remove("locked");
      btnQuickFw.title = "Bắn loạt pháo hoa!";
      btnQuickDragon.title = "Cầu Rồng phun lửa!";
    } else {
      hudPyroStatus.classList.add("locked");
      hudPyroStatus.classList.remove("gold");
      hudPyroStatus.innerHTML = `🔒 <span class="hide-sm">Khai hỏa 00:00 GMT+7</span>`;
      btnQuickFw.classList.add("locked");
      btnQuickDragon.classList.add("locked");
      btnQuickFw.title = "Pháo hoa sẽ mở khóa đúng 00:00:00 GMT+7!";
      btnQuickDragon.title = "Cầu Rồng phun lửa đúng 00:00:00 GMT+7!";
    }
  }

  // Boot Pixel Art World Engine
  const world = window.DANANG_2027_ENGINE.createEngine(canvas, {
    onCountdownTick(str, unlocked) {
      hudCdTime.textContent = str;
      syncPyroButtons(unlocked);
    },
    onPyroLockChange(unlocked) {
      syncPyroButtons(unlocked);
    },
    onZoneChange(zone) {
      if (zone) {
        interactText.textContent = `${zone.icon} ${zone.prompt}`;
        interactPrompt.classList.remove("hidden");
      } else {
        interactPrompt.classList.add("hidden");
      }
    },
    onOpenZone(zoneId) {
      openBoothModal(zoneId);
    },
    onLanternTap(lantern) {
      handleLanternTap(lantern);
    },
    onToast(msg) {
      showToast(msg);
    },
    onFinaleState(st) {
      if (st.phase === "counting") {
        finaleOverlay.classList.remove("hidden");
        finaleOverlay.innerHTML = `<div class="finale-number" key="${st.num}">${st.num}</div>`;
      } else if (st.phase === "celebrate") {
        finaleOverlay.classList.remove("hidden");
        finaleOverlay.innerHTML = `
          <div class="finale-banner">
            <h2>🎆 CHÚC MỪNG NĂM MỚI 2027! 🐉</h2>
            <p>Chúc <strong>${esc(playerName)}</strong> &amp; gia đình một năm 2027 bùng nổ rực rỡ, vạn sự như ý!</p>
            ${st.isDemo ? `<p style="font-size:0.78rem;color:#fde68a;margin-top:6px;">(Đang xem thử chế độ Demo — Pháo hoa thật sẽ tự khai hỏa đúng 00:00 GMT+7)</p>` : ""}
          </div>
        `;
      } else {
        finaleOverlay.classList.add("hidden");
        finaleOverlay.innerHTML = "";
      }
    }
  });

  // Expose world & lantern reveal API globally so Firebase multiplayer can hook directly in!
  window.DANANG_2027_WORLD = world;
  let remoteLanternRequestHandler = null;
  window.DANANG_2027_LANTERN_API = {
    onSendRevealRequest(fn) { remoteLanternRequestHandler = fn; },
    receiveRevealRequest(payload) { openOwnerRevealPrompt(payload); },
    receiveRevealDecision({ lanternId, accepted, ownerName, wish }) {
      if (accepted) {
        world.markLanternRevealed(lanternId);
        window.AUDIO_2027.playChime();
        openWishResultModal({
          title: `✨ ${ownerName} đã bật mí điều ước cho bạn!`,
          wish,
          accepted: true
        });
      } else {
        openWishResultModal({
          title: `🤫 ${ownerName} từ chối bật mí!`,
          wish: "Bí mật sao mà bật mí được haha",
          accepted: false
        });
      }
    }
  };
  syncPyroButtons(world.isPyroUnlocked());

  // -------------------------------------------------------
  // Secret Sky Lantern Wish Reveal Flow (Owner Approval!)
  // -------------------------------------------------------
  function openWishResultModal({ title, wish, accepted }) {
    boothCard.innerHTML = `
      <div class="modal-top">
        <div>
          <h2>${esc(title)}</h2>
          <p>${accepted ? "Điều ước đã được chủ nhân cho phép xem công khai với bạn ✨" : "Chủ nhân chiếc đèn trời muốn giữ bí mật điều ước 2027 này!"}</p>
        </div>
        <button class="modal-close" type="button" data-close-booth="true">✕</button>
      </div>
      <div class="lixi-box ${accepted ? "env-theme-gold" : "env-theme-danang"}" style="margin-bottom:14px;">
        <div class="lixi-badge">${accepted ? "🏮 ĐIỀU ƯỚC ĐƯỢC BẬT MÍ 2027" : "🔒 BÍ MẬT NĂM MỚI 2027"}</div>
        <p class="lixi-msg" style="font-size:1.05rem;font-weight:700;margin-bottom:0;">"${esc(wish)}"</p>
      </div>
      <button type="button" class="g-btn g-btn-gold" style="width:100%;" data-close-booth="true">Đóng lại</button>
    `;
    boothModal.classList.remove("hidden");
    boothCard.querySelectorAll("[data-close-booth]").forEach(b => b.addEventListener("click", closeBoothModal));
  }

  function openOwnerRevealPrompt({ lantern, requesterName, onAccept, onDecline }) {
    window.AUDIO_2027.playChime();
    boothCard.innerHTML = `
      <div class="modal-top">
        <div>
          <h2>🏮 Có người vừa chạm vào đèn trời của bạn!</h2>
          <p>Bạn <strong>${esc(requesterName)}</strong> đang tò mò muốn xem điều ước năm mới 2027 trên chiếc đèn này.</p>
        </div>
        <button class="modal-close" type="button" data-close-booth="true">✕</button>
      </div>

      <div style="background:var(--panel-2);border:1.5px solid rgba(251,191,36,0.45);border-radius:14px;padding:14px 16px;margin-bottom:16px;text-align:center;">
        <div style="font-size:0.95rem;font-weight:800;color:#fde68a;margin-bottom:8px;">
          Bạn có muốn bật mí điều ước này cho bạn <span style="color:#ffffff;">${esc(requesterName)}</span> không?
        </div>
        <div style="font-size:0.82rem;color:var(--text-soft);font-style:italic;">
          (Điều ước của bạn: "${esc(lantern.wish)}")
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button id="rv-accept" class="g-btn g-btn-gold" style="flex:1;" type="button">✨ Có, bật mí luôn!</button>
        <button id="rv-decline" class="g-btn g-btn-ghost" style="flex:1;" type="button">🤫 Không, giữ bí mật</button>
      </div>
    `;
    boothModal.classList.remove("hidden");
    boothCard.querySelector("[data-close-booth]").addEventListener("click", () => {
      closeBoothModal();
      onDecline && onDecline();
    });
    boothCard.querySelector("#rv-accept").addEventListener("click", () => {
      closeBoothModal();
      onAccept && onAccept();
    });
    boothCard.querySelector("#rv-decline").addEventListener("click", () => {
      closeBoothModal();
      onDecline && onDecline();
    });
  }

  function handleLanternTap(lantern) {
    if (lantern.isMine) {
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>🏮 Đèn Trời Ước Nguyện Của Bạn</h2>
            <p>Chỉ mình bạn thấy vòng hào quang vàng đặc biệt trên chiếc đèn này — người khác phải xin phép mới đọc được điều ước!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>
        <div class="lixi-box env-theme-gold" style="margin-bottom:14px;">
          <div class="lixi-badge">🔒 BÍ MẬT CỦA ${esc(playerName.toUpperCase())}</div>
          <p class="lixi-msg" style="font-size:1.02rem;font-weight:700;margin-bottom:0;">"${esc(lantern.wish)}"</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button id="my-ln-demo-ask" class="g-btn g-btn-ghost" style="flex:1;" type="button">👀 Xem thử khi bạn khác ấn vào đèn</button>
          <button class="g-btn g-btn-gold" type="button" data-close-booth="true">Đóng</button>
        </div>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelectorAll("[data-close-booth]").forEach(b => b.addEventListener("click", closeBoothModal));
      boothCard.querySelector("#my-ln-demo-ask").addEventListener("click", () => {
        openOwnerRevealPrompt({
          lantern,
          requesterName: "Minh Anh",
          onAccept: () => {
            openWishResultModal({
              title: `✨ Bạn đã bật mí điều ước cho Minh Anh!`,
              wish: lantern.wish,
              accepted: true
            });
          },
          onDecline: () => {
            openWishResultModal({
              title: `🤫 Đã giữ bí mật với Minh Anh!`,
              wish: "Bí mật sao mà bật mí được haha",
              accepted: false
            });
          }
        });
      });
      return;
    }

    // Another player's lantern!
    if (lantern.isPublic) {
      openWishResultModal({
        title: `🏮 Điều ước công khai của ${lantern.author}`,
        wish: lantern.wish,
        accepted: true
      });
      return;
    }
    if (lantern.revealedToMe) {
      openWishResultModal({
        title: `✨ Điều ước của ${lantern.author}`,
        wish: lantern.wish,
        accepted: true
      });
      return;
    }

    // If Firebase multiplayer handler is attached, send real-time permission request to lantern owner!
    if (typeof remoteLanternRequestHandler === "function") {
      remoteLanternRequestHandler({
        lanternId: lantern.id,
        ownerUid: lantern.ownerUid,
        ownerName: lantern.author,
        requesterName: playerName
      });
    } else {
      // Offline / local fallback: simulate owner prompt
      openOwnerRevealPrompt({
        lantern,
        requesterName: playerName,
        onAccept: () => {
          world.markLanternRevealed(lantern.id);
          openWishResultModal({
            title: `✨ ${lantern.author} đã bật mí điều ước cho bạn!`,
            wish: lantern.wish,
            accepted: true
          });
        },
        onDecline: () => {
          openWishResultModal({
            title: `🤫 ${lantern.author} từ chối bật mí!`,
            wish: "Bí mật sao mà bật mí được haha",
            accepted: false
          });
        }
      });
    }
  }

  function syncSoundBtn() {
    const on = window.AUDIO_2027.isEnabled();
    hudSoundBtn.innerHTML = `${on ? "🔊" : "🔇"} <span class="hide-sm">${on ? "Đang bật" : "Âm thanh"}</span>`;
  }

  // -------------------------------------------------------
  // Fullscreen Interactive Red Envelope Unboxer (?to=... & Preview)
  // -------------------------------------------------------
  function openEnvelopeUnbox(letter, opts = {}) {
    const isPreview = !!opts.isPreview;
    const themeCls = getThemeClass(letter.theme);
    const seal = letter.seal || "🐉";

    unboxOverlay.innerHTML = `
      <div class="unbox-stage">
        <div class="unbox-kicker">
          ${isPreview ? "👁 XEM THỬ CẢM GIÁC BẠN BÈ NHẬN BAO LÌ XÌ" : "✨ BẠN NHẬN ĐƯỢC 1 BAO LÌ XÌ CHÚC TẾT 2027 ✨"}
        </div>
        <button id="sealed-env-trigger" type="button" class="sealed-envelope-btn ${themeCls}">
          <span class="sealed-flap"></span>
          <span class="sealed-wax">${esc(seal)}</span>
          <div class="sealed-names">
            <div class="to-line">Gửi: ${esc(letter.to)}</div>
            <div class="from-line">Từ: ${esc(letter.from)}</div>
          </div>
          <span class="sealed-cta">👆 CHẠM ĐỂ BÓC NGAY</span>
        </button>
        <div style="font-size:0.8rem;color:#cbd5e1;">
          ${isPreview ? "Chạm vào bao lì xì ở trên để test hiệu ứng mở phong bì!" : "Chạm vào bao lì xì để mở lời chúc từ Phố Đêm Đà Nẵng 2027 🐉"}
        </div>
        ${isPreview ? `<button id="unbox-cancel-preview" class="g-btn g-btn-ghost" style="margin-top:12px;" type="button">← Quay lại chỉnh sửa</button>` : ""}
      </div>
    `;
    unboxOverlay.classList.remove("hidden");

    unboxOverlay.querySelector("#unbox-cancel-preview")?.addEventListener("click", () => {
      unboxOverlay.classList.add("hidden");
      unboxOverlay.innerHTML = "";
    });

    const triggerBtn = unboxOverlay.querySelector("#sealed-env-trigger");
    triggerBtn.addEventListener("click", () => {
      if (triggerBtn.classList.contains("opening")) return;
      // Opening the envelope is a user gesture -> unlock festive audio automatically!
      if (!window.AUDIO_2027.isEnabled()) {
        window.AUDIO_2027.setEnabled(true);
        syncSoundBtn();
      }
      window.AUDIO_2027.playEnvelopeOpen();
      triggerBtn.classList.add("opening");

      setTimeout(() => {
        spawnDomSparkles();
        unboxOverlay.innerHTML = `
          <div class="unbox-stage">
            <div class="opened-letter-card ${themeCls}">
              <div class="opened-seal-big">${esc(seal)}</div>
              <div class="lixi-badge">✨ THƯ CHÚC MỪNG NĂM MỚI 2027 ✨</div>
              <h3 class="lixi-title">Thân gửi ${esc(letter.to)} 🎆</h3>
              <p class="lixi-msg">"${esc(letter.msg)}"</p>
              ${letter.bonus ? `<div class="opened-bonus-pill">${esc(letter.bonus)}</div>` : ""}
              <div class="lixi-meta" style="margin-top:10px;">
                <span>— Gửi từ: <strong>${esc(letter.from)}</strong> • Đà Nẵng 2027 —</span>
              </div>
            </div>

            ${isPreview ? `
              <button id="unbox-done-preview" class="g-btn g-btn-gold" style="width:100%;" type="button">
                ✅ Tuyệt vời! Quay lại lấy Link gửi bạn bè
              </button>
            ` : `
              <div style="display:flex;flex-direction:column;gap:10px;">
                <button id="unbox-enter-world" class="g-btn g-btn-gold" style="width:100%;" type="button">
                  🐉 Vào dạo Phố Đà Nẵng 2027 ngay!
                </button>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button id="unbox-reply" class="g-btn g-btn-ghost" style="flex:1;" type="button">
                    💌 Gửi bao lì xì lại
                  </button>
                  <button id="unbox-pick-avatar" class="g-btn g-btn-ghost" type="button">
                    👕 Đổi nhân vật
                  </button>
                </div>
              </div>
            `}
          </div>
        `;

        if (isPreview) {
          unboxOverlay.querySelector("#unbox-done-preview").addEventListener("click", () => {
            unboxOverlay.classList.add("hidden");
            unboxOverlay.innerHTML = "";
          });
        } else {
          const enterWorldDirect = (openReply = false) => {
            playerName = letter.to || "Bạn";
            world.setPlayerProfile(playerName, playerOutfitId);
            unboxOverlay.classList.add("hidden");
            unboxOverlay.innerHTML = "";
            entryModal.classList.add("hidden");
            world.setPlayerSpeech(`Cảm ơn ${letter.from} nhé! 🧧`);
            window.DANANG_2027_MP?.join();
            if (openReply) {
              openBoothModal("mailbox", { replyTo: letter.from, replyFrom: letter.to });
            } else {
              showToast(`✨ Chào mừng ${playerName} đến Phố Bạch Đằng Đà Nẵng 2027!`);
            }
          };

          unboxOverlay.querySelector("#unbox-enter-world").addEventListener("click", () => enterWorldDirect(false));
          unboxOverlay.querySelector("#unbox-reply").addEventListener("click", () => enterWorldDirect(true));
          unboxOverlay.querySelector("#unbox-pick-avatar").addEventListener("click", () => {
            unboxOverlay.classList.add("hidden");
            unboxOverlay.innerHTML = "";
            entryNameInput.value = letter.to || "Bạn";
            entryModal.classList.remove("hidden");
          });
        }
      }, 650);
    });
  }

  // -------------------------------------------------------
  // Entry / Character Picker Modal
  // -------------------------------------------------------
  const outfitPicker = document.getElementById("outfit-picker");
  const entryNameInput = document.getElementById("entry-name");
  if (incomingLetter) {
    entryNameInput.value = incomingLetter.to;
    // DIRECTLY show the Sealed Red Envelope instead of Character Picker!
    entryModal.classList.add("hidden");
    openEnvelopeUnbox(incomingLetter, { isPreview: false });
  } else {
    try {
      const savedName = localStorage.getItem("lab_1226_player_name");
      if (savedName) entryNameInput.value = savedName;
    } catch {}
  }

  function renderOutfits() {
    outfitPicker.innerHTML = world.OUTFITS.map(o => `
      <button type="button" class="outfit-btn ${o.id === playerOutfitId ? "active" : ""}" data-oid="${o.id}">
        <span class="outfit-dot" style="background:linear-gradient(135deg,${o.body} 65%,${o.trim} 65%);"></span>
        <span>${esc(o.name)}</span>
      </button>
    `).join("");
    outfitPicker.querySelectorAll("[data-oid]").forEach(btn => {
      btn.addEventListener("click", () => {
        playerOutfitId = btn.getAttribute("data-oid");
        renderOutfits();
      });
    });
  }
  renderOutfits();

  document.getElementById("entry-form").addEventListener("submit", (e) => {
    e.preventDefault();
    playerName = entryNameInput.value.trim() || "Bạn";
    try { localStorage.setItem("lab_1226_player_name", playerName); } catch {}
    world.setPlayerProfile(playerName, playerOutfitId);

    const soundOn = document.getElementById("entry-sound").checked;
    window.AUDIO_2027.setEnabled(soundOn);
    syncSoundBtn();

    entryModal.classList.add("hidden");
    world.setPlayerSpeech(`Chào Đà Nẵng 2027! 🐉`);
    window.DANANG_2027_MP?.join();
    // Strictly respect 00:00 GMT+7 gate: only fire welcome salvo if midnight has already arrived!
    if (world.isPyroUnlocked()) {
      world.launchSalvo(4);
    }
    showToast(`✨ Chào mừng ${playerName} đến Phố Bạch Đằng! Pháo hoa & Cầu Rồng sẽ khai hỏa đúng 00:00 GMT+7!`);
  });

  // -------------------------------------------------------
  // Top HUD, Quick Teleport, Mobile D-Pad & Quick Buttons
  // -------------------------------------------------------
  hudSoundBtn.addEventListener("click", () => {
    window.AUDIO_2027.setEnabled(!window.AUDIO_2027.isEnabled());
    syncSoundBtn();
    showToast(window.AUDIO_2027.isEnabled() ? "🔊 Đã bật âm thanh lễ hội!" : "🔇 Đã tắt âm thanh.");
  });

  hudFsBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  hudPyroStatus.addEventListener("click", () => {
    openBoothModal("stage");
  });

  // Wire Online Friends HUD Pill & Incognito Warning (binds cleanly once multiplayer2027.js loads!)
  let onlineHudBound = false;
  function bindOnlineHud() {
    if (onlineHudBound || !window.DANANG_2027_MP) return;
    onlineHudBound = true;
    window.DANANG_2027_MP.onOnlineChange((list, status) => {
      if (status === "online") {
        hudOnlineBtn.classList.remove("offline");
        hudOnlineCount.innerHTML = `${list.length} <span class="hide-sm">đang dạo phố</span>`;
      } else {
        hudOnlineBtn.classList.add("offline");
        hudOnlineCount.innerHTML = `Offline`;
      }
    });
    window.DANANG_2027_MP.onIncognitoDetected((isInc) => {
      if (!isInc) return;
      document.getElementById("entry-incognito-warn")?.classList.remove("hidden");
    });
  }
  window.addEventListener("load", bindOnlineHud);
  setTimeout(bindOnlineHud, 300);

  hudOnlineBtn.addEventListener("click", () => {
    openBoothModal("friends");
  });

  interactPrompt.addEventListener("click", () => {
    const z = world.getActiveZone();
    if (z) openBoothModal(z.id);
  });

  document.querySelectorAll("[data-goto]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-goto");
      world.walkToZone(id, true);
      showToast("🚶 Nhân vật đang đi tới khu vực bạn chọn...");
    });
  });

  btnQuickFw.addEventListener("click", () => world.launchSalvo(5));
  btnQuickDragon.addEventListener("click", () => {
    if (world.triggerDragonFire(4)) {
      showToast("🐉🔥 Cầu Rồng Đà Nẵng phun lửa đón 2027!");
    }
  });
  document.getElementById("btn-quick-chat").addEventListener("click", () => openBoothModal("chat"));

  // Bind Mobile 360° Virtual Analog Joystick (Multi-touch Pointer Capture!)
  const joyEl = document.getElementById("mobile-joystick");
  const joyKnob = document.getElementById("joystick-knob");
  if (joyEl && joyKnob) {
    let joyPointerId = null;
    const maxRadius = 36;

    function updateJoyFromPointer(clientX, clientY) {
      const rect = joyEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxRadius) {
        dx = (dx / dist) * maxRadius;
        dy = (dy / dist) * maxRadius;
      }
      joyKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      world.setJoystick(dx / maxRadius, dy / maxRadius);
    }

    function resetJoy() {
      joyPointerId = null;
      joyEl.classList.remove("dragging");
      joyKnob.style.transform = "translate3d(0, 0, 0)";
      world.setJoystick(0, 0);
    }

    joyEl.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      joyPointerId = e.pointerId;
      joyEl.classList.add("dragging");
      try { joyEl.setPointerCapture(e.pointerId); } catch {}
      updateJoyFromPointer(e.clientX, e.clientY);
    });

    joyEl.addEventListener("pointermove", (e) => {
      if (e.pointerId !== joyPointerId) return;
      e.preventDefault();
      updateJoyFromPointer(e.clientX, e.clientY);
    });

    joyEl.addEventListener("pointerup", (e) => {
      if (e.pointerId !== joyPointerId) return;
      resetJoy();
    });
    joyEl.addEventListener("pointercancel", (e) => {
      if (e.pointerId !== joyPointerId) return;
      resetJoy();
    });
  }

  // -------------------------------------------------------
  // Booth Modals (Lanterns, Interactive Lì Xì Picker, Custom Mailbox, Stage, Chat)
  // -------------------------------------------------------
  function closeBoothModal() {
    window.MINIGAMES_2027?.cleanup();
    boothModal.classList.add("hidden");
    boothCard.classList.remove("wide");
    boothCard.innerHTML = "";
  }

  boothModal.addEventListener("click", (e) => {
    if (e.target === boothModal) closeBoothModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !boothModal.classList.contains("hidden")) closeBoothModal();
  });

  // Generate downloadable Story PNG card for 2027 Fortune!
  function downloadFortuneCardPng(fortune) {
    const c = document.createElement("canvas");
    c.width = 720;
    c.height = 960;
    const g = c.getContext("2d");

    const bg = g.createLinearGradient(0, 0, 720, 960);
    bg.addColorStop(0, "#1e1038");
    bg.addColorStop(0.5, "#7f1d1d");
    bg.addColorStop(1, "#0f172a");
    g.fillStyle = bg;
    g.fillRect(0, 0, 720, 960);

    g.strokeStyle = "#fde047";
    g.lineWidth = 8;
    g.strokeRect(36, 36, 648, 888);

    g.fillStyle = "#fde68a";
    g.font = "bold 24px sans-serif";
    g.textAlign = "center";
    g.fillText("12/26 LAB • ĐÀ NẴNG COUNTDOWN 2027", 360, 115);

    g.fillStyle = "#ffffff";
    g.font = "900 92px sans-serif";
    g.fillText("2027", 360, 235);

    g.fillStyle = "#fef08a";
    g.font = "bold 26px sans-serif";
    g.fillText(fortune.que, 360, 315);

    g.fillStyle = "rgba(255,255,255,0.12)";
    g.fillRect(86, 365, 548, 78);
    g.fillStyle = "#fde047";
    g.font = "bold 30px sans-serif";
    g.fillText(`TỪ KHÓA: ${fortune.keyword}   •   SỐ MAY MẮN: ${fortune.lucky}`, 360, 415);

    g.fillStyle = "#f8fafc";
    g.font = "500 28px sans-serif";
    const words = fortune.msg.split(" ");
    let line = "", y = 520;
    for (const w of words) {
      const test = line + w + " ";
      if (g.measureText(test).width > 540 && line) {
        g.fillText(line.trim(), 360, y);
        line = w + " ";
        y += 44;
      } else line = test;
    }
    if (line) g.fillText(line.trim(), 360, y);

    g.fillStyle = "#fde68a";
    g.font = "bold 24px sans-serif";
    g.fillText(`Lì xì tinh thần: ${fortune.gift} • Dành cho ${playerName}`, 360, 815);
    g.fillStyle = "#cbd5e1";
    g.font = "20px monospace";
    g.fillText("namlucky.github.io/12-26-lab/2027.html", 360, 865);

    const a = document.createElement("a");
    a.download = `que-2027-${playerName.toLowerCase().replace(/[^a-z0-9]+/gi, "-")}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    showToast("📸 Đã tải thẻ ảnh Quẻ 2027 về máy để đăng Story!");
  }

  function openBoothModal(zoneId, opts = {}) {
    // ---------------------------------------------------
    // 1. BẾN THẢ ĐÈN TRỜI (Only user-released lanterns + Gold ★ CỦA BẠN badge!)
    // ---------------------------------------------------
    if (zoneId === "lanterns") {
      const myCount = world.getMyLanternCount();
      const isInc = !!(window.DANANG_2027_MP && window.DANANG_2027_MP.isIncognito());
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>🏮 Bến Thả Đèn Trời Sông Hàn</h2>
            <p>Đèn trời chỉ bay lên khi có người thật thả — đèn của bạn sẽ tỏa <strong>vòng hào quang vàng lấp lánh</strong> cực dễ nhận ra và được giữ bí mật điều ước!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>
        ${isInc ? `
          <div style="background:rgba(245,158,11,0.16);border:1.5px solid rgba(251,191,36,0.65);border-radius:12px;padding:10px 12px;margin-bottom:12px;font-size:0.8rem;line-height:1.5;color:#fef08a;">
            🕵️ <strong>Bạn đang sử dụng Tab Ẩn Danh!</strong> Toàn bộ dữ liệu (bao gồm <strong>điều ước &amp; đèn trời</strong> bạn thả) sẽ tự động tan biến ngay sau khi bạn thoát!
          </div>
        ` : ""}
        <form id="lantern-form">
          <label class="g-field">
            <span>Điều ước / Mục tiêu 2027 của bạn *</span>
            <input id="lantern-wish" type="text" maxlength="70" required placeholder="Ví dụ: Đỗ NV1 Đại học mơ ước, Toán 9+, gia đình bình an..." />
          </label>
          <label class="g-field">
            <span>Màu ánh sáng đèn trời</span>
            <select id="lantern-color">
              <option value="#fb923c">🟠 Cam ấm truyền thống</option>
              <option value="#facc15">🟡 Vàng kim tài lộc</option>
              <option value="#f87171">🔴 Đỏ may mắn</option>
              <option value="#f472b6">🩷 Hồng hạnh phúc</option>
            </select>
          </label>
          <label class="g-field">
            <span>Quyền xem điều ước trên đèn</span>
            <select id="lantern-privacy">
              <option value="secret">🔒 Bí mật — Ai ấn vào phải hỏi xin phép tôi trước!</option>
              <option value="public">🌍 Công khai — Mọi người bấm vào đọc được ngay (kể cả khi tôi thoát)</option>
            </select>
          </label>
          <button type="submit" class="g-btn g-btn-gold" style="width:100%;">🏮 Thả Đèn Trời ngay từ vị trí của bạn!</button>
        </form>
        ${myCount > 0 ? `
          <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.8rem;color:var(--muted);">
            <span>⭐ Hiện có <strong style="color:var(--gold);">${myCount}</strong> đèn trời của bạn đang tỏa sáng trên bầu trời.</span>
            <button id="clear-my-lanterns" class="choice-pill" type="button">🗑️ Xóa đèn cũ</button>
          </div>
        ` : ""}
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span style="font-size:0.75rem;color:var(--muted);">Tổng số đèn đang bay: <strong>${world.getLanterns().length}</strong></span>
          <button id="open-admin-sky" class="choice-pill" type="button">${isAdminAuthed() ? "🧹 Dọn bầu trời (Admin)" : "🔐 Quản trị bầu trời"}</button>
        </div>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
      boothCard.querySelector("#open-admin-sky")?.addEventListener("click", () => openBoothModal("admin-sky"));
      boothCard.querySelector("#clear-my-lanterns")?.addEventListener("click", () => {
        world.clearMyLanterns();
        closeBoothModal();
        showToast("🗑️ Đã dọn sạch đèn trời cũ trên bầu trời.");
      });
      boothCard.querySelector("#lantern-form").addEventListener("submit", (e) => {
        e.preventDefault();
        if (world.getMyLanternCount() >= 3) {
          showToast("⚠️ Mỗi người tối đa 3 đèn trời đang bay để bầu trời luôn đẹp (hãy bấm 'Xóa đèn cũ' nếu muốn thả mới)!");
          return;
        }
        const wish = boothCard.querySelector("#lantern-wish").value.trim();
        const color = boothCard.querySelector("#lantern-color").value;
        const isPublic = boothCard.querySelector("#lantern-privacy")?.value === "public";
        if (!wish) return;
        world.releaseLantern(playerName, wish, color, { isMine: true, isPublic });
        world.setPlayerSpeech("🏮 Đã thả đèn ước nguyện 2027!");
        window.DANANG_2027_MP?.syncNow();
        closeBoothModal();
        showToast(`🏮 Đèn trời tỏa hào quang vàng của bạn đang bay lên bầu trời!`);
      });
      return;
    }

    // ---------------------------------------------------
    // 1B. QUẢN TRỊ DỌN BẦU TRỜI & PHÒNG GAME (ADMIN PASSWORD PROTECTED)
    // ---------------------------------------------------
    if (zoneId === "admin-sky") {
      if (!isAdminAuthed()) {
        boothCard.innerHTML = `
          <div class="modal-top">
            <div>
              <h2>🔐 Đăng Nhập Quản Trị Bầu Trời</h2>
              <p>Chỉ tác giả 12/26 Lab mới có quyền dọn đèn trời &amp; phòng game trên Firebase.</p>
            </div>
            <button class="modal-close" type="button" data-close-booth="true">✕</button>
          </div>
          <form id="admin-sky-login">
            <label class="g-field">
              <span>Mật khẩu quản trị</span>
              <input id="admin-sky-pwd" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu quản trị..." required />
            </label>
            <div id="admin-sky-err" class="hidden" style="color:#f87171;font-size:0.82rem;font-weight:700;margin-bottom:10px;">
              ❌ Mật khẩu không đúng! Vui lòng thử lại.
            </div>
            <div style="display:flex;gap:8px;">
              <button type="submit" class="g-btn g-btn-gold" style="flex:1;">🔓 Mở Bảng Dọn Bầu Trời</button>
              <button type="button" class="g-btn g-btn-ghost" id="admin-back-ln">← Quay lại</button>
            </div>
          </form>
        `;
        boothModal.classList.remove("hidden");
        boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
        boothCard.querySelector("#admin-back-ln").addEventListener("click", () => openBoothModal("lanterns"));
        const pwdIn = boothCard.querySelector("#admin-sky-pwd");
        pwdIn?.focus();
        boothCard.querySelector("#admin-sky-login").addEventListener("submit", (e) => {
          e.preventDefault();
          const hash = sha256Hex(ADMIN_SALT + pwdIn.value.trim());
          if (hash === ADMIN_PWD_HASH) {
            setAdminAuthed(true);
            showToast("🔓 Đã đăng nhập quyền Quản trị 12/26 Lab!");
            openBoothModal("admin-sky");
          } else {
            boothCard.querySelector("#admin-sky-err").classList.remove("hidden");
            pwdIn.value = "";
            pwdIn.focus();
          }
        });
        return;
      }

      const allLanterns = world.getLanterns();
      let confirmClearAll = false;
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>🧹 Bảng Dọn Bầu Trời (Admin 12/26 Lab)</h2>
            <p>Xóa từng đèn test/spam hoặc dọn sạch toàn bộ bầu trời trên Firebase theo thời gian thực.</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>

        <div class="friends-list" style="max-height:38dvh;">
          ${allLanterns.length === 0 ? `
            <div style="text-align:center;padding:20px 10px;color:var(--muted);font-size:0.86rem;">
              ✨ Bầu trời hiện đang hoàn toàn sạch sẽ (0 đèn trời)!
            </div>
          ` : allLanterns.map(l => `
            <div class="friend-row">
              <div class="friend-info" style="flex:1;">
                <span class="friend-swatch" style="background:${esc(l.color || "#fb923c")};"></span>
                <div style="min-width:0;">
                  <div class="friend-name">${esc(l.author)} <span style="font-size:0.7rem;color:#fde68a;">${l.isPublic ? "🌍 Công khai" : "🔒 Bí mật"}${l.isIncognito ? " • 🕵️ Ẩn danh" : ""}</span></div>
                  <div class="friend-sub">"${esc(l.wish)}"</div>
                </div>
              </div>
              <button type="button" class="choice-pill" style="border-color:#ef4444;color:#fca5a5;" data-admin-del="${esc(l.id)}">🗑️ Xóa</button>
            </div>
          `).join("")}
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <button id="admin-clear-all-ln" class="g-btn g-btn-gold" style="width:100%;" type="button" ${allLanterns.length === 0 ? "disabled" : ""}>
            🧹 Dọn sạch TẤT CẢ đèn trời (${allLanterns.length} đèn)
          </button>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="admin-clear-rooms" class="g-btn g-btn-ghost" style="flex:1;font-size:0.82rem;" type="button">🚪 Dọn sạch phòng game cũ</button>
            <button id="admin-logout" class="g-btn g-btn-ghost" style="font-size:0.82rem;" type="button">🔒 Đăng xuất</button>
          </div>
        </div>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);

      boothCard.querySelectorAll("[data-admin-del]").forEach(btn => {
        btn.addEventListener("click", () => {
          const lid = btn.getAttribute("data-admin-del");
          window.DANANG_2027_MP?.adminDeleteLantern(lid);
          showToast("🗑️ Đã xóa chiếc đèn trời khỏi bầu trời!");
          openBoothModal("admin-sky");
        });
      });

      const clearAllBtn = boothCard.querySelector("#admin-clear-all-ln");
      clearAllBtn?.addEventListener("click", () => {
        if (!confirmClearAll) {
          confirmClearAll = true;
          clearAllBtn.textContent = "⚠️ Bấm lần nữa để XÁC NHẬN xóa sạch bầu trời!";
          return;
        }
        window.DANANG_2027_MP?.adminClearAllLanterns();
        showToast("🧹 Đã dọn sạch toàn bộ đèn trời trên Firebase!");
        openBoothModal("admin-sky");
      });

      boothCard.querySelector("#admin-clear-rooms")?.addEventListener("click", () => {
        window.DANANG_2027_MP?.adminClearAllRooms();
        showToast("🚪 Đã dọn sạch toàn bộ phòng Bầu Cua / Nối Từ / Cá Ngựa cũ!");
      });

      boothCard.querySelector("#admin-logout")?.addEventListener("click", () => {
        setAdminAuthed(false);
        showToast("🔒 Đã đăng xuất quyền Quản trị.");
        openBoothModal("lanterns");
      });
      return;
    }

    // ---------------------------------------------------
    // 2. QUẦY ÔNG ĐỒ — INTERACTIVE 6-ENVELOPE PICKER & UNBOX!
    // ---------------------------------------------------
    if (zoneId === "fortune") {
      function renderEnvelopePicker() {
        boothCard.innerHTML = `
          <div class="modal-top">
            <div>
              <h2>🧧 Quầy Ông Đồ — Bốc Bao Lì Xì &amp; Gieo Quẻ 2027</h2>
              <p>Chạm chọn 1 trong 6 bao lì xì đỏ may mắn bên dưới để bóc quẻ đầu năm &amp; thông điệp vũ trụ 2027!</p>
            </div>
            <button class="modal-close" type="button" data-close-booth="true">✕</button>
          </div>
          <div class="envelope-picker-grid" id="lixi-grid">
            ${LIXI_ENVELOPES.map((env, idx) => `
              <button type="button" class="lixi-pick-card" data-env-idx="${idx}">
                <span class="lixi-pick-seal">${env.char}</span>
                <span class="lixi-pick-sub">🧧 ${env.sub}</span>
              </button>
            `).join("")}
          </div>
          <div style="text-align:center;font-size:0.78rem;color:var(--muted);margin-top:6px;">
            ✨ Mỗi bao lì xì ẩn chứa một Quẻ 2027, Con số may mắn &amp; Thẻ Story tải về máy!
          </div>
        `;
        boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);

        const cards = boothCard.querySelectorAll("[data-env-idx]");
        let picked = false;
        cards.forEach(card => {
          card.addEventListener("click", () => {
            if (picked) return;
            picked = true;
            const envIdx = Number(card.getAttribute("data-env-idx"));
            const chosenEnv = LIXI_ENVELOPES[envIdx];
            window.AUDIO_2027.playEnvelopeOpen();

            cards.forEach(other => {
              if (other === card) other.classList.add("shaking");
              else other.classList.add("faded");
            });

            setTimeout(() => {
              spawnDomSparkles();
              const fortune = FORTUNES_2027[Math.floor(Math.random() * FORTUNES_2027.length)];
              renderFortuneReveal(fortune, chosenEnv);
            }, 600);
          });
        });
      }

      function renderFortuneReveal(fortune, chosenEnv) {
        boothCard.innerHTML = `
          <div class="modal-top">
            <div>
              <h2>🧧 Đã bốc bao chữ "${esc(chosenEnv.char)}" — ${esc(chosenEnv.sub)}!</h2>
              <p>Thông điệp vũ trụ &amp; Quẻ đầu năm 2027 dành riêng cho <strong>${esc(playerName)}</strong></p>
            </div>
            <button class="modal-close" type="button" data-close-booth="true">✕</button>
          </div>
          <div class="lixi-box lixi-reveal-anim">
            <div class="lixi-badge">${esc(fortune.que)}</div>
            <h3 class="lixi-title">Từ khóa 2027: ${esc(fortune.keyword)}</h3>
            <p class="lixi-msg">${esc(fortune.msg)}</p>
            <div class="opened-bonus-pill">🎁 ${esc(fortune.gift)}</div>
            <div class="lixi-meta" style="margin-top:8px;">
              <span>🎯 Con số may mắn: <strong>${fortune.lucky}</strong></span>
              <span>• ✨ Người nhận: <strong>${esc(playerName)}</strong></span>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button id="ft-again" class="g-btn g-btn-gold" style="flex:1;" type="button">🧧 Bốc bao lì xì khác</button>
            <button id="ft-save" class="g-btn g-btn-ghost" type="button">📸 Tải ảnh Story</button>
          </div>
        `;
        boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
        boothCard.querySelector("#ft-again").addEventListener("click", renderEnvelopePicker);
        boothCard.querySelector("#ft-save").addEventListener("click", () => downloadFortuneCardPng(fortune));
      }

      boothModal.classList.remove("hidden");
      renderEnvelopePicker();
      return;
    }

    // ---------------------------------------------------
    // 3. HÒM THƯ CHÚC TẾT — RICH CUSTOMIZATION + DIRECT UNBOX LINK!
    // ---------------------------------------------------
    if (zoneId === "mailbox") {
      let selectedTheme = "royal";
      let selectedSeal = "🐉";
      let selectedBonus = ENV_BONUSES[2];

      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>💌 Thiết Kế Bao Lì Xì &amp; Thư Chúc Tết 2027</h2>
            <p>Khi bạn bè bấm link của bạn, họ sẽ <strong>bóc bao lì xì ngay lập tức</strong> với giao diện bạn tự thiết kế!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>

        <!-- Live Mini Envelope Preview -->
        <div id="lt-live-preview" class="mini-env-preview env-theme-royal"></div>

        <form id="letter-form">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <label class="g-field">
              <span>Người nhận *</span>
              <input id="lt-to" type="text" maxlength="40" required value="${esc(opts.replyTo || "")}" placeholder="Ví dụ: Minh Anh" />
            </label>
            <label class="g-field">
              <span>Người gửi *</span>
              <input id="lt-from" type="text" maxlength="40" required value="${esc(opts.replyFrom || playerName)}" />
            </label>
          </div>

          <div class="g-field" style="margin-bottom:6px;">
            <span>Kiểu phong bì lì xì</span>
          </div>
          <div class="pill-row" id="lt-theme-row">
            ${ENV_THEMES.map(t => `<button type="button" class="choice-pill ${t.id === selectedTheme ? "active" : ""}" data-theme="${t.id}">${t.label}</button>`).join("")}
          </div>

          <div class="g-field" style="margin-bottom:6px;">
            <span>Con dấu niêm phong</span>
          </div>
          <div class="pill-row" id="lt-seal-row">
            ${ENV_SEALS.map(s => `<button type="button" class="choice-pill ${s.id === selectedSeal ? "active" : ""}" data-seal="${s.id}">${s.label}</button>`).join("")}
          </div>

          <div class="g-field" style="margin-bottom:6px;">
            <span>Gợi ý mẫu lời chúc nhanh (1 chạm)</span>
          </div>
          <div class="pill-row" id="lt-tpl-row">
            ${WISH_TEMPLATES.map((tpl, i) => `<button type="button" class="choice-pill" data-tpl="${i}">${tpl.label}</button>`).join("")}
          </div>

          <label class="g-field">
            <span>Lời chúc năm mới 2027 *</span>
            <textarea id="lt-msg" rows="3" maxlength="240" required placeholder="Chúc cậu năm 2027 luôn vui vẻ, thi đâu thắng đó, đỗ NV1 nhé! 🎆"></textarea>
          </label>

          <label class="g-field">
            <span>Kèm "Lì xì tinh thần" vui nhộn</span>
            <select id="lt-bonus">
              ${ENV_BONUSES.map(b => `<option value="${esc(b)}" ${b === selectedBonus ? "selected" : ""}>${b || "— Không kèm lì xì ảo —"}</option>`).join("")}
            </select>
          </label>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="submit" class="g-btn g-btn-gold" style="flex:1;">✨ Tạo Link Bao Lì Xì</button>
            <button id="lt-preview-unbox" type="button" class="g-btn g-btn-ghost">👁 Xem thử bóc bao</button>
          </div>
        </form>

        <div id="lt-result" class="hidden" style="margin-top:14px;">
          <div style="font-size:0.82rem;font-weight:700;color:#86efac;">✅ Xong! Bạn bè mở link này sẽ bóc bao lì xì của bạn ngay lập tức:</div>
          <div id="lt-url-box" class="share-link-box"></div>
          <button id="lt-copy-btn" class="g-btn g-btn-ghost" style="width:100%;" type="button">📋 Sao chép đường link gửi Messenger / Zalo!</button>
        </div>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);

      const toIn = boothCard.querySelector("#lt-to");
      const fromIn = boothCard.querySelector("#lt-from");
      const msgIn = boothCard.querySelector("#lt-msg");
      const bonusSel = boothCard.querySelector("#lt-bonus");
      const previewBox = boothCard.querySelector("#lt-live-preview");

      function getDraftLetter() {
        return {
          to: toIn.value.trim() || "Người bạn thân mến",
          from: fromIn.value.trim() || playerName,
          msg: msgIn.value.trim() || "Chúc bạn năm mới 2027 rực rỡ, bình an và đạt mọi mục tiêu mơ ước! 🎆",
          theme: selectedTheme,
          seal: selectedSeal,
          bonus: bonusSel.value
        };
      }

      function updateMiniPreview() {
        const d = getDraftLetter();
        previewBox.className = `mini-env-preview ${getThemeClass(d.theme)}`;
        previewBox.innerHTML = `
          <div class="mini-env-top">
            <span>${esc(d.seal)} Gửi: ${esc(d.to)}</span>
            <span>2027 🎆</span>
          </div>
          <div class="mini-env-msg">"${esc(d.msg.slice(0, 110))}${d.msg.length > 110 ? "…" : ""}"</div>
          <div class="mini-env-foot">
            <span>${d.bonus ? esc(d.bonus) : "✨ Thư Chúc Tết 2027"}</span>
            <span>— ${esc(d.from)}</span>
          </div>
        `;
      }
      updateMiniPreview();

      [toIn, fromIn, msgIn, bonusSel].forEach(el => el.addEventListener("input", updateMiniPreview));
      bonusSel.addEventListener("change", updateMiniPreview);

      boothCard.querySelectorAll("[data-theme]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedTheme = btn.getAttribute("data-theme");
          boothCard.querySelectorAll("[data-theme]").forEach(b => b.classList.toggle("active", b === btn));
          updateMiniPreview();
        });
      });

      boothCard.querySelectorAll("[data-seal]").forEach(btn => {
        btn.addEventListener("click", () => {
          selectedSeal = btn.getAttribute("data-seal");
          boothCard.querySelectorAll("[data-seal]").forEach(b => b.classList.toggle("active", b === btn));
          updateMiniPreview();
        });
      });

      boothCard.querySelectorAll("[data-tpl]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tpl = WISH_TEMPLATES[Number(btn.getAttribute("data-tpl"))];
          if (tpl) {
            msgIn.value = tpl.msg;
            updateMiniPreview();
          }
        });
      });

      boothCard.querySelector("#lt-preview-unbox").addEventListener("click", () => {
        openEnvelopeUnbox(getDraftLetter(), { isPreview: true });
      });

      boothCard.querySelector("#letter-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const d = getDraftLetter();
        const base = window.location.href.split("?")[0].split("#")[0];
        const q = new URLSearchParams({
          to: d.to,
          from: d.from,
          msg: d.msg,
          theme: d.theme,
          seal: d.seal
        });
        if (d.bonus) q.set("bonus", d.bonus);
        const shareUrl = `${base}?${q.toString()}`;
        boothCard.querySelector("#lt-url-box").textContent = shareUrl;
        boothCard.querySelector("#lt-result").classList.remove("hidden");
        window.AUDIO_2027.playChime();
        boothCard.querySelector("#lt-copy-btn").onclick = () => {
          navigator.clipboard?.writeText(shareUrl);
          showToast("📋 Đã sao chép link bao lì xì! Gửi bạn bè bóc ngay thôi!");
        };
      });
      return;
    }

    // ---------------------------------------------------
    // 4. QUẢNG TRƯỜNG CẦU RỒNG & SỚI MINIGAME NGÀY TẾT (NO DEMO SPOILER!)
    // ---------------------------------------------------
    if (zoneId === "stage") {
      const start2026 = new Date("2026-01-01T00:00:00+07:00").getTime();
      const end2026 = new Date("2027-01-01T00:00:00+07:00").getTime();
      const pct2026 = Math.min(100, Math.max(0, ((Date.now() - start2026) / (end2026 - start2026)) * 100)).toFixed(3);
      const unlocked = world.isPyroUnlocked();

      boothCard.classList.add("wide");
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>🎪 Quảng Trường Cầu Rồng — Sới Minigame Tết 2027</h2>
            <p>Chơi game Tết đua Top cùng bạn bè trong lúc chờ đúng <strong>00:00:00 GMT+7</strong> khai hỏa Pháo hoa &amp; Cầu Rồng!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>

        <div style="background:var(--panel-2);border:1px solid ${unlocked ? "rgba(34,197,94,0.45)" : "rgba(251,191,36,0.35)"};border-radius:12px;padding:9px 12px;margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;font-weight:700;margin-bottom:5px;gap:8px;flex-wrap:wrap;">
            <span>${unlocked ? "🎆 ĐÃ KHAI HỎA GIAO THỪA 2027!" : "🔒 Pháo hoa & Cầu Rồng sẽ khai hỏa bí mật đúng 00:00 GMT+7"}</span>
            <span style="color:var(--gold);">2026: ${pct2026}%</span>
          </div>
          <div style="height:6px;border-radius:999px;background:#090d16;overflow:hidden;">
            <div style="width:${Math.min(100, Number(pct2026))}%;height:100%;background:linear-gradient(90deg,#4f46e5,#fbbf24,#ec4899);"></div>
          </div>
          ${unlocked ? `
            <div style="display:flex;gap:8px;margin-top:8px;">
              <button id="st-fire" class="g-btn g-btn-gold" style="flex:1;padding:7px 10px;font-size:0.8rem;" type="button">🐉🔥 Cầu Rồng Phun Lửa</button>
              <button id="st-fw" class="g-btn g-btn-ghost" style="flex:1;padding:7px 10px;font-size:0.8rem;" type="button">🎆 Bắn 8 Loạt Pháo Hoa</button>
            </div>
          ` : ""}
        </div>

        <div id="minigame-hub-root"></div>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
      boothCard.querySelector("#st-fire")?.addEventListener("click", () => { closeBoothModal(); world.triggerDragonFire(5); });
      boothCard.querySelector("#st-fw")?.addEventListener("click", () => { closeBoothModal(); world.launchSalvo(8); });

      const hubRoot = boothCard.querySelector("#minigame-hub-root");
      if (window.MINIGAMES_2027 && hubRoot) {
        window.MINIGAMES_2027.mountHub(hubRoot, opts.tab || "baucua");
      }
      return;
    }

    // ---------------------------------------------------
    // 5. DANH SÁCH BẠN BÈ ĐANG ONLINE (FIREBASE MULTIPLAYER)
    // ---------------------------------------------------
    if (zoneId === "friends") {
      const list = window.DANANG_2027_MP ? window.DANANG_2027_MP.getOnlineList() : [];
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>🟢 Bạn Bè Đang Dạo Phố Đà Nẵng (${list.length})</h2>
            <p>Những người chơi thật đang cùng bạn đón Giao thừa 2027 theo thời gian thực (tên màu xanh lá trên phố)!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>
        ${list.length === 0 ? `
          <div style="text-align:center;padding:24px 12px;color:var(--muted);font-size:0.88rem;">
            Đang kết nối máy chủ Đà Nẵng 2027... Hãy gửi link trang này cho bạn bè để cùng vào dạo phố nhé!
          </div>
        ` : `
          <div class="friends-list">
            ${list.map(f => {
              const out = world.OUTFITS.find(o => o.id === f.outfitId) || world.OUTFITS[0];
              return `
                <div class="friend-row ${f.isMe ? "me" : ""}">
                  <div class="friend-info">
                    <span class="friend-swatch" style="background:linear-gradient(135deg,${out.body} 65%,${out.trim} 65%);"></span>
                    <div style="min-width:0;">
                      <div class="friend-name">${esc(f.name)} ${f.isMe ? "<span style='color:#fde047;font-size:0.75rem;'>(Bạn)</span>" : ""}</div>
                      <div class="friend-sub">${f.speech ? `💬 "${esc(f.speech)}"` : `👕 ${esc(out.name)}`}</div>
                    </div>
                  </div>
                  ${f.isMe
                    ? `<span style="font-size:0.74rem;color:#86efac;font-weight:800;">● Online</span>`
                    : `<button type="button" class="choice-pill" data-meet-x="${f.x}" data-meet-y="${f.yFrac ?? 0.5}" data-meet-name="${esc(f.name)}">🚶 Đi tới gặp</button>`}
                </div>
              `;
            }).join("")}
          </div>
        `}
        <button id="fr-copy-invite" class="g-btn g-btn-gold" style="width:100%;" type="button">
          🔗 Sao chép link rủ bạn bè vào Phố Đà Nẵng!
        </button>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
      boothCard.querySelectorAll("[data-meet-x]").forEach(btn => {
        btn.addEventListener("click", () => {
          const tx = Number(btn.getAttribute("data-meet-x"));
          const ty = Number(btn.getAttribute("data-meet-y"));
          const nm = btn.getAttribute("data-meet-name");
          world.walkToPoint(tx + 28, ty);
          closeBoothModal();
          showToast(`🚶 Nhân vật đang đi tới gặp ${nm}...`);
        });
      });
      boothCard.querySelector("#fr-copy-invite").addEventListener("click", () => {
        const cleanUrl = window.location.href.split("?")[0].split("#")[0];
        navigator.clipboard?.writeText(cleanUrl);
        showToast("📋 Đã copy link Phố Đà Nẵng 2027! Dán rủ bạn bè vào chơi chung ngay!");
      });
      return;
    }

    // ---------------------------------------------------
    // 6. BONG BÓNG THOẠI
    // ---------------------------------------------------
    if (zoneId === "chat") {
      boothCard.innerHTML = `
        <div class="modal-top">
          <div>
            <h2>💬 Bong Bóng Thoại Nhân Vật</h2>
            <p>Hiển thị lời chúc ngay trên đầu nhân vật Pixel — bạn bè online xung quanh sẽ thấy ngay lập tức!</p>
          </div>
          <button class="modal-close" type="button" data-close-booth="true">✕</button>
        </div>
        <form id="chat-form">
          <label class="g-field">
            <span>Nội dung muốn nói (tối đa 36 ký tự)</span>
            <input id="chat-msg" type="text" maxlength="36" required placeholder="Chúc mừng năm mới 2027!! 🎆" />
          </label>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
            ${["Hóng 00:00 Giao thừa quá!! ⏳", "Cầu Rồng Đà Nẵng đỉnh quá!! 🐉", "Đỗ NV1 thôi anh em ơi!! 🚀", "12/26 Lab mãi đỉnh 💻"].map(q =>
              `<button type="button" class="quick-loc-btn" data-qchat="${esc(q)}">${esc(q)}</button>`
            ).join("")}
          </div>
          <button type="submit" class="g-btn g-btn-gold" style="width:100%;">💬 Nói ngay!</button>
        </form>
      `;
      boothModal.classList.remove("hidden");
      boothCard.querySelector("[data-close-booth]").addEventListener("click", closeBoothModal);
      boothCard.querySelectorAll("[data-qchat]").forEach(b => {
        b.addEventListener("click", () => {
          world.setPlayerSpeech(b.getAttribute("data-qchat"));
          window.DANANG_2027_MP?.syncNow();
          closeBoothModal();
        });
      });
      boothCard.querySelector("#chat-form").addEventListener("submit", (e) => {
        e.preventDefault();
        world.setPlayerSpeech(boothCard.querySelector("#chat-msg").value);
        window.DANANG_2027_MP?.syncNow();
        closeBoothModal();
      });
    }
  }
})();
