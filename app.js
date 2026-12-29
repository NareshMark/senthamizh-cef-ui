/**
 * Senthamizh RE-RISE — FiveM Circular Ring HUD Controller
 * Supports:
 *  - PC samp-cef (window.cef)
 *  - PC Electron Overlay (window.overlayAPI)
 *  - Android WebView (window.SAMPBridge + window.onSAMP)
 */
const $ = (id) => document.getElementById(id);
const clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, Number(v) || 0));
const CIRCUMFERENCE = 2 * Math.PI * 18; // r = 18
const MAX_SPEED_KMH = 240;

let iconsPreloaded = false;
function preloadCoreIcons() {
  if (iconsPreloaded) return;
  iconsPreloaded = true;
  const list = [
    "money.png", "black_money.png", "card_bank.png", "card_id.png", "phone.png", "radio.png",
    "WEAPON_COMBATPISTOL.png", "WEAPON_PISTOL.png", "WEAPON_PISTOL50.png", "WEAPON_STUNGUN.png",
    "WEAPON_ASSAULTSHOTGUN.png", "WEAPON_PUMPSHOTGUN.png", "WEAPON_MUSKET.png", "WEAPON_SMG.png",
    "WEAPON_MACHINEPISTOL.png", "WEAPON_MICROSMG.png", "WEAPON_ASSAULTRIFLE.png", "WEAPON_CARBINERIFLE.png",
    "WEAPON_SNIPERRIFLE.png", "WEAPON_RPG.png", "WEAPON_KNIFE.png", "WEAPON_MACHETE.png",
    "WEAPON_BAT.png", "WEAPON_GOLFCLUB.png", "WEAPON_KNUCKLE.png", "WEAPON_NIGHTSTICK.png",
    "WEAPON_HAMMER.png", "WEAPON_POOLCUE.png", "WEAPON_CROWBAR.png", "WEAPON_FLASHLIGHT.png",
    "WEAPON_FIREEXTINGUISHER.png", "WEAPON_GRENADE.png", "WEAPON_BZGAS.png", "WEAPON_MOLOTOV.png",
    "WEAPON_HANDCUFFS.png", "key.png", "ammo-9.png", "ammo-50.png", "ammo-shotgun.png",
    "ammo-rifle2.png", "ammo-rifle.png", "at_clip_extended.png", "burger.png",
    "pizza_ham_slice.png", "pizza_ham.png", "water.png", "sprunk.png", "WEAPON_BOTTLE.png",
    "bandage.png", "medikit.png", "weed.png", "cigarettes_redwood.png", "cigarette.png",
    "WEAPON_PETROLCAN.png", "advancedkit.png", "armour.png", "parachute.png", "trash.png",
    "ziptie.png", "scrapmetal.png",
  ];
  window._oxImgCache = [];
  list.forEach((file) => {
    const img = new Image();
    img.src = "images/" + file;
    if (typeof img.decode === "function") img.decode().catch(() => {});
    window._oxImgCache.push(img);
  });
}

// Start caching all 60 tiny PNGs (0.76 MB total) immediately on page load!
setTimeout(preloadCoreIcons, 200);

let authMode = "login";
let selectedInvItem = null;
let invLeftItems = [];
let invRightItems = [];
let dragState = null;
let dragGhost = null;
let dragMoved = false;

const INV_SLOTS = 25; // Exact 5x5 grid matching reference screenshot
const fmtMoney = (n) => "$" + Number(n || 0).toLocaleString("en-US");

function rerenderInventories() {
  renderInventoryGrid("inv-grid-left", invLeftItems, INV_SLOTS, true);
  renderInventoryGrid("inv-grid-right", invRightItems, INV_SLOTS, false);
}

