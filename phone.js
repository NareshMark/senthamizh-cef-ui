/**
 * Senthamizh RE-RISE — iPhone 18 Pro Max (iOS 27) Controller
 * Working Apps: Phone, Messages, Wallet, Maps, Camera, Notes, Clock, Settings,
 * App Store (install/remove apps), YouTube, Instagram, X, Facebook,
 * + installable Calculator, Music, Safari, Crypto.
 * 0% lag — works on PC samp-cef, Android WebView & browser preview!
 */
(function () {
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => "$" + Number(n || 0).toLocaleString("en-US");
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  // ---------- INLINE SVG APP ICONS ----------
  const ICONS = {
    youtube: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#FFFFFF"/><rect x="9" y="16" width="42" height="28" rx="9" fill="#FF0000"/><polygon points="26,23 39,30 26,37" fill="#FFFFFF"/></svg>`,
    insta: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gIg" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#FEDA75"/><stop offset="28%" stop-color="#FA7E1E"/><stop offset="58%" stop-color="#D62976"/><stop offset="85%" stop-color="#962FBF"/><stop offset="100%" stop-color="#4F5BD5"/></linearGradient></defs><rect width="60" height="60" fill="url(#gIg)"/><rect x="13" y="13" width="34" height="34" rx="9" fill="none" stroke="#fff" stroke-width="3.6"/><circle cx="30" cy="30" r="8" fill="none" stroke="#fff" stroke-width="3.6"/><circle cx="40" cy="20" r="2.2" fill="#fff"/></svg>`,
    x: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#09090B"/><path d="M16 15h8l8 11 9-11h4L34 29l12 16h-8l-9-12-10 12h-4l12-15L16 15zm5 3l17 24h3L24 18h-3z" fill="#fff"/></svg>`,
    fb: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#1877F2"/><path d="M35 50V32h6l1-7h-7v-4c0-2 1-3 3-3h4v-6h-6c-6 0-9 3-9 9v4h-5v7h5v18h8z" fill="#fff"/></svg>`,
    maps: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#E5E7EB"/><path d="M0 0h30v26H0z" fill="#86EFAC"/><path d="M30 0h30v26H30z" fill="#FDE68A"/><path d="M0 26h60v8H0z" fill="#FFFFFF"/><circle cx="30" cy="30" r="14" fill="#3B82F6" stroke="#fff" stroke-width="3"/><polygon points="30,21 36,36 30,32 24,36" fill="#fff"/></svg>`,
    camera: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gCm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E5E7EB"/><stop offset="100%" stop-color="#9CA3AF"/></linearGradient></defs><rect width="60" height="60" fill="url(#gCm)"/><circle cx="30" cy="30" r="17" fill="#111827" stroke="#E5E7EB" stroke-width="2"/><circle cx="30" cy="30" r="11" fill="#1E3A8A"/><circle cx="26" cy="25" r="3" fill="#93C5FD"/></svg>`,
    notes: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><rect width="60" height="16" fill="#FACC15"/><line x1="8" y1="26" x2="52" y2="26" stroke="#E5E7EB" stroke-width="2"/><line x1="8" y1="36" x2="52" y2="36" stroke="#E5E7EB" stroke-width="2"/><line x1="8" y1="46" x2="52" y2="46" stroke="#E5E7EB" stroke-width="2"/></svg>`,
    clock: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#111827"/><circle cx="30" cy="30" r="22" fill="#fff"/><line x1="30" y1="30" x2="30" y2="15" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/><line x1="30" y1="30" x2="41" y2="34" stroke="#111827" stroke-width="2.5" stroke-linecap="round"/><line x1="30" y1="30" x2="22" y2="41" stroke="#F97316" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    appstore: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gAs" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#2563EB"/></linearGradient></defs><rect width="60" height="60" fill="url(#gAs)"/><path d="M30 14L17 44M30 14l13 30M15 36h30" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    settings: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gSt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9CA3AF"/><stop offset="100%" stop-color="#4B5563"/></linearGradient></defs><rect width="60" height="60" fill="url(#gSt)"/><circle cx="30" cy="30" r="16" fill="none" stroke="#1F2937" stroke-width="5" stroke-dasharray="6 4.5"/><circle cx="30" cy="30" r="11" fill="none" stroke="#E5E7EB" stroke-width="4"/><circle cx="30" cy="30" r="4.5" fill="#1F2937"/></svg>`,
    calc: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#1C1C1E"/><rect x="11" y="10" width="38" height="12" rx="3" fill="#3A3A3C"/><circle cx="19" cy="32" r="5" fill="#636366"/><circle cx="30" cy="32" r="5" fill="#636366"/><circle cx="41" cy="32" r="5" fill="#FF9F0A"/><circle cx="19" cy="44" r="5" fill="#636366"/><circle cx="30" cy="44" r="5" fill="#636366"/><circle cx="41" cy="44" r="5" fill="#FF9F0A"/></svg>`,
    music: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gMu" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FB7185"/><stop offset="100%" stop-color="#E11D48"/></linearGradient></defs><rect width="60" height="60" fill="url(#gMu)"/><path d="M24 39V19l19-4v20" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="20" cy="40" r="5" fill="#fff"/><circle cx="39" cy="36" r="5" fill="#fff"/></svg>`,
    safari: `<svg viewBox="0 0 60 60"><rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="21" fill="#2563EB"/><polygon points="30,15 35,35 30,31 25,35" fill="#EF4444" transform="rotate(35 30 30)"/><polygon points="30,45 35,25 30,29 25,25" fill="#FFFFFF" transform="rotate(35 30 30)"/></svg>`,
    crypto: `<svg viewBox="0 0 60 60"><defs><linearGradient id="gCr" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FBBF24"/><stop offset="100%" stop-color="#D97706"/></linearGradient></defs><rect width="60" height="60" fill="url(#gCr)"/><circle cx="30" cy="30" r="18" fill="none" stroke="#fff" stroke-width="3"/><text x="30" y="38" text-anchor="middle" font-size="24" font-weight="800" fill="#fff" font-family="sans-serif">B</text></svg>`,
  };

  // ---------- CURATED APP CATALOG ----------
  // Core working apps stay on Home; extra apps are installable via App Store!
  // Useless filler (TV, News, Games, Health, FaceTime, Mail, Siri, Photos) removed.
  const APP_CATALOG = [
    { id: "youtube",  name: "YouTube",    cat: "Video",     view: "ios-view-youtube",  size: "48 MB", removable: true,  defaultOn: true },
    { id: "insta",    name: "Instagram",  cat: "Social",    view: "ios-view-insta",    size: "62 MB", removable: true,  defaultOn: true },
    { id: "x",        name: "X",          cat: "Social",    view: "ios-view-x",        size: "41 MB", removable: true,  defaultOn: true },
    { id: "fb",       name: "Facebook",   cat: "Social",    view: "ios-view-fb",       size: "74 MB", removable: true,  defaultOn: true },
    { id: "maps",     name: "Maps",       cat: "GPS",       view: "ios-view-gps",      size: "22 MB", removable: false, defaultOn: true },
    { id: "notes",    name: "Notes",      cat: "Utility",   view: "ios-view-notes",    size: "8 MB",  removable: false, defaultOn: true },
    { id: "clock",    name: "Clock",      cat: "Utility",   view: "ios-view-clock",    size: "6 MB",  removable: false, defaultOn: true },
    { id: "camera",   name: "Camera",     cat: "System",    action: "camera",          size: "12 MB", removable: false, defaultOn: true },
    { id: "appstore", name: "App Store",  cat: "System",    view: "ios-view-appstore", size: "15 MB", removable: false, defaultOn: true },
    { id: "settings", name: "Settings",   cat: "System",    view: "ios-view-settings", size: "10 MB", removable: false, defaultOn: true },
    // Installable from App Store:
    { id: "calc",     name: "Calculator", cat: "Utility",   view: "ios-view-calc",     size: "5 MB",  removable: true,  defaultOn: false },
    { id: "music",    name: "Music",      cat: "Audio",     view: "ios-view-music",    size: "28 MB", removable: true,  defaultOn: false },
    { id: "safari",   name: "Safari",     cat: "Browser",   view: "ios-view-safari",   size: "19 MB", removable: true,  defaultOn: false },
    { id: "crypto",   name: "Crypto",     cat: "Finance",   view: "ios-view-crypto",   size: "16 MB", removable: true,  defaultOn: false },
  ];

  const DEFAULT_INSTALLED = APP_CATALOG.filter((a) => a.defaultOn).map((a) => a.id);
  let installedApps = loadJSON("srr_ios_installed", DEFAULT_INSTALLED);
  const installingSet = new Set();

  const phoneState = {
    open: false,
    number: 0,
    cash: 0,
    bank: 0,
    playerid: 0,
    playerName: "Petta Mark",
    time: "10:00",
    wp: "wp-titanium",
  };

  // ---------- SEED DATA ----------
  let igPosts = loadJSON("srr_ig_posts", [
    { user: "senthamizh_rp", loc: "Chennai Square", cap: "New iOS 27 drop on Senthamizh RE-RISE!", likes: 128, liked: false, bg: "linear-gradient(135deg,#f59e0b,#db2777)" },
    { user: "petta_mark", loc: "LSPD Station", cap: "Patrol night with the squad.", likes: 64, liked: false, bg: "linear-gradient(135deg,#0284c7,#0f172a)" },
  ]);
  let xPosts = loadJSON("srr_x_posts", [
    { user: "SenthamizhRP", handle: "@senthamizhrp", text: "Welcome to Senthamizh RE-RISE! Use #SRRRP and post your moments.", likes: 91, rt: 24, liked: false },
    { user: "ChennaiNews", handle: "@chennainews", text: "Traffic light near Central Bank clear now. Drive safe!", likes: 38, rt: 11, liked: false },
  ]);
  let fbPosts = loadJSON("srr_fb_posts", [
    { user: "Senthamizh Community", time: "2m ago", text: "Weekend car meet tonight 8 PM at Public Garage! Bring your best ride.", likes: 54, liked: false },
    { user: "Chennai Police Dept", time: "18m ago", text: "Applications are open for new recruits. Visit LSPD HQ.", likes: 31, liked: false },
  ]);
  let notesList = loadJSON("srr_notes", []);

  // ---------- BRIDGE HELPERS ----------
  function emit(event, raw) {
    if (typeof window.cef !== "undefined" && typeof window.cef.emit === "function") {
      window.cef.emit(event, String(raw));
    }
    if (typeof window.SAMPBridge !== "undefined" && typeof window.SAMPBridge.sendEvent === "function") {
      window.SAMPBridge.sendEvent(event, String(raw));
    }
  }

  function showView(viewId) {
    if (viewId !== "ios-view-youtube") stopYouTube();
    document.querySelectorAll(".ios-view").forEach((v) => v.classList.remove("active"));
    const el = $(viewId);
    if (el) el.classList.add("active");
    if (viewId === "ios-view-appstore") renderAppStore();
    if (viewId === "ios-view-youtube") renderYouTube();
    if (viewId === "ios-view-insta") renderInsta();
    if (viewId === "ios-view-x") renderX();
    if (viewId === "ios-view-fb") renderFB();
    if (viewId === "ios-view-notes") renderNotes();
    if (viewId === "ios-view-music") renderMusic();
    if (viewId === "ios-view-crypto") renderCrypto();
  }

  function updatePhoneUI() {
    const t = phoneState.time || new Date().toTimeString().slice(0, 5);
    if ($("ios-clock")) $("ios-clock").textContent = t;
    if ($("clk-big-time")) $("clk-big-time").textContent = t;
    if ($("ios-my-number")) $("ios-my-number").textContent = phoneState.number ? String(phoneState.number) : "Not Assigned";
    if ($("ios-bank-bal")) $("ios-bank-bal").textContent = fmt(phoneState.bank);
    if ($("ios-cash-bal")) $("ios-cash-bal").textContent = fmt(phoneState.cash);
    if ($("ios-set-id")) $("ios-set-id").textContent = "#" + (phoneState.playerid ?? 0);
    const now = new Date();
    const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
    if ($("ios-w-cal-day")) $("ios-w-cal-day").textContent = days[now.getDay()];
    if ($("ios-w-cal-num")) $("ios-w-cal-num").textContent = String(now.getDate());
    if ($("clk-date-sub")) $("clk-date-sub").textContent = `${days[now.getDay()]}, ${now.getDate()}`;
    updateNotesWidget();
  }

  function updateNotesWidget() {
    const el = $("ios-w-notes-body");
    if (!el) return;
    if (!notesList.length) {
      el.textContent = "No Notes";
    } else {
      el.textContent = notesList[0];
    }
  }

  function setWallpaper(wpClass) {
    const scr = $("iphone-screen");
    if (!scr) return;
    scr.classList.remove("wp-titanium", "wp-ocean", "wp-orange", "wp-midnight");
    scr.classList.add(wpClass);
    phoneState.wp = wpClass;
    try { localStorage.setItem("srr_ios_wp", wpClass); } catch (_) {}
  }

  // ---------- HOME GRID RENDER ----------
  function renderHomeGrid() {
    const grid = $("ios-app-grid");
    if (!grid) return;
    grid.innerHTML = "";
    APP_CATALOG.forEach((app) => {
      if (!installedApps.includes(app.id)) return;
      const btn = document.createElement("button");
      btn.className = "ios-app";
      btn.innerHTML = `<div class="ios-icon">${ICONS[app.id] || ""}</div><span>${esc(app.name)}</span>`;
      btn.addEventListener("click", () => {
        if (app.action === "camera") closePhone(true);
        else if (app.view) showView(app.view);
      });
      grid.appendChild(btn);
    });
  }

  // ---------- APP STORE (REAL INSTALL / REMOVE) ----------
  function renderAppStore() {
    const list = $("as-list");
    if (!list) return;
    const q = ($("as-search")?.value || "").trim().toLowerCase();
    list.innerHTML = "";
    APP_CATALOG.filter((a) => a.id !== "appstore" && (!q || a.name.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q))).forEach((app) => {
      const isInst = installedApps.includes(app.id);
      const isLoading = installingSet.has(app.id);
      const row = document.createElement("div");
      row.className = "as-row";
      row.innerHTML = `
        <div class="ios-icon">${ICONS[app.id] || ""}</div>
        <div class="as-meta">
          <div class="as-name">${esc(app.name)}</div>
          <div class="as-sub">${esc(app.cat)} · ${esc(app.size)}</div>
        </div>
        <div class="as-actions">
          <button class="as-btn ${isLoading ? "installing" : isInst ? "open" : ""}">${isLoading ? "..." : isInst ? "OPEN" : "GET"}</button>
          ${isInst && app.removable ? `<button class="as-del">Remove</button>` : ""}
        </div>`;
      const actionBtn = row.querySelector(".as-btn");
      actionBtn.addEventListener("click", () => {
        if (isLoading) return;
        if (isInst) {
          if (app.action === "camera") closePhone(true);
          else if (app.view) showView(app.view);
        } else {
          installingSet.add(app.id);
          renderAppStore();
          setTimeout(() => {
            installingSet.delete(app.id);
            if (!installedApps.includes(app.id)) {
              installedApps.push(app.id);
              saveJSON("srr_ios_installed", installedApps);
              renderHomeGrid();
            }
            renderAppStore();
          }, 900);
        }
      });
      const delBtn = row.querySelector(".as-del");
      if (delBtn) {
        delBtn.addEventListener("click", () => {
          installedApps = installedApps.filter((id) => id !== app.id);
          saveJSON("srr_ios_installed", installedApps);
          renderHomeGrid();
          renderAppStore();
        });
      }
      list.appendChild(row);
    });
  }

  // ---------- YOUTUBE (TAMIL-FIRST + REAL SHORTS + THUMBNAILS) ----------
  const YT_DEFAULT_HOME = [
    { id: "4NRXx6U8ABQ", title: "The Weeknd - Blinding Lights (Official Video)", ch: "The Weeknd", dur: "4:22", views: "880M views" },
    { id: "kJQP7kiw5Fk", title: "Luis Fonsi - Despacito ft. Daddy Yankee", ch: "Luis Fonsi", dur: "4:42", views: "8.5B views" },
    { id: "OPf0YbXqDm0", title: "Mark Ronson - Uptown Funk ft. Bruno Mars", ch: "Mark Ronson", dur: "4:30", views: "5.4B views" },
  ];
  const YT_DEFAULT_TAMIL = [
    { id: "4NRXx6U8ABQ", title: "The Weeknd - Blinding Lights (Official Video)", ch: "The Weeknd", dur: "4:22", views: "880M views" },
    { id: "kJQP7kiw5Fk", title: "Luis Fonsi - Despacito ft. Daddy Yankee", ch: "Luis Fonsi", dur: "4:42", views: "8.5B views" },
  ];
  const YT_BLOCKED_OLD = new Set(["bh0jED38fHw", "GKOof2FxZ00", "jfKfPfyJRdk"]);
  let ytTamilCache = null;
  let ytShortsCache = null;
  let ytSaved = loadJSON("srr_yt_saved", []).filter((v) => v && !YT_BLOCKED_OLD.has(v.id));
  let ytCustom = loadJSON("srr_yt_videos", []).filter((v) => v && !YT_BLOCKED_OLD.has(v.id));
  let ytCurrentVid = null;
  let ytTab = "home";
  let ytMode = "home"; // "home" | "shorts"
  let ytShortIdx = 0;
  let ytSearchResults = null;

  function ytEmbedUrl(id, isShort) {
    const base = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
    const params = "autoplay=1&rel=0&playsinline=1&modestbranding=1&iv_load_policy=3";
    return isShort
      ? `${base}?${params}&loop=1&playlist=${encodeURIComponent(id)}`
      : `${base}?${params}`;
  }
  function getShortsList() {
    const list = (ytShortsCache && ytShortsCache.length) ? ytShortsCache : [];
    const customShorts = ytCustom.filter((v) => v && v.isShort);
    const merged = [...customShorts, ...list];
    return merged.filter((v, i, arr) => arr.findIndex((o) => o.id === v.id) === i);
  }
  function stopShorts() {
    const sf = $("yt-shorts-iframe");
    if (sf) sf.src = "";
  }
  function updateShortLikeBtn() {
    const b = $("yt-short-like");
    const list = getShortsList();
    const cur = list[ytShortIdx % Math.max(1, list.length)];
    if (!b || !cur) return;
    const isLiked = ytSaved.some((v) => v.id === cur.id);
    b.innerHTML = isLiked ? "&#9829;" : "&#9825;";
    b.classList.toggle("liked", isLiked);
  }
  async function ensureTamilHome() {
    if (ytTamilCache && ytTamilCache.length) return;
    setYtStatus("Loading Tamil YouTube...");
    const live = await fetchLiveYouTube("tamil trending songs 2025");
    if (live && live.length) {
      ytTamilCache = live.filter((v) => !v.durSec || v.durSec > 65);
      setYtStatus("");
      if (ytMode === "home" && !ytSearchResults) renderYouTube();
    } else {
      setYtStatus("");
    }
  }
  async function ensureTamilShorts() {
    if (ytShortsCache && ytShortsCache.length) return true;
    if ($("yt-short-title")) $("yt-short-title").textContent = "Loading Tamil Shorts...";
    if ($("yt-short-ch")) $("yt-short-ch").textContent = "#shorts";
    const live = await fetchLiveYouTube("tamil shorts #shorts");
    if (live && live.length) {
      const onlyShorts = live.filter((v) => v.durSec > 0 && v.durSec <= 65);
      ytShortsCache = onlyShorts.length ? onlyShorts : live;
      return true;
    }
    return false;
  }
  async function loadShort(idx) {
    let list = getShortsList();
    if (!list.length) {
      await ensureTamilShorts();
      list = getShortsList();
    }
    if (!list.length) {
      if ($("yt-short-title")) $("yt-short-title").textContent = "No Shorts loaded — paste a #shorts link via +";
      return;
    }
    ytShortIdx = ((idx % list.length) + list.length) % list.length;
    const cur = list[ytShortIdx];
    const sf = $("yt-shorts-iframe");
    if (sf) {
      sf.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      sf.src = ytEmbedUrl(cur.id, true);
    }
    if ($("yt-short-title")) $("yt-short-title").textContent = cur.title || cur.id;
    if ($("yt-short-ch")) $("yt-short-ch").textContent = cur.ch || "@youtube";
    updateShortLikeBtn();
  }
  function switchYtMode(mode) {
    ytMode = mode === "shorts" ? "shorts" : "home";
    $("yt-home-pane")?.classList.toggle("active", ytMode === "home");
    $("yt-shorts-pane")?.classList.toggle("active", ytMode === "shorts");
    $("yt-nav-home")?.classList.toggle("active", ytMode === "home");
    $("yt-nav-shorts")?.classList.toggle("active", ytMode === "shorts");
    if ($("yt-header-title")) $("yt-header-title").textContent = ytMode === "shorts" ? "Shorts" : "YouTube";
    if (ytMode === "shorts") {
      stopYouTube();
      loadShort(ytShortIdx);
    } else {
      stopShorts();
      renderYouTube();
    }
  }

  function parseYtId(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    return /^[A-Za-z0-9_-]{11}$/.test(s) ? s : "";
  }
  function ytThumbUrl(id) {
    return `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
  }
  function setYtStatus(msg) {
    const el = $("yt-status");
    if (!el) return;
    if (!msg) { el.classList.add("hidden"); el.textContent = ""; }
    else { el.textContent = msg; el.classList.remove("hidden"); }
  }
  function stopYouTube() {
    const box = $("yt-player-box");
    const fr = $("yt-iframe");
    if (box) box.classList.add("hidden");
    if (fr) fr.src = "";
    stopShorts();
    ytCurrentVid = null;
  }
  function updateYtLikeBtn() {
    const b = $("yt-like-btn");
    if (!b || !ytCurrentVid) return;
    const isSaved = ytSaved.some((v) => v.id === ytCurrentVid.id);
    b.innerHTML = isSaved ? "&#9829;" : "&#9825;";
    b.style.color = isSaved ? "#FF453A" : "#FFFFFF";
  }
  function playYouTube(vid) {
    const box = $("yt-player-box");
    const fr = $("yt-iframe");
    const title = $("yt-now-title");
    if (!box || !fr || !vid || !vid.id) return;
    ytCurrentVid = vid;
    if (title) title.textContent = vid.title || vid.id;
    fr.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    fr.src = ytEmbedUrl(vid.id, false);
    box.classList.remove("hidden");
    if (location.protocol === "file:") {
      setYtStatus("YouTube blocks file:// (Error 153). Open on https:// GitHub Pages to play!");
    } else {
      setYtStatus("");
    }
    updateYtLikeBtn();
  }
  function fmtDur(sec) {
    if (!sec || sec <= 0) return "LIVE";
    const m = Math.floor(sec / 60);
    const s = String(Math.floor(sec % 60)).padStart(2, "0");
    return `${m}:${s}`;
  }
  async function fetchLiveYouTube(query) {
    const endpoints = [
      `https://api.piped.private.coffee/search?q=${encodeURIComponent(query)}&filter=videos`,
      `https://pipedapi.kavin.rocks/search?q=${encodeURIComponent(query)}&filter=videos`,
    ];
    for (const url of endpoints) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 4500);
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) continue;
        const data = await res.json();
        const items = (data.items || [])
          .filter((x) => x.url && x.url.includes("v="))
          .slice(0, 12)
          .map((x) => {
            const id = parseYtId(x.url);
            return id ? {
              id,
              title: x.title || id,
              ch: x.uploaderName || "YouTube",
              durSec: Number(x.duration || 0),
              dur: fmtDur(x.duration),
              views: x.views > 0 ? `${Number(x.views).toLocaleString()} views` : "",
            } : null;
          })
          .filter(Boolean);
        if (items.length) return items;
      } catch (_) {}
    }
    return null;
  }
  async function runYouTubeSearch(query) {
    const raw = String(query || "").trim();
    if (!raw) { ytSearchResults = null; setYtStatus(""); renderYouTube(); return; }
    // Direct URL or 11-char ID pasted -> play immediately!
    const directId = parseYtId(raw);
    if (directId) {
      const vid = { id: directId, title: `YouTube Video (${directId})`, ch: "Direct Play", dur: "YT", views: "" };
      if (!ytCustom.some((x) => x.id === directId)) {
        ytCustom.unshift(vid);
        saveJSON("srr_yt_videos", ytCustom);
      }
      playYouTube(vid);
      setYtStatus("");
      return;
    }
    setYtStatus(`Searching YouTube for "${raw}"...`);
    const live = await fetchLiveYouTube(raw);
    if (live && live.length) {
      ytSearchResults = live;
      setYtStatus("");
    } else {
      ytSearchResults = [...ytCustom, ...YT_DEFAULT_HOME, ...YT_DEFAULT_TAMIL].filter(
        (v, i, arr) =>
          arr.findIndex((o) => o.id === v.id) === i &&
          (v.title.toLowerCase().includes(raw.toLowerCase()) || v.ch.toLowerCase().includes(raw.toLowerCase()))
      );
      setYtStatus("Live search unavailable here — paste any YouTube URL/ID to play directly!");
    }
    renderYouTube();
  }
  function renderYouTube() {
    const list = $("yt-list");
    if (!list) return;
    let items = [];
    if (ytSearchResults) items = ytSearchResults;
    else if (ytTab === "saved") items = ytSaved;
    else if (ytTab === "tamil") items = (ytTamilCache && ytTamilCache.length) ? [...ytCustom.filter((v) => !v.isShort), ...ytTamilCache] : [...ytCustom.filter((v) => !v.isShort), ...YT_DEFAULT_TAMIL];
    else if (ytTab === "gaming") items = [...ytCustom.filter((v) => !v.isShort), ...YT_DEFAULT_HOME];
    else {
      if (!ytTamilCache) ensureTamilHome();
      const base = (ytTamilCache && ytTamilCache.length) ? ytTamilCache : YT_DEFAULT_HOME;
      items = [...ytCustom.filter((v) => !v.isShort), ...base];
    }

    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = `<div class="yt-status">No videos yet. Search or tap + to paste any YouTube link!</div>`;
      return;
    }
    items.forEach((v) => {
      const card = document.createElement("div");
      card.className = "yt-card";
      card.innerHTML = `
        <div class="yt-thumb">
          <img src="${ytThumbUrl(v.id)}" alt="" loading="lazy" />
          <div class="yt-play-badge">&#9654;</div>
          ${v.dur ? `<span class="yt-dur">${esc(v.dur)}</span>` : ""}
        </div>
        <div class="yt-meta">
          <div class="yt-title">${esc(v.title)}</div>
          <div class="yt-sub">${esc(v.ch || "YouTube")}${v.views ? " · " + esc(v.views) : ""}</div>
        </div>`;
      card.addEventListener("click", () => playYouTube(v));
      list.appendChild(card);
    });
  }

  // ---------- INSTAGRAM (ACCOUNT, SEARCH, FOLLOW, STORIES, POSTS, COMMENTS) ----------
  let igAccount = loadJSON("srr_ig_account", null); // { name, user, bio }
  let igUsers = loadJSON("srr_ig_users", [
    { name: "Senthamizh RP", user: "senthamizh_rp", bio: "Official Server Account", followers: 420, following: false },
    { name: "Chennai Police", user: "lspd_chennai", bio: "Serve & Protect", followers: 195, following: false },
    { name: "Arjun Bhai", user: "arjun_rx", bio: "Street Racer | Chennai", followers: 88, following: false },
    { name: "Karthik DJ", user: "dj_karthik", bio: "Marina Night Beats", followers: 132, following: false },
  ]);
  let igStories = loadJSON("srr_ig_stories", [
    { user: "senthamizh_rp", text: "New iOS 27 live on Senthamizh RE-RISE!", bg: "linear-gradient(160deg,#833AB4,#FD1D1D,#FCAF45)" },
    { user: "lspd_chennai", text: "Night patrol active near Central Bank.", bg: "linear-gradient(160deg,#0284c7,#1e1b4b)" },
  ]);
  let igPane = "home";
  let igDms = loadJSON("srr_ig_dms", {
    senthamizh_rp: [{ from: "senthamizh_rp", text: "Welcome to Senthamizh RE-RISE! DM anytime.", time: "10:00" }],
  });
  let igChatTarget = null;
  const IG_BGS = [
    "linear-gradient(135deg,#f58529,#dd2a7b)",
    "linear-gradient(135deg,#0284c7,#0f172a)",
    "linear-gradient(135deg,#7c3aed,#ec4899)",
    "linear-gradient(135deg,#10b981,#064e3b)",
  ];

  function igSetPane(name) {
    igPane = name;
    const loggedIn = Boolean(igAccount && igAccount.user);
    $("ig-bottom-nav")?.classList.toggle("hidden", !loggedIn);
    if ($("ig-hdr-user")) $("ig-hdr-user").textContent = loggedIn ? "@" + igAccount.user : "";

    ["auth", "home", "search", "create", "profile", "dm", "chat"].forEach((p) => {
      $(`ig-${p}-pane`)?.classList.toggle("active", loggedIn ? p === name : p === "auth");
    });
    document.querySelectorAll("[data-ig-nav]").forEach((b) => {
      b.classList.toggle("active", b.dataset.igNav === name);
    });
    if (!loggedIn) {
      if ($("ig-reg-name") && !$("ig-reg-name").value) $("ig-reg-name").value = phoneState.playerName || "";
      return;
    }
    if (name === "home") { renderIgStories(); renderIgFeed(); }
    if (name === "search") renderIgSearch();
    if (name === "profile") renderIgProfile();
    if (name === "dm") renderIgDmInbox();
    if (name === "chat") renderIgChat();
  }

  function openIgChat(username) {
    igChatTarget = username;
    if (!igDms[username]) igDms[username] = [];
    igSetPane("chat");
  }

  function renderIgDmInbox() {
    const list = $("ig-dm-list");
    if (!list) return;
    list.innerHTML = "";
    igUsers.filter((u) => !igAccount || u.user !== igAccount.user).forEach((u) => {
      const msgs = igDms[u.user] || [];
      const last = msgs.length ? msgs[msgs.length - 1].text : "Tap to start chat";
      const row = document.createElement("div");
      row.className = "ig-user-row";
      row.style.cursor = "pointer";
      row.innerHTML = `
        <div class="soc-avatar" style="background:linear-gradient(135deg,#f58529,#dd2a7b);width:32px;height:32px;">${esc(u.user[0].toUpperCase())}</div>
        <div style="flex:1;min-width:0;">
          <div class="soc-user">@${esc(u.user)}</div>
          <div class="soc-sub">${esc(last)}</div>
        </div>
        <span style="font-size:12px;color:#71717A;">&rsaquo;</span>`;
      row.addEventListener("click", () => openIgChat(u.user));
      list.appendChild(row);
    });
  }

  function renderIgChat() {
    if (!igChatTarget) return igSetPane("dm");
    if ($("ig-chat-user")) $("ig-chat-user").textContent = "@" + igChatTarget;
    const box = $("ig-chat-msgs");
    if (!box) return;
    const msgs = igDms[igChatTarget] || [];
    box.innerHTML = "";
    if (!msgs.length) {
      box.innerHTML = `<div class="yt-status">Say hi to @${esc(igChatTarget)}!</div>`;
      return;
    }
    msgs.forEach((m) => {
      const me = igAccount && m.from === igAccount.user;
      const el = document.createElement("div");
      el.className = `ig-msg ${me ? "me" : "them"}`;
      el.innerHTML = `${esc(m.text)}<div class="ig-msg-time">${esc(m.time || "")}</div>`;
      box.appendChild(el);
    });
    box.scrollTop = box.scrollHeight;
  }

  function renderIgStories() {
    const row = $("ig-stories-row");
    if (!row) return;
    row.innerHTML = "";
    // Your story + button
    const addBtn = document.createElement("button");
    addBtn.className = "ig-story-item";
    addBtn.innerHTML = `<div class="ig-story-ring add"><div class="ig-story-in">+</div></div><span class="ig-story-name">Your story</span>`;
    addBtn.addEventListener("click", () => {
      igSetPane("create");
      $("ig-cr-tab-story")?.click();
    });
    row.appendChild(addBtn);

    igStories.forEach((s) => {
      const btn = document.createElement("button");
      btn.className = "ig-story-item";
      btn.innerHTML = `<div class="ig-story-ring"><div class="ig-story-in">${esc((s.user || "U")[0].toUpperCase())}</div></div><span class="ig-story-name">${esc(s.user)}</span>`;
      btn.addEventListener("click", () => {
        const vw = $("ig-story-viewer");
        if (!vw) return;
        vw.style.background = s.bg || "linear-gradient(160deg,#833AB4,#FD1D1D,#FCAF45)";
        if ($("ig-sv-user")) $("ig-sv-user").textContent = "@" + s.user;
        if ($("ig-sv-text")) $("ig-sv-text").textContent = s.text;
        vw.classList.remove("hidden");
      });
      row.appendChild(btn);
    });
  }

  function renderIgFeed() {
    const feed = $("ig-feed");
    if (!feed) return;
    feed.innerHTML = "";
    igPosts.forEach((p, idx) => {
      const cmts = Array.isArray(p.comments) ? p.comments : [];
      const card = document.createElement("div");
      card.className = "soc-card";
      card.style.background = "#121212";
      const media = p.img
        ? `<img src="${esc(p.img)}" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:10px;margin-bottom:6px;" />`
        : `<div class="ig-photo" style="background:${p.bg || IG_BGS[idx % IG_BGS.length]};">${esc(p.loc || "Senthamizh")}</div>`;
      card.innerHTML = `
        <div class="soc-head">
          <div class="soc-avatar" style="background:linear-gradient(135deg,#f58529,#dd2a7b);">${esc((p.user || "U")[0].toUpperCase())}</div>
          <div style="flex:1;min-width:0;"><div class="soc-user">${esc(p.user)}</div><div class="soc-sub">${esc(p.loc || "Chennai")}</div></div>
        </div>
        ${media}
        <div class="soc-actions" style="margin-bottom:5px;">
          <button class="soc-act ${p.liked ? "liked" : ""}" data-a="like">${p.liked ? "&#9829;" : "&#9825;"} ${p.likes}</button>
          <span style="font-size:9px;color:#A1A1AA;">${cmts.length} comments</span>
        </div>
        <div class="soc-text"><b>${esc(p.user)}</b> ${esc(p.cap)}</div>
        <div class="ig-cmts">${cmts.slice(-2).map((c) => `<div class="ig-cmt-row"><b>${esc(c.u)}</b> ${esc(c.t)}</div>`).join("")}</div>
        <div class="ig-cmt-form">
          <input class="ig-cmt-inp" type="text" placeholder="Add a comment..." />
          <button class="soc-act" data-a="cmt">Post</button>
        </div>`;
      card.querySelector("[data-a='like']").addEventListener("click", () => {
        igPosts[idx].liked = !igPosts[idx].liked;
        igPosts[idx].likes += igPosts[idx].liked ? 1 : -1;
        saveJSON("srr_ig_posts", igPosts);
        emit("ig:like", JSON.stringify({ idx, liked: igPosts[idx].liked }));
        renderIgFeed();
      });
      card.querySelector("[data-a='cmt']").addEventListener("click", () => {
        const inp = card.querySelector(".ig-cmt-inp");
        const txt = (inp?.value || "").trim();
        if (!txt || !igAccount) return;
        if (!Array.isArray(igPosts[idx].comments)) igPosts[idx].comments = [];
        igPosts[idx].comments.push({ u: igAccount.user, t: txt });
        saveJSON("srr_ig_posts", igPosts);
        emit("ig:comment", JSON.stringify({ idx, user: igAccount.user, text: txt }));
        renderIgFeed();
      });
      feed.appendChild(card);
    });
  }

  function renderIgSearch() {
    const list = $("ig-search-list");
    if (!list) return;
    const q = ($("ig-search-inp")?.value || "").trim().toLowerCase();
    list.innerHTML = "";
    const filtered = igUsers.filter((u) =>
      (!igAccount || u.user !== igAccount.user) &&
      (!q || u.user.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))
    );
    if (!filtered.length) {
      list.innerHTML = `<div class="yt-status">No users found for "${esc(q)}"</div>`;
      return;
    }
    filtered.forEach((u) => {
      const realIdx = igUsers.findIndex((x) => x.user === u.user);
      const row = document.createElement("div");
      row.className = "ig-user-row";
      row.innerHTML = `
        <div class="soc-avatar" style="background:linear-gradient(135deg,#f58529,#dd2a7b);width:32px;height:32px;">${esc(u.user[0].toUpperCase())}</div>
        <div style="flex:1;min-width:0;">
          <div class="soc-user">@${esc(u.user)}</div>
          <div class="soc-sub">${esc(u.name)} · ${u.followers} followers</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-end;">
          <button class="ig-follow-btn ${u.following ? "on" : ""}" data-a="follow">${u.following ? "Following" : "Follow"}</button>
          <button class="ig-follow-btn on" style="padding:3px 9px;font-size:8.5px;" data-a="dm">Message</button>
        </div>`;
      row.querySelector("[data-a='follow']").addEventListener("click", () => {
        if (realIdx < 0) return;
        igUsers[realIdx].following = !igUsers[realIdx].following;
        igUsers[realIdx].followers += igUsers[realIdx].following ? 1 : -1;
        saveJSON("srr_ig_users", igUsers);
        emit("ig:follow", JSON.stringify({ target: u.user, follow: igUsers[realIdx].following }));
        renderIgSearch();
      });
      row.querySelector("[data-a='dm']").addEventListener("click", () => openIgChat(u.user));
      list.appendChild(row);
    });
  }

  function renderIgProfile() {
    if (!igAccount) return;
    const myPosts = igPosts.filter((p) => p.user === igAccount.user);
    const followingCount = igUsers.filter((u) => u.following).length;
    if ($("ig-prof-av")) $("ig-prof-av").textContent = igAccount.user[0].toUpperCase();
    if ($("ig-prof-name")) $("ig-prof-name").textContent = `${igAccount.name} (@${igAccount.user})`;
    if ($("ig-prof-bio")) $("ig-prof-bio").textContent = igAccount.bio || "Senthamizh RE-RISE Citizen";
    if ($("ig-st-posts")) $("ig-st-posts").textContent = String(myPosts.length);
    if ($("ig-st-followers")) $("ig-st-followers").textContent = String(igAccount.followers || 0);
    if ($("ig-st-following")) $("ig-st-following").textContent = String(followingCount);
    const grid = $("ig-prof-grid");
    if (!grid) return;
    grid.innerHTML = "";
    if (!myPosts.length) {
      grid.innerHTML = `<div class="yt-status" style="grid-column:span 3;">No posts yet. Tap + to share!</div>`;
      return;
    }
    myPosts.forEach((p, i) => {
      const tile = document.createElement("div");
      tile.className = "ig-prof-tile";
      tile.style.background = p.img ? `center/cover url('${p.img}')` : (p.bg || IG_BGS[i % IG_BGS.length]);
      tile.textContent = p.img ? "" : (p.cap || "").slice(0, 22);
      grid.appendChild(tile);
    });
  }

  function renderInsta() {
    igSetPane(igAccount && igAccount.user ? igPane : "auth");
  }

  // ---------- X (TWITTER) ----------
  function renderX() {
    const feed = $("x-feed");
    if (!feed) return;
    feed.innerHTML = "";
    xPosts.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "soc-card";
      card.innerHTML = `
        <div class="soc-head">
          <div class="soc-avatar" style="background:#1D9BF0;">${esc((p.user || "X")[0].toUpperCase())}</div>
          <div><div class="soc-user">${esc(p.user)}</div><div class="soc-sub">${esc(p.handle)}</div></div>
        </div>
        <div class="soc-text">${esc(p.text)}</div>
        <div class="soc-actions">
          <button class="soc-act ${p.liked ? "liked" : ""}" data-a="like">${p.liked ? "&#9829;" : "&#9825;"} ${p.likes}</button>
          <button class="soc-act" data-a="rt">&#8635; ${p.rt}</button>
        </div>`;
      card.querySelector("[data-a='like']").addEventListener("click", () => {
        xPosts[idx].liked = !xPosts[idx].liked;
        xPosts[idx].likes += xPosts[idx].liked ? 1 : -1;
        saveJSON("srr_x_posts", xPosts);
        renderX();
      });
      card.querySelector("[data-a='rt']").addEventListener("click", () => {
        xPosts[idx].rt += 1;
        saveJSON("srr_x_posts", xPosts);
        renderX();
      });
      feed.appendChild(card);
    });
  }

  // ---------- FACEBOOK ----------
  function renderFB() {
    const feed = $("fb-feed");
    if (!feed) return;
    feed.innerHTML = "";
    fbPosts.forEach((p, idx) => {
      const card = document.createElement("div");
      card.className = "soc-card";
      card.innerHTML = `
        <div class="soc-head">
          <div class="soc-avatar" style="background:#1877F2;">${esc((p.user || "F")[0].toUpperCase())}</div>
          <div><div class="soc-user">${esc(p.user)}</div><div class="soc-sub">${esc(p.time || "Just now")}</div></div>
        </div>
        <div class="soc-text">${esc(p.text)}</div>
        <div class="soc-actions">
          <button class="soc-act ${p.liked ? "liked" : ""}">${p.liked ? "Liked" : "Like"} · ${p.likes}</button>
        </div>`;
      card.querySelector(".soc-act").addEventListener("click", () => {
        fbPosts[idx].liked = !fbPosts[idx].liked;
        fbPosts[idx].likes += fbPosts[idx].liked ? 1 : -1;
        saveJSON("srr_fb_posts", fbPosts);
        renderFB();
      });
      feed.appendChild(card);
    });
  }

  // ---------- NOTES ----------
  function renderNotes() {
    const list = $("notes-list");
    if (!list) return;
    list.innerHTML = "";
    notesList.forEach((n, idx) => {
      const row = document.createElement("div");
      row.className = "note-row";
      row.innerHTML = `<span style="flex:1;word-break:break-word;">${esc(n)}</span><button class="as-del">Delete</button>`;
      row.querySelector(".as-del").addEventListener("click", () => {
        notesList.splice(idx, 1);
        saveJSON("srr_notes", notesList);
        updateNotesWidget();
        renderNotes();
      });
      list.appendChild(row);
    });
    updateNotesWidget();
  }

  // ---------- MUSIC ----------
  const TRACKS = [
    { title: "Senthamizh FM", artist: "Tamil City Vibes" },
    { title: "Marina Sunset", artist: "Chennai Lo-Fi" },
    { title: "Midnight Highway", artist: "SRR Beats" },
  ];
  let muIdx = 0;
  let muPlaying = false;
  function renderMusic() {
    const t = TRACKS[muIdx];
    if ($("mu-title")) $("mu-title").textContent = t.title;
    if ($("mu-artist")) $("mu-artist").textContent = t.artist;
    if ($("mu-play")) $("mu-play").textContent = muPlaying ? "Pause" : "Play";
    const list = $("mu-tracks");
    if (!list) return;
    list.innerHTML = "";
    TRACKS.forEach((tr, i) => {
      const b = document.createElement("button");
      b.className = "ios-list-btn";
      b.style.borderColor = i === muIdx ? "#FB7185" : "";
      b.innerHTML = `<span>${esc(tr.title)}</span><span style="color:#94A3B8;font-size:10px;">${i === muIdx && muPlaying ? "Playing" : esc(tr.artist)}</span>`;
      b.addEventListener("click", () => { muIdx = i; muPlaying = true; renderMusic(); });
      list.appendChild(b);
    });
  }

  // ---------- CRYPTO ----------
  let cryptoPrices = [
    { sym: "SRR", name: "Senthamizh Coin", price: 142.5, chg: +4.2 },
    { sym: "BTC", name: "Bitcoin", price: 89420, chg: +1.8 },
    { sym: "ETH", name: "Ethereum", price: 3420, chg: -0.7 },
  ];
  function renderCrypto() {
    const list = $("crypto-list");
    if (!list) return;
    list.innerHTML = "";
    cryptoPrices.forEach((c) => {
      const row = document.createElement("div");
      row.className = "soc-card";
      row.style.display = "flex";
      row.style.justifyContent = "space-between";
      row.style.alignItems = "center";
      row.innerHTML = `
        <div><div class="soc-user">${c.sym}</div><div class="soc-sub">${c.name}</div></div>
        <div style="text-align:right;">
          <div class="soc-user">${fmt(c.price)}</div>
          <div style="font-size:9px;font-weight:700;color:${c.chg >= 0 ? "#4ADE80" : "#F87171"};">${c.chg >= 0 ? "+" : ""}${c.chg.toFixed(2)}%</div>
        </div>`;
      list.appendChild(row);
    });
  }

  // ---------- CALCULATOR ----------
  let calcExpr = "0";
  function handleCalc(k) {
    if (k === "C") calcExpr = "0";
    else if (k === "del") calcExpr = calcExpr.length > 1 ? calcExpr.slice(0, -1) : "0";
    else if (k === "=") {
      try {
        if (/^[0-9+\-*/.%() ]+$/.test(calcExpr)) {
          const v = Function("return (" + calcExpr + ")")();
          calcExpr = String(Number.isFinite(v) ? +v.toFixed(6) : "0");
        }
      } catch (_) { calcExpr = "0"; }
    } else {
      calcExpr = calcExpr === "0" && k !== "." ? k : calcExpr + k;
    }
    if ($("calc-disp")) $("calc-disp").textContent = calcExpr;
  }

  // ---------- OPEN / CLOSE ----------
  function openPhone(data = {}) {
    if (data.number !== undefined) phoneState.number = data.number;
    if (data.cash !== undefined) phoneState.cash = data.cash;
    if (data.bank !== undefined) phoneState.bank = data.bank;
    if (data.playerid !== undefined) phoneState.playerid = data.playerid;
    if (data.playerName) phoneState.playerName = data.playerName;
    if (data.time) phoneState.time = data.time;
    phoneState.open = true;
    renderHomeGrid();
    updatePhoneUI();
    showView("ios-view-home");
    $("iphone-wrap").classList.remove("hidden");
  }

  function closePhone(notifyServer = true) {
    stopYouTube();
    phoneState.open = false;
    $("iphone-wrap").classList.add("hidden");
    if (notifyServer) emit("phone:close", "1");
  }

  function bindPhoneUI() {
    try {
      const saved = localStorage.getItem("srr_ios_wp");
      if (saved) setWallpaper(saved);
    } catch (_) {}

    renderHomeGrid();

    document.querySelectorAll("[data-ios-open]").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.iosOpen));
    });
    document.querySelectorAll(".ios-back").forEach((btn) => {
      btn.addEventListener("click", () => showView("ios-view-home"));
    });

    $("ios-home-bar")?.addEventListener("click", () => {
      if ($("ios-view-home").classList.contains("active")) closePhone(true);
      else showView("ios-view-home");
    });

    // Phone dialer
    document.querySelectorAll(".ios-key").forEach((k) => {
      k.addEventListener("click", () => {
        const inp = $("ios-dial-input");
        if (!inp) return;
        if (k.dataset.key === "del") inp.value = inp.value.slice(0, -1);
        else if (inp.value.length < 10) inp.value += k.dataset.key;
      });
    });
    $("ios-btn-call")?.addEventListener("click", () => {
      const num = ($("ios-dial-input")?.value || "").trim();
      if (num) emit("phone:call", num);
    });
    $("ios-btn-hangup")?.addEventListener("click", () => emit("phone:hangup", "1"));
    $("ios-btn-answer")?.addEventListener("click", () => emit("phone:answer", "1"));

    // SMS
    $("ios-btn-sms")?.addEventListener("click", () => {
      const num = ($("ios-sms-to")?.value || "").trim();
      const msg = ($("ios-sms-msg")?.value || "").trim();
      if (!num || !msg) return;
      emit("phone:sms", `${num} ${msg}`);
      $("ios-sms-msg").value = "";
    });

    // GPS
    document.querySelectorAll("[data-gps]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emit("phone:gps", btn.dataset.gps);
        closePhone(true);
      });
    });

    // Wallpaper switcher
    document.querySelectorAll("[data-wp]").forEach((btn) => {
      btn.addEventListener("click", () => setWallpaper(btn.dataset.wp));
    });

    // App Store search
    $("as-search")?.addEventListener("input", renderAppStore);

    // YouTube
    $("yt-nav-home")?.addEventListener("click", () => switchYtMode("home"));
    $("yt-nav-shorts")?.addEventListener("click", () => switchYtMode("shorts"));
    $("yt-short-prev")?.addEventListener("click", () => loadShort(ytShortIdx - 1));
    $("yt-short-next")?.addEventListener("click", () => loadShort(ytShortIdx + 1));
    $("yt-short-like")?.addEventListener("click", () => {
      const list = getShortsList();
      const cur = list[ytShortIdx % Math.max(1, list.length)];
      if (!cur) return;
      const idx = ytSaved.findIndex((v) => v.id === cur.id);
      if (idx >= 0) ytSaved.splice(idx, 1);
      else ytSaved.unshift(cur);
      saveJSON("srr_yt_saved", ytSaved);
      updateShortLikeBtn();
    });
    $("yt-search-btn")?.addEventListener("click", () => runYouTubeSearch($("yt-search")?.value || ""));
    $("yt-search")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); runYouTubeSearch($("yt-search")?.value || ""); }
    });
    document.querySelectorAll("[data-yt-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-yt-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        ytTab = btn.dataset.ytTab;
        ytSearchResults = null;
        setYtStatus("");
        if (ytTab === "tamil") runYouTubeSearch("tamil songs anirudh");
        else renderYouTube();
      });
    });
    $("yt-add-toggle")?.addEventListener("click", () => $("yt-add-box")?.classList.toggle("hidden"));
    $("yt-close-player")?.addEventListener("click", stopYouTube);
    $("yt-like-btn")?.addEventListener("click", () => {
      if (!ytCurrentVid) return;
      const idx = ytSaved.findIndex((v) => v.id === ytCurrentVid.id);
      if (idx >= 0) ytSaved.splice(idx, 1);
      else ytSaved.unshift(ytCurrentVid);
      saveJSON("srr_yt_saved", ytSaved);
      updateYtLikeBtn();
      if (ytTab === "saved") renderYouTube();
    });
    $("yt-ext-btn")?.addEventListener("click", () => {
      if (!ytCurrentVid) return;
      window.open(`https://www.youtube.com/watch?v=${encodeURIComponent(ytCurrentVid.id)}`, "_blank");
    });
    $("yt-new-btn")?.addEventListener("click", () => {
      const rawUrl = ($("yt-new-url")?.value || "").trim();
      const id = parseYtId(rawUrl);
      if (!id) return;
      const isShort = /\/shorts\//i.test(rawUrl);
      const title = ($("yt-new-title")?.value || "").trim() || (isShort ? `YouTube Short (${id})` : `YouTube Video (${id})`);
      const vid = { id, title, ch: phoneState.playerName, dur: isShort ? "SHORT" : "YT", views: "Saved", isShort };
      ytCustom.unshift(vid);
      saveJSON("srr_yt_videos", ytCustom);
      $("yt-new-title").value = "";
      $("yt-new-url").value = "";
      $("yt-add-box")?.classList.add("hidden");
      if (isShort) {
        switchYtMode("shorts");
        loadShort(0);
      } else {
        renderYouTube();
        playYouTube(vid);
      }
    });

    // Instagram (Account Create, Search, Follow, Stories, Posts, Profile)
    $("ig-reg-btn")?.addEventListener("click", () => {
      const name = ($("ig-reg-name")?.value || "").trim();
      const rawUser = ($("ig-reg-user")?.value || "").trim().toLowerCase().replace(/[^a-z0-9_.]/g, "");
      const bio = ($("ig-reg-bio")?.value || "").trim();
      if (!name || rawUser.length < 3) {
        if ($("ig-reg-err")) $("ig-reg-err").textContent = "Enter name & username (min 3 chars).";
        return;
      }
      if ($("ig-reg-err")) $("ig-reg-err").textContent = "";
      igAccount = { name, user: rawUser, bio, followers: 0 };
      saveJSON("srr_ig_account", igAccount);
      emit("ig:register", JSON.stringify(igAccount));
      igSetPane("home");
    });
    $("ig-logout-btn")?.addEventListener("click", () => {
      igAccount = null;
      saveJSON("srr_ig_account", null);
      igSetPane("auth");
    });
    document.querySelectorAll("[data-ig-nav]").forEach((btn) => {
      btn.addEventListener("click", () => igSetPane(btn.dataset.igNav));
    });
    $("ig-search-inp")?.addEventListener("input", renderIgSearch);
    $("ig-cr-tab-post")?.addEventListener("click", () => {
      $("ig-cr-tab-post").classList.add("active");
      $("ig-cr-tab-story").classList.remove("active");
      $("ig-cr-post-box").classList.remove("hidden");
      $("ig-cr-story-box").classList.add("hidden");
    });
    $("ig-cr-tab-story")?.addEventListener("click", () => {
      $("ig-cr-tab-story").classList.add("active");
      $("ig-cr-tab-post").classList.remove("active");
      $("ig-cr-story-box").classList.remove("hidden");
      $("ig-cr-post-box").classList.add("hidden");
    });
    $("ig-new-btn")?.addEventListener("click", () => {
      if (!igAccount) return igSetPane("auth");
      const cap = ($("ig-new-caption")?.value || "").trim();
      const loc = ($("ig-new-loc")?.value || "Chennai").trim();
      const img = ($("ig-new-img")?.value || "").trim();
      if (!cap && !img) return;
      const post = { user: igAccount.user, loc, cap, img, likes: 0, liked: false, comments: [], bg: IG_BGS[igPosts.length % IG_BGS.length] };
      igPosts.unshift(post);
      saveJSON("srr_ig_posts", igPosts);
      emit("ig:post", JSON.stringify(post));
      $("ig-new-caption").value = "";
      $("ig-new-loc").value = "";
      $("ig-new-img").value = "";
      igSetPane("home");
    });
    $("ig-story-btn")?.addEventListener("click", () => {
      if (!igAccount) return igSetPane("auth");
      const text = ($("ig-story-text")?.value || "").trim();
      if (!text) return;
      const st = { user: igAccount.user, text, bg: IG_BGS[igStories.length % IG_BGS.length] };
      igStories.unshift(st);
      saveJSON("srr_ig_stories", igStories);
      emit("ig:story", JSON.stringify(st));
      $("ig-story-text").value = "";
      igSetPane("home");
    });
    $("ig-sv-close")?.addEventListener("click", () => $("ig-story-viewer")?.classList.add("hidden"));
    $("ig-dm-open")?.addEventListener("click", () => {
      if (!igAccount) return igSetPane("auth");
      igSetPane("dm");
    });
    $("ig-chat-back")?.addEventListener("click", () => igSetPane("dm"));
    const sendIgDm = () => {
      const inp = $("ig-chat-inp");
      const text = (inp?.value || "").trim();
      if (!text || !igAccount || !igChatTarget) return;
      const time = new Date().toTimeString().slice(0, 5);
      if (!igDms[igChatTarget]) igDms[igChatTarget] = [];
      igDms[igChatTarget].push({ from: igAccount.user, text, time });
      saveJSON("srr_ig_dms", igDms);
      emit("ig:dm", JSON.stringify({ to: igChatTarget, from: igAccount.user, text, time }));
      inp.value = "";
      renderIgChat();
    };
    $("ig-chat-send")?.addEventListener("click", sendIgDm);
    $("ig-chat-inp")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); sendIgDm(); }
    });

    // X
    $("x-post-btn")?.addEventListener("click", () => {
      const text = ($("x-new-text")?.value || "").trim();
      if (!text) return;
      xPosts.unshift({ user: phoneState.playerName, handle: "@" + phoneState.playerName.toLowerCase().replace(/\s+/g, ""), text, likes: 0, rt: 0, liked: false });
      saveJSON("srr_x_posts", xPosts);
      $("x-new-text").value = "";
      renderX();
    });

    // Facebook
    $("fb-post-btn")?.addEventListener("click", () => {
      const text = ($("fb-new-text")?.value || "").trim();
      if (!text) return;
      fbPosts.unshift({ user: phoneState.playerName, time: "Just now", text, likes: 0, liked: false });
      saveJSON("srr_fb_posts", fbPosts);
      $("fb-new-text").value = "";
      renderFB();
    });

    // Notes
    $("note-add-btn")?.addEventListener("click", () => {
      const t = ($("note-new-input")?.value || "").trim();
      if (!t) return;
      notesList.unshift(t);
      saveJSON("srr_notes", notesList);
      $("note-new-input").value = "";
      renderNotes();
    });

    // Stopwatch
    let swTimer = null, swTenths = 0;
    $("sw-toggle")?.addEventListener("click", () => {
      if (swTimer) {
        clearInterval(swTimer); swTimer = null;
        $("sw-toggle").textContent = "Start";
      } else {
        swTimer = setInterval(() => {
          swTenths += 1;
          const m = String(Math.floor(swTenths / 600)).padStart(2, "0");
          const s = String(Math.floor((swTenths % 600) / 10)).padStart(2, "0");
          const d = swTenths % 10;
          if ($("sw-display")) $("sw-display").textContent = `${m}:${s}.${d}`;
        }, 100);
        $("sw-toggle").textContent = "Stop";
      }
    });
    $("sw-reset")?.addEventListener("click", () => {
      clearInterval(swTimer); swTimer = null; swTenths = 0;
      if ($("sw-display")) $("sw-display").textContent = "00:00.0";
      if ($("sw-toggle")) $("sw-toggle").textContent = "Start";
    });

    // Calculator
    document.querySelectorAll("[data-calc]").forEach((b) => {
      b.addEventListener("click", () => handleCalc(b.dataset.calc));
    });

    // Music
    $("mu-play")?.addEventListener("click", () => { muPlaying = !muPlaying; renderMusic(); });
    $("mu-prev")?.addEventListener("click", () => { muIdx = (muIdx - 1 + TRACKS.length) % TRACKS.length; renderMusic(); });
    $("mu-next")?.addEventListener("click", () => { muIdx = (muIdx + 1) % TRACKS.length; renderMusic(); });

    // Live crypto ticker only when Crypto view is open
    setInterval(() => {
      if (!phoneState.open || !$("ios-view-crypto")?.classList.contains("active")) return;
      cryptoPrices = cryptoPrices.map((c) => {
        const delta = (Math.random() - 0.48) * 1.4;
        return { ...c, price: Math.max(1, c.price * (1 + delta / 100)), chg: c.chg + delta * 0.25 };
      });
      renderCrypto();
    }, 2500);

    // F2 toggles phone (avoids built-in SA-MP F1 Help dialog), ESC closes phone
    document.addEventListener("keydown", (e) => {
      if (e.key === "F2") {
        e.preventDefault();
        if (phoneState.open) closePhone(true);
        else emit("phone:toggle", "1");
        return;
      }
      if (e.key === "Escape" && phoneState.open) {
        e.preventDefault();
        closePhone(true);
      }
    });
  }

  // Register CEF listeners
  if (typeof window.cef !== "undefined" && typeof window.cef.on === "function") {
    window.cef.on("phone:show", (payload) => {
      let data = payload;
      if (typeof data === "string") { try { data = JSON.parse(data); } catch (_) { data = {}; } }
      openPhone(data || {});
    });
    window.cef.on("phone:hide", () => closePhone(false));
  }

  window.SRRPhone = { open: openPhone, close: closePhone };

  const prevOnSAMP = window.onSAMP;
  window.onSAMP = function (event, data) {
    if (event === "phone:show") return openPhone(data || {});
    if (event === "phone:hide") return closePhone(false);
    if (typeof prevOnSAMP === "function") return prevOnSAMP(event, data);
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindPhoneUI();
    const isInGame =
      typeof window.cef !== "undefined" ||
      typeof window.SAMPBridge !== "undefined" ||
      typeof window.overlayAPI !== "undefined";
    if (!isInGame) {
      setTimeout(() => {
        const bar =
          document.getElementById("preview-bar") ||
          document.querySelector("div[style*='position: fixed'][style*='top: 14px']") ||
          document.querySelector("div[style*='position:fixed'][style*='top:14px']");
        if (!bar) return;
        const b = document.createElement("button");
        b.textContent = "iPhone 18 PM";
        b.style.cssText = "padding:6px 12px;border-radius:8px;border:1px solid rgba(255,107,0,0.5);background:rgba(12,15,20,0.92);color:#F5F7FA;font-size:11px;font-weight:700;cursor:pointer;";
        b.onclick = () => {
          if (phoneState.open) closePhone(false);
          else openPhone({ number: 554422, cash: 1322706, bank: 8134642, playerid: 0, playerName: "Petta Mark", time: "10:00" });
        };
        bar.appendChild(b);
      }, 150);
    }
  });
})();
