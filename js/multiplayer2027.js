/* =========================================================
   12/26 LAB — ĐÀ NẴNG 2027 FIREBASE REALTIME MULTIPLAYER
   Live Players Presence & Interpolation, Shared Sky Lanterns,
   Real-Time Secret Wish Reveal Requests, Online Friends List
   ========================================================= */

(function () {
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyAn10SQIT3e7pN7ZYqV2oHJiGtDlFq-rCs",
    authDomain: "lab-ead17.firebaseapp.com",
    databaseURL: "https://lab-ead17-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "lab-ead17",
    storageBucket: "lab-ead17.firebasestorage.app",
    messagingSenderId: "648008252901",
    appId: "1:648008252901:web:1c8971efa10f6cf775430c",
    measurementId: "G-XXZS3X3VLF"
  };

  // Per-tab session UID so opening 2 tabs on the same PC lets you test 2 players!
  function getSessionUid() {
    const key = "lab_1226_mp_uid_2027";
    try {
      let uid = sessionStorage.getItem(key);
      if (!uid) {
        uid = "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
        sessionStorage.setItem(key, uid);
      }
      return uid;
    } catch {
      return "u_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7);
    }
  }

  function getCookie(name) {
    try {
      const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch { return ""; }
  }

  function setCookie30d(name, val) {
    try {
      const maxAge = 60 * 60 * 24 * 30;
      document.cookie = `${name}=${encodeURIComponent(val)}; max-age=${maxAge}; path=/; SameSite=Lax`;
    } catch {}
  }

  function getPersistentDeviceId() {
    const key = "lab_1226_device_id_2027";
    const cKey = "lab1226_dev";
    try {
      let d = localStorage.getItem(key) || getCookie(cKey);
      if (!d) {
        d = "dev_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
      }
      localStorage.setItem(key, d);
      setCookie30d(cKey, d);
      return d;
    } catch {
      return getCookie(cKey) || "dev_local";
    }
  }

  const myUid = getSessionUid();
  const myDeviceId = getPersistentDeviceId();
  let db = null;
  let connected = false;
  let playersLoaded = false;
  let joined = false;
  let incognitoMode = false;
  let incognitoListeners = [];
  const myIncognitoLanternIds = new Set();

  // Battle-tested Incognito / InPrivate detection for Chrome 120+, Edge InPrivate, Safari, Firefox
  async function detectIncognitoMode() {
    try {
      const ua = navigator.userAgent || "";
      const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);

      // 1. Firefox Private Mode: serviceWorker is unavailable
      if (/Firefox/i.test(ua) && !("serviceWorker" in navigator)) {
        return true;
      }

      // 2. Chromium (Chrome / Edge / Opera / Brave) & Safari via storage.estimate()
      if (navigator.storage && typeof navigator.storage.estimate === "function") {
        const est = await navigator.storage.estimate();
        const quota = Number(est && est.quota) || 0;
        const GiB = 1024 * 1024 * 1024;

        if (/Edg|Chrome|Chromium|OPR/i.test(ua)) {
          // Chromium C++ caps Incognito temp storage well below normal 60%-of-SSD disk quota!
          // Desktop normal Chrome/Edge reports 40GB–600GB; Incognito caps <= 10.5 GiB (or <= jsHeapSizeLimit * 2.5)
          const heapLimit = (window.performance && performance.memory && performance.memory.jsHeapSizeLimit) || 0;
          const threshold = isMobile
            ? Math.max(1.5 * GiB, heapLimit ? heapLimit * 1.8 : 2.2 * GiB)
            : Math.max(11 * GiB, heapLimit ? heapLimit * 2.6 : 11 * GiB);
          if (quota > 0 && quota < threshold) return true;
        } else if (/Safari/i.test(ua) && !/Chrome|Edg/i.test(ua)) {
          if (quota > 0 && quota < 1.2 * GiB) return true;
        }
      }

      // 3. Legacy Chromium FileSystem API fallback
      if (typeof window.webkitRequestFileSystem === "function") {
        const fsPrivate = await new Promise((resolve) => {
          window.webkitRequestFileSystem(
            window.TEMPORARY,
            100,
            () => resolve(false),
            () => resolve(true)
          );
        });
        if (fsPrivate) return true;
      }
    } catch {}
    return false;
  }

  detectIncognitoMode().then((isInc) => {
    incognitoMode = !!isInc;
    incognitoListeners.forEach(fn => { try { fn(incognitoMode); } catch {} });
    // If any lanterns were already released before detection finished, attach onDisconnect now
    if (incognitoMode && db && connected) {
      myIncognitoLanternIds.forEach(lid => {
        db.ref(`world2027/lanterns/${lid}`).onDisconnect().remove().catch(() => {});
      });
    }
  });
  let onlinePlayers = {}; // { [uid]: { uid, name, outfitId, x, yFrac, dir, speech, lastSeen } }
  let onlineListeners = [];
  let lastSentJson = "";
  let lastHeartbeat = 0;

  function emitOnlineChange() {
    const now = Date.now();
    const freshRemote = {};
    const list = [];

    Object.entries(onlinePlayers).forEach(([uid, p]) => {
      if (!p || !p.name) return;
      const age = p.lastSeen ? (now - p.lastSeen) : 0;
      if (age > 35000) {
        // Auto-clean ghost records left by dropped mobile connections (> 60s old)
        if (db && connected && age > 60000 && uid !== myUid) {
          db.ref(`world2027/players/${uid}`).remove().catch(() => {});
        }
        return;
      }
      if (uid !== myUid) {
        freshRemote[uid] = p;
      }
      list.push({ ...p, uid, isMe: uid === myUid });
    });

    if (window.DANANG_2027_WORLD) {
      window.DANANG_2027_WORLD.setRemotePlayers(freshRemote);
    }

    // Sort: me first, then alphabetical
    list.sort((a, b) => (a.isMe ? -1 : b.isMe ? 1 : a.name.localeCompare(b.name, "vi")));
    onlineListeners.forEach(fn => {
      try { fn(list, connected ? "online" : "offline"); } catch {}
    });
  }

  function pushMyState(force = false) {
    if (!db || !joined || !window.DANANG_2027_WORLD) return;
    const snap = window.DANANG_2027_WORLD.getPlayerSnapshot();
    const keyPayload = JSON.stringify(snap);
    const now = Date.now();
    if (!force && keyPayload === lastSentJson && now - lastHeartbeat < 12000) return;

    lastSentJson = keyPayload;
    lastHeartbeat = now;
    const myRef = db.ref(`world2027/players/${myUid}`);
    myRef.set({
      ...snap,
      lastSeen: now
    }).catch(() => {});
  }

  function initFirebase() {
    if (!window.firebase || !window.DANANG_2027_WORLD) {
      emitOnlineChange();
      return;
    }

    try {
      if (!firebase.apps || !firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      db = firebase.database();
    } catch (err) {
      console.warn("[12/26 Multiplayer] Firebase init error:", err);
      emitOnlineChange();
      return;
    }

    const world = window.DANANG_2027_WORLD;
    const lanternApi = window.DANANG_2027_LANTERN_API;

    // 1. Monitor Firebase connection & register onDisconnect cleanup
    db.ref(".info/connected").on("value", (snap) => {
      connected = !!snap.val();
      if (connected && joined) {
        const myRef = db.ref(`world2027/players/${myUid}`);
        myRef.onDisconnect().remove().catch(() => {});
        pushMyState(true);
      }
      if (connected && incognitoMode) {
        myIncognitoLanternIds.forEach(lid => {
          db.ref(`world2027/lanterns/${lid}`).onDisconnect().remove().catch(() => {});
        });
      }
      emitOnlineChange();
    });

    // Reclaim any lanterns belonging to this device (when old tab is offline) and ALWAYS sync my live ownerUid to Firebase!
    function reclaimAndSyncMyLanterns() {
      if (!db || !joined || !window.DANANG_2027_WORLD) return;
      window.DANANG_2027_WORLD.getLanterns().forEach(l => {
        if (!l || !l.id) return;
        const ownerOtherTabOnline = l.ownerUid && l.ownerUid !== myUid && onlinePlayers[l.ownerUid] && (Date.now() - (onlinePlayers[l.ownerUid].lastSeen || 0) <= 35000);
        const isMyDevice = l.deviceId && l.deviceId === myDeviceId && !ownerOtherTabOnline;
        if (l.isMine || isMyDevice) {
          l.isMine = true;
          l.revealedToMe = true;
          if (l.firebaseOwnerUid !== myUid) {
            l.ownerUid = myUid;
            l.firebaseOwnerUid = myUid;
            db.ref(`world2027/lanterns/${l.id}`).update({ ownerUid: myUid }).catch(() => {});
          }
        }
      });
    }

    // 2. Listen to all online players in real-time
    db.ref("world2027/players").on("value", (snap) => {
      onlinePlayers = snap.val() || {};
      playersLoaded = true;
      emitOnlineChange();
      reclaimAndSyncMyLanterns();
    });

    // Periodic heartbeat (12s) + stale ghost cleanup (10s)
    setInterval(() => {
      if (joined && connected) pushMyState(true);
      emitOnlineChange();
    }, 10000);

    // 3. Stream local movement/chat to Firebase
    world.onLocalPlayerMove(() => {
      pushMyState(false);
    });

    // 4. Shared Sky Lanterns (ONLY real user lanterns + auto-reclaim when owner returns!)
    const lanternsRef = db.ref("world2027/lanterns");

    function handleRemoteLanternSnap(snap) {
      const val = snap.val();
      if (!val || !val.wish) return;
      const isOld = val.createdAt && (Date.now() - val.createdAt > 16000);
      const ownerOtherTabOnline = val.ownerUid && val.ownerUid !== myUid && onlinePlayers[val.ownerUid] && (Date.now() - (onlinePlayers[val.ownerUid].lastSeen || 0) <= 35000);
      const sameDeviceReturning = val.deviceId && val.deviceId === myDeviceId && !ownerOtherTabOnline;
      const isMine = val.ownerUid === myUid || sameDeviceReturning;

      // If I returned on the same device after closing my old tab, rebind live ownerUid so friends can ask me!
      if (sameDeviceReturning && val.ownerUid !== myUid && joined) {
        db.ref(`world2027/lanterns/${snap.key}`).update({ ownerUid: myUid }).catch(() => {});
      }

      world.addRemoteLantern({
        id: snap.key,
        ownerUid: isMine ? myUid : (val.ownerUid || null),
        firebaseOwnerUid: val.ownerUid || null,
        deviceId: val.deviceId || null,
        isPublic: !!val.isPublic,
        isIncognito: !!val.isIncognito,
        author: val.author || "Bạn bè",
        wish: val.wish,
        color: val.color || "#fb923c",
        x: typeof val.x === "number" ? val.x : 420,
        isMine,
        alreadyInSky: isOld
      });
    }

    lanternsRef.limitToLast(45).on("child_added", handleRemoteLanternSnap);
    lanternsRef.limitToLast(45).on("child_changed", handleRemoteLanternSnap);

    lanternsRef.on("child_removed", (snap) => {
      world.removeLanternById(snap.key);
    });

    world.onLocalLanternRelease((item) => {
      if (!db || !item || !item.id) return;
      const lRef = db.ref(`world2027/lanterns/${item.id}`);
      if (incognitoMode) {
        // Incognito lanterns auto-vanish from Firebase the moment the tab disconnects!
        myIncognitoLanternIds.add(item.id);
        lRef.onDisconnect().remove().catch(() => {});
      }
      lRef.set({
        ownerUid: myUid,
        deviceId: myDeviceId,
        isPublic: !!item.isPublic,
        isIncognito: !!incognitoMode,
        author: item.author || "Bạn",
        wish: item.wish,
        color: item.color || "#fb923c",
        x: item.x || 300,
        createdAt: Date.now()
      }).catch(() => {});
    });

    world.onLocalLanternClear(() => {
      if (!db) return;
      lanternsRef.once("value", (snap) => {
        snap.forEach((child) => {
          const v = child.val();
          if (v && (v.ownerUid === myUid || v.deviceId === myDeviceId)) {
            child.ref.remove().catch(() => {});
          }
        });
      });
    });

    // 5. Real-Time Secret Wish Peek Requests & Responses!
    if (lanternApi) {
      // Outgoing request when I tap someone else's lantern
      lanternApi.onSendRevealRequest(({ lanternId, ownerUid, ownerName, requesterName }) => {
        if (!db || !connected || !ownerUid) {
          window.DANANG_2027_TOAST?.(`⏳ Hiện chưa kết nối tới chủ nhân đèn (${ownerName}) để xin bật mí!`);
          return;
        }
        const ownerOnline = onlinePlayers[ownerUid] && (Date.now() - (onlinePlayers[ownerUid].lastSeen || 0) < 35000);
        if (!ownerOnline) {
          window.DANANG_2027_TOAST?.(`🌙 ${ownerName} hiện đang offline — đợi ${ownerName} vào lại phố để hỏi bật mí điều ước nhé!`);
          return;
        }
        const reqId = `rq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        const reqRef = db.ref(`world2027/lanternRequests/${ownerUid}/${reqId}`);
        reqRef.onDisconnect().remove().catch(() => {});
        reqRef.set({
          reqId,
          lanternId,
          fromUid: myUid,
          fromName: requesterName || "Một người bạn",
          createdAt: Date.now()
        }).catch(() => {});
        window.DANANG_2027_TOAST?.(`🔒 Đã gửi lời xin bật mí điều ước tới ${ownerName}... Chờ ${ownerName} gật đầu nhé!`);
      });

      // Incoming requests when someone else taps MY lantern!
      const myReqRef = db.ref(`world2027/lanternRequests/${myUid}`);
      myReqRef.on("child_added", (snap) => {
        const req = snap.val();
        if (!req || !req.fromUid || !req.lanternId) {
          snap.ref.remove().catch(() => {});
          return;
        }
        // Ignore stale requests > 2 minutes old
        if (req.createdAt && Date.now() - req.createdAt > 120000) {
          snap.ref.remove().catch(() => {});
          return;
        }
        const myLantern = world.getLanterns().find(l => l.id === req.lanternId);
        if (!myLantern) {
          snap.ref.remove().catch(() => {});
          return;
        }
        const myName = world.getPlayerSnapshot().name || "Chủ đèn";

        const sendReply = (accepted) => {
          snap.ref.remove().catch(() => {});
          const respRef = db.ref(`world2027/lanternResponses/${req.fromUid}/${req.reqId || snap.key}`);
          respRef.set({
            lanternId: req.lanternId,
            accepted: !!accepted,
            ownerName: myName,
            wish: accepted ? myLantern.wish : "",
            createdAt: Date.now()
          }).catch(() => {});
          window.DANANG_2027_TOAST?.(
            accepted
              ? `✨ Bạn đã bật mí điều ước cho ${req.fromName}!`
              : `🤫 Đã giữ bí mật điều ước với ${req.fromName}!`
          );
        };

        lanternApi.receiveRevealRequest({
          lantern: myLantern,
          requesterName: req.fromName || "Một người bạn",
          onAccept: () => sendReply(true),
          onDecline: () => sendReply(false)
        });
      });

      // Incoming responses to MY peek requests!
      const myRespRef = db.ref(`world2027/lanternResponses/${myUid}`);
      myRespRef.on("child_added", (snap) => {
        const resp = snap.val();
        snap.ref.remove().catch(() => {});
        if (!resp) return;
        if (resp.createdAt && Date.now() - resp.createdAt > 120000) return;
        lanternApi.receiveRevealDecision({
          lanternId: resp.lanternId,
          accepted: !!resp.accepted,
          ownerName: resp.ownerName || "Bạn bè",
          wish: resp.wish || ""
        });
      });
    }

    // Clean disconnect on page unload / mobile pagehide / tab close
    const cleanLeaveNow = () => {
      if (db && joined) {
        db.ref(`world2027/players/${myUid}`).remove().catch(() => {});
      }
      if (db && incognitoMode) {
        myIncognitoLanternIds.forEach(lid => {
          db.ref(`world2027/lanterns/${lid}`).remove().catch(() => {});
        });
      }
    };
    window.addEventListener("pagehide", cleanLeaveNow);
    window.addEventListener("beforeunload", cleanLeaveNow);
  }

  window.DANANG_2027_MP = {
    getMyUid() { return myUid; },
    isIncognito() { return incognitoMode; },
    onIncognitoDetected(fn) {
      incognitoListeners.push(fn);
      if (incognitoMode) { try { fn(true); } catch {} }
    },
    isConnected() { return connected; },
    hasPlayersSnapshot() { return playersLoaded; },
    isUidOnline(uid) {
      if (!uid) return false;
      if (uid === myUid) return true;
      const p = onlinePlayers[uid];
      if (!p || !p.name) return false;
      return !p.lastSeen || (Date.now() - p.lastSeen <= 35000);
    },
    join() {
      joined = true;
      if (db && connected) {
        db.ref(`world2027/players/${myUid}`).onDisconnect().remove().catch(() => {});
        pushMyState(true);
      }
      // Strictly rebind ONLY lanterns matching this device's secure Cookie/localStorage deviceId (never by name!)
      if (db && window.DANANG_2027_WORLD) {
        window.DANANG_2027_WORLD.getLanterns().forEach(l => {
          const ownerOnline = l.ownerUid && l.ownerUid !== myUid && onlinePlayers[l.ownerUid] && (Date.now() - (onlinePlayers[l.ownerUid].lastSeen || 0) <= 35000);
          const matchDevice = l.deviceId && l.deviceId === myDeviceId && !ownerOnline;
          if (l.isMine || matchDevice) {
            l.isMine = true;
            l.ownerUid = myUid;
            l.revealedToMe = true;
            if (l.firebaseOwnerUid !== myUid) {
              l.firebaseOwnerUid = myUid;
              db.ref(`world2027/lanterns/${l.id}`).update({ ownerUid: myUid }).catch(() => {});
            }
          }
        });
      }
    },
    syncNow() {
      pushMyState(true);
    },
    onOnlineChange(fn) {
      onlineListeners.push(fn);
      emitOnlineChange();
    },
    getOnlineList() {
      const now = Date.now();
      return Object.entries(onlinePlayers)
        .filter(([, p]) => p && p.name && (!p.lastSeen || now - p.lastSeen <= 35000))
        .map(([uid, p]) => ({ ...p, uid, isMe: uid === myUid }))
        .sort((a, b) => (a.isMe ? -1 : b.isMe ? 1 : a.name.localeCompare(b.name, "vi")));
    },
    adminDeleteLantern(lanternId) {
      if (!lanternId) return;
      if (db) db.ref(`world2027/lanterns/${lanternId}`).remove().catch(() => {});
      window.DANANG_2027_WORLD?.removeLanternById(lanternId);
    },
    adminClearAllLanterns() {
      if (db) db.ref("world2027/lanterns").remove().catch(() => {});
      const list = window.DANANG_2027_WORLD ? window.DANANG_2027_WORLD.getLanterns() : [];
      list.forEach(l => window.DANANG_2027_WORLD?.removeLanternById(l.id));
    },
    adminClearAllRooms() {
      if (!db) return;
      db.ref("world2027/baucuaRooms").remove().catch(() => {});
      db.ref("world2027/wordRooms").remove().catch(() => {});
      db.ref("world2027/ludoRooms").remove().catch(() => {});
    }
  };

  initFirebase();
})();