function moveInventoryItem(fromSide, fromSlot, toSide, toSlot) {
  if (fromSide === toSide && fromSlot === toSlot) return;
  const srcArr = fromSide === "left" ? invLeftItems : invRightItems;
  const dstArr = toSide === "left" ? invLeftItems : invRightItems;
  const srcItem = srcArr[fromSlot];
  if (!srcItem) return;

  const dstItem = dstArr[toSlot] || null;
  dstArr[toSlot] = srcItem;
  srcArr[fromSlot] = dstItem;

  selectedInvItem = null;
  rerenderInventories();

  emitToGame("inv:move", {
    fromSide,
    fromSlot,
    toSide,
    toSlot,
    item: srcItem.id ?? srcItem.name,
    amount: Math.max(1, parseInt($("inv-amount").value, 10) || srcItem.amount || 1),
  });
}

function cleanupDrag() {
  if (dragRafId) {
    cancelAnimationFrame(dragRafId);
    dragRafId = null;
  }
  dragLastHover = null;
  if (dragGhost) {
    dragGhost.remove();
    dragGhost = null;
  }
  document.querySelectorAll(".dragging, .drag-over").forEach((el) => {
    el.classList.remove("dragging", "drag-over");
  });
  dragState = null;
  dragMoved = false;
}

function getDropTarget(x, y) {
  const el = document.elementFromPoint(x, y);
  if (!el) return null;
  return el.closest(".inv-slot, #inv-use, #inv-give, #inv-drop");
}

let dragRafId = null;
let dragLastX = 0;
let dragLastY = 0;
let dragLastHover = null;

function flushDragFrame() {
  dragRafId = null;
  if (!dragState || !dragMoved || !dragGhost) return;
  // Pure GPU transform — zero layout reflow!
  dragGhost.style.transform = `translate3d(${dragLastX - 41}px, ${dragLastY - 41}px, 0)`;

  const target = getDropTarget(dragLastX, dragLastY);
  const validTarget = target && target !== dragState.sourceEl ? target : null;
  if (validTarget !== dragLastHover) {
    if (dragLastHover) dragLastHover.classList.remove("drag-over");
    if (validTarget) validTarget.classList.add("drag-over");
    dragLastHover = validTarget;
  }
}

// Custom pointer drag-and-drop (60 FPS GPU translate3d + rAF, works in samp-cef OSR)
document.addEventListener("pointermove", (e) => {
  if (!dragState) return;
  dragLastX = e.clientX;
  dragLastY = e.clientY;
  const dx = Math.abs(e.clientX - dragState.startX);
  const dy = Math.abs(e.clientY - dragState.startY);
  if (!dragMoved && (dx > 5 || dy > 5)) {
    dragMoved = true;
    $("inv-tooltip").classList.add("hidden");
    dragState.sourceEl.classList.add("dragging");
    dragGhost = document.createElement("div");
    dragGhost.className = "drag-ghost";
    dragGhost.innerHTML = (window.renderItemIcon ? window.renderItemIcon(dragState.item.name) : "") +
      `<span class="slot-name" style="margin-top:2px;">${dragState.item.name}</span>`;
    dragGhost.style.transform = `translate3d(${dragLastX - 41}px, ${dragLastY - 41}px, 0)`;
    document.body.appendChild(dragGhost);
  }
  if (!dragMoved) return;
  if (!dragRafId) dragRafId = requestAnimationFrame(flushDragFrame);
}, { passive: true });

