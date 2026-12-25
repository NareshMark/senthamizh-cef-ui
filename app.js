/**
 * Shared In-Game UI Controller for BOTH:
 *  - PC SA-MP CEF (window.cef)
 *  - Android WebView (window.SAMPBridge + window.onSAMP)
 */
const $ = (id) => document.getElementById(id);
const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, Number(v) || 0));
const fmtMoney = (n) => "$" + Number(n || 0).toLocaleString("en-US");

let authMode = "login";

function emitToGame(event, payload = {}) {
  const json = JSON.stringify(payload);
  // PC samp-cef
  if (typeof window.cef !== "undefined" && typeof window.cef.emit === "function") {
    window.cef.emit(event, json);
  }
  // Android WebView bridge
  if (typeof window.SAMPBridge !== "undefined" && typeof window.SAMPBridge.sendEvent === "function") {
    window.SAMPBridge.sendEvent(event, json);
  }
}

function handleEvent(event, data) {
  if (typeof data === "string") {
    try { data = JSON.parse(data); } catch (_) { data = {}; }
  }
  data = data || {};

  switch (event) {
    case "auth:show":
      authMode = data.mode === "register" ? "register" : "login";
      $("auth-title").textContent = authMode === "register" ? "Create Account" : "Welcome Back";
      $("auth-subtitle").textContent =
        authMode === "register"
          ? "Register to start your Senthamizh RE-RISE journey"
          : "Sign in to Senthamizh RE-RISE Roleplay";
      $("auth-submit").textContent = authMode === "register" ? "REGISTER" : "LOGIN";
      $("auth-user").value = data.username || "Player_Name";
      $("auth-pass").value = "";
      $("auth-error").textContent = "";
      $("auth-screen").classList.remove("hidden");
      break;

    case "auth:hide":
      $("auth-screen").classList.add("hidden");
      break;

    case "auth:error":
      $("auth-error").textContent = data.message || "Invalid password.";
      break;

    case "hud:show":
      $("hud").classList.remove("hidden");
      break;

    case "hud:hide":
      $("hud").classList.add("hidden");
      break;

    case "hud:update":
      $("hud-id").textContent = data.playerid ?? 0;
      $("hud-cash").textContent = fmtMoney(data.money);
      $("hud-bank").textContent = fmtMoney(data.bank);

      const hp = clamp(data.health);
      const ap = clamp(data.armour);
      const eat = clamp(data.eat ?? 100);
      const drink = clamp(data.drink ?? 100);

      $("bar-hp").style.width = hp + "%";
      $("val-hp").textContent = Math.round(hp);
      $("bar-ap").style.width = ap + "%";
      $("val-ap").textContent = Math.round(ap);
      $("bar-eat").style.width = eat + "%";
      $("val-eat").textContent = Math.round(eat);
      $("bar-drink").style.width = drink + "%";
      $("val-drink").textContent = Math.round(drink);
      break;

    case "speedo:show":
      $("speedo").classList.remove("hidden");
      break;

    case "speedo:hide":
      $("speedo").classList.add("hidden");
      break;

    case "speedo:update":
      $("spd-value").textContent = String(Math.max(0, Math.round(data.speed || 0))).padStart(3, "0");
      const fuel = clamp(data.fuel ?? 100);
      $("bar-fuel").style.width = fuel + "%";
      $("val-fuel").textContent = Math.round(fuel) + "%";
      $("ind-eng").classList.toggle("on", Boolean(data.engine));
      $("ind-light").classList.toggle("on", Boolean(data.light));
      $("ind-belt").classList.toggle("on", Boolean(data.belt));
      $("ind-lock").classList.toggle("on", Boolean(data.lock));
      break;
  }
}

// Android hook
window.onSAMP = handleEvent;

// PC samp-cef hooks
if (typeof window.cef !== "undefined" && typeof window.cef.on === "function") {
  ["auth:show", "auth:hide", "auth:error", "hud:show", "hud:hide", "hud:update", "speedo:show", "speedo:hide", "speedo:update"].forEach((ev) => {
    window.cef.on(ev, (payload) => handleEvent(ev, payload));
  });
}

// Form submission
$("auth-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const password = $("auth-pass").value;
  if (!password || password.length < 4) {
    $("auth-error").textContent = "Password must be at least 4 characters.";
    return;
  }
  emitToGame("auth:submit", { mode: authMode, username: $("auth-user").value, password });
});

// Browser preview mode: activates when ?preview= is set OR when opened outside PC CEF & Android WebView
const isInGame = typeof window.cef !== "undefined" || typeof window.SAMPBridge !== "undefined";
if (location.search.includes("preview=") || !isInGame) {
  document.body.style.background = "linear-gradient(135deg, #1b2230, #0d1117)";

  const setPreview = (mode) => {
    if (mode === "login") {
      handleEvent("hud:hide");
      handleEvent("speedo:hide");
      handleEvent("auth:show", { mode: "login", username: "Senthamizh_Player" });
    } else if (mode === "register") {
      handleEvent("hud:hide");
      handleEvent("speedo:hide");
      handleEvent("auth:show", { mode: "register", username: "New_Player" });
    } else {
      handleEvent("auth:hide");
      handleEvent("hud:show");
      handleEvent("hud:update", { playerid: 12, money: 25450, bank: 185000, health: 88, armour: 55, eat: 74, drink: 62 });
      handleEvent("speedo:show");
      handleEvent("speedo:update", { speed: 118, fuel: 68, engine: true, light: true, belt: true, lock: false });
    }
  };

  // Preview switcher toolbar (only shown in browser preview, never in-game)
  const bar = document.createElement("div");
  bar.style.cssText = "position:fixed;top:14px;left:14px;z-index:9999;display:flex;gap:6px;";
  [["login", "Login"], ["register", "Register"], ["hud", "HUD + Speedo"]].forEach(([key, label]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "padding:6px 12px;border-radius:8px;border:1px solid rgba(255,107,0,0.5);background:rgba(12,15,20,0.9);color:#F5F7FA;font-size:11px;font-weight:700;cursor:pointer;";
    b.onclick = () => setPreview(key);
    bar.appendChild(b);
  });
  document.body.appendChild(bar);

  setPreview(location.search.includes("preview=hud") ? "hud" : "login");
}
