/* =========================================================
   12/26 LAB — ĐÀ NẴNG 2027 PIXEL ART ENGINE
   Top-Down 2.5D Bạch Đằng Promenade + Sông Hàn + Cầu Rồng (Phun Lửa!)
   Firebase-Ready Multiplayer Hooks Built-In
   ========================================================= */

window.DANANG_2027_ENGINE = (function () {
  const TARGET_TS = new Date("2027-01-01T00:00:00+07:00").getTime();
  const LANTERNS_KEY = "lab_1226_my_lanterns_2027_v2";

  const WORLD_W = 1560;
  const OUTFITS = [
    { id: "aodai", name: "Áo dài Đỏ", body: "#dc2626", trim: "#fde047", pants: "#fef2f2", hair: "#1e1b4b" },
    { id: "lab", name: "12/26 Hoodie", body: "#4f46e5", trim: "#38bdf8", pants: "#1e293b", hair: "#0f172a" },
    { id: "gold", name: "Áo Vàng Tết", body: "#f59e0b", trim: "#fef08a", pants: "#334155", hair: "#271c19" },
    { id: "mint", name: "Áo khoác Xanh", body: "#059669", trim: "#a7f3d0", pants: "#1e293b", hair: "#3f2718" }
  ];

  // Pixel-matrix font for "2027" text firework!
  const TEXT_2027_BITMAP = [
    "11110011110011110011111",
    "00001010010000010000001",
    "11111010010011110000010",
    "10000010010010000000100",
    "11111011110011111001000"
  ];

  const NPC_DIALOGUES = [
    "Đúng 00:00 GMT+7 Cầu Rồng mới phun lửa nha! 🐉🔥",
    "Chúc 2027 đỗ NV1 Đại học nha!",
    "Đà Nẵng đêm Giao thừa đẹp xỉu ✨",
    "Hóng tới 00:00 bắn pháo hoa quá đi!! 🎆",
    "Ghé Quầy Ông Đồ bốc bao lì xì kìa 🧧",
    "Ra Bến Sông Hàn thả đèn trời ước nguyện đi 🏮",
    "12/26 Lab đỉnh thực sự! 💻",
    "Sắp sang năm mới 2027 rồi!! ⏳",
    "Viết bao lì xì chúc Tết gửi bạn bè đi 💌",
    "Chúc năm mới vạn sự bình an ❤️"
  ];

  function createEngine(canvas, callbacks) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, DPR = 1;

    // Layout ratios (recalculated on resize)
    let skyBottom = 220;
    let riverTop = 220;
    let riverBottom = 350;
    let walkTop = 365;
    let walkBottom = 600;

    // Camera
    let camX = 360;
    let shakeAmt = 0;
    let skyFlash = 0;
    let skyFlashColor = "#fde047";

    // Player state
    const player = {
      name: "Bạn",
      outfit: OUTFITS[0],
      x: 760,
      y: 480,
      vx: 0,
      vy: 0,
      dir: 1,
      walkPhase: 0,
      targetPos: null,
      pendingZone: null,
      speech: "",
      speechTimer: 0
    };

    // Firebase-ready remote players map (with smooth interpolation):
    // { [uid]: { uid, name, outfitId, x, yFrac, rx, ryFrac, dir, walkPhase, speech } }
    let remotePlayers = {};
    let netMoveCallback = null;
    let netLanternCallback = null;
    let netClearLanternsCallback = null;
    let lastNetEmit = 0;

    // Input state (keyboard + 360-degree mobile analog joystick)
    const keys = { up: false, down: false, left: false, right: false };
    const joy = { x: 0, y: 0 };

    // Interactive Zones (x in WORLD coords, yRatio inside walkable area)
    const ZONES = [
      { id: "lanterns", x: 250, yFrac: 0.24, radius: 66, icon: "🏮", label: "Bến Thả Đèn Trời", prompt: "Thả Đèn Trời Ước Nguyện 2027" },
      { id: "stage", x: 760, yFrac: 0.34, radius: 74, icon: "🎪", label: "Quảng Trường & Minigame", prompt: "Vào Sới Minigame Tết 2027 (Bầu Cua, Lì Xì, Nối Từ, Cá Ngựa)" },
      { id: "fortune", x: 1110, yFrac: 0.56, radius: 68, icon: "🧧", label: "Quầy Ông Đồ • Lì Xì", prompt: "Bốc Bao Lì Xì & Gieo Quẻ 2027" },
      { id: "mailbox", x: 1385, yFrac: 0.44, radius: 64, icon: "💌", label: "Hòm Thư Chúc Tết", prompt: "Thiết Kế Bao Lì Xì Chúc Tết" }
    ];

    function zoneY(z) {
      return walkTop + (walkBottom - walkTop) * z.yFrac;
    }

    // Entities
    const stars = [];
    const petals = [];
    const npcs = [];
    const rockets = [];
    const particles = [];
    const confetti = [];
    const lanterns = [];
    const fireParticles = [];

    // Dragon fire animation
    let dragonFireTimer = 0;

    // Countdown & Finale state
    let finaleActive = false;
    let finaleIsDemo = false;
    let finaleSecLeft = 0;
    let finaleTimerAccum = 0;
    let celebrated = false;
    let demoUnlocked = false;
    let celebrateBannerTimer = 0;
    let activeZoneId = null;
    let lastUnlockedState = null;

    function isRealMidnightReached() {
      return Date.now() >= TARGET_TS;
    }

    function isPyroUnlocked() {
      return isRealMidnightReached() || demoUnlocked;
    }

    function notifyPyroLocked() {
      const str = getCountdownShortString();
      callbacks.onToast && callbacks.onToast(`⏳ Còn ${str} tới 00:00 Giao thừa (GMT+7) — Pháo hoa & Cầu Rồng sẽ khai hỏa đúng Giao thừa!`);
    }

    // Init stars & petals
    function initEnvironment() {
      stars.length = 0;
      for (let i = 0; i < 120; i++) {
        stars.push({
          x: Math.random() * WORLD_W,
          y: Math.random() * 220,
          size: Math.random() < 0.25 ? 3 : 2,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.04
        });
      }
      petals.length = 0;
      for (let i = 0; i < 28; i++) {
        petals.push({
          x: Math.random() * WORLD_W,
          y: walkTop + Math.random() * 220,
          vx: -0.3 - Math.random() * 0.4,
          vy: 0.35 + Math.random() * 0.4,
          phase: Math.random() * 6
        });
      }
    }

    // Real Multiplayer only — NPCs disabled so only real online friends appear on Bạch Đằng Promenade!
    function initNpcs() {
      npcs.length = 0;
    }

    function getTabSessionUid() {
      const k = "lab_1226_mp_uid_2027";
      try {
        let u = sessionStorage.getItem(k);
        if (!u) {
          u = "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
          sessionStorage.setItem(k, u);
        }
        return u;
      } catch {
        return "u_local";
      }
    }
    const mySessionUid = getTabSessionUid();

    function getPersistentDeviceId() {
      const k = "lab_1226_device_id_2027";
      const ck = "lab1226_dev";
      try {
        const m = document.cookie.match(/(?:^|; )lab1226_dev=([^;]*)/);
        let d = localStorage.getItem(k) || (m ? decodeURIComponent(m[1]) : "");
        if (!d) {
          d = "dev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
        }
        localStorage.setItem(k, d);
        document.cookie = `${ck}=${encodeURIComponent(d)}; max-age=${60 * 60 * 24 * 30}; path=/; SameSite=Lax`;
        return d;
      } catch {
        return "dev_local";
      }
    }
    const myDeviceId = getPersistentDeviceId();

    // Sky lanterns ONLY appear when real users release them (zero auto-spawned NPC lanterns!)
    function initLanterns() {
      lanterns.length = 0;
      // When Firebase is active, world2027/lanterns is the live shared source of truth!
      if (typeof window.firebase !== "undefined") return;
      let saved = [];
      try {
        saved = JSON.parse(localStorage.getItem(LANTERNS_KEY) || "[]");
        if (!Array.isArray(saved)) saved = [];
      } catch {}
      saved.filter(item => item && item.ownerUid === mySessionUid).slice(-12).forEach((item, idx) => {
        const alt = 48 + ((idx * 29) % Math.max(40, Math.min(96, skyBottom - 80)));
        lanterns.push({
          id: item.id || `mine_${idx}`,
          ownerUid: mySessionUid,
          deviceId: myDeviceId,
          isPublic: !!item.isPublic,
          x: typeof item.x === "number" ? item.x : (220 + ((idx * 137) % (WORLD_W - 440))),
          y: alt,
          targetY: alt,
          vy: 0.25,
          sway: Math.random() * Math.PI * 2,
          author: item.author || "Bạn",
          wish: item.wish || "Chúc mừng năm mới 2027!",
          color: item.color || "#fb923c",
          size: 1.28,
          isMine: true,
          revealedToMe: true,
          sparks: [],
          highlightTimer: 0
        });
      });
    }

    function saveLanternLocally(item) {
      try {
        const cur = JSON.parse(localStorage.getItem(LANTERNS_KEY) || "[]");
        cur.push(item);
        localStorage.setItem(LANTERNS_KEY, JSON.stringify(cur.slice(-12)));
      } catch {}
    }

    function clearMyLanterns() {
      for (let i = lanterns.length - 1; i >= 0; i--) {
        if (lanterns[i].isMine) lanterns.splice(i, 1);
      }
      try { localStorage.removeItem(LANTERNS_KEY); } catch {}
      if (netClearLanternsCallback) netClearLanternsCallback();
    }

    // Deterministic hash so lanterns loaded from Firebase spread gracefully across the entire sky!
    function hashStr(s) {
      let h = 2166136261;
      const str = String(s || "");
      for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return (h >>> 0) / 4294967295;
    }

    // Pick a sky spot farthest from existing lanterns so new lanterns never clump!
    function pickOpenSkyTarget(seedStr) {
      const minY = Math.min(skyBottom - 70, 96);
      const maxY = Math.max(minY + 26, skyBottom - 52);
      let best = { x: 140 + hashStr(seedStr) * (WORLD_W - 280), y: minY + hashStr(seedStr + "_y") * (maxY - minY) };
      let bestMinDist = -1;
      for (let attempt = 0; attempt < 14; attempt++) {
        const cx = 120 + Math.random() * (WORLD_W - 240);
        const cy = minY + Math.random() * (maxY - minY);
        let minD = 9999;
        for (const other of lanterns) {
          const d = Math.hypot(cx - (other.targetX ?? other.x), cy - (other.targetY ?? other.y));
          if (d < minD) minD = d;
        }
        if (minD > bestMinDist) {
          bestMinDist = minD;
          best = { x: cx, y: cy };
        }
      }
      return best;
    }

    function releaseLantern(author, wish, color = "#fb923c", opts = {}) {
      const isMine = opts.isMine !== false;
      const id = opts.id || `ln_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      if (lanterns.some(l => l.id === id)) return null;

      const openSpot = pickOpenSkyTarget(id);
      // Freshly released lantern rises from the player's hands, then drifts naturally across the sky!
      const launchX = typeof opts.x === "number"
        ? opts.x
        : (player.x - camX) + camX * 0.85;
      const minY = Math.min(skyBottom - 70, 96);
      const maxY = Math.max(minY + 26, skyBottom - 52);
      const targetY = typeof opts.targetY === "number"
        ? Math.max(minY, Math.min(maxY, opts.targetY))
        : openSpot.y;
      const targetX = openSpot.x;

      // Existing lanterns already in sky start spread out across the whole sky instead of clumped!
      const startX = opts.alreadyInSky ? openSpot.x : launchX;
      const startY = opts.alreadyInSky ? targetY : (riverBottom - 14);
      const windDir = (hashStr(id + "_d") > 0.5 ? 1 : -1);
      const windSpd = (0.10 + hashStr(id + "_w") * 0.16) * windDir;

      const obj = {
        id,
        ownerUid: opts.ownerUid || mySessionUid,
        firebaseOwnerUid: opts.firebaseOwnerUid || opts.ownerUid || mySessionUid,
        deviceId: opts.deviceId || (isMine ? myDeviceId : null),
        isPublic: !!opts.isPublic,
        isIncognito: !!opts.isIncognito,
        x: startX,
        y: startY,
        targetX,
        targetY,
        ascending: !opts.alreadyInSky,
        vx: windSpd,
        vy: 0.52 + Math.random() * 0.14,
        sway: Math.random() * Math.PI * 2,
        author: author || player.name,
        wish: wish || "Chúc mừng năm mới 2027!",
        color,
        size: isMine ? 1.28 : 1.05,
        isMine,
        revealedToMe: isMine || !!opts.isPublic,
        sparks: [],
        highlightTimer: 0
      };
      lanterns.push(obj);
      if (isMine && !opts.skipPersist) {
        saveLanternLocally({ id: obj.id, ownerUid: mySessionUid, deviceId: myDeviceId, isPublic: obj.isPublic, x: Math.round(obj.x), author: obj.author, wish: obj.wish, color: obj.color });
        window.AUDIO_2027?.playChime();
        if (netLanternCallback) {
          netLanternCallback({
            id: obj.id,
            deviceId: myDeviceId,
            isPublic: obj.isPublic,
            author: obj.author,
            wish: obj.wish,
            color: obj.color,
            x: Math.round(obj.x)
          });
        }
      }
      return obj;
    }

    function addRemoteLantern(item) {
      if (!item || !item.wish) return;
      const existing = item.id ? lanterns.find(l => l.id === item.id) : null;
      if (existing) {
        // Keep ownerUid & privacy synced if owner reconnected!
        if (item.ownerUid) existing.ownerUid = item.ownerUid;
        if (item.firebaseOwnerUid) existing.firebaseOwnerUid = item.firebaseOwnerUid;
        if (typeof item.isPublic === "boolean") {
          existing.isPublic = item.isPublic;
          if (item.isPublic) existing.revealedToMe = true;
        }
        if (item.isMine !== undefined) existing.isMine = !!item.isMine;
        return;
      }
      const isMine = !!item.isMine;
      releaseLantern(item.author || "Bạn bè", item.wish, item.color || "#fb923c", {
        isMine,
        isPublic: !!item.isPublic,
        isIncognito: !!item.isIncognito,
        skipPersist: true,
        alreadyInSky: !!item.alreadyInSky,
        id: item.id,
        ownerUid: item.ownerUid || null,
        firebaseOwnerUid: item.firebaseOwnerUid || item.ownerUid || null,
        deviceId: item.deviceId || null,
        x: typeof item.x === "number" ? item.x : (180 + Math.random() * (WORLD_W - 360))
      });
    }

    function removeLanternById(lanternId) {
      const idx = lanterns.findIndex(l => l.id === lanternId);
      if (idx >= 0) lanterns.splice(idx, 1);
    }

    function markLanternRevealed(lanternId) {
      const l = lanterns.find(item => item.id === lanternId);
      if (l) {
        l.revealedToMe = true;
        l.highlightTimer = 9;
      }
      return l;
    }

    // -------------------------------------------------------
    // 5-Style Cinema Fireworks Engine
    // -------------------------------------------------------
    const FW_COLORS = ["#fde047", "#fb923c", "#f472b6", "#38bdf8", "#a78bfa", "#34d399", "#fb7185", "#ffffff"];

    function launchRocket(targetWorldX, targetY, style = "random") {
      const tx = targetWorldX !== undefined ? targetWorldX : camX + W * (0.14 + Math.random() * 0.72);
      const ty = targetY !== undefined ? targetY : 36 + Math.random() * (skyBottom * 0.62);
      rockets.push({
        x: tx + (Math.random() - 0.5) * 60,
        y: riverTop + 14,
        tx, ty,
        vx: (tx - (tx + (Math.random() - 0.5) * 30)) * 0.02,
        vy: -7.5 - Math.random() * 2.5,
        color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
        style,
        trail: []
      });
    }

    function explodeFirework(x, y, style = "random", colorOverride = null) {
      const styles = ["chrysanthemum", "willow", "ring", "heart"];
      const chosen = style === "random" ? styles[Math.floor(Math.random() * styles.length)] : style;
      const c1 = colorOverride || FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      const c2 = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];

      skyFlash = Math.min(0.32, skyFlash + 0.16);
      skyFlashColor = c1;
      shakeAmt = Math.min(8, shakeAmt + (chosen === "text2027" ? 7 : 3.2));
      window.AUDIO_2027?.playFireworkBoom(chosen === "text2027" ? 1.3 : 0.9);

      if (chosen === "text2027") {
        // Pixel matrix "2027" firework in the sky!
        const scale = Math.min(11, Math.max(6.5, W / 58));
        const rows = TEXT_2027_BITMAP.length;
        const cols = TEXT_2027_BITMAP[0].length;
        const startX = x - (cols * scale) / 2;
        const startY = y - (rows * scale) / 2;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (TEXT_2027_BITMAP[r][c] === "1") {
              particles.push({
                x: startX + c * scale,
                y: startY + r * scale,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                alpha: 1.35,
                decay: 0.0085,
                gravity: 0.008,
                drag: 0.99,
                color: c < 5 ? "#fde047" : c < 11 ? "#fb923c" : c < 17 ? "#f472b6" : "#38bdf8",
                size: 4
              });
            }
          }
        }
        return;
      }

      if (chosen === "heart") {
        const count = 64;
        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          particles.push({
            x, y,
            vx: hx * 0.22,
            vy: hy * 0.22,
            alpha: 1.1,
            decay: 0.013,
            gravity: 0.03,
            drag: 0.975,
            color: i % 4 === 0 ? "#fde047" : "#f43f5e",
            size: 3.4
          });
        }
        return;
      }

      if (chosen === "willow") {
        const count = 72;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
          const spd = 2.0 + Math.random() * 4.2;
          particles.push({
            x, y,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            alpha: 1.25,
            decay: 0.009,
            gravity: 0.075,
            drag: 0.968,
            color: i % 2 === 0 ? "#fde047" : "#f59e0b",
            size: 3
          });
        }
        return;
      }

      if (chosen === "ring") {
        for (let ring = 0; ring < 2; ring++) {
          const count = ring === 0 ? 40 : 26;
          const spd = ring === 0 ? 4.8 : 2.6;
          for (let i = 0; i < count; i++) {
            const a = (Math.PI * 2 * i) / count;
            particles.push({
              x, y,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              alpha: 1.05,
              decay: 0.014,
              gravity: 0.04,
              drag: 0.98,
              color: ring === 0 ? c1 : c2,
              size: 3.2
            });
          }
        }
        return;
      }

      // Default Chrysanthemum
      const count = 68;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 1.4 + Math.random() * 5.2;
        particles.push({
          x, y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.01,
          gravity: 0.05,
          drag: 0.978,
          color: i % 3 === 0 ? c2 : c1,
          size: Math.random() < 0.35 ? 4 : 3
        });
      }
    }

    function spawnConfetti(amount = 110) {
      for (let i = 0; i < amount; i++) {
        confetti.push({
          x: camX + Math.random() * W,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.8 + Math.random() * 2.6,
          color: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
          size: 4 + Math.random() * 4,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.2
        });
      }
    }

    function triggerDragonFire(durationSec = 4.2, force = false) {
      if (!force && !isPyroUnlocked()) {
        notifyPyroLocked();
        return false;
      }
      dragonFireTimer = Math.max(dragonFireTimer, durationSec);
      window.AUDIO_2027?.playDragonRoar();
      shakeAmt = Math.max(shakeAmt, 4.5);
      return true;
    }

    function triggerMidnightExplosion(isDemo = false) {
      if (isDemo) demoUnlocked = true;
      else celebrated = true;
      celebrateBannerTimer = 11;
      triggerDragonFire(6.5, true);
      spawnConfetti(140);
      window.AUDIO_2027?.playNewYearFanfare();

      // Center camera near Dragon Bridge plaza
      const centerSkyX = camX + W * 0.5;
      explodeFirework(centerSkyX, Math.max(70, skyBottom * 0.42), "text2027");

      const grandStyles = ["willow", "heart", "ring", "chrysanthemum", "willow", "heart", "ring", "chrysanthemum"];
      grandStyles.forEach((st, idx) => {
        setTimeout(() => {
          launchRocket(camX + W * (0.14 + Math.random() * 0.72), 45 + Math.random() * (skyBottom * 0.48), st);
        }, idx * 380);
      });
      setTimeout(() => {
        explodeFirework(camX + W * 0.5, Math.max(72, skyBottom * 0.4), "text2027");
      }, 2600);

      // Make all NPCs jump and cheer!
      npcs.forEach(n => {
        n.speech = "CHÚC MỪNG NĂM MỚI 2027!! 🎆";
        n.speechTimer = 6;
      });
      callbacks.onFinaleState && callbacks.onFinaleState({ phase: "celebrate", isDemo });
    }

    function startFinale10s(isDemo = false) {
      if (finaleActive) return;
      finaleActive = true;
      finaleIsDemo = isDemo;
      finaleSecLeft = 10;
      finaleTimerAccum = 0;
      // Walk player near Dragon Bridge Square for best view
      player.targetPos = { x: 760, y: zoneY(ZONES[1]) + 20 };
      window.AUDIO_2027?.playCountdownTick(10);
      callbacks.onFinaleState && callbacks.onFinaleState({ phase: "counting", num: 10, isDemo });
    }

    // -------------------------------------------------------
    // Resize & Coordinate Mapping
    // -------------------------------------------------------
    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      skyBottom = Math.round(H * 0.40);
      riverTop = skyBottom;
      riverBottom = Math.round(H * 0.57);
      walkTop = riverBottom + 14;
      walkBottom = H - 22;

      player.y = Math.max(walkTop + 12, Math.min(walkBottom - 16, player.y));
    }

    window.addEventListener("resize", resize);
    resize();
    initEnvironment();
    initNpcs();
    initLanterns();

    // -------------------------------------------------------
    // Pixel Art Drawing Routines
    // -------------------------------------------------------
    function drawPixelRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    }

    function drawSkyAndSkyline(time) {
      // Deep Da Nang night gradient
      const grd = ctx.createLinearGradient(0, 0, 0, skyBottom);
      grd.addColorStop(0, "#050412");
      grd.addColorStop(0.55, "#110d2e");
      grd.addColorStop(1, "#1e1645");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, skyBottom);

      // Firework flash tint on sky
      if (skyFlash > 0.01) {
        ctx.save();
        ctx.globalAlpha = skyFlash * 0.32;
        ctx.fillStyle = skyFlashColor;
        ctx.fillRect(0, 0, W, skyBottom);
        ctx.restore();
      }

      // Twinkling pixel stars
      for (const s of stars) {
        const sx = s.x - camX * 0.25;
        if (sx < -4 || sx > W + 4) continue;
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(time * s.speed + s.phase));
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
        ctx.fillRect(Math.round(sx), Math.round((s.y / 220) * (skyBottom - 26)), s.size, s.size);
      }

      // Crescent Moon (top-left parallax)
      const moonX = 120 - camX * 0.1;
      const moonY = 58;
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(moonX, moonY, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0b0821";
      ctx.beginPath(); ctx.arc(moonX + 6, moonY - 3, 14, 0, Math.PI * 2); ctx.fill();

      // Distant mountains (Sơn Trà silhouette)
      ctx.fillStyle = "#0e0c24";
      ctx.beginPath();
      ctx.moveTo(0, skyBottom);
      for (let x = 0; x <= W + 60; x += 60) {
        const wx = x + camX * 0.2;
        const mh = 22 + Math.sin(wx * 0.005) * 16 + Math.cos(wx * 0.012) * 10;
        ctx.lineTo(x, skyBottom - mh);
      }
      ctx.lineTo(W, skyBottom);
      ctx.closePath();
      ctx.fill();

      // Sun Wheel (Vòng quay Mặt Trời Đà Nẵng — spinning pixel wheel on far left!)
      const wheelX = 195 - camX * 0.45;
      const wheelY = skyBottom - 54;
      const wheelR = 40;
      ctx.strokeStyle = "rgba(244, 114, 182, 0.7)";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(wheelX, wheelY, wheelR, 0, Math.PI * 2); ctx.stroke();
      // Support legs
      ctx.strokeStyle = "#334155";
      ctx.beginPath();
      ctx.moveTo(wheelX, wheelY); ctx.lineTo(wheelX - 18, skyBottom);
      ctx.moveTo(wheelX, wheelY); ctx.lineTo(wheelX + 18, skyBottom);
      ctx.stroke();
      // Rotating neon spokes & cabins
      const rot = time * 0.006;
      for (let i = 0; i < 12; i++) {
        const a = rot + (i * Math.PI * 2) / 12;
        const cx = wheelX + Math.cos(a) * wheelR;
        const cy = wheelY + Math.sin(a) * wheelR;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(wheelX, wheelY); ctx.lineTo(cx, cy); ctx.stroke();
        drawPixelRect(cx - 2, cy - 2, 5, 5, i % 2 === 0 ? "#fde047" : "#f472b6");
      }

      // Da Nang Skyline Pixel Buildings
      const buildings = [
        { x: 310, w: 38, h: 72, c: "#161b3a", win: "#fde047" },
        { x: 360, w: 46, h: 96, c: "#1b2148", win: "#38bdf8" }, // Novotel-inspired tower
        { x: 420, w: 32, h: 58, c: "#151934", win: "#fb923c" },
        { x: 560, w: 44, h: 82, c: "#192042", win: "#fde047" },
        { x: 616, w: 34, h: 62, c: "#141833", win: "#a78bfa" },
        { x: 960, w: 50, h: 92, c: "#1c234b", win: "#38bdf8" },
        { x: 1022, w: 36, h: 68, c: "#151a36", win: "#fde047" },
        { x: 1180, w: 44, h: 86, c: "#192044", win: "#f472b6" },
        { x: 1236, w: 54, h: 74, c: "#141833", win: "#fde047" },
        { x: 1360, w: 40, h: 66, c: "#1a2040", win: "#38bdf8" }
      ];
      buildings.forEach(b => {
        const bx = b.x - camX * 0.55;
        if (bx + b.w < -10 || bx > W + 10) return;
        drawPixelRect(bx, skyBottom - b.h, b.w, b.h, b.c);
        // Pixel windows
        for (let wy = skyBottom - b.h + 8; wy < skyBottom - 8; wy += 10) {
          for (let wx = bx + 6; wx < bx + b.w - 8; wx += 9) {
            if (((wx + wy) | 0) % 3 !== 0) {
              drawPixelRect(wx, wy, 4, 5, b.win);
            }
          }
        }
      });

      // Giant Riverfront LED Countdown Billboard (Centered in skyline!)
      const ledX = 760 - camX * 0.55;
      const ledW = 190, ledH = 54;
      const ledY = skyBottom - ledH - 18;
      // Stand pillars
      drawPixelRect(ledX - 58, ledY + ledH, 6, 20, "#334155");
      drawPixelRect(ledX + 52, ledY + ledH, 6, 20, "#334155");
      // Screen frame
      drawPixelRect(ledX - ledW / 2 - 3, ledY - 3, ledW + 6, ledH + 6, "#fbbf24");
      drawPixelRect(ledX - ledW / 2, ledY, ledW, ledH, "#090b1d");
      ctx.fillStyle = "#fde047";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(celebrated ? "★ CHÚC MỪNG NĂM MỚI ★" : "ĐÀ NẴNG COUNTDOWN 2027", ledX, ledY + 16);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 20px 'JetBrains Mono', monospace";
      ctx.fillText(getCountdownShortString(), ledX, ledY + 42);
    }

    function drawHanRiverAndDragonBridge(time) {
      // Han River Water
      const rGrd = ctx.createLinearGradient(0, riverTop, 0, riverBottom);
      rGrd.addColorStop(0, "#0b1433");
      rGrd.addColorStop(0.55, "#0e1d47");
      rGrd.addColorStop(1, "#09122b");
      ctx.fillStyle = rGrd;
      ctx.fillRect(0, riverTop, W, riverBottom - riverTop);

      // Animated pixel water shimmer reflections
      for (let i = 0; i < 42; i++) {
        const rx = ((i * 64 + Math.sin(time * 0.02 + i) * 18) - camX * 0.75) % (W + 120);
        const ry = riverTop + 12 + ((i * 23) % Math.max(20, riverBottom - riverTop - 22));
        const rw = 16 + (i % 4) * 10;
        const col = skyFlash > 0.08 ? skyFlashColor : (i % 3 === 0 ? "rgba(251,191,36,0.28)" : "rgba(56,189,248,0.2)");
        ctx.fillStyle = col;
        ctx.fillRect(Math.round(rx < -40 ? rx + W + 120 : rx), Math.round(ry), rw, 2);
      }

      // === CẦU RỒNG ĐÀ NẴNG (DRAGON BRIDGE) ===
      const bridgeY = riverTop + (riverBottom - riverTop) * 0.44;
      const bStart = 210 - camX * 0.85;
      const bEnd = 1280 - camX * 0.85;

      // Golden water reflection under bridge
      ctx.fillStyle = "rgba(250, 204, 21, 0.14)";
      ctx.fillRect(bStart, bridgeY + 12, bEnd - bStart, 22);

      // Bridge Pillars
      for (let px = bStart + 80; px < bEnd - 60; px += 190) {
        drawPixelRect(px - 6, bridgeY + 6, 12, riverBottom - bridgeY - 6, "#1e293b");
        drawPixelRect(px - 4, bridgeY + 8, 8, 12, "#fbbf24");
      }

      // Bridge Road Deck
      drawPixelRect(bStart, bridgeY, bEnd - bStart, 9, "#334155");
      drawPixelRect(bStart, bridgeY, bEnd - bStart, 3, "#facc15");

      // Sinuous Golden Dragon Steel Body (5 Iconic Arches!)
      const ledPalette = ["#facc15", "#fb923c", "#f472b6", "#38bdf8", "#34d399"];
      const ledColor = ledPalette[Math.floor(time / 90) % ledPalette.length];

      ctx.strokeStyle = "#eab308";
      ctx.lineWidth = 6;
      ctx.beginPath();
      for (let x = bStart + 35; x <= bEnd - 55; x += 6) {
        const progress = (x - bStart) / (bEnd - bStart);
        const arch = Math.abs(Math.sin(progress * Math.PI * 4.5)) * 38;
        const y = bridgeY - arch;
        if (x === bStart + 35) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Inner LED glowing spine along Dragon Body
      ctx.strokeStyle = dragonFireTimer > 0 ? "#fef08a" : ledColor;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = bStart + 35; x <= bEnd - 55; x += 10) {
        const progress = (x - bStart) / (bEnd - bStart);
        const arch = Math.abs(Math.sin(progress * Math.PI * 4.5)) * 38;
        const y = bridgeY - arch + 2;
        if (x === bStart + 35) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Dragon Tail (West / Left end)
      drawPixelRect(bStart + 18, bridgeY - 14, 18, 8, "#facc15");
      drawPixelRect(bStart + 10, bridgeY - 22, 12, 8, "#fb923c");

      // ICONIC PIXEL DRAGON HEAD (East / Right end!)
      const headX = bEnd - 62;
      const headY = bridgeY - 40;
      // Neck
      drawPixelRect(headX - 8, headY + 14, 16, 26, "#eab308");
      // Main Dragon Head block
      drawPixelRect(headX, headY, 34, 22, "#facc15");
      // Snout & Jaw
      drawPixelRect(headX + 26, headY + 4, 16, 9, "#fde047");
      drawPixelRect(headX + 24, headY + 15, 14, 6, "#ea580c");
      // Horns & Mane
      drawPixelRect(headX - 6, headY - 10, 8, 10, "#fb923c");
      drawPixelRect(headX + 6, headY - 12, 8, 12, "#f59e0b");
      // Glowing Dragon Eye
      drawPixelRect(headX + 16, headY + 5, 6, 6, dragonFireTimer > 0 ? "#ef4444" : "#ffffff");
      drawPixelRect(headX + 18, headY + 7, 3, 3, "#dc2626");

      // DRAGON FIRE BREATH (🐉🔥)
      if (dragonFireTimer > 0) {
        for (let i = 0; i < 4; i++) {
          fireParticles.push({
            x: headX + 42 + camX * 0.85,
            y: headY + 13,
            vx: 4.2 + Math.random() * 4.5,
            vy: (Math.random() - 0.55) * 2.4,
            life: 1,
            size: 5 + Math.random() * 6
          });
        }
      }

      for (let i = fireParticles.length - 1; i >= 0; i--) {
        const fp = fireParticles[i];
        fp.x += fp.vx;
        fp.y += fp.vy;
        fp.life -= 0.032;
        if (fp.life <= 0) { fireParticles.splice(i, 1); continue; }
        const sx = fp.x - camX * 0.85;
        ctx.globalAlpha = fp.life;
        ctx.fillStyle = fp.life > 0.65 ? "#fef08a" : fp.life > 0.35 ? "#fb923c" : "#ef4444";
        ctx.fillRect(Math.round(sx), Math.round(fp.y), Math.round(fp.size), Math.round(fp.size));
      }
      ctx.globalAlpha = 1;

      // Tiny Pixel Cruise Boat gliding on Han River
      const boatX = ((time * 0.55) % (WORLD_W + 200)) - 100 - camX * 0.85;
      const boatY = riverBottom - 16;
      drawPixelRect(boatX, boatY, 38, 8, "#f8fafc");
      drawPixelRect(boatX + 8, boatY - 7, 20, 7, "#ef4444");
      drawPixelRect(boatX + 12, boatY - 5, 4, 3, "#fde047");
      drawPixelRect(boatX + 20, boatY - 5, 4, 3, "#fde047");
    }

    function drawPromenadeAndBooths(time) {
      // Stone River Embankment & Railing
      drawPixelRect(0, riverBottom, W, 14, "#334155");
      drawPixelRect(0, riverBottom, W, 3, "#94a3b8");
      for (let rx = -camX % 34; rx < W; rx += 34) {
        drawPixelRect(rx, riverBottom - 8, 5, 11, "#64748b");
      }
      drawPixelRect(0, riverBottom - 8, W, 3, "#cbd5e1");

      // Bạch Đằng Tiled Walkway
      const wGrd = ctx.createLinearGradient(0, walkTop, 0, H);
      wGrd.addColorStop(0, "#1c223b");
      wGrd.addColorStop(1, "#121629");
      ctx.fillStyle = wGrd;
      ctx.fillRect(0, walkTop, W, H - walkTop);

      // Subtle pixel pavement grid lines
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let gx = -camX % 48; gx < W; gx += 48) {
        ctx.beginPath(); ctx.moveTo(gx, walkTop); ctx.lineTo(gx, H); ctx.stroke();
      }
      for (let gy = walkTop; gy < H; gy += 36) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }

      // Festive Lampposts & Overhead Lantern Garlands
      for (let lx = 90; lx < WORLD_W; lx += 220) {
        const sx = lx - camX;
        if (sx < -60 || sx > W + 60) continue;
        drawPixelRect(sx - 3, riverBottom - 44, 6, 46, "#475569");
        drawPixelRect(sx - 10, riverBottom - 48, 20, 6, "#f59e0b");
        // Warm glow halo
        ctx.fillStyle = "rgba(251, 191, 36, 0.14)";
        ctx.beginPath(); ctx.arc(sx, riverBottom - 44, 24, 0, Math.PI * 2); ctx.fill();
        drawPixelRect(sx - 5, riverBottom - 42, 10, 10, "#fef08a");
      }

      // Golden Apricot Blossom Trees (Cây Mai Vàng)
      const treePositions = [110, 480, 930, 1255, 1485];
      treePositions.forEach(tx => {
        const sx = tx - camX;
        const sy = walkTop + 18;
        if (sx < -50 || sx > W + 50) return;
        // Red pot
        drawPixelRect(sx - 12, sy + 4, 24, 14, "#b91c1c");
        drawPixelRect(sx - 14, sy + 2, 28, 4, "#fde047");
        // Trunk & canopy
        drawPixelRect(sx - 4, sy - 16, 8, 20, "#78350f");
        drawPixelRect(sx - 20, sy - 34, 40, 22, "#eab308");
        drawPixelRect(sx - 14, sy - 42, 28, 12, "#facc15");
        drawPixelRect(sx - 16, sy - 26, 6, 6, "#fef08a");
        drawPixelRect(sx + 8, sy - 32, 6, 6, "#fef08a");
      });

      // === 4 INTERACTIVE ZONES (GTA Glowing Rings + Custom Pixel Props!) ===
      ZONES.forEach(z => {
        const sx = z.x - camX;
        const sy = zoneY(z);
        if (sx < -120 || sx > W + 120) return;

        // Pulsing GTA Mission Ring on the ground
        const pulse = 0.5 + 0.5 * Math.sin(time * 0.08);
        const isNear = activeZoneId === z.id;
        ctx.save();
        ctx.strokeStyle = isNear ? "#fde047" : "rgba(251, 191, 36, 0.55)";
        ctx.lineWidth = isNear ? 3.5 : 2;
        ctx.beginPath();
        ctx.ellipse(sx, sy + 10, 32 + pulse * 5, 14 + pulse * 2.5, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = isNear ? "rgba(251, 191, 36, 0.24)" : "rgba(251, 191, 36, 0.09)";
        ctx.fill();
        ctx.restore();

        // Zone-specific Pixel Art Structure
        if (z.id === "lanterns") {
          // Lantern stand & glowing paper lanterns
          drawPixelRect(sx - 34, sy - 22, 68, 12, "#78350f");
          drawPixelRect(sx - 26, sy - 36, 12, 14, "#fb923c");
          drawPixelRect(sx - 6, sy - 38, 12, 16, "#facc15");
          drawPixelRect(sx + 14, sy - 36, 12, 14, "#f87171");
        } else if (z.id === "stage") {
          // Festival Countdown Arch "2027"
          drawPixelRect(sx - 54, sy - 58, 10, 56, "#4f46e5");
          drawPixelRect(sx + 44, sy - 58, 10, 56, "#4f46e5");
          drawPixelRect(sx - 58, sy - 64, 116, 18, "#dc2626");
          drawPixelRect(sx - 54, sy - 62, 108, 14, "#fbbf24");
          ctx.fillStyle = "#111827";
          ctx.font = "900 12px 'JetBrains Mono', monospace";
          ctx.textAlign = "center";
          ctx.fillText("★ 2027 ★", sx, sy - 51);
        } else if (z.id === "fortune") {
          // Quầy Ông Đồ (Red-tiled Tet Fortune Booth!)
          drawPixelRect(sx - 44, sy - 52, 88, 16, "#b91c1c");
          drawPixelRect(sx - 48, sy - 40, 96, 5, "#fde047");
          drawPixelRect(sx - 38, sy - 35, 8, 36, "#78350f");
          drawPixelRect(sx + 30, sy - 35, 8, 36, "#78350f");
          drawPixelRect(sx - 34, sy - 16, 68, 18, "#991b1b");
          // Red couplets hanging
          drawPixelRect(sx - 40, sy - 30, 6, 18, "#ef4444");
          drawPixelRect(sx + 34, sy - 30, 6, 18, "#ef4444");
          // Red envelopes on table
          drawPixelRect(sx - 14, sy - 20, 10, 6, "#ef4444");
          drawPixelRect(sx + 4, sy - 20, 10, 6, "#ef4444");
        } else if (z.id === "mailbox") {
          // Iconic Red Postbox + Bench
          drawPixelRect(sx - 14, sy - 38, 28, 38, "#dc2626");
          drawPixelRect(sx - 16, sy - 42, 32, 8, "#b91c1c");
          drawPixelRect(sx - 9, sy - 30, 18, 4, "#fde047");
          drawPixelRect(sx + 24, sy - 10, 34, 10, "#92400e");
        }

        // Crisp Floating Label Pill above Zone
        ctx.font = "700 11px 'Be Vietnam Pro', sans-serif";
        ctx.textAlign = "center";
        const text = `${z.icon} ${z.label}`;
        const tw = ctx.measureText(text).width + 16;
        drawPixelRect(sx - tw / 2, sy - 86, tw, 22, "rgba(11, 13, 30, 0.86)");
        ctx.strokeStyle = isNear ? "#fde047" : "rgba(255,255,255,0.2)";
        ctx.lineWidth = 1;
        ctx.strokeRect(Math.round(sx - tw / 2), Math.round(sy - 86), Math.round(tw), 22);
        ctx.fillStyle = isNear ? "#fde047" : "#f8fafc";
        ctx.fillText(text, sx, sy - 71);
      });
    }

    function drawPixelCharacter(ch, isPlayer, time) {
      const sx = ch.x - camX;
      const sy = ch.y - (ch.jumpOffset || 0);
      if (sx < -40 || sx > W + 40) return;

      const outfit = ch.outfit || OUTFITS[0];
      const legSwing = Math.sin(ch.walkPhase || 0) * 3;

      // Ground shadow
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath(); ctx.ellipse(sx, ch.y + 4, 12, 5, 0, 0, Math.PI * 2); ctx.fill();

      // Legs
      drawPixelRect(sx - 6, sy - 10 + legSwing, 5, 11, outfit.pants);
      drawPixelRect(sx + 1, sy - 10 - legSwing, 5, 11, outfit.pants);

      // Torso (Outfit)
      drawPixelRect(sx - 9, sy - 24, 18, 15, outfit.body);
      drawPixelRect(sx - 3, sy - 24, 6, 15, outfit.trim);

      // Head
      drawPixelRect(sx - 8, sy - 38, 16, 14, "#fed7aa");
      // Hair
      drawPixelRect(sx - 9, sy - 41, 18, 7, outfit.hair);
      // Eyes
      const eyeShift = ch.dir >= 0 ? 2 : -2;
      drawPixelRect(sx - 4 + eyeShift, sy - 32, 3, 3, "#0f172a");
      drawPixelRect(sx + 2 + eyeShift, sy - 32, 3, 3, "#0f172a");

      // Player indicator crown/dot
      if (isPlayer) {
        const bob = Math.sin(time * 0.12) * 2;
        drawPixelRect(sx - 3, sy - 50 + bob, 6, 4, "#fde047");
      }

      // Nameplate (Player = Indigo/Gold, Real Online Friend = Emerald/Cyan, NPC = Subtle Slate)
      const isOnlineFriend = !!ch.isRemotePlayer;
      ctx.font = (isPlayer || isOnlineFriend) ? "800 11px 'Be Vietnam Pro', sans-serif" : "600 10px 'Be Vietnam Pro', sans-serif";
      ctx.textAlign = "center";
      const label = isOnlineFriend ? `● ${ch.name || "Bạn"}` : (ch.name || "Khách");
      const lw = ctx.measureText(label).width + 10;
      const bgCol = isPlayer
        ? "rgba(79,70,229,0.9)"
        : isOnlineFriend
          ? "rgba(6,95,70,0.9)"
          : "rgba(15,23,42,0.68)";
      const txtCol = isPlayer
        ? "#fde68a"
        : isOnlineFriend
          ? "#a7f3d0"
          : "#cbd5e1";
      drawPixelRect(sx - lw / 2, sy + 9, lw, 16, bgCol);
      ctx.fillStyle = txtCol;
      ctx.fillText(label, sx, sy + 20);

      // Speech Bubble
      if (ch.speech && (ch.speechTimer === undefined || ch.speechTimer > 0)) {
        ctx.font = "600 11px 'Be Vietnam Pro', sans-serif";
        const bw = Math.min(210, ctx.measureText(ch.speech).width + 18);
        const bx = sx - bw / 2;
        const by = sy - 74;
        drawPixelRect(bx, by, bw, 24, "#ffffff");
        drawPixelRect(sx - 3, by + 24, 6, 4, "#ffffff");
        ctx.fillStyle = "#0f172a";
        ctx.fillText(ch.speech.slice(0, 32), sx, by + 16);
      }
    }

    function drawSkyLanterns(time) {
      for (const l of lanterns) {
        const sx = l.x - camX * 0.85 + Math.sin(time * 0.025 + l.sway) * 7;
        if (sx < -60 || sx > W + 60) continue;
        const sz = l.size || 1;
        const w = 14 * sz, h = 19 * sz;

        // Rising golden sparkle trail for user's own lantern
        if (l.isMine && l.sparks) {
          for (const sp of l.sparks) {
            ctx.globalAlpha = Math.max(0, sp.life);
            drawPixelRect(sx + sp.ox, l.y + h / 2 + sp.oy, 3, 3, "#fde047");
          }
          ctx.globalAlpha = 1;
        }

        // Distinctive glowing halo & pulsing beacon ring for user's OWN lantern!
        if (l.isMine) {
          const pulse = 0.5 + 0.5 * Math.sin(time * 0.12);
          ctx.fillStyle = `rgba(253, 224, 71, ${(0.22 + pulse * 0.16).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(sx, l.y, 24 * sz + pulse * 5, 0, Math.PI * 2); ctx.fill();

          ctx.strokeStyle = `rgba(254, 240, 138, ${(0.5 + pulse * 0.45).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(sx, l.y, 17 * sz + pulse * 4, 0, Math.PI * 2); ctx.stroke();
        } else {
          ctx.fillStyle = "rgba(251, 146, 60, 0.2)";
          ctx.beginPath(); ctx.arc(sx, l.y, 16 * sz, 0, Math.PI * 2); ctx.fill();
        }

        // Lantern paper body + gold rim + flame (no permanent text clutter!)
        if (l.isMine) {
          drawPixelRect(sx - w / 2 - 2, l.y - h / 2 - 2, w + 4, h + 4, "#fef08a");
        }
        drawPixelRect(sx - w / 2, l.y - h / 2, w, h, l.color);
        drawPixelRect(sx - w / 3, l.y - h / 2 + 2, (w * 2) / 3, h - 7, "rgba(255,255,255,0.18)");
        drawPixelRect(sx - w / 4, l.y + h / 2 - 4, w / 2, 4, "#fef08a");

        // Only show temporary wish bubble if the owner explicitly revealed it to this viewer (or owner tapped it)
        if (l.highlightTimer && l.highlightTimer > 0 && (l.isMine || l.revealedToMe)) {
          ctx.font = "700 10px 'Be Vietnam Pro', sans-serif";
          ctx.textAlign = "center";
          const txt = `🏮 ${l.wish.slice(0, 26)}`;
          const tw = ctx.measureText(txt).width + 12;
          drawPixelRect(sx - tw / 2, l.y - h / 2 - 24, tw, 18, "rgba(15,23,42,0.88)");
          ctx.fillStyle = "#fde68a";
          ctx.fillText(txt, sx, l.y - h / 2 - 12);
        }
      }
    }

    function drawFireworksAndEffects() {
      // Rockets flying up
      for (const r of rockets) {
        const sx = r.x - camX * 0.65;
        drawPixelRect(sx - 2, r.y - 4, 4, 8, "#fef08a");
        for (let i = 0; i < r.trail.length; i++) {
          const tp = r.trail[i];
          ctx.globalAlpha = (i / r.trail.length) * 0.6;
          drawPixelRect(tp.x - camX * 0.65, tp.y, 3, 3, r.color);
        }
        ctx.globalAlpha = 1;
      }

      // Exploding firework particles
      for (const p of particles) {
        const sx = p.x - camX * 0.65;
        if (sx < -20 || sx > W + 20) continue;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(sx), Math.round(p.y), Math.round(p.size), Math.round(p.size));
      }
      ctx.globalAlpha = 1;

      // Confetti
      for (const c of confetti) {
        const sx = c.x - camX * 0.8;
        ctx.save();
        ctx.translate(sx, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 2, c.size, c.size * 0.6);
        ctx.restore();
      }

      // Drifting golden apricot petals
      for (const pt of petals) {
        const sx = pt.x - camX;
        if (sx < -10 || sx > W + 10) continue;
        drawPixelRect(sx, pt.y, 4, 3, "#fde047");
      }
    }

    // -------------------------------------------------------
    // Countdown Formatting
    // -------------------------------------------------------
    function getCountdownParts() {
      const diff = TARGET_TS - Date.now();
      if (diff <= 0) return { done: true, d: 0, h: 0, m: 0, s: 0, totalSec: 0 };
      const totalSec = Math.floor(diff / 1000);
      return {
        done: false,
        totalSec,
        d: Math.floor(totalSec / 86400),
        h: Math.floor((totalSec % 86400) / 3600),
        m: Math.floor((totalSec % 3600) / 60),
        s: totalSec % 60
      };
    }

    function getCountdownShortString() {
      if (finaleActive) return `00:00:${String(finaleSecLeft).padStart(2, "0")}`;
      if (celebrated || demoUnlocked) return "★ 2027 ★";
      const p = getCountdownParts();
      if (p.done) return "★ 2027 ★";
      const pad = n => String(n).padStart(2, "0");
      return p.d > 0 ? `${p.d}D ${pad(p.h)}:${pad(p.m)}:${pad(p.s)}` : `${pad(p.h)}:${pad(p.m)}:${pad(p.s)}`;
    }

    // -------------------------------------------------------
    // Main Simulation Loop (60 FPS)
    // -------------------------------------------------------
    let frameCount = 0;
    let lastTs = performance.now();
    let ambientFwTimer = 0;

    function update(dt) {
      frameCount++;

      // Decay screen flash & shake
      skyFlash = Math.max(0, skyFlash - dt * 0.9);
      shakeAmt = Math.max(0, shakeAmt - dt * 14);
      if (dragonFireTimer > 0) dragonFireTimer = Math.max(0, dragonFireTimer - dt);
      if (player.speechTimer > 0) player.speechTimer = Math.max(0, player.speechTimer - dt);

      // Real-time New Year check (Exact 00:00:00 GMT+7 01/01/2027)
      const cd = getCountdownParts();
      if (cd.done && !celebrated && !finaleActive) {
        triggerMidnightExplosion(false);
      } else if (!cd.done && cd.totalSec <= 10 && cd.totalSec > 0 && !finaleActive && !celebrated) {
        // Real final 10 seconds auto-trigger!
        startFinale10s(false);
      }

      // 10-second Dramatic Finale timer
      if (finaleActive) {
        finaleTimerAccum += dt;
        if (finaleTimerAccum >= 1) {
          finaleTimerAccum -= 1;
          finaleSecLeft--;
          if (finaleSecLeft > 0) {
            window.AUDIO_2027?.playCountdownTick(finaleSecLeft);
            callbacks.onFinaleState && callbacks.onFinaleState({ phase: "counting", num: finaleSecLeft, isDemo: finaleIsDemo });
          } else {
            finaleActive = false;
            triggerMidnightExplosion(finaleIsDemo);
            finaleIsDemo = false;
          }
        }
      }

      if (celebrateBannerTimer > 0) {
        celebrateBannerTimer -= dt;
        if (celebrateBannerTimer <= 0) {
          // If it was a pre-midnight demo, cleanly relock fireworks until real 00:00 GMT+7!
          if (!isRealMidnightReached()) {
            demoUnlocked = false;
          }
          callbacks.onFinaleState && callbacks.onFinaleState({ phase: "idle" });
        }
      }

      // Player Movement (Keyboard / 360° Joystick OR Tap-to-Walk)
      const speed = 215;
      let dx = joy.x, dy = joy.y;
      if (keys.left) dx -= 1;
      if (keys.right) dx += 1;
      if (keys.up) dy -= 1;
      if (keys.down) dy += 1;

      const inputLen = Math.hypot(dx, dy);
      if (inputLen > 0.08) {
        player.targetPos = null;
        player.pendingZone = null;
        const mag = Math.min(1, inputLen);
        player.x += (dx / inputLen) * speed * mag * dt;
        player.y += (dy / inputLen) * speed * mag * dt;
        if (Math.abs(dx) > 0.08) player.dir = dx > 0 ? 1 : -1;
        player.walkPhase += dt * (7 + 7 * mag);
      } else if (player.targetPos) {
        const tx = player.targetPos.x - player.x;
        const ty = player.targetPos.y - player.y;
        const dist = Math.hypot(tx, ty);
        if (dist < 10) {
          player.targetPos = null;
          if (player.pendingZone) {
            const zId = player.pendingZone;
            player.pendingZone = null;
            callbacks.onOpenZone && callbacks.onOpenZone(zId);
          }
        } else {
          player.x += (tx / dist) * speed * dt;
          player.y += (ty / dist) * speed * dt;
          if (Math.abs(tx) > 2) player.dir = tx > 0 ? 1 : -1;
          player.walkPhase += dt * 13;
        }
      }

      // Clamp player within Bạch Đằng promenade
      player.x = Math.max(40, Math.min(WORLD_W - 40, player.x));
      player.y = Math.max(walkTop + 14, Math.min(walkBottom - 16, player.y));

      // Smooth Camera Tracking
      const targetCam = Math.max(0, Math.min(WORLD_W - W, player.x - W * 0.5));
      camX += (targetCam - camX) * Math.min(1, dt * 6);

      // Emit local player position to Firebase adapter (throttled ~10/sec)
      if (netMoveCallback && performance.now() - lastNetEmit > 100) {
        lastNetEmit = performance.now();
        netMoveCallback({
          name: player.name,
          outfitId: player.outfit.id,
          x: Math.round(player.x),
          yFrac: Number(((player.y - walkTop) / Math.max(1, walkBottom - walkTop)).toFixed(3)),
          dir: player.dir,
          speech: player.speechTimer > 0 ? player.speech : ""
        });
      }

      // Detect nearest Interactive Zone
      let foundZone = null;
      for (const z of ZONES) {
        const dist = Math.hypot(player.x - z.x, player.y - zoneY(z));
        if (dist <= z.radius) { foundZone = z; break; }
      }
      const newZoneId = foundZone ? foundZone.id : null;
      if (newZoneId !== activeZoneId) {
        activeZoneId = newZoneId;
        callbacks.onZoneChange && callbacks.onZoneChange(foundZone);
      }

      // Smoothly interpolate Firebase remote players
      Object.values(remotePlayers).forEach(rp => {
        if (rp.rx === undefined) rp.rx = rp.x;
        if (rp.ryFrac === undefined) rp.ryFrac = rp.yFrac ?? 0.5;
        const ddx = rp.x - rp.rx;
        const ddy = (rp.yFrac ?? 0.5) - rp.ryFrac;
        rp.rx += ddx * Math.min(1, dt * 9);
        rp.ryFrac += ddy * Math.min(1, dt * 9);
        if (Math.abs(ddx) > 1.5 || Math.abs(ddy) > 0.008) {
          rp.walkPhase = (rp.walkPhase || 0) + dt * 12;
        }
        rp.jumpOffset = celebrateBannerTimer > 0 ? Math.abs(Math.sin(frameCount * 0.25 + rp.rx)) * 8 : 0;
      });

      // Update NPCs
      for (const n of npcs) {
        n.speechTimer -= dt;
        if (n.speechTimer <= 0) {
          if (n.speech) {
            n.speech = "";
            n.speechTimer = 4 + Math.random() * 8;
          } else {
            n.speech = NPC_DIALOGUES[Math.floor(Math.random() * NPC_DIALOGUES.length)];
            n.speechTimer = 3.6 + Math.random() * 2.5;
          }
        }
        if (celebrateBannerTimer > 0) {
          n.jumpOffset = Math.abs(Math.sin(frameCount * 0.25 + n.x)) * 8;
        } else {
          n.jumpOffset = 0;
        }
        if (n.wait > 0) {
          n.wait -= dt;
        } else {
          const diffX = n.targetX - n.x;
          if (Math.abs(diffX) < 8) {
            n.wait = 2 + Math.random() * 4.5;
            n.targetX = 110 + Math.random() * (WORLD_W - 220);
          } else {
            const step = Math.sign(diffX) * 42 * dt;
            n.x += step;
            n.dir = step >= 0 ? 1 : -1;
            n.walkPhase += dt * 7;
          }
        }
      }

      // Update Sky Lanterns: rise smoothly, drift freely across the whole sky & softly repel so they NEVER clump!
      const minSkyY = Math.min(skyBottom - 70, 96);
      const maxSkyY = Math.max(minSkyY + 26, skyBottom - 50);

      for (const l of lanterns) {
        const destY = Math.max(minSkyY, Math.min(maxSkyY, l.targetY ?? (minSkyY + 28)));
        if (l.ascending && l.y > destY) {
          l.y -= l.vy;
          // Gently steer horizontally toward its open sky spot while rising!
          if (typeof l.targetX === "number") {
            l.x += (l.targetX - l.x) * Math.min(1, dt * 0.65);
          }
          if (l.isMine && frameCount % 5 === 0) {
            l.sparks.push({ ox: (Math.random() - 0.5) * 8, oy: 2, life: 1 });
          }
          if (l.y <= destY + 2) l.ascending = false;
        } else {
          l.ascending = false;
          // Gentle random breeze drifting across the entire Da Nang sky
          l.x += (l.vx ?? 0.14);
          l.y += Math.sin(frameCount * 0.025 + l.sway) * 0.16;
          if (l.x < 95) { l.x = 95; l.vx = Math.abs(l.vx || 0.14); }
          if (l.x > WORLD_W - 95) { l.x = WORLD_W - 95; l.vx = -Math.abs(l.vx || 0.14); }
          if (l.y < minSkyY) l.y = minSkyY;
          if (l.y > maxSkyY) l.y = maxSkyY;
        }
        if (l.sparks) {
          for (let i = l.sparks.length - 1; i >= 0; i--) {
            l.sparks[i].oy += 0.55;
            l.sparks[i].life -= 0.035;
            if (l.sparks[i].life <= 0) l.sparks.splice(i, 1);
          }
        }
        if (l.highlightTimer && l.highlightTimer > 0) l.highlightTimer -= dt;
      }

      // Pairwise soft separation so lanterns NEVER overlap/clump and stay super easy to click!
      const minSep = 82;
      for (let i = 0; i < lanterns.length; i++) {
        const a = lanterns[i];
        if (a.ascending) continue;
        for (let j = i + 1; j < lanterns.length; j++) {
          const b = lanterns[j];
          if (b.ascending) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < minSep) {
            const push = ((minSep - dist) / minSep) * 0.75;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x = Math.max(95, Math.min(WORLD_W - 95, a.x - nx * push));
            b.x = Math.max(95, Math.min(WORLD_W - 95, b.x + nx * push));
            a.y = Math.max(minSkyY, Math.min(maxSkyY, a.y - ny * push * 0.6));
            b.y = Math.max(minSkyY, Math.min(maxSkyY, b.y + ny * push * 0.6));
          }
        }
      }

      // Update Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.08;
        if (r.y <= r.ty || r.vy >= -0.6) {
          explodeFirework(r.x, r.y, r.style, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update Firework Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.alpha -= p.decay;
        if (p.alpha <= 0) particles.splice(i, 1);
      }

      // Update Confetti
      for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];
        c.x += c.vx + Math.sin(frameCount * 0.05 + i) * 0.4;
        c.y += c.vy;
        c.rot += c.vrot;
        if (c.y > H + 20) confetti.splice(i, 1);
      }

      // Update Petals
      for (const pt of petals) {
        pt.x += pt.vx + Math.sin(frameCount * 0.04 + pt.phase) * 0.3;
        pt.y += pt.vy;
        if (pt.y > walkBottom) { pt.y = walkTop; pt.x = Math.random() * WORLD_W; }
        if (pt.x < 0) pt.x = WORLD_W;
      }

      // Ambient Fireworks — STRICTLY ONLY AT/AFTER 00:00:00 GMT+7 (or during Demo Finale)
      if (isPyroUnlocked() && !finaleActive) {
        ambientFwTimer += dt;
        const fwInterval = celebrateBannerTimer > 0 ? 0.55 : 1.35;
        if (ambientFwTimer >= fwInterval) {
          ambientFwTimer = 0;
          launchRocket();
        }
      }

      // Notify UI when pyro lock state changes & update HUD countdown every ~15 frames
      const unlockedNow = isPyroUnlocked();
      if (unlockedNow !== lastUnlockedState) {
        lastUnlockedState = unlockedNow;
        callbacks.onPyroLockChange && callbacks.onPyroLockChange(unlockedNow);
      }
      if (frameCount % 15 === 0 && callbacks.onCountdownTick) {
        callbacks.onCountdownTick(getCountdownShortString(), unlockedNow);
      }
    }

    function render() {
      ctx.save();
      if (shakeAmt > 0.3) {
        ctx.translate((Math.random() - 0.5) * shakeAmt, (Math.random() - 0.5) * shakeAmt);
      }

      drawSkyAndSkyline(frameCount);
      drawSkyLanterns(frameCount);
      drawFireworksAndEffects();
      drawHanRiverAndDragonBridge(frameCount);
      drawPromenadeAndBooths(frameCount);

      // Depth-sorted Characters (NPCs + Firebase Remote Players + Local Player)
      const allChars = [];
      npcs.forEach(n => allChars.push({
        ...n,
        y: walkTop + (walkBottom - walkTop) * n.yFrac,
        isPlayer: false
      }));
      Object.values(remotePlayers).forEach(rp => {
        const out = OUTFITS.find(o => o.id === rp.outfitId) || OUTFITS[1];
        allChars.push({
          ...rp,
          x: rp.rx !== undefined ? rp.rx : rp.x,
          outfit: out,
          y: walkTop + (walkBottom - walkTop) * (rp.ryFrac ?? rp.yFrac ?? 0.5),
          isPlayer: false,
          isRemotePlayer: true
        });
      });
      allChars.push({ ...player, isPlayer: true });
      allChars.sort((a, b) => a.y - b.y);
      allChars.forEach(ch => drawPixelCharacter(ch, ch.isPlayer, frameCount));

      ctx.restore();
    }

    function loop(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      update(dt);
      render();
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    // -------------------------------------------------------
    // Pointer Tap-to-Walk / Tap Sky for Fireworks / Tap Lantern
    // -------------------------------------------------------
    canvas.addEventListener("pointerdown", (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      // Tap on Sky -> Pick CLOSEST floating lantern within generous 38px hitbox, else Firework (00:00 GMT+7)
      if (sy < riverTop) {
        let closestLantern = null;
        let closestDist = 38;
        for (const l of lanterns) {
          const lx = l.x - camX * 0.85 + Math.sin(frameCount * 0.025 + l.sway) * 7;
          const d = Math.hypot(sx - lx, sy - l.y);
          if (d < closestDist) {
            closestDist = d;
            closestLantern = l;
          }
        }
        if (closestLantern) {
          if (closestLantern.isMine || closestLantern.revealedToMe) {
            closestLantern.highlightTimer = 7;
          }
          callbacks.onLanternTap && callbacks.onLanternTap(closestLantern);
          return;
        }
        if (!isPyroUnlocked()) {
          notifyPyroLocked();
          return;
        }
        launchRocket(sx + camX * 0.65, sy);
        return;
      }

      // Tap on Dragon Head -> Trigger Dragon Fire (ONLY at 00:00 GMT+7!)
      const bEnd = 1280 - camX * 0.85;
      const bridgeY = riverTop + (riverBottom - riverTop) * 0.44;
      if (Math.hypot(sx - (bEnd - 45), sy - (bridgeY - 28)) < 48) {
        if (triggerDragonFire(3.5)) {
          callbacks.onToast && callbacks.onToast("🐉🔥 Cầu Rồng Đà Nẵng phun lửa rực sáng!");
        }
        return;
      }

      // Tap on Promenade -> Walk there (or directly walk to & open a Booth!)
      if (sy >= riverBottom) {
        const worldX = sx + camX;
        const clampedY = Math.max(walkTop + 14, Math.min(walkBottom - 16, sy));
        for (const z of ZONES) {
          if (Math.hypot(worldX - z.x, clampedY - zoneY(z)) < 68) {
            player.targetPos = { x: z.x, y: zoneY(z) };
            player.pendingZone = z.id;
            return;
          }
        }
        player.targetPos = { x: worldX, y: clampedY };
        player.pendingZone = null;
      }
    });

    // Keyboard Controls
    window.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") keys.up = true;
      if (k === "s" || e.key === "ArrowDown") keys.down = true;
      if (k === "a" || e.key === "ArrowLeft") keys.left = true;
      if (k === "d" || e.key === "ArrowRight") keys.right = true;
      if ((k === "e" || e.key === " ") && activeZoneId) {
        e.preventDefault();
        callbacks.onOpenZone && callbacks.onOpenZone(activeZoneId);
      }
      if (k === "f") {
        if (!isPyroUnlocked()) {
          notifyPyroLocked();
        } else {
          launchRocket();
        }
      }
    });

    window.addEventListener("keyup", (e) => {
      const k = e.key.toLowerCase();
      if (k === "w" || e.key === "ArrowUp") keys.up = false;
      if (k === "s" || e.key === "ArrowDown") keys.down = false;
      if (k === "a" || e.key === "ArrowLeft") keys.left = false;
      if (k === "d" || e.key === "ArrowRight") keys.right = false;
    });

    // Public API (Also Firebase-Ready!)
    return {
      OUTFITS,
      setPlayerProfile(name, outfitId) {
        player.name = (name || "Bạn").trim().slice(0, 18) || "Bạn";
        player.outfit = OUTFITS.find(o => o.id === outfitId) || OUTFITS[0];
      },
      setPlayerSpeech(msg) {
        player.speech = String(msg || "").trim().slice(0, 36);
        player.speechTimer = 4.5;
      },
      setKey(dir, pressed) {
        if (keys[dir] !== undefined) keys[dir] = !!pressed;
      },
      setJoystick(vx, vy) {
        joy.x = Math.max(-1, Math.min(1, Number(vx) || 0));
        joy.y = Math.max(-1, Math.min(1, Number(vy) || 0));
      },
      walkToZone(zoneId, autoOpen = true) {
        const z = ZONES.find(item => item.id === zoneId);
        if (!z) return;
        player.targetPos = { x: z.x, y: zoneY(z) };
        player.pendingZone = autoOpen ? z.id : null;
      },
      walkToPoint(x, yFrac = 0.5) {
        player.targetPos = {
          x: Math.max(40, Math.min(WORLD_W - 40, x)),
          y: walkTop + (walkBottom - walkTop) * Math.max(0.15, Math.min(0.88, yFrac))
        };
        player.pendingZone = null;
      },
      getPlayerSnapshot() {
        return {
          name: player.name,
          outfitId: player.outfit.id,
          x: Math.round(player.x),
          yFrac: Number(((player.y - walkTop) / Math.max(1, walkBottom - walkTop)).toFixed(3)),
          dir: player.dir,
          speech: player.speechTimer > 0 ? player.speech : ""
        };
      },
      getActiveZone() {
        return ZONES.find(z => z.id === activeZoneId) || null;
      },
      releaseLantern,
      addRemoteLantern,
      removeLanternById,
      markLanternRevealed,
      getLanterns() { return lanterns.slice(); },
      clearMyLanterns,
      getMyLanternCount() { return lanterns.filter(l => l.isMine).length; },
      isPyroUnlocked,
      launchSalvo(n = 5, force = false) {
        if (!force && !isPyroUnlocked()) {
          notifyPyroLocked();
          return false;
        }
        for (let i = 0; i < n; i++) setTimeout(() => launchRocket(), i * 210);
        return true;
      },
      triggerDragonFire,
      startFinale10s,
      // Firebase Multiplayer Adapter Hooks
      setRemotePlayers(map) {
        const next = {};
        Object.keys(map || {}).forEach(uid => {
          const prev = remotePlayers[uid];
          const incoming = map[uid];
          next[uid] = {
            ...incoming,
            uid,
            rx: prev ? prev.rx : incoming.x,
            ryFrac: prev ? prev.ryFrac : (incoming.yFrac ?? 0.5),
            walkPhase: prev ? (prev.walkPhase || 0) : 0
          };
        });
        remotePlayers = next;
      },
      onLocalPlayerMove(fn) { netMoveCallback = fn; },
      onLocalLanternRelease(fn) { netLanternCallback = fn; },
      onLocalLanternClear(fn) { netClearLanternsCallback = fn; }
    };
  }

  return { createEngine, OUTFITS };
})();