document.addEventListener("pointerup", (e) => {
  if (!dragState) return;
  if (dragMoved) {
    const target = getDropTarget(e.clientX, e.clientY);
    if (target) {
      if (target.id === "inv-use" || target.id === "inv-give" || target.id === "inv-drop") {
        const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
        const itemId = dragState.item.id ?? dragState.slot;
        const evName = target.id === "inv-use" ? "inv:use" : (target.id === "inv-give" ? "inv:give" : "inv:drop");
        emitRawToGame(evName, `${itemId} ${amount}`);
      } else if (target.classList.contains("inv-slot")) {
        const toSide = target.dataset.side;
        const toSlot = parseInt(target.dataset.slot, 10);
        if (dragState.side === "left" && toSide === "right") {
          // Drag from Player Inventory -> Ground Items = DROP onto ground!
          const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
          const itemId = dragState.item.id ?? dragState.slot;
          emitRawToGame("inv:drop", `${itemId} ${amount}`);
        } else if (dragState.side === "left" && toSide === "left") {
          // Drag within Player Inventory = swap/reorder slot
          moveInventoryItem(dragState.side, dragState.slot, toSide, toSlot);
        } else if (dragState.side === "right" && toSide === "left") {
          // Drag from Ground Items -> Player Inventory = PICKUP!
          const dropId = dragState.item.id;
          if (typeof dropId !== "undefined") {
            emitRawToGame("inv:pickup", String(dropId));
          }
        }
      }
    }
  }
  cleanupDrag();
});

function selectSlot(slot, item, side, i) {
  document.querySelectorAll(".inv-slot.selected").forEach((s) => s.classList.remove("selected"));
  slot.classList.add("selected");
  selectedInvItem = { ...item, slot: i, side };
}

function renderInventoryGrid(gridId, items, totalSlots = 20, showHotbar = false) {
  const grid = $(gridId);
  if (!grid) return;
  grid.innerHTML = "";
  const side = gridId === "inv-grid-left" ? "left" : "right";
  const list = Array.isArray(items) ? items : [];
  for (let i = 0; i < totalSlots; i++) {
    const item = list[i];
    const slot = document.createElement("div");
    slot.className = "inv-slot" + (item ? "" : " empty");
    slot.dataset.side = side;
    slot.dataset.slot = String(i);

    if (showHotbar && i < 5) {
      const badge = document.createElement("span");
      badge.className = "slot-hotbar";
      badge.textContent = String(i + 1);
      slot.appendChild(badge);
    }

    if (item) {
      slot.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        selectSlot(slot, item, side, i);
        dragState = { side, slot: i, item, sourceEl: slot, startX: e.clientX, startY: e.clientY };
        dragMoved = false;
      });

      const meta = document.createElement("div");
      meta.className = "slot-meta";
      if (typeof item.price === "number" && item.price >= 0) {
        meta.style.color = "#4ADE80";
        meta.textContent = `$${item.price.toLocaleString("en-US")}`;
      } else {
        meta.textContent = `${item.weight || ""} ${item.amount || 1}x`.trim();
      }

      const icon = document.createElement("div");
      icon.className = "slot-icon";
      icon.innerHTML = window.renderItemIcon ? window.renderItemIcon(item.name) : "";

      const name = document.createElement("div");
      name.className = "slot-name";
      name.textContent = item.name || "Item";

      slot.appendChild(meta);
      slot.appendChild(icon);
      if (item.equipped) {
        const eq = document.createElement("div");
        eq.className = "slot-bar";
        slot.appendChild(eq);
      }
      slot.appendChild(name);

      slot.addEventListener("click", () => {
        selectSlot(slot, item, side, i);
      });
      slot.addEventListener("dblclick", () => {
        if (side === "right") {
          if (typeof item.id !== "undefined") {
            emitRawToGame("inv:pickup", String(item.id));
          }
          return;
        }
        const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
        const itemId = item.id ?? i;
        emitRawToGame("inv:use", `${itemId} ${amount}`);
      });
      slot.addEventListener("mousemove", (e) => {
        if (dragState) return;
        const tip = $("inv-tooltip");
        if (tip.dataset.item !== item.name) {
          tip.dataset.item = item.name;
          tip.textContent = `${item.name} (${item.amount || 1}x)`;
        }
        tip.style.transform = `translate3d(${e.clientX + 12}px, ${e.clientY + 12}px, 0)`;
        tip.classList.remove("hidden");
      }, { passive: true });
      slot.addEventListener("mouseleave", () => {
        $("inv-tooltip").classList.add("hidden");
      });
    }
    grid.appendChild(slot);
  }
}

