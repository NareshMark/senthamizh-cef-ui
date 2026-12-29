/**
 * Senthamizh RE-RISE — iPhone 18 Pro Max (iOS 27) Controller
 * Works on PC samp-cef, Android WebView, and browser preview!
 */
(function () {
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => "$" + Number(n || 0).toLocaleString("en-US");

  const phoneState = {
    open: false,
    number: 0,
    cash: 0,
    bank: 0,
    playerid: 0,
    time: "12:00",
    wp: "wp-titanium",
  };

  function emit(event, raw) {
    if (typeof window.cef !== "undefined" && typeof window.cef.emit === "function") {
      window.cef.emit(event, String(raw));
    }
    if (typeof window.SAMPBridge !== "undefined" && typeof window.SAMPBridge.sendEvent === "function") {
      window.SAMPBridge.sendEvent(event, String(raw));
    }
  }

  function showView(viewId) {
    document.querySelectorAll(".ios-view").forEach((v) => v.classList.remove("active"));
    const el = $(viewId);
    if (el) el.classList.add("active");
  }

  function updatePhoneUI() {
    const t = phoneState.time || new Date().toTimeString().slice(0, 5);
    if ($("ios-clock")) $("ios-clock").textContent = t;
    if ($("ios-widget-time")) $("ios-widget-time").textContent = t;
    if ($("ios-my-number")) $("ios-my-number").textContent = phoneState.number ? String(phoneState.number) : "Not Assigned";
    if ($("ios-bank-bal")) $("ios-bank-bal").textContent = fmt(phoneState.bank);
    if ($("ios-cash-bal")) $("ios-cash-bal").textContent = fmt(phoneState.cash);
    if ($("ios-set-id")) $("ios-set-id").textContent = "#" + (phoneState.playerid ?? 0);
  }

  function setWallpaper(wpClass) {
    const scr = $("iphone-screen");
    if (!scr) return;
    scr.classList.remove("wp-titanium", "wp-ocean", "wp-orange", "wp-midnight");
    scr.classList.add(wpClass);
    phoneState.wp = wpClass;
    try { localStorage.setItem("srr_ios_wp", wpClass); } catch (_) {}
  }

  function openPhone(data = {}) {
    if (data.number !== undefined) phoneState.number = data.number;
    if (data.cash !== undefined) phoneState.cash = data.cash;
    if (data.bank !== undefined) phoneState.bank = data.bank;
    if (data.playerid !== undefined) phoneState.playerid = data.playerid;
    if (data.time) phoneState.time = data.time;
    phoneState.open = true;
    updatePhoneUI();
    showView("ios-view-home");
    $("iphone-wrap").classList.remove("hidden");
  }

  function closePhone(notifyServer = true) {
    phoneState.open = false;
    $("iphone-wrap").classList.add("hidden");
    if (notifyServer) emit("phone:close", "1");
  }

  function bindPhoneUI() {
    try {
      const saved = localStorage.getItem("srr_ios_wp");
      if (saved) setWallpaper(saved);
    } catch (_) {}

    document.querySelectorAll("[data-ios-open]").forEach((btn) => {
      btn.addEventListener("click", () => showView(btn.dataset.iosOpen));
    });
    document.querySelectorAll(".ios-back").forEach((btn) => {
      btn.addEventListener("click", () => showView("ios-view-home"));
    });

    const homeBar = $("ios-home-bar");
    if (homeBar) {
      homeBar.addEventListener("click", () => {
        if ($("ios-view-home").classList.contains("active")) closePhone(true);
        else showView("ios-view-home");
      });
    }

    // Dialer keypad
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
      if (!num) return;
      emit("phone:call", num);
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

    // GPS Waypoints
    document.querySelectorAll("[data-gps]").forEach((btn) => {
      btn.addEventListener("click", () => {
        emit("phone:gps", btn.dataset.gps);
        closePhone(true);
      });
    });

    // Camera quick hide
    $("ios-btn-camera")?.addEventListener("click", () => closePhone(true));

    // Wallpaper switcher
    document.querySelectorAll("[data-wp]").forEach((btn) => {
      btn.addEventListener("click", () => setWallpaper(btn.dataset.wp));
    });

    // F1 toggles phone, ESC closes phone
    document.addEventListener("keydown", (e) => {
      if (e.key === "F1") {
        e.preventDefault();
        if (phoneState.open) {
          closePhone(true);
        } else {
          emit("phone:toggle", "1");
        }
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

  // Expose helper for Android WebView & browser preview
  window.SRRPhone = { open: openPhone, close: closePhone };

  // Wire into Android window.onSAMP if present
  const prevOnSAMP = window.onSAMP;
  window.onSAMP = function (event, data) {
    if (event === "phone:show") return openPhone(data || {});
    if (event === "phone:hide") return closePhone(false);
    if (typeof prevOnSAMP === "function") return prevOnSAMP(event, data);
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindPhoneUI();
    // Add preview button inside the browser preview bar (never runs in-game)
    const isInGame =
      typeof window.cef !== "undefined" ||
      typeof window.SAMPBridge !== "undefined" ||
      typeof window.overlayAPI !== "undefined";
    if (!isInGame) {
      setTimeout(() => {
        const bar = document.querySelector("div[style*='position:fixed'][style*='top:14px']");
        if (!bar) return;
        const b = document.createElement("button");
        b.textContent = "iPhone 18 PM";
        b.style.cssText = "padding:6px 12px;border-radius:8px;border:1px solid rgba(255,107,0,0.5);background:rgba(12,15,20,0.92);color:#F5F7FA;font-size:11px;font-weight:700;cursor:pointer;";
        b.onclick = () => {
          if (phoneState.open) closePhone(false);
          else openPhone({ number: 554422, cash: 1322706, bank: 8134642, playerid: 0, time: "18:45" });
        };
        bar.appendChild(b);
      }, 150);
    }
  });
})();
