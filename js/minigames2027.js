/* =========================================================
   12/26 LAB — SỚI MINIGAME NGÀY TẾT 2027 (FULL MULTIPLAYER ROOMS)
   1. 🎲 Bầu Cua Tôm Cá — Phòng Sới Chung Realtime (Cả phòng đặt cược & Mở bát cùng lúc!)
   2. 💬 Nối Từ Đấu Loại — Phòng 2-8 Người Theo Lượt + Đếm Ngược 15s + Tim ❤️❤️
   3. 🐴 Cờ Cá Ngựa 4 Người — Phòng 2-4 Người Realtime + Thêm Bot
   4. 🧧 Hứng Bao Lì Xì — 30s Arcade + Bảng Vàng Kỷ Lục Realtime
   ========================================================= */

window.MINIGAMES_2027 = (function () {
  const COINS_KEY = "lab_1226_coins_2027_v1";
  const BEST_CATCH_KEY = "lab_1226_best_catch_2027_v1";

  let activeCleanup = null;

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getDb() {
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        return firebase.database();
      }
    } catch {}
    return null;
  }

  function getUid() {
    return window.DANANG_2027_MP ? window.DANANG_2027_MP.getMyUid() : "u_local";
  }

  function getPlayerName() {
    return window.DANANG_2027_WORLD
      ? window.DANANG_2027_WORLD.getPlayerSnapshot().name || "Bạn"
      : "Bạn";
  }

  // Cross-check room against live Firebase online players -> auto-hide & purge ghost rooms!
  function filterAndCleanRooms(openRoomsObj, dbPath, isMapPlayers = false) {
    const db = getDb();
    const mp = window.DANANG_2027_MP;
    const now = Date.now();
    const canCheckOnline = !!(mp && mp.isConnected() && mp.hasPlayersSnapshot());

    return Object.values(openRoomsObj || {})
      .filter(rm => {
        if (!rm || !rm.code || !rm.players) return false;
        const humanUids = isMapPlayers
          ? Object.keys(rm.players || {})
          : (Array.isArray(rm.players) ? rm.players.filter(p => p && !p.isBot).map(p => p.uid) : []);

        if (humanUids.length === 0) {
          if (db) db.ref(`${dbPath}/${rm.code}`).remove().catch(() => {});
          return false;
        }

        const age = rm.updatedAt ? (now - rm.updatedAt) : 0;
        if (age > 300000) {
          if (db) db.ref(`${dbPath}/${rm.code}`).remove().catch(() => {});
          return false;
        }

        if (canCheckOnline) {
          const anyHumanOnline = humanUids.some(u => mp.isUidOnline(u));
          if (!anyHumanOnline) {
            // Everyone in this room has already disconnected -> purge ghost room!
            if (db && age > 15000) {
              db.ref(`${dbPath}/${rm.code}`).remove().catch(() => {});
            }
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 6);
  }

  function toast(msg) {
    window.DANANG_2027_TOAST?.(msg);
  }

  function createRoomCode(prefix = "") {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let s = prefix;
    while (s.length < 4) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  }

  function getCoins() {
    try {
      const raw = localStorage.getItem(COINS_KEY);
      if (raw === null) {
        localStorage.setItem(COINS_KEY, "1000");
        return 1000;
      }
      const n = parseInt(raw, 10);
      return Number.isFinite(n) ? Math.max(0, n) : 1000;
    } catch { return 1000; }
  }

  function setCoins(val) {
    const clean = Math.max(0, Math.round(val));
    try { localStorage.setItem(COINS_KEY, String(clean)); } catch {}
    syncLeaderboard("coins", clean);
    return clean;
  }

  function getBestCatch() {
    try { return Math.max(0, parseInt(localStorage.getItem(BEST_CATCH_KEY) || "0", 10) || 0); }
    catch { return 0; }
  }

  function setBestCatch(score) {
    const prev = getBestCatch();
    const best = Math.max(prev, Math.round(score));
    try { localStorage.setItem(BEST_CATCH_KEY, String(best)); } catch {}
    syncLeaderboard("catch", best);
    return best;
  }

  function syncLeaderboard(board, score) {
    const db = getDb();
    if (!db) return;
    const uid = getUid();
    db.ref(`world2027/leaderboard/${board}/${uid}`).set({
      name: getPlayerName(),
      score: Math.round(score),
      updatedAt: Date.now()
    }).catch(() => {});
  }

  function cleanupActive() {
    if (typeof activeCleanup === "function") {
      try { activeCleanup(); } catch {}
    }
    activeCleanup = null;
  }

  // =========================================================
  // 1. 🎲 BẦU CUA TÔM CÁ — PHÒNG SỚI CHUNG REALTIME!
  // Cả phòng ngồi chung 1 chiếu, thấy cược của nhau & Mở bát cùng lúc!
  // =========================================================
  const BAUCUA_ITEMS = [
    { id: "nai", name: "Nai", icon: "🦌" },
    { id: "bau", name: "Bầu", icon: "🍐" },
    { id: "ga", name: "Gà", icon: "🐓" },
    { id: "ca", name: "Cá", icon: "🐟" },
    { id: "cua", name: "Cua", icon: "🦀" },
    { id: "tom", name: "Tôm", icon: "🦐" }
  ];

  function renderBauCuaRoomHub(container) {
    cleanupActive();
    const db = getDb();
    let currentCode = null;
    let roomRef = null;
    let listRef = null;
    let roomData = null;
    let openRooms = {};
    let chip = 100;
    let selectedMaxRounds = 5; // 5 | 10 | 0 (unlimited)
    let settledRound = -1;
    let championRewardedMatch = -1;
    let lastRefreshedMatchId = -1;
    let showSettings = false;

    function stopWatchers() {
      if (roomRef) { roomRef.off(); roomRef = null; }
      if (listRef) { listRef.off(); listRef = null; }
    }

    function detachMeFromBauCua() {
      if (!db || !currentCode) return;
      const code = currentCode;
      const uid = getUid();
      const playersMap = (roomData && roomData.players) || {};
      const others = Object.entries(playersMap).filter(([pUid, p]) => pUid !== uid && p && p.name);
      if (others.length === 0) {
        // I'm the last person -> delete the entire room immediately!
        db.ref(`world2027/baucuaRooms/${code}`).remove().catch(() => {});
      } else {
        db.ref(`world2027/baucuaRooms/${code}/players/${uid}`).remove().catch(() => {});
        db.ref(`world2027/baucuaRooms/${code}/bets/${uid}`).remove().catch(() => {});
        db.ref(`world2027/baucuaRooms/${code}/ready/${uid}`).remove().catch(() => {});
        if (roomData && roomData.hostUid === uid) {
          const [nextUid, nextP] = others[0];
          db.ref(`world2027/baucuaRooms/${code}`).update({
            hostUid: nextUid,
            hostName: nextP.name || "Chủ Sới",
            updatedAt: Date.now()
          }).catch(() => {});
        }
      }
    }

    const onPageHideBc = () => detachMeFromBauCua();
    window.addEventListener("pagehide", onPageHideBc);

    activeCleanup = () => {
      window.removeEventListener("pagehide", onPageHideBc);
      detachMeFromBauCua();
      stopWatchers();
    };

    function leaveRoom() {
      detachMeFromBauCua();
      stopWatchers();
      currentCode = null;
      roomData = null;
      settledRound = -1;
      championRewardedMatch = -1;
      lastRefreshedMatchId = -1;
      showSettings = false;
      renderLobby();
    }

    function disbandRoom() {
      const code = currentCode;
      stopWatchers();
      currentCode = null;
      roomData = null;
      settledRound = -1;
      championRewardedMatch = -1;
      lastRefreshedMatchId = -1;
      showSettings = false;
      if (db && code) {
        db.ref(`world2027/baucuaRooms/${code}`).remove().catch(() => {});
      }
      toast("🗑️ Đã giải tán Sới Bầu Cua!");
      renderLobby();
    }

    function myBetTotal(r) {
      const myBets = (r && r.bets && r.bets[getUid()]) || {};
      return Object.values(myBets).reduce((a, b) => a + (Number(b) || 0), 0);
    }

    function settleMyRoundIfNeeded(r) {
      if (!r) return;
      const uid = getUid();

      // Auto-refresh Xu to 1,000 when a new match starts or Host resets a deadlocked match!
      if (r.refreshCoinsMatchId && lastRefreshedMatchId !== r.refreshCoinsMatchId) {
        lastRefreshedMatchId = r.refreshCoinsMatchId;
        if (getCoins() < 1000) {
          const nc = setCoins(1000);
          if (db && currentCode) {
            db.ref(`world2027/baucuaRooms/${currentCode}/players/${uid}/coins`).set(nc).catch(() => {});
          }
          toast("🧧 Ván giải mới! Ví của bạn đã được làm mới lên 1.000 Xu Lì Xì!");
        }
      }

      if (r.phase !== "revealed" && r.phase !== "finished") return;
      if (settledRound !== r.roundId) {
        settledRound = r.roundId;
        const myRes = r.lastResults && r.lastResults[uid];
        if (myRes) {
          const curCoins = getCoins();
          const nextCoins = setCoins(curCoins + (myRes.returned || 0));
          if (db && currentCode) {
            db.ref(`world2027/baucuaRooms/${currentCode}/players/${uid}/coins`).set(nextCoins).catch(() => {});
          }
          if (myRes.profit > 0) window.AUDIO_2027?.playChime();
        }
      }
      // Bonus +500 Xu for the room champion when match finishes!
      const mId = r.matchId || 1;
      if (r.phase === "finished" && r.championUid === uid && championRewardedMatch !== mId) {
        championRewardedMatch = mId;
        const bonusCoins = setCoins(getCoins() + 500);
        if (db && currentCode) {
          db.ref(`world2027/baucuaRooms/${currentCode}/players/${uid}/coins`).set(bonusCoins).catch(() => {});
        }
        window.AUDIO_2027?.playNewYearFanfare();
      }
    }

    function renderRoom() {
      const r = roomData;
      if (!r) { renderLobby(); return; }

      settleMyRoundIfNeeded(r);

      const uid = getUid();
      const coins = getCoins();
      const playersMap = r.players || {};
      const playerEntries = Object.entries(playersMap).filter(([, p]) => p && p.name);
      const hostAlive = playersMap[r.hostUid];
      const effectiveHostUid = hostAlive ? r.hostUid : (playerEntries[0] ? playerEntries[0][0] : uid);
      const effectiveHostName = (playersMap[effectiveHostUid] && playersMap[effectiveHostUid].name) || r.hostName || "Chủ Sới";
      const isHost = effectiveHostUid === uid;
      const isShaking = r.phase === "shaking";
      const isRevealed = r.phase === "revealed";
      const isFinished = r.phase === "finished";
      const maxRounds = Number(r.maxRounds || 0);
      const curRound = Number(r.roundId || 0);
      const settings = {
        waitAllReady: !!(r.settings && r.settings.waitAllReady),
        allowRefill: !(r.settings && r.settings.allowRefill === false)
      };

      const diceList = (r.dice || ["nai", "bau", "ga"]).map(id => BAUCUA_ITEMS.find(x => x.id === id) || BAUCUA_ITEMS[0]);
      const allBets = r.bets || {};
      const readyMap = r.ready || {};
      const myBets = allBets[uid] || {};
      const myBetSum = Object.values(myBets).reduce((a, b) => a + (Number(b) || 0), 0);
      const myReady = !!readyMap[uid];
      const myLastRes = r.lastResults && r.lastResults[uid];

      const cellBets = {};
      BAUCUA_ITEMS.forEach(it => { cellBets[it.id] = []; });
      let totalTableBets = 0;
      Object.entries(allBets).forEach(([pUid, bObj]) => {
        const pName = (playersMap[pUid] && playersMap[pUid].name) || "Khách";
        Object.entries(bObj || {}).forEach(([aId, amt]) => {
          const a = Number(amt) || 0;
          if (a > 0 && cellBets[aId]) {
            cellBets[aId].push({ uid: pUid, name: pName, amt: a });
            totalTableBets += a;
          }
        });
      });

      // Match standings & eligibility / deadlock detection!
      const matchNetMap = r.matchNet || {};
      const standings = playerEntries
        .map(([pUid, p]) => {
          const pCoins = pUid === uid ? coins : Number(p.coins || 0);
          const pBetObj = allBets[pUid] || {};
          const pBetSum = Object.values(pBetObj).reduce((a, b) => a + (Number(b) || 0), 0);
          const canPlay = settings.allowRefill || pCoins >= 50 || pBetSum > 0;
          return {
            uid: pUid,
            name: p.name,
            net: Number(matchNetMap[pUid] || 0),
            coins: pCoins,
            betSum: pBetSum,
            canPlay,
            isReady: !!readyMap[pUid]
          };
        })
        .sort((a, b) => (b.net - a.net) || (b.coins - a.coins));

      const eligiblePlayers = standings.filter(s => s.canPlay);
      const readyEligibleCount = eligiblePlayers.filter(s => s.isReady).length;
      const allEligibleReady = eligiblePlayers.length > 0 && readyEligibleCount >= eligiblePlayers.length;
      const isDeadlock = r.phase === "betting" && !settings.allowRefill && totalTableBets === 0 && eligiblePlayers.length === 0;
      const canHostShake = !isDeadlock && totalTableBets > 0 && (!settings.waitAllReady || allEligibleReady);

      const quickEmotes = ["Lên Bầu đê!! 🍐", "Tất tay Cua luôn 🦀", "Mở bát nhanh chủ sới! 🥣", "Trúng đậm rồi!! 🎉"];

      container.innerHTML = `
        <div class="mg-bar">
          <div>
            🎲 Sới <strong style="color:#fde047;font-family:var(--font-mono);">${esc(r.code)}</strong>
            • 👑 <strong>${esc(effectiveHostName)}</strong>
            • ${maxRounds > 0 ? `<strong style="color:#38bdf8;">Hiệp ${Math.min(maxRounds, isRevealed || isFinished ? curRound : curRound + 1)}/${maxRounds}</strong>` : "♾️ Tự do"}
          </div>
          <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
            <button id="bc-settings-btn" type="button" class="choice-pill ${showSettings ? "active" : ""}" title="Cài đặt luật Sới Bầu Cua">⚙️ Luật</button>
            <button id="bc-copy-code" type="button" class="choice-pill">📋 Mã</button>
            ${isHost ? `<button id="bc-disband" type="button" class="choice-pill" style="border-color:#ef4444;color:#fca5a5;">🗑️ Giải tán</button>` : ""}
            <button id="bc-leave" type="button" class="choice-pill">← Rời</button>
          </div>
        </div>

        ${showSettings ? `
          <div style="background:rgba(15,23,42,0.92);border:1.5px solid rgba(251,191,36,0.5);border-radius:14px;padding:12px 14px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="color:#fde047;font-size:0.86rem;">⚙️ Cài Đặt Luật Sới Bầu Cua ${isHost ? "(Chủ Sới)" : "(Chỉ xem)"}</strong>
              <button id="bc-settings-close" type="button" class="choice-pill">✕</button>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;font-size:0.8rem;">
              <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--panel-2);padding:8px 10px;border-radius:10px;cursor:${isHost ? "pointer" : "default"};">
                <span>⏳ <strong>Đợi mọi người chốt cược xong mới được xóc đĩa</strong></span>
                <input id="bc-opt-wait" type="checkbox" ${settings.waitAllReady ? "checked" : ""} ${isHost ? "" : "disabled"} />
              </label>

              <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--panel-2);padding:8px 10px;border-radius:10px;cursor:${isHost ? "pointer" : "default"};">
                <div>
                  <div>🧧 <strong>Cho phép xin thêm +500 Xu giữa trận</strong></div>
                  <div style="font-size:0.72rem;color:var(--muted);">Tắt = Hết tiền phải chờ hết giải (hoặc Reset) mới làm mới Xu!</div>
                </div>
                <input id="bc-opt-refill" type="checkbox" ${settings.allowRefill ? "checked" : ""} ${isHost ? "" : "disabled"} />
              </label>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--panel-2);padding:8px 10px;border-radius:10px;flex-wrap:wrap;">
                <span>🏆 <strong>Số hiệp mỗi giải:</strong></span>
                <div style="display:flex;gap:5px;">
                  ${[5, 10, 0].map(n => `
                    <button type="button" class="choice-pill ${maxRounds === n ? "active" : ""}" data-bc-set-rounds="${n}" ${isHost ? "" : "disabled"}>${n === 0 ? "♾️ Tự do" : `${n} Hiệp`}</button>
                  `).join("")}
                </div>
              </div>

              ${isHost ? `
                <button id="bc-opt-reset" type="button" class="g-btn g-btn-ghost" style="width:100%;font-size:0.8rem;border-color:rgba(251,191,36,0.45);color:#fde68a;">
                  🔄 Reset ván đấu &amp; Cấp lại 1.000 Xu cho người hết tiền
                </button>
              ` : ""}
            </div>
          </div>
        ` : ""}

        <div class="room-roster">
          ${standings.map((st, idx) => `
            <span class="roster-pill ${st.uid === uid ? "me" : ""} ${settings.waitAllReady && r.phase === "betting" && st.isReady ? "active-turn" : ""}">
              ${idx === 0 && curRound > 0 ? "🥇" : st.uid === effectiveHostUid ? "👑" : "🪙"} ${esc(st.name)}
              <small style="color:${st.net > 0 ? "#86efac" : st.net < 0 ? "#fca5a5" : "#cbd5e1"};">(${st.net >= 0 ? `+${st.net}` : st.net})</small>
              ${!st.canPlay ? `<small style="color:#f87171;">💸Hết</small>` : (settings.waitAllReady && r.phase === "betting" && st.isReady ? `<small style="color:#86efac;">✅</small>` : "")}
            </span>
          `).join("")}
        </div>

        ${r.shout ? `<div class="room-shout">💬 ${esc(r.shout)}</div>` : ""}

        ${isFinished ? `
          <div class="lixi-box env-theme-gold lixi-reveal-anim" style="padding:16px;margin-bottom:12px;">
            <div class="lixi-badge">🏆 KẾT THÚC GIẢI ${maxRounds} HIỆP BẦU CUA 🏆</div>
            <h3 class="lixi-title" style="font-size:1.2rem;margin-bottom:6px;">
              🥇 VÔ ĐỊCH: ${esc(r.championName || (standings[0] && standings[0].name) || "Bạn")}!
            </h3>
            <div style="font-size:0.84rem;color:#fef08a;margin-bottom:10px;">
              Phần thưởng Quán quân: <strong>+500 Xu Lì Xì</strong> 🧧✨
            </div>
            <div style="background:rgba(15,23,42,0.55);border-radius:10px;padding:8px 12px;text-align:left;font-size:0.82rem;">
              ${standings.map((st, i) => `
                <div class="mg-lb-row">
                  <span>${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} <strong>${esc(st.name)}</strong></span>
                  <span style="font-weight:800;color:${st.net >= 0 ? "#86efac" : "#fca5a5"};">Lãi trận: ${st.net >= 0 ? `+${st.net}` : st.net} Xu</span>
                </div>
              `).join("")}
            </div>
          </div>
          ${isHost
            ? `<button id="bc-host-rematch" type="button" class="g-btn g-btn-gold" style="width:100%;">🔄 Mở Giải Đấu Mới (${maxRounds} Hiệp)!</button>`
            : `<div style="text-align:center;font-size:0.84rem;color:#cbd5e1;padding:10px;background:var(--panel-2);border-radius:10px;">⏳ Đang chờ 👑 Chủ Sới mở giải đấu mới...</div>`}
        ` : `
          <div class="bc-bowl-stage">
            <div class="bc-dice-row ${isShaking ? "shaking" : ""}">
              ${isShaking
                ? `<div class="bc-die"><span>🥣</span><small>Đang xóc</small></div><div class="bc-die"><span>🥣</span><small>Hồi hộp</small></div><div class="bc-die"><span>🥣</span><small>Chuẩn bị</small></div>`
                : diceList.map(d => `<div class="bc-die"><span>${d.icon}</span><small>${d.name}</small></div>`).join("")}
            </div>
            <div class="bc-status">${esc(r.statusText || "Cả phòng đặt cược rồi Chủ Sới bấm Mở Bát!")}</div>
            ${isRevealed && myLastRes ? `
              <div style="margin-top:6px;display:inline-block;padding:4px 12px;border-radius:999px;font-size:0.82rem;font-weight:900;background:${myLastRes.profit > 0 ? "rgba(34,197,94,0.25)" : myLastRes.profit < 0 ? "rgba(239,68,68,0.25)" : "rgba(251,191,36,0.2)"};color:${myLastRes.profit > 0 ? "#86efac" : myLastRes.profit < 0 ? "#fca5a5" : "#fde68a"};">
                ${myLastRes.profit > 0 ? `🎉 VÁN NÀY BẠN THẮNG +${myLastRes.profit.toLocaleString("vi-VN")} XU!` : myLastRes.profit < 0 ? `😅 VÁN NÀY BẠN THUA ${myLastRes.profit.toLocaleString("vi-VN")} XU!` : "✨ VÁN NÀY HÒA VỐN!"}
              </div>
            ` : ""}
            ${isRevealed && r.lastSummary ? `<div style="font-size:0.75rem;color:#cbd5e1;margin-top:5px;">${esc(r.lastSummary)}</div>` : ""}
          </div>

          <div class="mg-bar" style="margin-bottom:8px;">
            <div>🪙 Ví bạn: <strong style="color:#fde047;">${coins.toLocaleString("vi-VN")}</strong></div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
              ${coins < 50 && myBetSum === 0
                ? (settings.allowRefill
                    ? `<button id="bc-refill" type="button" class="choice-pill active">🧧 +500 Xu</button>`
                    : `<span style="font-size:0.72rem;color:#fca5a5;font-weight:800;">🚫 Hết Xu (chờ hết giải)</span>`)
                : ""}
              ${[50, 100, 200, 500].map(v => `<button type="button" class="choice-pill ${chip === v ? "active" : ""}" data-chip="${v}">${v}</button>`).join("")}
              <button id="bc-clear" type="button" class="choice-pill" ${r.phase !== "betting" ? "disabled" : ""}>↺</button>
            </div>
          </div>

          ${isDeadlock ? `
            <div style="background:rgba(220,38,38,0.2);border:1.5px solid #ef4444;border-radius:12px;padding:12px;text-align:center;margin-bottom:10px;">
              <div style="font-size:0.86rem;font-weight:900;color:#fca5a5;margin-bottom:6px;">
                ⚠️ TRẬN ĐẤU BẾ TẮC — Tất cả người chơi đều đã hết Xu không thể đặt cược!
              </div>
              ${isHost
                ? `<button id="bc-deadlock-reset" type="button" class="g-btn g-btn-gold" style="width:100%;">🔄 Chủ Sới: Reset Trận &amp; Cấp Lại 1.000 Xu cho cả phòng!</button>`
                : `<div style="font-size:0.78rem;color:#fde68a;">⏳ Đang chờ 👑 Chủ Sới bấm Reset trận đấu...</div>`}
            </div>
          ` : ""}

          <div class="bc-grid">
            ${BAUCUA_ITEMS.map(item => {
              const mine = myBets[item.id] || 0;
              const others = cellBets[item.id] || [];
              return `
                <button type="button" class="bc-cell ${mine > 0 ? "has-bet" : ""}" data-bet="${item.id}" ${r.phase !== "betting" ? "disabled" : ""}>
                  <span class="bc-icon">${item.icon}</span>
                  <span class="bc-name">${item.name}</span>
                  <span class="bc-bet-tag">${mine > 0 ? `Bạn: ${mine}` : "Đặt"}</span>
                  ${others.length ? `<div class="bc-cell-crowd">${others.slice(0, 3).map(o => `${esc(o.name.split(" ").pop())}:${o.amt}`).join(" • ")}</div>` : ""}
                </button>
              `;
            }).join("")}
          </div>

          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            ${settings.waitAllReady && r.phase === "betting" && !isDeadlock && (coins >= 50 || myBetSum > 0) ? `
              <button id="bc-toggle-ready" type="button" class="g-btn ${myReady ? "g-btn-ghost" : "g-btn-gold"}" style="${isHost ? "" : "flex:1;"}border-color:${myReady ? "#22c55e" : "transparent"};color:${myReady ? "#86efac" : "#fff"};">
                ${myReady ? "✅ Đã chốt cược (Bấm để sửa)" : "✅ Chốt cược xong!"}
              </button>
            ` : ""}

            ${isHost ? (
              r.phase === "betting"
                ? `<button id="bc-host-shake" type="button" class="g-btn ${canHostShake ? "g-btn-gold" : "g-btn-ghost"}" style="flex:1;" ${canHostShake ? "" : "disabled"}>
                    ${isDeadlock
                      ? "⚠️ Trận đang bế tắc (Hãy bấm Reset)"
                      : settings.waitAllReady && !allEligibleReady
                        ? `⏳ Đợi chốt cược (${readyEligibleCount}/${eligiblePlayers.length} người)`
                        : "🥣 Chủ Sới: Xóc Đĩa & Mở Bát!"}
                  </button>`
                : r.phase === "revealed"
                  ? `<button id="bc-host-next" type="button" class="g-btn g-btn-gold" style="flex:1;">${maxRounds > 0 && curRound >= maxRounds ? "🏆 Xem Tổng Kết & Trao Cúp Vô Địch!" : `➡️ Sang Hiệp Tiếp Theo (${maxRounds > 0 ? `${curRound + 1}/${maxRounds}` : `#${curRound + 1}`})`}</button>`
                  : `<button type="button" class="g-btn g-btn-ghost" style="flex:1;" disabled>🥣 Đang xóc bát...</button>`
            ) : `
              <div style="flex:1;text-align:center;font-size:0.82rem;color:#cbd5e1;padding:8px;background:var(--panel-2);border-radius:10px;">
                ${r.phase === "betting"
                  ? (settings.waitAllReady
                      ? `⏳ Đã chốt cược: ${readyEligibleCount}/${eligiblePlayers.length} người • Chờ cả phòng xong để 👑 Chủ Sới mở bát!`
                      : "⏳ Hãy đặt cược! Chờ 👑 Chủ Sới bấm Mở Bát cho cả phòng...")
                  : r.phase === "shaking" ? "🥣 Đang xóc đĩa... Hồi hộp quá!!" : "✨ Đã mở bát! Chờ 👑 Chủ Sới chuyển hiệp..."}
              </div>
            `}
          </div>

          <div class="pill-row" style="margin-top:10px;margin-bottom:0;justify-content:center;">
            ${quickEmotes.map(q => `<button type="button" class="choice-pill" data-bc-shout="${esc(q)}">${esc(q)}</button>`).join("")}
          </div>
        `}
      `;

      container.querySelector("#bc-leave").addEventListener("click", leaveRoom);
      container.querySelector("#bc-disband")?.addEventListener("click", disbandRoom);
      container.querySelector("#bc-settings-btn")?.addEventListener("click", () => {
        showSettings = !showSettings;
        renderRoom();
      });
      container.querySelector("#bc-settings-close")?.addEventListener("click", () => {
        showSettings = false;
        renderRoom();
      });

      const doResetMatch = () => {
        const nextMatchId = (r.matchId || 1) + 1;
        const rematchPayload = {
          phase: "betting",
          roundId: 0,
          matchId: nextMatchId,
          refreshCoinsMatchId: nextMatchId,
          bets: null,
          ready: null,
          lastResults: null,
          matchNet: null,
          championUid: "",
          championName: "",
          statusText: `🔥 Giải đấu mới (${maxRounds > 0 ? `${maxRounds} Hiệp` : "Tự do"}) bắt đầu! Ví người hết Xu đã được cấp lại 1.000 Xu!`,
          updatedAt: Date.now()
        };
        showSettings = false;
        if (db) db.ref(`world2027/baucuaRooms/${r.code}`).update(rematchPayload).catch(() => {});
        else { Object.assign(roomData, { ...rematchPayload, bets: {}, ready: {}, matchNet: {} }); renderRoom(); }
      };

      if (isHost) {
        container.querySelector("#bc-opt-wait")?.addEventListener("change", (e) => {
          const val = !!e.target.checked;
          if (db) db.ref(`world2027/baucuaRooms/${r.code}/settings/waitAllReady`).set(val).catch(() => {});
          else { roomData.settings = { ...settings, waitAllReady: val }; renderRoom(); }
        });
        container.querySelector("#bc-opt-refill")?.addEventListener("change", (e) => {
          const val = !!e.target.checked;
          if (db) db.ref(`world2027/baucuaRooms/${r.code}/settings/allowRefill`).set(val).catch(() => {});
          else { roomData.settings = { ...settings, allowRefill: val }; renderRoom(); }
        });
        container.querySelectorAll("[data-bc-set-rounds]").forEach(btn => {
          btn.addEventListener("click", () => {
            const n = Number(btn.getAttribute("data-bc-set-rounds"));
            if (db) db.ref(`world2027/baucuaRooms/${r.code}/maxRounds`).set(n).catch(() => {});
            else { roomData.maxRounds = n; renderRoom(); }
          });
        });
        container.querySelector("#bc-opt-reset")?.addEventListener("click", doResetMatch);
        container.querySelector("#bc-deadlock-reset")?.addEventListener("click", doResetMatch);
      }

      container.querySelector("#bc-toggle-ready")?.addEventListener("click", () => {
        if (r.phase !== "betting") return;
        if (!myReady && myBetSum <= 0) {
          toast("👆 Hãy đặt cược ít nhất 1 cửa rồi mới bấm Chốt cược nhé!");
          return;
        }
        const nextReady = !myReady;
        if (db) db.ref(`world2027/baucuaRooms/${r.code}/ready/${uid}`).set(nextReady ? true : null).catch(() => {});
        else { roomData.ready = roomData.ready || {}; roomData.ready[uid] = nextReady; renderRoom(); }
      });

      container.querySelector("#bc-copy-code").addEventListener("click", () => {
        navigator.clipboard?.writeText(r.code);
        toast(`📋 Đã copy mã Sới Bầu Cua: ${r.code} — gửi bạn bè nhập vào chơi chung!`);
      });

      container.querySelector("#bc-refill")?.addEventListener("click", () => {
        const nc = setCoins(getCoins() + 500);
        if (db) db.ref(`world2027/baucuaRooms/${r.code}/players/${uid}/coins`).set(nc).catch(() => {});
        toast("🧧 Ông Đồ tặng bạn +500 Xu Lì Xì!");
        renderRoom();
      });

      container.querySelectorAll("[data-chip]").forEach(b => {
        b.addEventListener("click", () => { chip = Number(b.getAttribute("data-chip")); renderRoom(); });
      });

      container.querySelector("#bc-clear")?.addEventListener("click", () => {
        if (r.phase !== "betting") return;
        const refunded = myBetTotal(r);
        if (refunded <= 0) return;
        const nc = setCoins(getCoins() + refunded);
        if (db) {
          db.ref(`world2027/baucuaRooms/${r.code}/bets/${uid}`).remove().catch(() => {});
          db.ref(`world2027/baucuaRooms/${r.code}/ready/${uid}`).remove().catch(() => {});
          db.ref(`world2027/baucuaRooms/${r.code}/players/${uid}/coins`).set(nc).catch(() => {});
        } else {
          delete roomData.bets[uid];
          if (roomData.ready) delete roomData.ready[uid];
          renderRoom();
        }
      });

      container.querySelectorAll("[data-bet]").forEach(b => {
        b.addEventListener("click", () => {
          if (r.phase !== "betting") return;
          const id = b.getAttribute("data-bet");
          const cur = getCoins();
          const amt = Math.min(chip, cur);
          if (amt <= 0) {
            toast(settings.allowRefill ? "🪙 Bạn đã hết Xu! Hoàn cược hoặc xin Ông Đồ +500 Xu nhé." : "🚫 Bạn đã hết Xu! Luật sới tắt xin thêm giữa trận — chờ hết giải sẽ làm mới Xu.");
            return;
          }
          const nc = setCoins(cur - amt);
          const nextAmt = (myBets[id] || 0) + amt;
          if (db) {
            db.ref(`world2027/baucuaRooms/${r.code}/bets/${uid}/${id}`).set(nextAmt).catch(() => {});
            db.ref(`world2027/baucuaRooms/${r.code}/ready/${uid}`).remove().catch(() => {});
            db.ref(`world2027/baucuaRooms/${r.code}/players/${uid}/coins`).set(nc).catch(() => {});
            db.ref(`world2027/baucuaRooms/${r.code}/updatedAt`).set(Date.now()).catch(() => {});
          } else {
            roomData.bets = roomData.bets || {};
            roomData.bets[uid] = roomData.bets[uid] || {};
            roomData.bets[uid][id] = nextAmt;
            if (roomData.ready) delete roomData.ready[uid];
            renderRoom();
          }
        });
      });

      container.querySelectorAll("[data-bc-shout]").forEach(b => {
        b.addEventListener("click", () => {
          const msg = `${getPlayerName()}: ${b.getAttribute("data-bc-shout")}`;
          if (db) db.ref(`world2027/baucuaRooms/${r.code}/shout`).set(msg).catch(() => {});
          else { roomData.shout = msg; renderRoom(); }
        });
      });

      container.querySelector("#bc-host-shake")?.addEventListener("click", () => {
        if (!canHostShake) {
          toast("⏳ Hãy đợi tất cả người chơi trong phòng bấm Chốt cược xong trước khi xóc đĩa!");
          return;
        }
        const hasAnyBet = Object.keys(allBets).length > 0;
        if (!hasAnyBet) {
          toast("👆 Chưa ai trong phòng đặt cược! Hãy đặt ít nhất 1 cửa rồi Mở Bát.");
          return;
        }
        window.AUDIO_2027?.playEnvelopeOpen();
        const shakePayload = {
          phase: "shaking",
          statusText: "🥣 Chủ Sới đang xóc bát... Cả phòng nín thở chờ kết quả!!",
          updatedAt: Date.now()
        };
        if (db) db.ref(`world2027/baucuaRooms/${r.code}`).update(shakePayload).catch(() => {});
        else { Object.assign(roomData, shakePayload); renderRoom(); }

        setTimeout(() => {
          const rolled = [0, 1, 2].map(() => BAUCUA_ITEMS[Math.floor(Math.random() * 6)].id);
          const counts = {};
          rolled.forEach(x => { counts[x] = (counts[x] || 0) + 1; });

          const results = {};
          const summaryParts = [];
          const nextMatchNet = { ...(r.matchNet || {}) };
          Object.entries(allBets).forEach(([pUid, bObj]) => {
            let returned = 0, profit = 0;
            Object.entries(bObj || {}).forEach(([aId, stake]) => {
              const s = Number(stake) || 0;
              if (s <= 0) return;
              const hits = counts[aId] || 0;
              if (hits > 0) { returned += s * (hits + 1); profit += s * hits; }
              else { profit -= s; }
            });
            results[pUid] = { returned, profit };
            nextMatchNet[pUid] = Number(nextMatchNet[pUid] || 0) + profit;
            const pName = (playersMap[pUid] && playersMap[pUid].name) || "Khách";
            summaryParts.push(`${pName}: ${profit >= 0 ? `+${profit}` : profit} Xu`);
          });

          const iconsStr = rolled.map(id => {
            const it = BAUCUA_ITEMS.find(x => x.id === id);
            return `${it.icon} ${it.name}`;
          }).join(" • ");

          const revealPayload = {
            phase: "revealed",
            roundId: (r.roundId || 0) + 1,
            dice: rolled,
            lastResults: results,
            matchNet: nextMatchNet,
            lastSummary: summaryParts.join("  |  "),
            statusText: `🎉 MỞ BÁT: ${iconsStr}!`,
            updatedAt: Date.now()
          };
          if (db) db.ref(`world2027/baucuaRooms/${r.code}`).update(revealPayload).catch(() => {});
          else { Object.assign(roomData, revealPayload); renderRoom(); }
        }, 1150);
      });

      container.querySelector("#bc-host-next")?.addEventListener("click", () => {
        // Check if we reached final round -> Crown Champion!
        if (maxRounds > 0 && curRound >= maxRounds) {
          const champ = standings[0] || { uid, name: getPlayerName() };
          const finishPayload = {
            phase: "finished",
            championUid: champ.uid,
            championName: champ.name,
            updatedAt: Date.now()
          };
          if (db) db.ref(`world2027/baucuaRooms/${r.code}`).update(finishPayload).catch(() => {});
          else { Object.assign(roomData, finishPayload); renderRoom(); }
          return;
        }
        const nextPayload = {
          phase: "betting",
          bets: null,
          ready: null,
          lastResults: null,
          statusText: `✨ Hiệp ${curRound + 1}${maxRounds > 0 ? `/${maxRounds}` : ""} bắt đầu! Cả phòng đặt cược nào!`,
          updatedAt: Date.now()
        };
        if (db) db.ref(`world2027/baucuaRooms/${r.code}`).update(nextPayload).catch(() => {});
        else { Object.assign(roomData, { ...nextPayload, bets: {}, ready: {} }); renderRoom(); }
      });

      container.querySelector("#bc-host-rematch")?.addEventListener("click", doResetMatch);
    }

    function enterRoom(code, isCreator = false) {
      const clean = String(code || "").trim().toUpperCase().slice(0, 6);
      if (!clean) return;
      stopWatchers();
      currentCode = clean;
      settledRound = -1;
      championRewardedMatch = -1;

      const meObj = { name: getPlayerName(), coins: getCoins(), joinedAt: Date.now() };
      const initialData = {
        code: clean,
        hostUid: getUid(),
        hostName: getPlayerName(),
        phase: "betting",
        roundId: 0,
        matchId: 1,
        maxRounds: selectedMaxRounds,
        settings: {
          waitAllReady: true,
          allowRefill: true
        },
        dice: ["nai", "bau", "ga"],
        statusText: selectedMaxRounds > 0
          ? `🏆 Giải Bầu Cua ${selectedMaxRounds} Hiệp! Ai lãi Xu nhiều nhất sẽ VÔ ĐỊCH (+500 Xu)!`
          : `👑 ${getPlayerName()} vừa mở Sới Tự Do ${clean}! Cả phòng đặt cược nào!`,
        players: { [getUid()]: meObj },
        updatedAt: Date.now()
      };

      if (!db) {
        roomData = { ...initialData, bets: {}, matchNet: {} };
        renderRoom();
        return;
      }

      roomRef = db.ref(`world2027/baucuaRooms/${clean}`);
      const setupLive = () => {
        const myP = db.ref(`world2027/baucuaRooms/${clean}/players/${getUid()}`);
        myP.onDisconnect().remove().catch(() => {});
        myP.set(meObj).catch(() => {});
        roomRef.on("value", (s) => {
          const val = s.val();
          if (!val) {
            if (currentCode) {
              toast("📢 Chủ sới đã giải tán Sới Bầu Cua!");
              stopWatchers();
              currentCode = null;
              roomData = null;
              renderLobby();
            }
            return;
          }
          roomData = val;
          renderRoom();
        });
      };

      if (isCreator) {
        roomRef.set(initialData).then(setupLive);
      } else {
        roomRef.once("value", (snap) => {
          if (!snap.exists()) {
            toast(`❌ Không tìm thấy Sới Bầu Cua mã "${clean}"!`);
            currentCode = null;
            roomRef = null;
            renderLobby();
            return;
          }
          setupLive();
        });
      }
    }

    function renderLobby() {
      stopWatchers();
      const drawLobby = () => {
        const activeList = filterAndCleanRooms(openRooms, "world2027/baucuaRooms", true);

        container.innerHTML = `
          <div style="text-align:center;margin-bottom:10px;">
            <div style="font-size:0.96rem;font-weight:800;color:#fde68a;margin-bottom:4px;">🎲 Sới Bầu Cua Đấu Giải Nhiều Người (Realtime!)</div>
            <div style="font-size:0.78rem;color:var(--muted);">Đấu 5 hoặc 10 Hiệp phân thắng bại — kết thúc giải trao <strong>🏆 Cúp Vô Địch +500 Xu</strong> cho người lãi nhiều nhất!</div>
          </div>

          <div class="pill-row" style="justify-content:center;margin-bottom:10px;">
            <button type="button" class="choice-pill ${selectedMaxRounds === 5 ? "active" : ""}" data-bc-rounds="5">🏆 Đấu 5 Hiệp (Nhanh)</button>
            <button type="button" class="choice-pill ${selectedMaxRounds === 10 ? "active" : ""}" data-bc-rounds="10">🔥 Đấu 10 Hiệp</button>
            <button type="button" class="choice-pill ${selectedMaxRounds === 0 ? "active" : ""}" data-bc-rounds="0">♾️ Chơi Tự Do</button>
          </div>

          <button id="bc-create-rm" type="button" class="g-btn g-btn-gold" style="width:100%;margin-bottom:10px;">
            ➕ Mở Sới Bầu Cua Mới (${selectedMaxRounds > 0 ? `Giải ${selectedMaxRounds} Hiệp` : "Chơi Tự Do"})
          </button>

          <form id="bc-join-form" style="display:flex;gap:8px;margin-bottom:12px;">
            <input id="bc-join-code" type="text" maxlength="6" placeholder="Nhập mã Sới (VD: BC88)"
              style="flex:1;padding:9px 12px;border-radius:10px;border:1.5px solid var(--border);background:var(--panel-2);color:#fff;text-transform:uppercase;font-family:var(--font-mono);" required />
            <button type="submit" class="g-btn g-btn-ghost">Vào sới</button>
          </form>

          <div class="mg-lb-box">
            <div class="mg-lb-title">🏮 Các Sới Bầu Cua đang mở trên Phố Đà Nẵng</div>
            ${activeList.length === 0
              ? `<div style="font-size:0.8rem;color:var(--muted);">Chưa có sới nào mở — bấm "Mở Sới Bầu Cua Mới" rủ bạn bè vào chiếu ngay!</div>`
              : activeList.map(rm => {
                const hName = (rm.players && rm.players[rm.hostUid] && rm.players[rm.hostUid].name) || rm.hostName || "Chủ Sới";
                return `
                  <div class="mg-lb-row">
                    <span>🎲 <strong>${esc(rm.code)}</strong> • 👑 ${esc(hName)} • ${rm.maxRounds > 0 ? `${rm.maxRounds} hiệp` : "Tự do"} • 👥 ${Object.keys(rm.players || {}).length}</span>
                    <button type="button" class="choice-pill" data-bc-join="${esc(rm.code)}">Vào chiếu</button>
                  </div>
                `;
              }).join("")}
          </div>
        `;

        container.querySelectorAll("[data-bc-rounds]").forEach(b => {
          b.addEventListener("click", () => {
            selectedMaxRounds = Number(b.getAttribute("data-bc-rounds"));
            drawLobby();
          });
        });

        container.querySelector("#bc-create-rm").addEventListener("click", () => {
          enterRoom(createRoomCode("BC"), true);
        });
        container.querySelector("#bc-join-form").addEventListener("submit", (e) => {
          e.preventDefault();
          enterRoom(container.querySelector("#bc-join-code").value, false);
        });
        container.querySelectorAll("[data-bc-join]").forEach(b => {
          b.addEventListener("click", () => enterRoom(b.getAttribute("data-bc-join"), false));
        });
      };

      if (db) {
        listRef = db.ref("world2027/baucuaRooms").limitToLast(12);
        listRef.on("value", (snap) => {
          openRooms = snap.val() || {};
          if (!currentCode) drawLobby();
        });
      } else {
        drawLobby();
      }
    }

    renderLobby();
  }

  // =========================================================
  // 2. 💬 NỐI TỪ ĐẤU LOẠI THEO LƯỢT — PHÒNG 2–8 NGƯỜI REALTIME!
  // Lượt xoay vòng + Đếm ngược 15 giây + Mỗi người 2 tim ❤️❤️ + Thêm Bot!
  // =========================================================
  const VN_WORD_BANK = [
    "giao thừa", "thừa kế", "kế hoạch", "hoạch định", "định hướng", "hướng dương", "dương lịch", "lịch sử",
    "sử dụng", "dụng cụ", "cụ thể", "thể thao", "thao tác", "tác phẩm", "phẩm chất", "chất lượng",
    "lượng tử", "tử tế", "tế bào", "bào chữa", "chữa lành", "lành mạnh", "mạnh mẽ", "năm mới",
    "mới mẻ", "bánh chưng", "chưng cất", "cất cánh", "cánh buồm", "buồm gió", "pháo hoa", "hoa mai",
    "mai vàng", "vàng rực", "rực rỡ", "cầu rồng", "rồng bay", "bay cao", "cao điểm", "điểm mười",
    "phân tích", "tích cực", "cực đỉnh", "đỉnh cao", "cao đẳng", "đẳng cấp", "cấp tốc", "tốc độ",
    "độ cao", "lì xì", "hạnh phúc", "phúc lộc", "lộc non", "non nước", "nước non", "bình an",
    "an khang", "khang trang", "trang web", "học tập", "tập trung", "trung thực", "thực hành",
    "hành trình", "trình độ", "độ bền", "bền bỉ", "thành công", "công nghệ", "nghệ thuật", "thuật toán",
    "toán học", "học sinh", "sinh viên", "viên mãn", "mãn nhãn", "nhãn lồng", "lồng đèn", "đèn trời",
    "trời xanh", "xanh biếc", "xuân sang", "sang trọng", "trọng tâm", "tâm huyết", "học bổng", "tài lộc"
  ];

  function renderNoiTuRoomHub(container) {
    cleanupActive();
    const db = getDb();
    let currentCode = null;
    let roomRef = null;
    let listRef = null;
    let roomData = null;
    let openRooms = {};
    let tickInterval = null;
    let botTimer = null;

    function stopTimers() {
      if (tickInterval) { clearInterval(tickInterval); tickInterval = null; }
      if (botTimer) { clearTimeout(botTimer); botTimer = null; }
    }
    function stopWatchers() {
      stopTimers();
      if (roomRef) { roomRef.off(); roomRef = null; }
      if (listRef) { listRef.off(); listRef = null; }
    }

    function detachMeFromWordRoom() {
      if (!db || !currentCode || !roomData) return;
      const code = currentCode;
      const uid = getUid();
      const remaining = (roomData.players || []).filter(p => p && p.uid !== uid);
      const remainingHumans = remaining.filter(p => !p.isBot);
      if (remainingHumans.length === 0) {
        db.ref(`world2027/wordRooms/${code}`).remove().catch(() => {});
      } else {
        const copy = JSON.parse(JSON.stringify(roomData));
        copy.players = remaining;
        if (copy.hostUid === uid) {
          copy.hostUid = remainingHumans[0].uid;
          copy.hostName = remainingHumans[0].name;
        }
        copy.turnIdx = copy.turnIdx % remaining.length;
        copy.log = `👋 ${getPlayerName()} đã rời phòng.`;
        copy.updatedAt = Date.now();
        db.ref(`world2027/wordRooms/${code}`).set(copy).catch(() => {});
      }
    }

    const onPageHideNt = () => detachMeFromWordRoom();
    window.addEventListener("pagehide", onPageHideNt);

    activeCleanup = () => {
      window.removeEventListener("pagehide", onPageHideNt);
      detachMeFromWordRoom();
      stopWatchers();
    };

    function leaveWordRoom() {
      detachMeFromWordRoom();
      stopWatchers();
      currentCode = null;
      roomData = null;
      renderLobby();
    }

    function disbandWordRoom() {
      const code = currentCode;
      stopWatchers();
      currentCode = null;
      roomData = null;
      if (db && code) db.ref(`world2027/wordRooms/${code}`).remove().catch(() => {});
      toast("🗑️ Đã giải tán phòng Nối Từ!");
      renderLobby();
    }

    function getLastSyllable(w) {
      const p = String(w || "").trim().toLowerCase().split(/\s+/);
      return p[p.length - 1] || "";
    }
    function getFirstSyllable(w) {
      const p = String(w || "").trim().toLowerCase().split(/\s+/);
      return p[0] || "";
    }

    function nextAliveIdx(players, fromIdx) {
      const n = players.length;
      for (let step = 1; step <= n; step++) {
        const idx = (fromIdx + step) % n;
        if (players[idx] && players[idx].hearts > 0) return idx;
      }
      return fromIdx;
    }

    function saveRoom(nextR) {
      nextR.updatedAt = Date.now();
      if (roomRef) roomRef.set(nextR).catch(() => {});
      else { roomData = nextR; renderRoom(); }
    }

    function handleTimeout(r) {
      const copy = JSON.parse(JSON.stringify(r));
      const cur = copy.players[copy.turnIdx];
      if (!cur) return;
      cur.hearts = Math.max(0, cur.hearts - 1);
      const alive = copy.players.filter(p => p.hearts > 0);
      if (alive.length <= 1) {
        const win = alive[0] || cur;
        copy.status = "finished";
        copy.winnerName = win.name;
        copy.log = `🏆 ${cur.name} hết giờ! QUÁN QUÂN NỐI TỪ: ${win.name} (+300 Xu)!`;
        if (win.uid === getUid()) {
          setCoins(getCoins() + 300);
          window.AUDIO_2027?.playNewYearFanfare();
        }
        saveRoom(copy);
        return;
      }
      const starters = ["giao thừa", "pháo hoa", "cầu rồng", "năm mới", "bình an", "thành công", "hạnh phúc"];
      const newWord = starters[Math.floor(Math.random() * starters.length)];
      copy.currentWord = newWord;
      copy.history = [...(copy.history || []).slice(-18), { word: newWord, by: "Đổi từ mới ✨" }];
      copy.turnIdx = nextAliveIdx(copy.players, copy.turnIdx);
      copy.turnDeadline = Date.now() + 15000;
      copy.log = `⏰ ${cur.name} hết 15s (mất 1 ❤️)! Mở từ mới "${newWord}" — Lượt của ${copy.players[copy.turnIdx].name}!`;
      saveRoom(copy);
    }

    function submitWord(r, rawWord) {
      const needStart = getLastSyllable(r.currentWord);
      const clean = String(rawWord || "").trim().toLowerCase().replace(/\s+/g, " ");
      const parts = clean.split(" ");
      if (parts.length !== 2) { toast("⚠️ Nhập đúng từ ghép 2 tiếng nhé!"); return; }
      if (parts[0] !== needStart) { toast(`⚠️ Từ phải bắt đầu bằng tiếng "${needStart}"!`); return; }
      const used = (r.history || []).map(h => String(h.word || "").toLowerCase());
      if (used.includes(clean)) { toast("⚠️ Từ này vừa dùng rồi — nghĩ từ khác nhé!"); return; }

      const copy = JSON.parse(JSON.stringify(r));
      const cur = copy.players[copy.turnIdx];
      cur.score = (cur.score || 0) + 1;
      copy.currentWord = clean;
      copy.history = [...(copy.history || []).slice(-22), { word: clean, by: cur.name }];
      copy.turnIdx = nextAliveIdx(copy.players, copy.turnIdx);
      copy.turnDeadline = Date.now() + 15000;
      copy.log = `✨ ${cur.name} nối chuẩn "${clean}"! Đến lượt ${copy.players[copy.turnIdx].name} (15s)!`;
      if (cur.uid === getUid()) setCoins(getCoins() + 20);
      window.AUDIO_2027?.playChime();
      saveRoom(copy);
    }

    function renderRoom() {
      stopTimers();
      const r = roomData;
      if (!r) { renderLobby(); return; }
      const uid = getUid();
      const players = r.players || [];
      if (db && roomRef && r.hostUid === uid) {
        const humans = players.filter(p => p && !p.isBot).length;
        if (humans >= 2) roomRef.onDisconnect().cancel().catch(() => {});
        else roomRef.onDisconnect().remove().catch(() => {});
      }
      const myIdx = players.findIndex(p => p.uid === uid);
      const isHost = r.hostUid === uid;
      const isPlaying = r.status === "playing";
      const isMyTurn = isPlaying && myIdx === r.turnIdx;
      const curP = players[r.turnIdx];
      const needStart = getLastSyllable(r.currentWord);
      const secLeft = isPlaying ? Math.max(0, Math.ceil(((r.turnDeadline || Date.now()) - Date.now()) / 1000)) : 15;

      container.innerHTML = `
        <div class="mg-bar">
          <div>💬 Phòng <strong style="color:#fde047;font-family:var(--font-mono);">${esc(r.code)}</strong> • 👑 <strong>${esc(r.hostName || (players[0] && players[0].name) || "Chủ phòng")}</strong> (${players.length}/8)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button id="nt-copy" type="button" class="choice-pill">📋 Copy mã</button>
            ${isHost ? `<button id="nt-disband" type="button" class="choice-pill" style="border-color:#ef4444;color:#fca5a5;">🗑️ Giải tán</button>` : ""}
            <button id="nt-leave" type="button" class="choice-pill">← Rời</button>
          </div>
        </div>

        <div class="room-roster">
          ${players.map((p, i) => `
            <span class="roster-pill ${isPlaying && i === r.turnIdx ? "active-turn" : ""} ${p.hearts <= 0 ? "eliminated" : ""}">
              ${p.hearts > 0 ? "❤️".repeat(p.hearts) : "💀"} ${esc(p.name)} <small>(${p.score || 0}đ)</small>
            </span>
          `).join("")}
        </div>

        <div class="ludo-log">${esc(r.log || "")}</div>

        ${r.status === "waiting" ? `
          <div style="background:var(--panel-2);border:1px solid var(--border);border-radius:14px;padding:16px;text-align:center;">
            <div style="font-size:0.9rem;font-weight:800;color:#fde68a;margin-bottom:6px;">
              Mã phòng Nối Từ: <span style="font-family:var(--font-mono);font-size:1.15rem;color:#fff;">${esc(r.code)}</span>
            </div>
            <div style="font-size:0.78rem;color:var(--muted);margin-bottom:12px;">
              Mỗi người có <strong>2 tim ❤️❤️</strong> và <strong>15 giây</strong> mỗi lượt — ai trụ lại cuối cùng thắng <strong>+300 Xu</strong>!
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              ${isHost && players.length < 8 ? `<button id="nt-add-bot" type="button" class="g-btn g-btn-ghost">🤖 Thêm Bot đấu cùng</button>` : ""}
              ${isHost && players.length >= 2 ? `<button id="nt-start" type="button" class="g-btn g-btn-gold">🚀 Bắt đầu đấu loại!</button>` : ""}
              ${!isHost ? `<span style="font-size:0.82rem;color:#86efac;">⏳ Chờ chủ phòng bấm Bắt đầu...</span>` : ""}
            </div>
          </div>
        ` : `
          <div class="nt-current-card">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;color:#fde68a;font-weight:800;">
              <span>LƯỢT: ${esc(curP ? curP.name : "")}</span>
              <span id="nt-timer" style="font-family:var(--font-mono);font-size:0.95rem;color:${secLeft <= 5 ? "#f87171" : "#38bdf8"};">⏱ ${secLeft}s</span>
            </div>
            <div class="nt-big-word">${esc(r.currentWord)}</div>
            <div style="font-size:0.84rem;color:#e2e8f0;">
              👉 Nối từ bắt đầu bằng: <strong style="color:#38bdf8;">"${esc(needStart)} ..."</strong>
            </div>
          </div>

          ${r.status === "finished" ? `
            <div style="text-align:center;margin-bottom:10px;">
              <div style="font-size:1.05rem;font-weight:900;color:#fde047;margin-bottom:8px;">🏆 Quán quân: ${esc(r.winnerName)}!!</div>
              ${isHost ? `<button id="nt-rematch" type="button" class="g-btn g-btn-gold" style="width:100%;">🔄 Đấu ván mới!</button>` : ""}
            </div>
          ` : isMyTurn ? `
            <form id="nt-form" style="display:flex;gap:8px;margin-bottom:10px;">
              <input id="nt-input" type="text" maxlength="32" autocomplete="off"
                style="flex:1;padding:10px 12px;border-radius:11px;border:2px solid #fde047;background:var(--panel-2);color:#fff;font-size:15.5px;"
                placeholder="Tới lượt bạn! Nhập: ${esc(needStart)} ..." required />
              <button type="submit" class="g-btn g-btn-gold">Gửi ✨</button>
            </form>
          ` : `
            <div style="text-align:center;padding:10px;background:var(--panel-2);border-radius:10px;font-size:0.84rem;color:#cbd5e1;margin-bottom:10px;">
              ⏳ Đang đợi <strong>${esc(curP ? curP.name : "")}</strong> nối từ...
            </div>
          `}

          <div class="nt-history">
            ${(r.history || []).slice(-8).reverse().map((h, idx) => `
              <div class="nt-hist-row ${idx === 0 ? "latest" : ""}">
                <strong>${esc(h.word)}</strong>
                <span style="font-size:0.74rem;color:var(--muted);">— ${esc(h.by)}</span>
              </div>
            `).join("")}
          </div>
        `}
      `;

      container.querySelector("#nt-leave").addEventListener("click", leaveWordRoom);
      container.querySelector("#nt-disband")?.addEventListener("click", disbandWordRoom);
      container.querySelector("#nt-copy").addEventListener("click", () => {
        navigator.clipboard?.writeText(r.code);
        toast(`📋 Đã copy mã phòng Nối Từ: ${r.code}!`);
      });

      container.querySelector("#nt-add-bot")?.addEventListener("click", () => {
        const copy = JSON.parse(JSON.stringify(r));
        const bNames = ["Bot Văn Hay 🤖", "Bot Siêu Trí Tuệ 🤖", "Bot Đà Nẵng 🤖"];
        const name = bNames[copy.players.length % bNames.length];
        copy.players.push({ uid: `bot_${Date.now().toString(36)}`, name, isBot: true, hearts: 2, score: 0 });
        copy.log = `🤖 Đã thêm ${name} vào phòng đấu!`;
        saveRoom(copy);
      });

      const startMatch = () => {
        const copy = JSON.parse(JSON.stringify(r));
        const starters = ["giao thừa", "pháo hoa", "cầu rồng", "năm mới", "bình an", "hạnh phúc"];
        const pick = starters[Math.floor(Math.random() * starters.length)];
        copy.status = "playing";
        copy.winnerName = "";
        copy.currentWord = pick;
        copy.turnIdx = 0;
        copy.turnDeadline = Date.now() + 15000;
        copy.players.forEach(p => { p.hearts = 2; p.score = 0; });
        copy.history = [{ word: pick, by: "Từ mở đầu ✨" }];
        copy.log = `🚀 Bắt đầu! Từ mở đầu "${pick}" — Lượt của ${copy.players[0].name} (15s)!`;
        window.AUDIO_2027?.playChime();
        saveRoom(copy);
      };
      container.querySelector("#nt-start")?.addEventListener("click", startMatch);
      container.querySelector("#nt-rematch")?.addEventListener("click", startMatch);

      const input = container.querySelector("#nt-input");
      if (input) {
        input.focus();
        container.querySelector("#nt-form").addEventListener("submit", (e) => {
          e.preventDefault();
          submitWord(r, input.value);
        });
      }

      // Live countdown timer + Host timeout enforcement + Bot turn
      if (isPlaying) {
        tickInterval = setInterval(() => {
          const left = Math.max(0, Math.ceil(((r.turnDeadline || Date.now()) - Date.now()) / 1000));
          const tEl = container.querySelector("#nt-timer");
          if (tEl) {
            tEl.textContent = `⏱ ${left}s`;
            tEl.style.color = left <= 5 ? "#f87171" : "#38bdf8";
          }
          if (left <= 0 && isHost) {
            stopTimers();
            handleTimeout(r);
          }
        }, 400);

        if (isHost && curP && curP.isBot) {
          botTimer = setTimeout(() => {
            const used = (r.history || []).map(h => String(h.word || "").toLowerCase());
            const match = VN_WORD_BANK.find(w => getFirstSyllable(w) === needStart && !used.includes(w));
            if (match) submitWord(r, match);
            else handleTimeout(r);
          }, 1600);
        }
      }
    }

    function joinRoom(code, isCreator = false) {
      const clean = String(code || "").trim().toUpperCase().slice(0, 6);
      if (!clean) return;
      stopWatchers();
      currentCode = clean;

      const freshRoom = {
        code: clean,
        hostUid: getUid(),
        hostName: getPlayerName(),
        status: "waiting",
        currentWord: "giao thừa",
        turnIdx: 0,
        turnDeadline: Date.now() + 15000,
        winnerName: "",
        log: `💬 ${getPlayerName()} vừa tạo phòng Nối Từ ${clean}! Chờ bạn bè hoặc thêm Bot để đấu.`,
        players: [{ uid: getUid(), name: getPlayerName(), isBot: false, hearts: 2, score: 0 }],
        history: [],
        updatedAt: Date.now()
      };

      if (!db) {
        roomData = freshRoom;
        renderRoom();
        return;
      }

      const watchWordRoom = () => {
        roomRef.on("value", s => {
          const val = s.val();
          if (!val) {
            if (currentCode) {
              toast("📢 Chủ phòng đã giải tán phòng Nối Từ!");
              stopWatchers();
              currentCode = null;
              roomData = null;
              renderLobby();
            }
            return;
          }
          roomData = val;
          renderRoom();
        });
      };

      roomRef = db.ref(`world2027/wordRooms/${clean}`);
      if (isCreator) {
        roomRef.onDisconnect().remove().catch(() => {});
        roomRef.set(freshRoom).then(watchWordRoom);
      } else {
        roomRef.once("value", (snap) => {
          const ex = snap.val();
          if (!ex) {
            toast(`❌ Không tìm thấy phòng Nối Từ mã "${clean}"!`);
            currentCode = null; roomRef = null; renderLobby(); return;
          }
          const already = (ex.players || []).some(p => p.uid === getUid());
          if (!already) {
            if (ex.status !== "waiting" || (ex.players || []).length >= 8) {
              toast("⚠️ Phòng đã đủ người hoặc đang thi đấu!");
              currentCode = null; roomRef = null; renderLobby(); return;
            }
            const copy = JSON.parse(JSON.stringify(ex));
            copy.players.push({ uid: getUid(), name: getPlayerName(), isBot: false, hearts: 2, score: 0 });
            copy.log = `🎉 ${getPlayerName()} đã vào phòng Nối Từ ${clean}!`;
            roomRef.set(copy).catch(() => {});
          }
          watchWordRoom();
        });
      }
    }

    function renderLobby() {
      stopWatchers();
      const drawLobby = () => {
        const activeList = filterAndCleanRooms(openRooms, "world2027/wordRooms", false);

        container.innerHTML = `
          <div style="text-align:center;margin-bottom:12px;">
            <div style="font-size:0.96rem;font-weight:800;color:#fde68a;margin-bottom:4px;">💬 Đấu Trường Nối Từ 2–8 Người (Đếm ngược 15s!)</div>
            <div style="font-size:0.78rem;color:var(--muted);">Tạo phòng riêng đấu lượt cực căng — mỗi người 2 tim ❤️❤️, quá 15s mất tim, ai trụ lại cuối cùng thắng +300 Xu!</div>
          </div>

          <button id="nt-create-rm" type="button" class="g-btn g-btn-gold" style="width:100%;margin-bottom:10px;">
            ➕ Tạo Phòng Nối Từ Mới
          </button>

          <form id="nt-join-form" style="display:flex;gap:8px;margin-bottom:12px;">
            <input id="nt-join-code" type="text" maxlength="6" placeholder="Nhập mã phòng (VD: NT27)"
              style="flex:1;padding:9px 12px;border-radius:10px;border:1.5px solid var(--border);background:var(--panel-2);color:#fff;text-transform:uppercase;font-family:var(--font-mono);" required />
            <button type="submit" class="g-btn g-btn-ghost">Vào phòng</button>
          </form>

          <div class="mg-lb-box">
            <div class="mg-lb-title">🚪 Các phòng Nối Từ đang mở</div>
            ${activeList.length === 0
              ? `<div style="font-size:0.8rem;color:var(--muted);">Chưa có phòng nào — bấm "Tạo Phòng Nối Từ Mới" để mở sới!</div>`
              : activeList.map(rm => `
                <div class="mg-lb-row">
                  <span>💬 <strong>${esc(rm.code)}</strong> • 👑 ${esc(rm.hostName || (rm.players[0] && rm.players[0].name) || "Chủ phòng")} • 👥 ${(rm.players || []).length}/8</span>
                  <button type="button" class="choice-pill" data-nt-join="${esc(rm.code)}">Vào</button>
                </div>
              `).join("")}
          </div>
        `;

        container.querySelector("#nt-create-rm").addEventListener("click", () => joinRoom(createRoomCode("NT"), true));
        container.querySelector("#nt-join-form").addEventListener("submit", (e) => {
          e.preventDefault();
          joinRoom(container.querySelector("#nt-join-code").value, false);
        });
        container.querySelectorAll("[data-nt-join]").forEach(b => {
          b.addEventListener("click", () => joinRoom(b.getAttribute("data-nt-join"), false));
        });
      };

      if (db) {
        listRef = db.ref("world2027/wordRooms").limitToLast(12);
        listRef.on("value", snap => {
          openRooms = snap.val() || {};
          if (!currentCode) drawLobby();
        });
      } else {
        drawLobby();
      }
    }

    renderLobby();
  }

  // =========================================================
  // 3. 🐴 CỜ CÁ NGỰA 4 NGƯỜI — BÀN CỜ CHỮ THẬP 9x9 MÔ PHỎNG REALTIME 60 FPS!
  // Nhảy từng bước (hop-by-hop), hiệu ứng Đá Ngựa 💥, Xúc Xắc quay, bấm trực tiếp lên bàn cờ!
  // =========================================================
  const LUDO_COLORS = [
    { name: "Đỏ", emoji: "🔴", hex: "#dc2626", bg: "#fee2e2", text: "#991b1b", start: 0, yard: [0, 0] },
    { name: "Vàng", emoji: "🟡", hex: "#d97706", bg: "#fef3c7", text: "#92400e", start: 7, yard: [6, 0] },
    { name: "Xanh Lá", emoji: "🟢", hex: "#16a34a", bg: "#dcfce7", text: "#166534", start: 14, yard: [6, 6] },
    { name: "Xanh Dương", emoji: "🔵", hex: "#2563eb", bg: "#dbeafe", text: "#1e40af", start: 21, yard: [0, 6] }
  ];

  // Classic 28-tile Vietnamese Cờ Cá Ngựa cross perimeter on 9x9 grid (exact 7 tiles/quadrant!)
  const TRACK_COORDS = [
    // P0 Red start [0,3] -> clockwise around Top arm
    [0,3],[1,3],[2,3],[3,2],[3,1],[3,0],[4,0],
    // P1 Yellow start [5,0] -> clockwise around Right arm
    [5,0],[5,1],[5,2],[6,3],[7,3],[8,3],[8,4],
    // P2 Green start [8,5] -> clockwise around Bottom arm
    [8,5],[7,5],[6,5],[5,6],[5,7],[5,8],[4,8],
    // P3 Blue start [3,8] -> clockwise around Left arm
    [3,8],[3,7],[3,6],[2,5],[1,5],[0,5],[0,4]
  ];

  // 3 colored staircase tiles leading straight into Center 🏆 [4,4]
  const HOME_LANES = [
    [[1,4],[2,4],[3,4]], // P0 Red
    [[4,1],[4,2],[4,3]], // P1 Yellow
    [[7,4],[6,4],[5,4]], // P2 Green
    [[4,7],[4,6],[4,5]]  // P3 Blue
  ];

  const STABLE_SLOTS = [
    [[0.95, 1.82], [2.05, 1.82]], // P0 Top-Left
    [[6.95, 1.82], [8.05, 1.82]], // P1 Top-Right
    [[6.95, 7.82], [8.05, 7.82]], // P2 Bottom-Right
    [[0.95, 7.82], [2.05, 7.82]]  // P3 Bottom-Left
  ];

  function renderLudoHub(container) {
    cleanupActive();
    const db = getDb();
    let currentRoomCode = null;
    let roomRef = null;
    let roomsListRef = null;
    let roomData = null;
    let openRooms = {};
    let botTimer = null;

    // Persistent 60 FPS animated board state (survives Firebase updates!)
    let boardRaf = null;
    let boardCanvas = null;
    let visualHorses = null; // [pIdx][hIdx] -> { logicSteps, x, y, queue: [], activeHop: null }
    let fxParticles = [];
    let diceSpinUntil = 0;
    let lastSeenRollTs = 0;
    let animFrame = 0;
    let boardInitializedForCode = null;

    function stopBoardAnim() {
      if (boardRaf) { cancelAnimationFrame(boardRaf); boardRaf = null; }
      boardCanvas = null;
      boardInitializedForCode = null;
      visualHorses = null;
      fxParticles = [];
    }

    function stopRoomWatch() {
      if (botTimer) { clearTimeout(botTimer); botTimer = null; }
      if (roomRef) { roomRef.off(); roomRef = null; }
      stopBoardAnim();
    }
    function stopListWatch() {
      if (roomsListRef) { roomsListRef.off(); roomsListRef = null; }
    }

    function detachMeFromLudoRoom() {
      if (!db || !currentRoomCode || !roomData) return;
      const code = currentRoomCode;
      const uid = getUid();
      const remaining = (roomData.players || []).filter(p => p && p.uid !== uid);
      const remainingHumans = remaining.filter(p => !p.isBot);
      if (remainingHumans.length === 0) {
        db.ref(`world2027/ludoRooms/${code}`).remove().catch(() => {});
      } else {
        const copy = JSON.parse(JSON.stringify(roomData));
        copy.players = remaining;
        if (copy.hostUid === uid) {
          copy.hostUid = remainingHumans[0].uid;
          copy.hostName = remainingHumans[0].name;
        }
        copy.turnIdx = copy.turnIdx % remaining.length;
        copy.log = `👋 ${getPlayerName()} đã rời phòng.`;
        copy.updatedAt = Date.now();
        db.ref(`world2027/ludoRooms/${code}`).set(copy).catch(() => {});
      }
    }

    const onPageHideLd = () => detachMeFromLudoRoom();
    window.addEventListener("pagehide", onPageHideLd);

    activeCleanup = () => {
      window.removeEventListener("pagehide", onPageHideLd);
      detachMeFromLudoRoom();
      stopRoomWatch();
      stopListWatch();
    };

    function leaveLudoRoom() {
      detachMeFromLudoRoom();
      stopRoomWatch();
      currentRoomCode = null;
      roomData = null;
      renderLobby();
    }

    function disbandLudoRoom() {
      const code = currentRoomCode;
      stopRoomWatch();
      currentRoomCode = null;
      roomData = null;
      if (db && code) db.ref(`world2027/ludoRooms/${code}`).remove().catch(() => {});
      toast("🗑️ Đã giải tán phòng Cờ Cá Ngựa!");
      renderLobby();
    }

    function makeInitialRoom(code) {
      return {
        code,
        hostUid: getUid(),
        hostName: getPlayerName(),
        status: "waiting",
        turnIdx: 0,
        dice: null,
        lastRollTs: 0,
        hasRolled: false,
        winnerName: "",
        log: `🐴 ${getPlayerName()} vừa tạo phòng ${code}! Chờ đủ 2–4 người hoặc thêm Bot để bắt đầu.`,
        updatedAt: Date.now(),
        players: [{ uid: getUid(), name: getPlayerName(), isBot: false, horses: [-1, -1] }]
      };
    }

    function getAbsoluteTile(pIdx, steps) {
      if (steps < 0 || steps >= 28) return -1;
      return (LUDO_COLORS[pIdx].start + steps) % 28;
    }

    function getStepGridXY(pIdx, hIdx, steps) {
      if (steps < 0) return STABLE_SLOTS[pIdx][hIdx];
      if (steps < 28) {
        const [gx, gy] = TRACK_COORDS[getAbsoluteTile(pIdx, steps)];
        // Slight offset when 2 horses of same player share tile
        return [gx + 0.5 + (hIdx === 0 ? -0.14 : 0.14), gy + 0.5 + (pIdx % 2 === 0 ? -0.08 : 0.08)];
      }
      if (steps < 30) {
        const [gx, gy] = HOME_LANES[pIdx][steps - 28];
        return [gx + 0.5, gy + 0.5];
      }
      // Step 30 = Final staircase tip right next to 🏆
      const [gx, gy] = HOME_LANES[pIdx][2];
      return [gx + 0.5 + (hIdx === 0 ? -0.12 : 0.12), gy + 0.5];
    }

    function canMoveHorse(horseSteps, diceVal) {
      if (horseSteps === -1) return diceVal === 6 || diceVal === 1;
      if (horseSteps >= 30) return false;
      return horseSteps + diceVal <= 30;
    }

    function computeNextTurn(r, extraTurn) {
      const count = (r.players || []).length;
      return extraTurn ? r.turnIdx : (r.turnIdx + 1) % count;
    }

    function saveRoom(nextRoom) {
      nextRoom.updatedAt = Date.now();
      if (roomRef) roomRef.set(nextRoom).catch(() => {});
      else { roomData = nextRoom; onRoomDataUpdated(); }
    }

    function spawnBoardFx(gridX, gridY, color, count = 16) {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const spd = 0.03 + Math.random() * 0.08;
        fxParticles.push({
          x: gridX, y: gridY,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 1,
          color: i % 3 === 0 ? "#fde047" : color,
          size: 2.5 + Math.random() * 3
        });
      }
    }

    function syncVisualHorsesFromRoom(r) {
      if (!r || !r.players) return;
      if (r.lastRollTs && r.lastRollTs !== lastSeenRollTs) {
        lastSeenRollTs = r.lastRollTs;
        diceSpinUntil = performance.now() + 460;
      }

      if (!visualHorses || visualHorses.length !== r.players.length) {
        visualHorses = r.players.map((p, pIdx) =>
          p.horses.map((st, hIdx) => {
            const [gx, gy] = getStepGridXY(pIdx, hIdx, st);
            return { logicSteps: st, x: gx, y: gy, jumpZ: 0, queue: [], activeHop: null };
          })
        );
        return;
      }

      r.players.forEach((p, pIdx) => {
        p.horses.forEach((newSt, hIdx) => {
          const vh = visualHorses[pIdx][hIdx];
          const oldSt = vh.logicSteps;
          if (newSt === oldSt) return;

          vh.logicSteps = newSt;
          if (oldSt === -1 && newSt === 0) {
            // Leap out of stable onto Start tile!
            const toXY = getStepGridXY(pIdx, hIdx, 0);
            vh.queue.push({ toXY, dur: 280, burst: true, color: LUDO_COLORS[pIdx].hex });
          } else if (newSt > oldSt && oldSt >= 0) {
            // Queue step-by-step hops for every single tile!
            for (let s = oldSt + 1; s <= newSt; s++) {
              vh.queue.push({
                toXY: getStepGridXY(pIdx, hIdx, s),
                dur: 155,
                burst: s === newSt,
                color: LUDO_COLORS[pIdx].hex
              });
            }
          } else if (oldSt >= 0 && newSt === -1) {
            // KICKED back to stable! Big explosion + dramatic fly-back!
            spawnBoardFx(vh.x, vh.y, "#ef4444", 24);
            vh.queue = [{
              toXY: getStepGridXY(pIdx, hIdx, -1),
              dur: 420,
              highArc: true,
              burst: true,
              color: "#ef4444"
            }];
            vh.activeHop = null;
          } else {
            // Reset / rematch snap
            const [gx, gy] = getStepGridXY(pIdx, hIdx, newSt);
            vh.x = gx; vh.y = gy; vh.jumpZ = 0; vh.queue = []; vh.activeHop = null;
          }
        });
      });
    }

    function executeMove(r, horseIdx) {
      const pIdx = r.turnIdx;
      const p = r.players[pIdx];
      const dice = r.dice;
      const cur = p.horses[horseIdx];
      if (!canMoveHorse(cur, dice)) return;

      const copy = JSON.parse(JSON.stringify(r));
      const cp = copy.players[pIdx];
      let logMsg = "";

      if (cur === -1) {
        cp.horses[horseIdx] = 0;
        logMsg = `${LUDO_COLORS[pIdx].emoji} ${cp.name} tung ${dice} → Xuất chuồng Ngựa #${horseIdx + 1}!`;
      } else {
        cp.horses[horseIdx] = cur + dice;
        logMsg = `${LUDO_COLORS[pIdx].emoji} ${cp.name} đi Ngựa #${horseIdx + 1} tiến ${dice} bước!`;
      }

      const newSteps = cp.horses[horseIdx];
      if (newSteps >= 0 && newSteps < 28) {
        const absTile = getAbsoluteTile(pIdx, newSteps);
        copy.players.forEach((other, oIdx) => {
          if (oIdx === pIdx) return;
          other.horses.forEach((oh, ohIdx) => {
            if (oh >= 0 && oh < 28 && getAbsoluteTile(oIdx, oh) === absTile) {
              other.horses[ohIdx] = -1;
              logMsg = `💥 ${LUDO_COLORS[pIdx].emoji} ${cp.name} ĐÁ BAY ngựa của ${LUDO_COLORS[oIdx].emoji} ${other.name} về chuồng!!`;
            }
          });
        });
      }

      if (newSteps === 30) logMsg = `🏁 ${LUDO_COLORS[pIdx].emoji} ${cp.name} đưa Ngựa #${horseIdx + 1} VỀ ĐÍCH!!`;

      if (cp.horses.every(h => h >= 30)) {
        copy.status = "finished";
        copy.winnerName = cp.name;
        copy.log = `🏆 CHÚC MỪNG ${LUDO_COLORS[pIdx].emoji} ${cp.name} VÔ ĐỊCH CỜ CÁ NGỰA 2027!! (+500 Xu)`;
        if (cp.uid === getUid()) {
          setCoins(getCoins() + 500);
          window.AUDIO_2027?.playNewYearFanfare();
        }
        saveRoom(copy);
        return;
      }

      const extraTurn = dice === 6;
      copy.turnIdx = computeNextTurn(copy, extraTurn);
      copy.hasRolled = false;
      copy.dice = null;
      copy.log = extraTurn ? `${logMsg} (Ra 6 được tung thêm lượt! 🎲)` : logMsg;
      window.AUDIO_2027?.playChime();
      saveRoom(copy);
    }

    function executeRoll(r) {
      const pIdx = r.turnIdx;
      const cp = r.players[pIdx];
      const dice = 1 + Math.floor(Math.random() * 6);
      const copy = JSON.parse(JSON.stringify(r));
      copy.dice = dice;
      copy.lastRollTs = Date.now();
      copy.hasRolled = true;

      const movable = cp.horses.map((h, i) => ({ i, ok: canMoveHorse(h, dice) })).filter(x => x.ok);
      if (movable.length === 0) {
        copy.log = `${LUDO_COLORS[pIdx].emoji} ${cp.name} tung ${dice} — Chưa có ngựa đi được, chuyển lượt!`;
        copy.turnIdx = computeNextTurn(copy, false);
        copy.hasRolled = false;
        copy.dice = null;
        saveRoom(copy);
        return;
      }

      const bothInStable = cp.horses[0] === -1 && cp.horses[1] === -1;
      if (!cp.isBot && (movable.length === 1 || bothInStable)) {
        copy.log = `${LUDO_COLORS[pIdx].emoji} ${cp.name} tung được 🎲 ${dice}!`;
        saveRoom(copy);
        setTimeout(() => executeMove(copy, movable[0].i), 540);
        return;
      }

      copy.log = `${LUDO_COLORS[pIdx].emoji} ${cp.name} tung được 🎲 ${dice} — Bấm trực tiếp vào Ngựa sáng trên bàn cờ (hoặc nút bên dưới)!`;
      window.AUDIO_2027?.playEnvelopeOpen();
      saveRoom(copy);
    }

    function scheduleBotIfNeeded(r) {
      if (botTimer) { clearTimeout(botTimer); botTimer = null; }
      if (!r || r.status !== "playing") return;
      if (r.hostUid !== getUid()) return;
      const curP = r.players[r.turnIdx];
      if (!curP || !curP.isBot) return;

      botTimer = setTimeout(() => {
        if (!r.hasRolled) executeRoll(r);
        else {
          const movable = curP.horses.map((h, i) => ({ i, h })).filter(x => canMoveHorse(x.h, r.dice));
          if (movable.length) {
            movable.sort((a, b) => b.h - a.h);
            executeMove(r, movable[0].i);
          }
        }
      }, 950);
    }

    function startPersistentBoardLoop() {
      if (boardRaf) return;
      let lastTs = performance.now();

      function tick(ts) {
        if (!boardCanvas || !roomData) { boardRaf = null; return; }
        const dtMs = Math.min(50, ts - lastTs);
        lastTs = ts;
        animFrame++;

        const r = roomData;
        const g = boardCanvas.getContext("2d");
        const size = boardCanvas.width;
        const cell = size / 9;

        // 1. Update hop-by-hop horse animations!
        if (visualHorses) {
          visualHorses.forEach(pArr => {
            pArr.forEach(vh => {
              if (!vh.activeHop && vh.queue.length > 0) {
                const next = vh.queue.shift();
                vh.activeHop = {
                  fromX: vh.x, fromY: vh.y,
                  toX: next.toXY[0], toY: next.toXY[1],
                  elapsed: 0, dur: next.dur,
                  highArc: !!next.highArc,
                  burst: !!next.burst,
                  color: next.color
                };
              }
              if (vh.activeHop) {
                const h = vh.activeHop;
                h.elapsed += dtMs;
                const t = Math.min(1, h.elapsed / h.dur);
                // Smooth ease-in-out
                const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
                vh.x = h.fromX + (h.toX - h.fromX) * ease;
                vh.y = h.fromY + (h.toY - h.fromY) * ease;
                vh.jumpZ = Math.sin(t * Math.PI) * (h.highArc ? 26 : 12);
                if (t >= 1) {
                  vh.x = h.toX; vh.y = h.toY; vh.jumpZ = 0;
                  if (h.burst) spawnBoardFx(vh.x, vh.y, h.color, h.highArc ? 14 : 7);
                  vh.activeHop = null;
                }
              }
            });
          });
        }

        // 2. Draw Clean Bright Classic Board Base (Zero Clutter!)
        g.fillStyle = "#e2e8f0";
        g.fillRect(0, 0, size, size);

        const myIdx = (r.players || []).findIndex(p => p.uid === getUid());

        // 3. Draw 4 Corner Stables (Bright Pastel Cards + Bold Name + ★ BẠN Badge!)
        const pulse = 0.5 + 0.5 * Math.sin(animFrame * 0.1);
        LUDO_COLORS.forEach((col, pIdx) => {
          const [yx, yy] = col.yard;
          const x = yx * cell + 5, y = yy * cell + 5, w = cell * 3 - 10, h = cell * 3 - 10;
          const isTurnYard = r.status === "playing" && r.turnIdx === pIdx;
          const isMyYard = pIdx === myIdx;

          // Stable background card
          g.fillStyle = col.bg;
          g.fillRect(x, y, w, h);
          g.strokeStyle = isTurnYard ? "#f59e0b" : col.hex;
          g.lineWidth = isTurnYard ? 4 + pulse * 2 : (isMyYard ? 3.5 : 2);
          g.strokeRect(x, y, w, h);

          // Top colored header strip inside each stable
          g.fillStyle = col.hex;
          g.fillRect(x, y, w, 30);

          const p = (r.players || [])[pIdx];
          g.fillStyle = "#ffffff";
          g.font = "800 13px 'Be Vietnam Pro', sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          const label = p ? (isMyYard ? `★ ${p.name.slice(0, 9)} (BẠN)` : p.name.slice(0, 12)) : `Chuồng ${col.name}`;
          g.fillText(label, x + w / 2, y + 15);

          // Subtitle (Turn indicator or Waiting status)
          g.fillStyle = col.text;
          g.font = "700 11px 'Be Vietnam Pro', sans-serif";
          g.fillText(isTurnYard ? "🎲 ĐANG ĐI LƯỢT..." : (p ? `Màu ${col.name}` : "Chờ người vào"), x + w / 2, y + 46);

          // 2 Clean Circular Stable Pads
          STABLE_SLOTS[pIdx].forEach(([sx, sy]) => {
            g.fillStyle = "#ffffff";
            g.beginPath(); g.arc(sx * cell, sy * cell, cell * 0.36, 0, Math.PI * 2); g.fill();
            g.strokeStyle = col.hex;
            g.lineWidth = 2;
            g.stroke();
          });
        });

        // 4. Draw 28 Crisp Ivory Cross Track Tiles
        TRACK_COORDS.forEach(([cx, cy], idx) => {
          const x = cx * cell, y = cy * cell;
          const startOwner = LUDO_COLORS.findIndex(c => c.start === idx);
          g.fillStyle = startOwner >= 0 ? LUDO_COLORS[startOwner].hex : "#ffffff";
          g.fillRect(x + 2, y + 2, cell - 4, cell - 4);
          g.strokeStyle = startOwner >= 0 ? "#ffffff" : "#cbd5e1";
          g.lineWidth = 1.5;
          g.strokeRect(x + 2, y + 2, cell - 4, cell - 4);

          if (startOwner >= 0) {
            g.fillStyle = "#ffffff";
            g.font = "900 20px sans-serif";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText("★", x + cell / 2, y + cell / 2 + 1);
          } else {
            // Subtle crisp dot in track center for clean board rhythm
            g.fillStyle = "#e2e8f0";
            g.beginPath(); g.arc(x + cell / 2, y + cell / 2, 4, 0, Math.PI * 2); g.fill();
          }
        });

        // 5. Draw 4 Colored Home Staircases with LARGE Bold Numbers 1, 2, 3!
        HOME_LANES.forEach((lane, pIdx) => {
          const col = LUDO_COLORS[pIdx];
          lane.forEach(([cx, cy], stepIdx) => {
            const x = cx * cell, y = cy * cell;
            g.fillStyle = col.hex;
            g.globalAlpha = 0.72 + stepIdx * 0.14;
            g.fillRect(x + 2.5, y + 2.5, cell - 5, cell - 5);
            g.globalAlpha = 1;
            g.strokeStyle = "#ffffff";
            g.lineWidth = 1.8;
            g.strokeRect(x + 2.5, y + 2.5, cell - 5, cell - 5);

            g.fillStyle = "#ffffff";
            g.font = "900 20px 'JetBrains Mono', monospace";
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText(String(stepIdx + 1), x + cell / 2, y + cell / 2 + 1);
          });
        });

        // 6. Center Trophy Cell [4,4] + HUGE Clear Animated Dice!
        const cx4 = 4 * cell, cy4 = 4 * cell;
        g.fillStyle = "#fef08a";
        g.fillRect(cx4 + 2, cy4 + 2, cell - 4, cell - 4);
        g.strokeStyle = "#d97706";
        g.lineWidth = 3;
        g.strokeRect(cx4 + 2, cy4 + 2, cell - 4, cell - 4);

        const spinning = performance.now() < diceSpinUntil;
        if (spinning || r.dice) {
          const val = spinning ? (1 + ((animFrame >> 1) % 6)) : r.dice;
          g.fillStyle = "#ffffff";
          g.fillRect(cx4 + 7, cy4 + 7, cell - 14, cell - 14);
          g.strokeStyle = "#b91c1c";
          g.lineWidth = 2.5;
          g.strokeRect(cx4 + 7, cy4 + 7, cell - 14, cell - 14);
          g.fillStyle = "#b91c1c";
          g.font = "900 30px 'JetBrains Mono', monospace";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText(String(val), cx4 + cell / 2, cy4 + cell / 2 + 2);
        } else {
          g.fillStyle = "#b45309";
          g.font = "28px sans-serif";
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("🏆", cx4 + cell / 2, cy4 + cell / 2 + 2);
        }

        // 7. Highlight Preview Destination Tiles when it's YOUR turn after rolling!
        const isMyTurnChoose = r.status === "playing" && myIdx === r.turnIdx && r.hasRolled && r.dice;
        if (isMyTurnChoose) {
          r.players[myIdx].horses.forEach((hSt, hIdx) => {
            if (!canMoveHorse(hSt, r.dice)) return;
            const destStep = hSt === -1 ? 0 : hSt + r.dice;
            const [dx, dy] = getStepGridXY(myIdx, hIdx, destStep);
            const vh = visualHorses && visualHorses[myIdx] && visualHorses[myIdx][hIdx];
            if (vh) {
              g.save();
              g.setLineDash([6, 5]);
              g.strokeStyle = LUDO_COLORS[myIdx].hex;
              g.lineWidth = 2.5;
              g.beginPath();
              g.moveTo(vh.x * cell, vh.y * cell);
              g.lineTo(dx * cell, dy * cell);
              g.stroke();
              g.restore();
            }
            g.fillStyle = "rgba(250, 204, 21, 0.35)";
            g.beginPath(); g.arc(dx * cell, dy * cell, cell * 0.34 + pulse * 3, 0, Math.PI * 2); g.fill();
            g.strokeStyle = "#d97706";
            g.lineWidth = 3;
            g.stroke();
          });
        }

        // 8. Draw LARGE, ULTRA-CLEAR Horse Tokens (Bold Color + Huge White Number 1 / 2!)
        if (visualHorses) {
          visualHorses.forEach((pArr, pIdx) => {
            const col = LUDO_COLORS[pIdx];
            const isMinePiece = pIdx === myIdx;
            pArr.forEach((vh, hIdx) => {
              const px = vh.x * cell;
              const py = vh.y * cell;
              const canPick = isMyTurnChoose && isMinePiece && canMoveHorse(r.players[myIdx].horses[hIdx], r.dice);

              // Pulsing gold selection halo when clickable!
              if (canPick) {
                g.fillStyle = `rgba(250, 204, 21, ${(0.25 + pulse * 0.25).toFixed(2)})`;
                g.beginPath(); g.arc(px, py, 25 + pulse * 4, 0, Math.PI * 2); g.fill();
                g.strokeStyle = "#eab308";
                g.lineWidth = 3;
                g.stroke();
              }

              // Ground shadow (shrinks while jumping!)
              const shScale = Math.max(0.5, 1 - vh.jumpZ / 45);
              g.fillStyle = "rgba(15,23,42,0.34)";
              g.beginPath();
              g.ellipse(px, py + 14, 15 * shScale, 6 * shScale, 0, 0, Math.PI * 2);
              g.fill();

              // Large High-Contrast Piece Disc
              const drawY = py - vh.jumpZ;
              const rad = isMinePiece ? 19.5 : 17.5;

              // Outer crisp border (Gold for YOUR pieces, Dark Navy for others)
              g.fillStyle = isMinePiece ? "#facc15" : "#0f172a";
              g.beginPath(); g.arc(px, drawY, rad + 3, 0, Math.PI * 2); g.fill();

              // White separation ring
              g.fillStyle = "#ffffff";
              g.beginPath(); g.arc(px, drawY, rad + 0.5, 0, Math.PI * 2); g.fill();

              // Vibrant team color fill
              g.fillStyle = col.hex;
              g.beginPath(); g.arc(px, drawY, rad - 2, 0, Math.PI * 2); g.fill();

              // Glossy top highlight
              g.fillStyle = "rgba(255,255,255,0.28)";
              g.beginPath(); g.arc(px - 4, drawY - 5, rad * 0.42, 0, Math.PI * 2); g.fill();

              // HUGE Readable Number (1 or 2) dead-center!
              g.fillStyle = "#ffffff";
              g.font = "900 18px 'JetBrains Mono', monospace";
              g.textAlign = "center";
              g.textBaseline = "middle";
              g.fillText(String(hIdx + 1), px, drawY + 1);
            });
          });
        }

        // 9. Update & Draw Explosion / Landing Sparkle Particles!
        for (let i = fxParticles.length - 1; i >= 0; i--) {
          const fp = fxParticles[i];
          fp.x += fp.vx;
          fp.y += fp.vy;
          fp.life -= 0.035;
          if (fp.life <= 0) { fxParticles.splice(i, 1); continue; }
          g.globalAlpha = Math.max(0, fp.life);
          g.fillStyle = fp.color;
          g.fillRect(fp.x * cell - fp.size / 2, fp.y * cell - fp.size / 2, fp.size, fp.size);
        }
        g.globalAlpha = 1;

        boardRaf = requestAnimationFrame(tick);
      }

      boardRaf = requestAnimationFrame(tick);
    }

    function updateRoomChromeOnly() {
      const r = roomData;
      if (!r) return;
      const myIdx = (r.players || []).findIndex(p => p.uid === getUid());
      const isHost = r.hostUid === getUid();
      const isMyTurn = r.status === "playing" && myIdx === r.turnIdx;
      const curPlayer = (r.players || [])[r.turnIdx];

      const countEl = container.querySelector("#ld-pcount");
      if (countEl) countEl.textContent = `${r.players.length}/4`;

      const hostEl = container.querySelector("#ld-host-name");
      if (hostEl) hostEl.textContent = r.hostName || (r.players[0] && r.players[0].name) || "Chủ phòng";

      const disbandBtn = container.querySelector("#ld-disband");
      if (disbandBtn) disbandBtn.classList.toggle("hidden", !isHost);

      const myTeamEl = container.querySelector("#ld-my-team");
      if (myTeamEl && myIdx >= 0) {
        const mc = LUDO_COLORS[myIdx];
        myTeamEl.innerHTML = `<span style="display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:999px;background:${mc.hex};color:#fff;font-weight:800;font-size:0.78rem;">★ Quân của bạn: ${mc.name} (viền vàng)</span>`;
      }

      const logEl = container.querySelector("#ld-log");
      if (logEl) logEl.textContent = r.log || "";

      const ctrlEl = container.querySelector("#ld-controls-slot");
      if (ctrlEl) {
        if (r.status === "waiting") {
          ctrlEl.innerHTML = `
            <div style="font-size:0.78rem;color:var(--muted);text-align:center;margin-bottom:8px;">
              Bàn cờ mô phỏng sẵn sàng! Mời bạn bè nhập mã <strong style="color:#fde047;">${esc(r.code)}</strong> hoặc bấm Thêm Bot để chơi ngay:
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;width:100%;">
              ${isHost && r.players.length < 4 ? `<button id="ld-add-bot" type="button" class="g-btn g-btn-ghost">🤖 Thêm Bot (${r.players.length}/4)</button>` : ""}
              ${isHost && r.players.length >= 2 ? `<button id="ld-start" type="button" class="g-btn g-btn-gold">🚀 Bắt đầu ván đấu!</button>` : ""}
              ${!isHost ? `<div style="font-size:0.82rem;color:#86efac;">⏳ Chờ chủ phòng bấm Bắt đầu...</div>` : ""}
            </div>
          `;
        } else if (r.status === "finished") {
          ctrlEl.innerHTML = `
            <div style="font-size:1rem;font-weight:900;color:#fde047;margin-bottom:6px;">🏆 ${esc(r.winnerName)} Vô Địch!!</div>
            ${isHost ? `<button id="ld-rematch" type="button" class="g-btn g-btn-gold" style="width:100%;">🔄 Chơi ván mới!</button>` : ""}
          `;
        } else if (isMyTurn) {
          ctrlEl.innerHTML = !r.hasRolled
            ? `<button id="ld-roll" type="button" class="g-btn g-btn-gold" style="width:100%;">🎲 Tung Xúc Xắc (Lượt của bạn!)</button>`
            : `<div style="display:flex;gap:8px;width:100%;">
                ${r.players[myIdx].horses.map((h, hi) => {
                  const ok = canMoveHorse(h, r.dice);
                  return `<button type="button" class="g-btn ${ok ? "g-btn-gold" : "g-btn-ghost"}" style="flex:1;" data-move-horse="${hi}" ${ok ? "" : "disabled"}>
                    🐴 Ngựa #${hi + 1} (${h < 0 ? "Xuất chuồng" : `Ô ${h}→${h + r.dice}`})
                  </button>`;
                }).join("")}
              </div>`;
        } else {
          ctrlEl.innerHTML = `
            <div style="font-size:0.84rem;color:#cbd5e1;text-align:center;">
              ⏳ Đang xem <strong>${esc(curPlayer ? curPlayer.name : "...")}</strong> đi quân trực tiếp trên bàn cờ...
            </div>
          `;
        }

        ctrlEl.querySelector("#ld-add-bot")?.addEventListener("click", () => {
          if (r.players.length >= 4) return;
          const copy = JSON.parse(JSON.stringify(r));
          const idx = copy.players.length;
          const botNames = ["Bot Rồng", "Bot Mai Vàng", "Bot Bánh Chưng", "Bot Pháo Hoa"];
          copy.players.push({ uid: `bot_${idx}`, name: `${botNames[idx] || "Bot"} 🤖`, isBot: true, horses: [-1, -1] });
          copy.log = `🤖 Đã thêm ${copy.players[idx].name} vào chuồng ${LUDO_COLORS[idx].name}!`;
          saveRoom(copy);
        });

        ctrlEl.querySelector("#ld-start")?.addEventListener("click", () => {
          const copy = JSON.parse(JSON.stringify(r));
          copy.status = "playing";
          copy.turnIdx = 0;
          copy.hasRolled = false;
          copy.dice = null;
          copy.log = `🏁 Ván đấu bắt đầu! Ra 1 hoặc 6 để xuất chuồng — Lượt của ${copy.players[0].name}!`;
          window.AUDIO_2027?.playChime();
          saveRoom(copy);
        });

        ctrlEl.querySelector("#ld-roll")?.addEventListener("click", () => executeRoll(r));
        ctrlEl.querySelectorAll("[data-move-horse]").forEach(b => {
          b.addEventListener("click", () => executeMove(r, Number(b.getAttribute("data-move-horse"))));
        });
        ctrlEl.querySelector("#ld-rematch")?.addEventListener("click", () => {
          const copy = JSON.parse(JSON.stringify(r));
          copy.status = "playing";
          copy.turnIdx = 0;
          copy.hasRolled = false;
          copy.dice = null;
          copy.winnerName = "";
          copy.players.forEach(p => { p.horses = [-1, -1]; });
          copy.log = `🔄 Bắt đầu ván mới! Lượt của ${copy.players[0].name}!`;
          saveRoom(copy);
        });
      }
    }

    function onRoomDataUpdated() {
      const r = roomData;
      if (!r) { stopBoardAnim(); renderLobby(); return; }

      // Mount persistent room shell + LARGE crisp 540x540 animated 9x9 canvas ONCE per room!
      if (boardInitializedForCode !== r.code || !container.querySelector("#ludo-canvas")) {
        boardInitializedForCode = r.code;
        container.innerHTML = `
          <div class="mg-bar" style="margin-bottom:8px;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>🐴 Phòng <strong style="color:#fde047;font-family:var(--font-mono);">${esc(r.code)}</strong> • 👑 <strong id="ld-host-name">${esc(r.hostName || "")}</strong> (<span id="ld-pcount">${r.players.length}/4</span>)</span>
              <span id="ld-my-team"></span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button id="ld-copy" type="button" class="choice-pill">📋 Copy mã</button>
              <button id="ld-disband" type="button" class="choice-pill hidden" style="border-color:#ef4444;color:#fca5a5;">🗑️ Giải tán</button>
              <button id="ld-leave" type="button" class="choice-pill">← Rời</button>
            </div>
          </div>
          <div id="ld-log" class="ludo-log"></div>
          <div class="ludo-board-wrap">
            <canvas id="ludo-canvas" width="540" height="540" style="cursor:pointer;"></canvas>
          </div>
          <div id="ld-controls-slot" class="ludo-controls"></div>
        `;

        container.querySelector("#ld-leave").addEventListener("click", leaveLudoRoom);
        container.querySelector("#ld-disband").addEventListener("click", disbandLudoRoom);
        container.querySelector("#ld-copy").addEventListener("click", () => {
          navigator.clipboard?.writeText(r.code);
          toast(`📋 Đã copy mã phòng Cờ Cá Ngựa: ${r.code}!`);
        });

        boardCanvas = container.querySelector("#ludo-canvas");
        // Direct click on horse right on the animated canvas!
        boardCanvas.addEventListener("pointerdown", (e) => {
          const cur = roomData;
          if (!cur || cur.status !== "playing" || !cur.hasRolled || !cur.dice || !visualHorses) return;
          const myIdx = (cur.players || []).findIndex(p => p.uid === getUid());
          if (myIdx !== cur.turnIdx) return;

          const rect = boardCanvas.getBoundingClientRect();
          const gx = ((e.clientX - rect.left) / rect.width) * 9;
          const gy = ((e.clientY - rect.top) / rect.height) * 9;

          let picked = -1;
          let bestDist = 0.85;
          visualHorses[myIdx].forEach((vh, hi) => {
            if (!canMoveHorse(cur.players[myIdx].horses[hi], cur.dice)) return;
            const d = Math.hypot(gx - vh.x, gy - vh.y);
            if (d < bestDist) { bestDist = d; picked = hi; }
          });
          if (picked >= 0) executeMove(cur, picked);
        });

        startPersistentBoardLoop();
      }

      syncVisualHorsesFromRoom(r);
      if (db && roomRef && r.hostUid === getUid()) {
        const humans = (r.players || []).filter(p => p && !p.isBot).length;
        if (humans >= 2) roomRef.onDisconnect().cancel().catch(() => {});
        else roomRef.onDisconnect().remove().catch(() => {});
      }
      updateRoomChromeOnly();
      scheduleBotIfNeeded(r);
    }

    function joinRoomByCode(code) {
      const clean = String(code || "").trim().toUpperCase().slice(0, 6);
      if (!clean) return;
      stopListWatch(); stopRoomWatch();
      currentRoomCode = clean;

      if (!db) { roomData = makeInitialRoom(clean); onRoomDataUpdated(); return; }

      const watchLudoRoom = () => {
        roomRef.on("value", s => {
          const val = s.val();
          if (!val) {
            if (currentRoomCode) {
              toast("📢 Chủ phòng đã giải tán phòng Cờ Cá Ngựa!");
              stopRoomWatch();
              currentRoomCode = null;
              roomData = null;
              renderLobby();
            }
            return;
          }
          roomData = val;
          onRoomDataUpdated();
        });
      };

      roomRef = db.ref(`world2027/ludoRooms/${clean}`);
      roomRef.once("value", (snap) => {
        const existing = snap.val();
        if (!existing) {
          toast(`❌ Không tìm thấy phòng "${clean}"!`);
          currentRoomCode = null; roomRef = null; renderLobby(); return;
        }
        const alreadyIn = (existing.players || []).some(p => p.uid === getUid());
        if (!alreadyIn) {
          if (existing.status !== "waiting" || (existing.players || []).length >= 4) {
            toast("⚠️ Phòng đã đầy hoặc đang thi đấu!");
            currentRoomCode = null; roomRef = null; renderLobby(); return;
          }
          const copy = JSON.parse(JSON.stringify(existing));
          copy.players.push({ uid: getUid(), name: getPlayerName(), isBot: false, horses: [-1, -1] });
          copy.log = `🎉 ${getPlayerName()} đã tham gia phòng ${clean}!`;
          roomRef.set(copy).catch(() => {});
        }
        watchLudoRoom();
      });
    }

    function renderLobby() {
      stopRoomWatch(); stopListWatch();
      const drawLobbyHtml = () => {
        const activeList = filterAndCleanRooms(openRooms, "world2027/ludoRooms", false);

        container.innerHTML = `
          <div style="text-align:center;margin-bottom:12px;">
            <div style="font-size:0.96rem;font-weight:800;color:#fde68a;margin-bottom:4px;">🐴 Cờ Cá Ngựa Tết 2027 (Bàn Cờ Mô Phỏng Realtime 4P!)</div>
            <div style="font-size:0.78rem;color:var(--muted);">Ngựa nhảy từng ô trực tiếp theo thời gian thực • Ra 1 hoặc 6 xuất chuồng • Đá bay ngựa đối thủ 💥!</div>
          </div>

          <button id="ld-create" type="button" class="g-btn g-btn-gold" style="width:100%;margin-bottom:10px;">
            ➕ Tạo Phòng Cờ Cá Ngựa 4 Người
          </button>

          <form id="ld-join-form" style="display:flex;gap:8px;margin-bottom:12px;">
            <input id="ld-join-code" type="text" maxlength="6" placeholder="Nhập mã phòng (VD: CN27)"
              style="flex:1;padding:9px 12px;border-radius:10px;border:1.5px solid var(--border);background:var(--panel-2);color:#fff;text-transform:uppercase;font-family:var(--font-mono);" required />
            <button type="submit" class="g-btn g-btn-ghost">Vào phòng</button>
          </form>

          <div class="mg-lb-box">
            <div class="mg-lb-title">🚪 Các phòng Cờ Cá Ngựa đang mở</div>
            ${activeList.length === 0
              ? `<div style="font-size:0.8rem;color:var(--muted);">Chưa có phòng nào — bấm tạo phòng mới để mở bàn ngay!</div>`
              : activeList.map(rm => `
                <div class="mg-lb-row">
                  <span>🐴 <strong>${esc(rm.code)}</strong> • 👑 ${esc(rm.hostName || (rm.players[0] && rm.players[0].name) || "Chủ phòng")} • 👥 ${rm.players.length}/4</span>
                  <button type="button" class="choice-pill" data-join-rm="${esc(rm.code)}">Vào</button>
                </div>
              `).join("")}
          </div>
        `;

        container.querySelector("#ld-create").addEventListener("click", () => {
          const code = createRoomCode("CN");
          const fresh = makeInitialRoom(code);
          currentRoomCode = code;
          if (db) {
            stopListWatch();
            roomRef = db.ref(`world2027/ludoRooms/${code}`);
            roomRef.onDisconnect().remove().catch(() => {});
            roomRef.set(fresh).then(() => {
              roomRef.on("value", s => {
                const val = s.val();
                if (!val) {
                  if (currentRoomCode) {
                    toast("📢 Chủ phòng đã giải tán phòng Cờ Cá Ngựa!");
                    stopRoomWatch();
                    currentRoomCode = null;
                    roomData = null;
                    renderLobby();
                  }
                  return;
                }
                roomData = val;
                onRoomDataUpdated();
              });
            });
          } else { roomData = fresh; onRoomDataUpdated(); }
        });

        container.querySelector("#ld-join-form").addEventListener("submit", (e) => {
          e.preventDefault();
          joinRoomByCode(container.querySelector("#ld-join-code").value);
        });
        container.querySelectorAll("[data-join-rm]").forEach(b => {
          b.addEventListener("click", () => joinRoomByCode(b.getAttribute("data-join-rm")));
        });
      };

      if (db) {
        roomsListRef = db.ref("world2027/ludoRooms").limitToLast(12);
        roomsListRef.on("value", snap => {
          openRooms = snap.val() || {};
          if (!currentRoomCode) drawLobbyHtml();
        });
      } else drawLobbyHtml();
    }

    renderLobby();
  }

  // =========================================================
  // 4. 🧧 HỨNG BAO LÌ XÌ RƠI — 3 CHẾ ĐỘ (30s / SỐNG SÓT 3 TIM / SIÊU KHÓ!)
  // =========================================================
  const CATCH_MODES = {
    classic: {
      id: "classic",
      label: "⏱ 30s Cổ Điển",
      board: "catch",
      desc: "Hứng thật nhiều bao lì xì trong 30 giây • Tránh 💣 (-20đ).",
      hearts: 0,
      coinMult: 1.5
    },
    survival: {
      id: "survival",
      label: "❤️ Sống Sót (3 Tim)",
      board: "catch_survival",
      desc: "Có 3 tim ❤️❤️❤️ • Phải hứng HẾT bao lì xì (rớt là mất 1 tim) & tránh 💣 (ăn bom mất 1 tim)!",
      hearts: 3,
      coinMult: 2.0
    },
    extreme: {
      id: "extreme",
      label: "🔥 Siêu Khó",
      board: "catch_hard",
      desc: "3 tim ❤️❤️❤️ • Tốc độ siêu nhanh + dày đặc bẫy 💣🧨 • Thưởng x3 Xu Lì Xì!",
      hearts: 3,
      coinMult: 3.0
    }
  };

  function getBestCatchMode(modeId) {
    try { return Math.max(0, parseInt(localStorage.getItem(`${BEST_CATCH_KEY}_${modeId}`) || "0", 10) || 0); }
    catch { return 0; }
  }

  function setBestCatchMode(modeId, score) {
    const prev = getBestCatchMode(modeId);
    const best = Math.max(prev, Math.round(score));
    try { localStorage.setItem(`${BEST_CATCH_KEY}_${modeId}`, String(best)); } catch {}
    const modeCfg = CATCH_MODES[modeId] || CATCH_MODES.classic;
    syncLeaderboard(modeCfg.board, best);
    return best;
  }

  function renderCatchLixi(container) {
    cleanupActive();
    let modeId = "survival"; // Default to the exciting new Survival mode or user can pick any!
    let topList = [];
    let rafId = null;

    const db = getDb();
    let lbRef = null;
    let lbCb = null;

    function watchModeLeaderboard(mId) {
      if (lbRef && lbCb) { lbRef.off("value", lbCb); lbRef = null; }
      topList = [];
      if (!db) { renderLb(); return; }
      const boardKey = (CATCH_MODES[mId] || CATCH_MODES.classic).board;
      lbRef = db.ref(`world2027/leaderboard/${boardKey}`);
      lbCb = (snap) => {
        const val = snap.val() || {};
        topList = Object.values(val)
          .filter(x => x && x.name)
          .sort((a, b) => (b.score || 0) - (a.score || 0))
          .slice(0, 5);
        renderLb();
      };
      lbRef.on("value", lbCb);
    }

    container.innerHTML = `
      <div class="pill-row" id="ct-mode-row" style="justify-content:center;margin-bottom:8px;">
        ${Object.values(CATCH_MODES).map(m => `
          <button type="button" class="choice-pill ${m.id === modeId ? "active" : ""}" data-ct-mode="${m.id}">${m.label}</button>
        `).join("")}
      </div>

      <div class="mg-bar">
        <div>🧧 Điểm: <strong id="ct-score" style="color:#fde047;">0</strong> &nbsp;|&nbsp; 🏆 Kỷ lục: <strong id="ct-best" style="color:#86efac;">${getBestCatchMode(modeId)}</strong></div>
        <div id="ct-status-right" style="font-weight:800;color:#fb923c;">❤️❤️❤️</div>
      </div>

      <div class="catch-canvas-wrap">
        <canvas id="catch-canvas" width="440" height="300"></canvas>
        <div id="catch-overlay" class="catch-overlay"></div>
      </div>

      <div class="mg-lb-box">
        <div id="ct-lb-title" class="mg-lb-title">🏆 Bảng Vàng — ${CATCH_MODES[modeId].label}</div>
        <div id="ct-lb"></div>
      </div>
    `;

    const cv = container.querySelector("#catch-canvas");
    const ctx = cv.getContext("2d");
    const overlay = container.querySelector("#catch-overlay");
    const scoreEl = container.querySelector("#ct-score");
    const bestEl = container.querySelector("#ct-best");
    const statusRightEl = container.querySelector("#ct-status-right");
    const lbTitleEl = container.querySelector("#ct-lb-title");

    function renderLb() {
      const lbEl = container.querySelector("#ct-lb");
      if (!lbEl) return;
      if (!topList.length) {
        lbEl.innerHTML = `<span style="color:var(--muted);">Chưa có kỷ lục ở chế độ này — chơi ngay để chiếm Top 1!</span>`;
        return;
      }
      lbEl.innerHTML = topList.map((u, i) => `
        <div class="mg-lb-row">
          <span>${i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `#${i + 1}`} <strong>${esc(u.name)}</strong></span>
          <span style="color:#86efac;font-weight:800;">${u.score || 0} điểm</span>
        </div>
      `).join("");
    }

    function showReadyOverlay() {
      const cfg = CATCH_MODES[modeId];
      bestEl.textContent = getBestCatchMode(modeId);
      lbTitleEl.textContent = `🏆 Bảng Vàng — ${cfg.label}`;
      statusRightEl.textContent = cfg.hearts > 0 ? "❤️".repeat(cfg.hearts) : "⏱ 30s";
      overlay.innerHTML = `
        <div style="font-size:1.15rem;font-weight:900;color:#fde047;margin-bottom:6px;">${cfg.label}</div>
        <div style="font-size:0.8rem;color:#e2e8f0;margin-bottom:12px;line-height:1.55;max-width:340px;">
          ${cfg.desc}<br>
          <span style="color:#fde68a;">🧧 Bao Đỏ (+10) • ✨ Bao Vàng (+25) • 🐉 Rồng (+50)</span>
        </div>
        <button id="ct-start" type="button" class="g-btn g-btn-gold">🚀 Bắt đầu ngay!</button>
      `;
      overlay.classList.remove("hidden");
      overlay.querySelector("#ct-start").addEventListener("click", startGame);
    }

    let playing = false, score = 0, timeLeft = 30, elapsed = 0, hearts = 3, combo = 0;
    let hitFlash = 0, shakeT = 0;
    let basketX = 220;
    const basketW = 70;
    let items = [], popups = [], spawnAcc = 0, lastT = performance.now();
    const moveKeys = { left: false, right: false };

    container.querySelectorAll("[data-ct-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        playing = false;
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        modeId = btn.getAttribute("data-ct-mode");
        container.querySelectorAll("[data-ct-mode]").forEach(b => b.classList.toggle("active", b === btn));
        watchModeLeaderboard(modeId);
        showReadyOverlay();
      });
    });

    function pointerMove(e) {
      if (!playing) return;
      const rect = cv.getBoundingClientRect();
      basketX = Math.max(basketW / 2, Math.min(cv.width - basketW / 2, (e.clientX - rect.left) * (cv.width / rect.width)));
    }
    const kd = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") moveKeys.left = true;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") moveKeys.right = true;
    };
    const ku = (e) => {
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") moveKeys.left = false;
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") moveKeys.right = false;
    };

    cv.addEventListener("pointermove", pointerMove);
    cv.addEventListener("pointerdown", pointerMove);
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);

    activeCleanup = () => {
      playing = false;
      if (rafId) cancelAnimationFrame(rafId);
      if (lbRef && lbCb) lbRef.off("value", lbCb);
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
    };

    function spawnItem() {
      const r = Math.random();
      const speedRamp = modeId === "extreme"
        ? (1.55 + Math.min(1.1, elapsed * 0.022))
        : modeId === "survival"
          ? (1.05 + Math.min(1.0, elapsed * 0.016))
          : 1.0;

      const trapChance = modeId === "extreme" ? 0.40 : modeId === "survival" ? 0.27 : 0.22;

      let kind;
      if (r < trapChance) {
        const isFastTrap = modeId === "extreme" && Math.random() < 0.45;
        kind = {
          icon: isFastTrap ? "🧨" : "💣",
          isTrap: true,
          pts: -20,
          spd: (isFastTrap ? 215 : 165) * speedRamp + Math.random() * 45
        };
      } else {
        const g = Math.random();
        if (g < 0.12) kind = { icon: "🐉", isTrap: false, pts: 50, spd: 190 * speedRamp + Math.random() * 40 };
        else if (g < 0.42) kind = { icon: "✨", isTrap: false, pts: 25, spd: 155 * speedRamp + Math.random() * 40 };
        else kind = { icon: "🧧", isTrap: false, pts: 10, spd: 132 * speedRamp + Math.random() * 40 };
      }

      items.push({ x: 26 + Math.random() * (cv.width - 52), y: -18, ...kind });
    }

    function loseHeart(reasonText, fxX) {
      hearts = Math.max(0, hearts - 1);
      combo = 0;
      hitFlash = 0.55;
      shakeT = 0.26;
      statusRightEl.textContent = hearts > 0 ? "❤️".repeat(hearts) + "🖤".repeat(3 - hearts) : "💀 Hết tim!";
      popups.push({ x: fxX, y: cv.height - 58, txt: reasonText, col: "#f87171", life: 1.0 });
      window.AUDIO_2027?.playFireworkBoom(0.45);
    }

    function finishGame(reasonTitle) {
      playing = false;
      const cfg = CATCH_MODES[modeId];
      const bonusCoins = Math.round(score * cfg.coinMult);
      setCoins(getCoins() + bonusCoins);
      const best = setBestCatchMode(modeId, score);
      bestEl.textContent = best;
      window.AUDIO_2027?.playNewYearFanfare();
      overlay.innerHTML = `
        <div style="font-size:1.2rem;font-weight:900;color:#fde047;margin-bottom:4px;">${reasonTitle}</div>
        <div style="font-size:0.95rem;font-weight:800;color:#ffffff;margin-bottom:4px;">Điểm của bạn: ${score} điểm (${cfg.label})</div>
        <div style="font-size:0.82rem;color:#86efac;margin-bottom:12px;">Thưởng +${bonusCoins} Xu Lì Xì • Kỷ lục: ${best} điểm!</div>
        <button id="ct-start" type="button" class="g-btn g-btn-gold">🔄 Chơi lại phá kỷ lục!</button>
      `;
      overlay.classList.remove("hidden");
      overlay.querySelector("#ct-start").addEventListener("click", startGame);
    }

    function step(ts) {
      if (!playing) return;
      const dt = Math.min(0.05, (ts - lastT) / 1000);
      lastT = ts;
      elapsed += dt;
      if (hitFlash > 0) hitFlash = Math.max(0, hitFlash - dt * 1.8);
      if (shakeT > 0) shakeT = Math.max(0, shakeT - dt);

      const cfg = CATCH_MODES[modeId];
      if (cfg.hearts === 0) {
        timeLeft = Math.max(0, timeLeft - dt);
        statusRightEl.textContent = `⏱ ${Math.ceil(timeLeft)}s`;
      } else {
        const lv = 1 + Math.floor(elapsed / 12);
        statusRightEl.textContent = `${"❤️".repeat(hearts)}${"🖤".repeat(Math.max(0, 3 - hearts))} • Lv.${lv}`;
      }

      const moveSpd = modeId === "extreme" ? 410 : 340;
      if (moveKeys.left) basketX -= moveSpd * dt;
      if (moveKeys.right) basketX += moveSpd * dt;
      basketX = Math.max(basketW / 2, Math.min(cv.width - basketW / 2, basketX));

      spawnAcc += dt;
      const spawnInterval = modeId === "extreme"
        ? Math.max(0.24, 0.42 - elapsed * 0.005)
        : modeId === "survival"
          ? Math.max(0.36, 0.62 - elapsed * 0.006)
          : (timeLeft < 10 ? 0.34 : 0.48);

      if (spawnAcc >= spawnInterval) {
        spawnAcc = 0;
        spawnItem();
        // In Extreme mode, occasionally drop a second decoy trap simultaneously!
        if (modeId === "extreme" && Math.random() < 0.28) {
          spawnItem();
        }
      }

      ctx.save();
      if (shakeT > 0) {
        ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      }

      const bg = ctx.createLinearGradient(0, 0, 0, cv.height);
      bg.addColorStop(0, modeId === "extreme" ? "#1f0717" : "#0b0824");
      bg.addColorStop(1, modeId === "extreme" ? "#450a0a" : "#2a1033");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cv.width, cv.height);

      // Update & draw falling items
      ctx.font = "24px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.spd * dt;
        ctx.fillText(it.icon, it.x, it.y);

        // Collision with basket
        if (it.y >= cv.height - 46 && it.y <= cv.height - 14 && Math.abs(it.x - basketX) < basketW * 0.56) {
          if (it.isTrap) {
            if (cfg.hearts > 0) {
              loseHeart("💥 BOM! -1❤️", it.x);
            } else {
              score = Math.max(0, score - 20);
              scoreEl.textContent = score;
              hitFlash = 0.35;
              popups.push({ x: it.x, y: cv.height - 54, txt: "-20", col: "#f87171", life: 0.8 });
            }
          } else {
            combo++;
            const bonus = combo >= 5 ? 5 : 0;
            score += it.pts + bonus;
            scoreEl.textContent = score;
            popups.push({
              x: it.x,
              y: cv.height - 54,
              txt: bonus ? `+${it.pts + bonus} 🔥` : `+${it.pts}`,
              col: "#fde047",
              life: 0.78
            });
            window.AUDIO_2027?.playChime();
          }
          items.splice(i, 1);
          continue;
        }

        // Missed item hitting bottom!
        if (it.y > cv.height + 14) {
          if (!it.isTrap && cfg.hearts > 0) {
            loseHeart("💔 Rớt lì xì! -1❤️", Math.max(48, Math.min(cv.width - 48, it.x)));
          }
          items.splice(i, 1);
        }
      }

      // Draw golden Tet tray/basket
      ctx.fillStyle = modeId === "extreme" ? "#991b1b" : "#b91c1c";
      ctx.fillRect(basketX - basketW / 2, cv.height - 34, basketW, 20);
      ctx.fillStyle = "#fde047";
      ctx.fillRect(basketX - basketW / 2 - 4, cv.height - 38, basketW + 8, 6);
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 11px sans-serif";
      ctx.fillText(combo >= 5 ? `🔥 x${combo}` : "LÌ XÌ", basketX, cv.height - 23);

      // Floating score / heart popups
      ctx.font = "bold 14px monospace";
      for (let i = popups.length - 1; i >= 0; i--) {
        const p = popups[i];
        p.y -= 42 * dt; p.life -= dt;
        if (p.life <= 0) { popups.splice(i, 1); continue; }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col;
        ctx.fillText(p.txt, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      // Red danger vignette when losing a heart
      if (hitFlash > 0.01) {
        ctx.fillStyle = `rgba(239, 68, 68, ${(hitFlash * 0.45).toFixed(2)})`;
        ctx.fillRect(0, 0, cv.width, cv.height);
      }

      ctx.restore();

      // End conditions
      if (cfg.hearts > 0 && hearts <= 0) {
        finishGame("💀 Hết 3 Tim! Game Over!");
        return;
      }
      if (cfg.hearts === 0 && timeLeft <= 0) {
        finishGame("🎉 Hết 30 Giây!");
        return;
      }

      rafId = requestAnimationFrame(step);
    }

    function startGame() {
      const cfg = CATCH_MODES[modeId];
      score = 0; timeLeft = 30; elapsed = 0; hearts = cfg.hearts || 3; combo = 0;
      hitFlash = 0; shakeT = 0;
      items = []; popups = []; spawnAcc = 0; playing = true;
      scoreEl.textContent = "0";
      statusRightEl.textContent = cfg.hearts > 0 ? "❤️".repeat(cfg.hearts) : "⏱ 30s";
      overlay.classList.add("hidden");
      lastT = performance.now();
      rafId = requestAnimationFrame(step);
    }

    watchModeLeaderboard(modeId);
    showReadyOverlay();
  }

  // =========================================================
  // PUBLIC HUB RENDERER
  // =========================================================
  function mountHub(rootEl, initialTab = "baucua") {
    cleanupActive();
    let activeTab = initialTab;

    rootEl.innerHTML = `
      <div class="mg-tabs" id="mg-tabs">
        <button type="button" class="mg-tab ${activeTab === "baucua" ? "active" : ""}" data-mgtab="baucua">🎲 Bầu Cua Room</button>
        <button type="button" class="mg-tab ${activeTab === "noitu" ? "active" : ""}" data-mgtab="noitu">💬 Nối Từ Room</button>
        <button type="button" class="mg-tab ${activeTab === "ludo" ? "active" : ""}" data-mgtab="ludo">🐴 Cá Ngựa 4P</button>
        <button type="button" class="mg-tab ${activeTab === "catch" ? "active" : ""}" data-mgtab="catch">🧧 Hứng Lì Xì</button>
      </div>
      <div id="mg-stage-body"></div>
    `;

    const bodyEl = rootEl.querySelector("#mg-stage-body");

    function switchTab(tab) {
      activeTab = tab;
      rootEl.querySelectorAll("[data-mgtab]").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-mgtab") === tab);
      });
      if (tab === "baucua") renderBauCuaRoomHub(bodyEl);
      else if (tab === "noitu") renderNoiTuRoomHub(bodyEl);
      else if (tab === "ludo") renderLudoHub(bodyEl);
      else if (tab === "catch") renderCatchLixi(bodyEl);
    }

    rootEl.querySelectorAll("[data-mgtab]").forEach(b => {
      b.addEventListener("click", () => switchTab(b.getAttribute("data-mgtab")));
    });

    switchTab(activeTab);
  }

  return {
    mountHub,
    cleanup: cleanupActive,
    getCoins
  };
})();