function setRing(id, percent) {
  const el = $(id);
  if (!el) return;
  const pct = clamp(percent);
  const offset = CIRCUMFERENCE * (1 - pct / 100);
  el.style.strokeDasharray = String(CIRCUMFERENCE);
  el.style.strokeDashoffset = String(offset);
}

function setMicState(speaking) {
  const ring = $("ring-mic");
  const wrap = $("wrap-mic");
  if (!ring || !wrap) return;
  ring.classList.toggle("mic-active", Boolean(speaking));
  ring.classList.toggle("mic-idle", !speaking);
  wrap.classList.toggle("speaking", Boolean(speaking));
}

function setSeatbeltState(on) {
  const wrap = $("wrap-seatbelt");
  if (!wrap) return;
  wrap.classList.toggle("belt-on", Boolean(on));
  wrap.classList.toggle("belt-off", !on);
}

function setVehicleVisible(inVehicle) {
  $("wrap-seatbelt").classList.toggle("hidden-pop", !inVehicle);
  $("wrap-fuel").classList.toggle("hidden-pop", !inVehicle);
  $("wrap-speed").classList.toggle("hidden-pop", !inVehicle);
}

function emitRawToGame(event, rawStr) {
  if (typeof window.cef !== "undefined" && typeof window.cef.emit === "function") {
    window.cef.emit(event, String(rawStr));
  }
  if (typeof window.SAMPBridge !== "undefined" && typeof window.SAMPBridge.sendEvent === "function") {
    window.SAMPBridge.sendEvent(event, String(rawStr));
  }
}

function emitToGame(event, payload = {}) {
  const json = JSON.stringify(payload);
  if (typeof window.overlayAPI !== "undefined" && typeof window.overlayAPI.sendEvent === "function") {
    window.overlayAPI.sendEvent(event, payload);
  }
  if (typeof window.cef !== "undefined" && typeof window.cef.emit === "function") {
    window.cef.emit(event, json);
  }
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
      $("server-logo").classList.remove("hidden");
      preloadCoreIcons();
      break;

    case "hud:hide":
      $("hud").classList.add("hidden");
      $("server-logo").classList.add("hidden");
      break;

    case "hud:update": {
      $("hud-id").textContent = data.playerid ?? 0;

      const hp = clamp(data.health);
      const ap = clamp(data.armour);
      const eat = clamp(data.eat ?? 100);
      const drink = clamp(data.drink ?? 100);

      setRing("ring-hp", hp);
      setRing("ring-ap", ap);
      // Armour auto-hides when 0 and smoothly pops in between Health & Hunger when > 0
      $("wrap-ap").classList.toggle("hidden-pop", ap <= 0);

      setRing("ring-eat", eat);
      setRing("ring-drink", drink);

      if (typeof data.mic !== "undefined") {
        setMicState(Boolean(data.mic));
      }
      break;
    }

    case "mic:state":
      setMicState(Boolean(data.active ?? data.speaking));
      break;

    case "speedo:show":
      setVehicleVisible(true);
      break;

    case "speedo:hide":
      setVehicleVisible(false);
      break;

    case "speedo:update": {
      const speed = Math.max(0, Math.round(data.speed || 0));
      const fuel = clamp(data.fuel ?? 100);
      $("spd-value").textContent = String(speed);
      setRing("ring-speed", (speed / MAX_SPEED_KMH) * 100);
      setRing("ring-fuel", fuel);
      setSeatbeltState(Boolean(data.belt));
      break;
    }

    case "inv:show": {
      $("inv-player-name").textContent = data.playerName || "Player Inventory";
      const w = Number(data.weight || 0);
      const mw = Number(data.maxWeight || 250);
      const pct = clamp((w / mw) * 100);
      $("inv-weight").textContent = `${w.toFixed(2)}/${mw}kg`;
      const wf = $("inv-weight-fill");
      wf.style.width = pct + "%";
      wf.style.background = pct >= 85 ? "#EF4444" : (pct >= 60 ? "#F59E0B" : "#22C55E");
      $("inv-right-title").textContent = data.rightTitle || "Drop";
      const rw = Number(data.rightWeight || 0);
      const rmw = Number(data.rightMaxWeight || 40);
      $("inv-right-weight").textContent = `${rw.toFixed(2)}/${rmw}kg`;
      $("inv-right-fill").style.width = clamp((rw / rmw) * 100) + "%";
      $("inv-placegun").classList.toggle("hidden", !data.holdingWeapon);

      // Populate Top-Right Info Pills (only shown while Inventory is open)
      if ($("inv-pill-id")) $("inv-pill-id").textContent = data.playerid ?? $("hud-id").textContent ?? 0;
      if ($("inv-pill-time")) $("inv-pill-time").textContent = data.time || new Date().toTimeString().slice(0, 5);
      if ($("inv-pill-job")) $("inv-pill-job").textContent = data.job || "Citizen";
      if ($("inv-pill-cash")) $("inv-pill-cash").textContent = fmtMoney(data.cash);
      if ($("inv-pill-bank")) $("inv-pill-bank").textContent = fmtMoney(data.bank);
      if ($("inv-pill-dirty")) $("inv-pill-dirty").textContent = fmtMoney(data.dirtyCash);

      selectedInvItem = null;
      invLeftItems = Array.from({ length: INV_SLOTS }, (_, i) => (data.items && data.items[i]) ? data.items[i] : null);
      invRightItems = Array.from({ length: INV_SLOTS }, (_, i) => (data.rightItems && data.rightItems[i]) ? data.rightItems[i] : null);
      rerenderInventories();
      $("inv-screen").classList.remove("hidden");
      break;
    }

    case "inv:hide":
      $("inv-screen").classList.add("hidden");
      $("inv-tooltip").classList.add("hidden");
      selectedInvItem = null;
      break;

    case "char:show": {
      charState.cat = Number(data.cat ?? 0);
      charState.idx = Number(data.idx ?? 0);
      charState.count = Number(data.count ?? 48);
      charState.price = Number(data.price ?? 500);
      charState.itemName = data.itemName || `Item ${charState.idx + 1}`;
      updateCharUI();
      $("char-screen").classList.remove("hidden");
      break;
    }

    case "char:hide":
      $("char-screen").classList.add("hidden");
      break;

    case "notify:show":
      showNotify(data.type || "info", data.title || "Notification", data.message || "", Number(data.duration || 4000));
      break;

    case "progress:start":
      startProgress(data.label || "Working...", Number(data.duration || 3000));
      break;

    case "progress:stop":
      stopProgress();
      break;
  }
}

// ---------- FIVEM TOAST NOTIFICATIONS ----------
const NOTIFY_ICONS = { success: "✓", error: "✕", warning: "!", info: "i" };

function showNotify(type, title, message, duration = 4000) {
  const stack = $("notify-stack");
  if (!stack) return;
  const t = NOTIFY_ICONS[type] ? type : "info";

  // Keep max 5 visible notifications for clean screen & 0% lag
  while (stack.children.length >= 5) {
    stack.removeChild(stack.firstChild);
  }

  const toast = document.createElement("div");
  toast.className = `notify-toast ${t}`;

  const icon = document.createElement("div");
  icon.className = "notify-icon";
  icon.textContent = NOTIFY_ICONS[t];

  const content = document.createElement("div");
  content.className = "notify-content";

  const titleEl = document.createElement("div");
  titleEl.className = "notify-title";
  titleEl.textContent = title;

  const msgEl = document.createElement("div");
  msgEl.className = "notify-msg";
  msgEl.textContent = message;

  content.appendChild(titleEl);
  if (message) content.appendChild(msgEl);

  const bar = document.createElement("div");
  bar.className = "notify-bar";
  bar.style.transition = `transform ${duration}ms linear`;
  bar.style.transform = "scaleX(1)";

  toast.appendChild(icon);
  toast.appendChild(content);
  toast.appendChild(bar);
  stack.appendChild(toast);

  // Trigger smooth GPU bar countdown
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      bar.style.transform = "scaleX(0)";
    });
  });

  setTimeout(() => {
    toast.classList.add("out");
    setTimeout(() => toast.remove(), 200);
  }, duration);
}

// ---------- FIVEM PROGRESS BAR ----------
let progRafId = null;

function stopProgress() {
  if (progRafId) {
    cancelAnimationFrame(progRafId);
    progRafId = null;
  }
  const wrap = $("progress-wrap");
  if (wrap) wrap.classList.add("hidden");
}

function startProgress(label, duration = 3000) {
  stopProgress();
  const wrap = $("progress-wrap");
  const fill = $("progress-fill");
  const pctEl = $("progress-pct");
  const lblEl = $("progress-label");
  if (!wrap || !fill || !pctEl || !lblEl) return;

  lblEl.textContent = label || "Working...";
  pctEl.textContent = "0%";
  fill.style.width = "0%";
  wrap.classList.remove("hidden");

  const start = performance.now();
  const total = Math.max(200, Number(duration) || 3000);

  const tick = (now) => {
    const pct = Math.min(100, ((now - start) / total) * 100);
    fill.style.width = pct.toFixed(1) + "%";
    pctEl.textContent = Math.round(pct) + "%";
    if (pct < 100) {
      progRafId = requestAnimationFrame(tick);
    } else {
      progRafId = null;
      setTimeout(() => {
        wrap.classList.add("hidden");
        emitRawToGame("progress:done", "1");
      }, 180);
    }
  };
  progRafId = requestAnimationFrame(tick);
}

const CHAR_CATS = ["Skins", "Masks", "Glasses", "Caps", "Back", "Other", "Outfits"];
const CHAR_PRICES = [500, 250, 150, 200, 400, 300, 0];
let charState = { cat: 0, idx: 0, count: 48, price: 500, itemName: "Skin 1" };

function updateCharUI() {
  const catName = CHAR_CATS[charState.cat] || "Skins";
  $("char-cat-name").textContent = catName;
  $("char-price").textContent = charState.price > 0 ? fmtMoney(charState.price) : "FREE";
  $("char-item-name").textContent = charState.itemName || `${catName} ${charState.idx + 1}`;
  $("char-item-idx").textContent = `${charState.idx + 1} / ${charState.count}`;
  const slider = $("char-slider");
  slider.max = String(Math.max(0, charState.count - 1));
  slider.value = String(charState.idx);
  document.querySelectorAll(".char-tab").forEach((t) => {
    t.classList.toggle("active", Number(t.dataset.cat) === charState.cat);
  });
}

function sendCharSelect() {
  emitRawToGame("char:select", `${charState.cat} ${charState.idx}`);
}

document.querySelectorAll(".char-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    charState.cat = Number(btn.dataset.cat);
    charState.idx = 0;
    charState.count = charState.cat === 6 ? 5 : 48;
    charState.price = CHAR_PRICES[charState.cat] ?? 0;
    charState.itemName = `${CHAR_CATS[charState.cat]} 1`;
    updateCharUI();
    emitRawToGame("char:cat", String(charState.cat));
  });
});

$("char-prev").addEventListener("click", () => {
  charState.idx = (charState.idx - 1 + charState.count) % charState.count;
  charState.itemName = `${CHAR_CATS[charState.cat]} ${charState.idx + 1}`;
  updateCharUI();
  sendCharSelect();
});

$("char-next").addEventListener("click", () => {
  charState.idx = (charState.idx + 1) % charState.count;
  charState.itemName = `${CHAR_CATS[charState.cat]} ${charState.idx + 1}`;
  updateCharUI();
  sendCharSelect();
});

$("char-slider").addEventListener("input", (e) => {
  charState.idx = Number(e.target.value) || 0;
  charState.itemName = `${CHAR_CATS[charState.cat]} ${charState.idx + 1}`;
  updateCharUI();
  sendCharSelect();
});

document.querySelectorAll(".char-cam-btn[data-cam]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".char-cam-btn[data-cam]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    emitRawToGame("char:cam", btn.dataset.cam);
  });
});

$("char-rot-l").addEventListener("click", () => emitRawToGame("char:rot", "-25"));
$("char-rot-r").addEventListener("click", () => emitRawToGame("char:rot", "25"));
$("char-buy").addEventListener("click", () => emitRawToGame("char:buy", `${charState.cat} ${charState.idx}`));
$("char-save").addEventListener("click", () => emitRawToGame("char:save", "1"));
$("char-close").addEventListener("click", () => {
  handleEvent("char:hide");
  emitRawToGame("char:close", "1");
});

// Android hook
window.onSAMP = handleEvent;

// PC Electron Transparent Overlay hook
if (typeof window.overlayAPI !== "undefined" && typeof window.overlayAPI.onEvent === "function") {
  window.overlayAPI.onEvent((ev, payload) => handleEvent(ev, payload));
}

// PC samp-cef hooks
if (typeof window.cef !== "undefined" && typeof window.cef.on === "function") {
  [
    "auth:show", "auth:hide", "auth:error",
    "hud:show", "hud:hide", "hud:update",
    "mic:state",
    "speedo:show", "speedo:hide", "speedo:update",
    "inv:show", "inv:hide",
    "char:show", "char:hide",
    "notify:show",
    "progress:start", "progress:stop",
  ].forEach((ev) => {
    window.cef.on(ev, (payload) => handleEvent(ev, payload));
  });
}

// Inventory action buttons (sends "itemId amount" for instant Pawn sscanf)
$("inv-use").addEventListener("click", () => {
  if (!selectedInvItem) return;
  const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
  const itemId = selectedInvItem.id ?? selectedInvItem.slot;
  emitRawToGame("inv:use", `${itemId} ${amount}`);
});
$("inv-give").addEventListener("click", () => {
  if (!selectedInvItem) return;
  const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
  const itemId = selectedInvItem.id ?? selectedInvItem.slot;
  emitRawToGame("inv:give", `${itemId} ${amount}`);
});
$("inv-drop").addEventListener("click", () => {
  if (!selectedInvItem) return;
  const amount = Math.max(1, parseInt($("inv-amount").value, 10) || 1);
  const itemId = selectedInvItem.id ?? selectedInvItem.slot;
  emitRawToGame("inv:drop", `${itemId} ${amount}`);
});
$("inv-placegun").addEventListener("click", () => {
  emitRawToGame("inv:placegun", "1");
});
$("inv-close").addEventListener("click", () => {
  handleEvent("inv:hide");
  emitToGame("inv:close", {});
});

// Press ESC to close Inventory or Character Creator
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (!$("inv-screen").classList.contains("hidden")) {
    e.preventDefault();
    handleEvent("inv:hide");
    emitToGame("inv:close", {});
  } else if (!$("char-screen").classList.contains("hidden")) {
    e.preventDefault();
    handleEvent("char:hide");
    emitRawToGame("char:close", "1");
  }
});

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

// Browser preview mode (never runs inside real game!)
const isInGame =
  typeof window.cef !== "undefined" ||
  typeof window.SAMPBridge !== "undefined" ||
  typeof window.overlayAPI !== "undefined";

if (location.search.includes("preview=") || !isInGame) {
  document.body.style.background = "linear-gradient(135deg, #2b3445 0%, #141922 60%, #0a0d12 100%)";

  let sim = { playerid: 376, health: 92, armour: 0, eat: 75, drink: 68, mic: false, inVeh: true, belt: false, speed: 196, fuel: 82 };

  const applySim = () => {
    handleEvent("auth:hide");
    handleEvent("hud:show");
    handleEvent("hud:update", sim);
    if (sim.inVeh) {
      handleEvent("speedo:show");
      handleEvent("speedo:update", { speed: sim.speed, fuel: sim.fuel, belt: sim.belt });
    } else {
      handleEvent("speedo:hide");
    }
  };

  const bar = document.createElement("div");
  bar.id = "preview-bar";
  bar.style.cssText = "position:fixed;top:14px;left:14px;z-index:9999;display:flex;gap:6px;flex-wrap:wrap;";
  const makeBtn = (label, onClick) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "padding:6px 12px;border-radius:8px;border:1px solid rgba(255,107,0,0.5);background:rgba(12,15,20,0.92);color:#F5F7FA;font-size:11px;font-weight:700;cursor:pointer;";
    b.onclick = onClick;
    bar.appendChild(b);
  };

  makeBtn("Toggle Armour", () => { sim.armour = sim.armour > 0 ? 0 : 85; applySim(); });
  makeBtn("Toggle Mic", () => { sim.mic = !sim.mic; applySim(); });
  makeBtn("Toggle Vehicle", () => { sim.inVeh = !sim.inVeh; applySim(); });
  makeBtn("Toggle Seatbelt", () => { sim.inVeh = true; sim.belt = !sim.belt; applySim(); });
  makeBtn("Login Screen", () => { handleEvent("hud:hide"); handleEvent("inv:hide"); handleEvent("auth:show", { mode: "login", username: "Petta_Mark" }); });
  makeBtn("Inventory", () => {
    handleEvent("inv:show", {
      playerName: "Petta Mark",
      playerid: 0,
      time: "06:15",
      job: "Thamizan Police Department",
      cash: 7820819,
      bank: 0,
      dirtyCash: 0,
      weight: 40.51,
      maxWeight: 120,
      items: [
        { name: "Money", icon: "", weight: "", amount: 93000 },
        { name: "Silenced Pistol", icon: "", weight: "1.13kg", amount: 1, equipped: true },
        { name: "Pistol", icon: "", weight: "1.13kg", amount: 1 },
        { name: "Cellphone", icon: "", weight: "150g", amount: 1 },
        { name: "Walkie Talkie", icon: "", weight: "400g", amount: 1 },
        { name: "Knife", icon: "", weight: "300g", amount: 1 },
        { name: "Bat", icon: "", weight: "1.13kg", amount: 1 },
        { name: "9mm", icon: "", weight: "7g", amount: 120 },
        { name: "Repair Kit", icon: "", weight: "2.00kg", amount: 2 },
        { name: "Bandage", icon: "", weight: "50g", amount: 5 },
        { name: "Joint", icon: "", weight: "20g", amount: 4 },
        { name: "Burger", icon: "", weight: "250g", amount: 3 },
      ],
      rightTitle: "Drop",
      rightWeight: 0,
      rightMaxWeight: 120,
      rightItems: [],
    });
  });
  makeBtn("Character Creator", () => {
    handleEvent("inv:hide");
    handleEvent("char:show", { cat: 0, idx: 0, count: 48, price: 500, itemName: "Skins 1" });
  });
  makeBtn("Notify Test", () => {
    const samples = [
      ["success", "Payment Received", "+$500 salary deposited to your bank."],
      ["info", "Vehicle Locked", "Your NRG-500 is now locked."],
      ["warning", "Low Fuel", "Refuel your vehicle soon (12%)."],
      ["error", "Access Denied", "You don't have the required key."],
    ];
    const [type, title, msg] = samples[Math.floor(Math.random() * samples.length)];
    showNotify(type, title, msg, 4000);
  });
  makeBtn("Progress Bar", () => {
    startProgress("Repairing Vehicle...", 3500);
  });
  makeBtn("HUD", applySim);
  document.body.appendChild(bar);

  applySim();
}
