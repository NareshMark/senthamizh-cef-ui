/**
 * Senthamizh RE-RISE — Cartoon-Theme Inline SVG Icon Pack
 * Covers all STRPV2 inventory items cleanly with zero external downloads
 * and crisp thick outlines (#111827) for maximum readability in CEF & WebView.
 */
(function () {
  const wrap = (inner) =>
    `<svg viewBox="0 0 64 64" width="46" height="46" xmlns="http://www.w3.org/2000/svg" style="display:block">${inner}</svg>`;

  const ICONS = {
    cash: wrap(`
      <rect x="6" y="18" width="52" height="30" rx="5" fill="#16A34A" stroke="#111827" stroke-width="3"/>
      <rect x="11" y="23" width="42" height="20" rx="3" fill="#22C55E" stroke="#14532D" stroke-width="1.5"/>
      <rect x="26" y="18" width="12" height="30" fill="#FDE047" stroke="#111827" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="8" fill="#16A34A" stroke="#111827" stroke-width="2"/>
      <text x="32" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF" font-family="sans-serif">$</text>
    `),
    dirty_cash: wrap(`
      <rect x="6" y="18" width="52" height="30" rx="5" fill="#7F1D1D" stroke="#111827" stroke-width="3"/>
      <rect x="11" y="23" width="42" height="20" rx="3" fill="#DC2626" stroke="#450A0A" stroke-width="1.5"/>
      <rect x="26" y="18" width="12" height="30" fill="#F59E0B" stroke="#111827" stroke-width="2.5"/>
      <text x="32" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#111827" font-family="sans-serif">$</text>
    `),
    card: wrap(`
      <rect x="6" y="16" width="52" height="34" rx="6" fill="#2563EB" stroke="#111827" stroke-width="3"/>
      <rect x="6" y="23" width="52" height="7" fill="#111827"/>
      <rect x="12" y="35" width="14" height="9" rx="2" fill="#FACC15" stroke="#111827" stroke-width="2"/>
      <line x1="32" y1="39" x2="50" y2="39" stroke="#BFDBFE" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="44" x2="44" y2="44" stroke="#93C5FD" stroke-width="2.5" stroke-linecap="round"/>
    `),
    idcard: wrap(`
      <rect x="6" y="15" width="52" height="35" rx="6" fill="#E0F2FE" stroke="#111827" stroke-width="3"/>
      <rect x="6" y="15" width="52" height="9" rx="4" fill="#0284C7"/>
      <circle cx="19" cy="34" r="6" fill="#F59E0B" stroke="#111827" stroke-width="2"/>
      <path d="M12 45c0-4 3-6 7-6s7 2 7 6" fill="#1D4ED8"/>
      <line x1="31" y1="31" x2="51" y2="31" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
      <line x1="31" y1="38" x2="48" y2="38" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="31" y1="44" x2="43" y2="44" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    `),
    badge: wrap(`
      <path d="M32 7l19 8v16c0 13-8 21-19 26C21 52 13 44 13 31V15l19-8z" fill="#FACC15" stroke="#111827" stroke-width="3"/>
      <path d="M32 14l13 5.5v11.5c0 9-5.5 14.5-13 18-7.5-3.5-13-9-13-18V19.5L32 14z" fill="#1E3A8A" stroke="#111827" stroke-width="2"/>
      <polygon points="32,20 35,27 42,27 36.5,31.5 38.5,38.5 32,34.5 25.5,38.5 27.5,31.5 22,27 29,27" fill="#FACC15"/>
    `),
    helmet: wrap(`
      <path d="M12 36c0-13 9-22 21-22s20 9 20 21c0 7-4 12-10 13H22c-6 0-10-5-10-12z" fill="#F97316" stroke="#111827" stroke-width="3"/>
      <path d="M32 28h21c1 6-1 12-6 14H31c-3-4-3-10 1-14z" fill="#38BDF8" stroke="#111827" stroke-width="3"/>
      <path d="M19 25c3-5 8-8 14-8" fill="none" stroke="#FED7AA" stroke-width="3.5" stroke-linecap="round"/>
    `),
    phone: wrap(`
      <rect x="18" y="6" width="28" height="52" rx="6" fill="#1E293B" stroke="#111827" stroke-width="3"/>
      <rect x="22" y="12" width="20" height="36" rx="2" fill="#38BDF8"/>
      <circle cx="32" cy="53" r="2.2" fill="#94A3B8"/>
      <rect x="25" y="17" width="6" height="6" rx="1.5" fill="#FACC15"/>
      <rect x="33" y="17" width="6" height="6" rx="1.5" fill="#22C55E"/>
      <rect x="25" y="25" width="6" height="6" rx="1.5" fill="#F97316"/>
      <rect x="33" y="25" width="6" height="6" rx="1.5" fill="#EC4899"/>
    `),
    walkie: wrap(`
      <rect x="20" y="6" width="6" height="16" rx="3" fill="#334155" stroke="#111827" stroke-width="2.5"/>
      <rect x="16" y="18" width="32" height="40" rx="6" fill="#334155" stroke="#111827" stroke-width="3"/>
      <rect x="22" y="24" width="20" height="11" rx="2" fill="#4ADE80" stroke="#111827" stroke-width="2"/>
      <line x1="22" y1="41" x2="42" y2="41" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="22" y1="46" x2="42" y2="46" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="32" cy="52" r="2.5" fill="#FACC15"/>
    `),
    gps: wrap(`
      <rect x="10" y="14" width="44" height="36" rx="7" fill="#0F172A" stroke="#111827" stroke-width="3"/>
      <rect x="15" y="19" width="34" height="26" rx="4" fill="#1E3A5F"/>
      <path d="M15 35l10-8 10 9 14-12" fill="none" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/>
      <path d="M34 18c-5 0-9 3.6-9 8.2 0 5.8 9 14 9 14s9-8.2 9-14c0-4.6-4-8.2-9-8.2z" fill="#EF4444" stroke="#111827" stroke-width="2.5"/>
      <circle cx="34" cy="26" r="3" fill="#FFF"/>
    `),
    pistol: wrap(`
      <rect x="8" y="19" width="34" height="11" rx="2" fill="#475569" stroke="#111827" stroke-width="3"/>
      <rect x="42" y="21" width="16" height="6" rx="2" fill="#1E293B" stroke="#111827" stroke-width="2.5"/>
      <path d="M14 30h12l-4 20h-11l3-20z" fill="#64748B" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <path d="M26 30h8c0 5-2 8-7 8" fill="none" stroke="#111827" stroke-width="2.5"/>
      <rect x="11" y="22" width="14" height="3" rx="1" fill="#94A3B8"/>
    `),
    rifle: wrap(`
      <path d="M6 34l10-6h32l10 2v4H46l-4 10h-5l1-10H24l-5 10h-5l2-10H6z" fill="#475569" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <rect x="28" y="21" width="14" height="7" rx="1.5" fill="#92400E" stroke="#111827" stroke-width="2"/>
      <rect x="31" y="34" width="6" height="11" rx="2" fill="#92400E" stroke="#111827" stroke-width="2"/>
    `),
    ammo: wrap(`
      <rect x="12" y="22" width="40" height="30" rx="4" fill="#65A30D" stroke="#111827" stroke-width="3"/>
      <rect x="18" y="12" width="7" height="14" rx="3" fill="#FACC15" stroke="#111827" stroke-width="2"/>
      <rect x="28.5" y="10" width="7" height="16" rx="3" fill="#FACC15" stroke="#111827" stroke-width="2"/>
      <rect x="39" y="12" width="7" height="14" rx="3" fill="#FACC15" stroke="#111827" stroke-width="2"/>
      <text x="32" y="42" text-anchor="middle" font-size="11" font-weight="900" fill="#FEF08A" font-family="sans-serif">AMMO</text>
    `),
    melee: wrap(`
      <path d="M12 50l30-30 6 6-30 30-6-6z" fill="#D97706" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <path d="M36 22l12-12 6 6-12 12-6-6z" fill="#CBD5E1" stroke="#111827" stroke-width="3"/>
    `),
    grenade: wrap(`
      <rect x="26" y="10" width="12" height="9" rx="2" fill="#64748B" stroke="#111827" stroke-width="2.5"/>
      <circle cx="32" cy="36" r="17" fill="#4D7C0F" stroke="#111827" stroke-width="3"/>
      <path d="M18 30h28M18 42h28M32 19v34" stroke="#1A2E05" stroke-width="2"/>
      <circle cx="44" cy="14" r="5" fill="none" stroke="#FACC15" stroke-width="3"/>
    `),
    lighter: wrap(`
      <rect x="21" y="26" width="22" height="30" rx="4" fill="#EF4444" stroke="#111827" stroke-width="3"/>
      <rect x="23" y="20" width="18" height="8" rx="1.5" fill="#CBD5E1" stroke="#111827" stroke-width="2.5"/>
      <path d="M32 5c5 6 7 10 4 14-2 2.5-6 2.5-8 0-3-4-1-8 4-14z" fill="#F97316" stroke="#111827" stroke-width="2"/>
      <path d="M32 11c2.5 3 3 5 1.5 7-.8 1-2.2 1-3 0-1.5-2-1-4 1.5-7z" fill="#FDE047"/>
    `),
    taco: wrap(`
      <path d="M8 42c0-15 11-26 24-26s24 11 24 26c0 4-3 6-6 6H14c-3 0-6-2-6-6z" fill="#F59E0B" stroke="#111827" stroke-width="3"/>
      <path d="M12 37c4-6 8-6 12-1 4-6 8-6 12-1 4-6 8-6 14 0" fill="none" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <circle cx="24" cy="31" r="3" fill="#EF4444"/>
      <circle cx="38" cy="30" r="3" fill="#EF4444"/>
      <path d="M13 40h38" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
    `),
    burger: wrap(`
      <path d="M12 28c0-11 9-17 20-17s20 6 20 17H12z" fill="#F59E0B" stroke="#111827" stroke-width="3"/>
      <circle cx="24" cy="20" r="1.8" fill="#FEF3C7"/><circle cx="34" cy="18" r="1.8" fill="#FEF3C7"/><circle cx="42" cy="21" r="1.8" fill="#FEF3C7"/>
      <rect x="10" y="28" width="44" height="6" rx="3" fill="#22C55E" stroke="#111827" stroke-width="2.5"/>
      <rect x="11" y="34" width="42" height="7" rx="3" fill="#78350F" stroke="#111827" stroke-width="2.5"/>
      <rect x="12" y="41" width="40" height="10" rx="5" fill="#F59E0B" stroke="#111827" stroke-width="3"/>
    `),
    pizza: wrap(`
      <path d="M32 8L54 48c-14 7-30 7-44 0L32 8z" fill="#FACC15" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <path d="M10 48c14 7 30 7 44 0l-3-6c-12 6-26 6-38 0l-3 6z" fill="#D97706" stroke="#111827" stroke-width="2.5"/>
      <circle cx="32" cy="26" r="4" fill="#DC2626" stroke="#111827" stroke-width="1.5"/>
      <circle cx="24" cy="37" r="4" fill="#DC2626" stroke="#111827" stroke-width="1.5"/>
      <circle cx="39" cy="38" r="4" fill="#DC2626" stroke="#111827" stroke-width="1.5"/>
    `),
    coffee: wrap(`
      <path d="M18 10c0 4 4 4 4 8M30 8c0 4 4 4 4 8M42 10c0 4 4 4 4 8" fill="none" stroke="#E2E8F0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M14 23h30v19c0 8-6 14-15 14s-15-6-15-14V23z" fill="#FFFFFF" stroke="#111827" stroke-width="3"/>
      <path d="M44 27h5c5 0 7 3 7 7s-2 7-7 7h-5" fill="none" stroke="#111827" stroke-width="3"/>
      <rect x="17" y="26" width="24" height="6" rx="2" fill="#78350F"/>
    `),
    drink: wrap(`
      <rect x="25" y="7" width="14" height="7" rx="2" fill="#0284C7" stroke="#111827" stroke-width="2.5"/>
      <path d="M23 14h18l4 10v28a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5V24l4-10z" fill="#38BDF8" stroke="#111827" stroke-width="3"/>
      <rect x="19" y="30" width="26" height="12" fill="#E0F2FE" stroke="#111827" stroke-width="2"/>
    `),
    alcohol: wrap(`
      <rect x="26" y="7" width="12" height="14" rx="2" fill="#92400E" stroke="#111827" stroke-width="2.5"/>
      <path d="M24 21h16l5 9v22a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5V30l5-9z" fill="#D97706" stroke="#111827" stroke-width="3"/>
      <rect x="20" y="33" width="24" height="12" fill="#FEF3C7" stroke="#111827" stroke-width="2"/>
    `),
    joint: wrap(`
      <path d="M12 46L44 14l8 8-32 32-10 2 2-10z" fill="#F8FAFC" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 18l6-6 6 6-6 6z" fill="#F97316" stroke="#111827" stroke-width="2.5"/>
      <path d="M12 46l6 6" stroke="#16A34A" stroke-width="4" stroke-linecap="round"/>
      <path d="M51 9c3-3 5-1 7-4" fill="none" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
    `),
    cigarette: wrap(`
      <rect x="16" y="12" width="32" height="44" rx="4" fill="#FFFFFF" stroke="#111827" stroke-width="3"/>
      <path d="M16 12h32v14H16z" fill="#DC2626" stroke="#111827" stroke-width="3"/>
      <line x1="25" y1="30" x2="25" y2="50" stroke="#F59E0B" stroke-width="4"/>
      <line x1="32" y1="30" x2="32" y2="50" stroke="#F59E0B" stroke-width="4"/>
      <line x1="39" y1="30" x2="39" y2="50" stroke="#F59E0B" stroke-width="4"/>
    `),
    medkit: wrap(`
      <rect x="22" y="12" width="20" height="8" rx="3" fill="#CBD5E1" stroke="#111827" stroke-width="3"/>
      <rect x="8" y="18" width="48" height="36" rx="6" fill="#EF4444" stroke="#111827" stroke-width="3"/>
      <rect x="27" y="25" width="10" height="22" rx="2" fill="#FFFFFF"/>
      <rect x="21" y="31" width="22" height="10" rx="2" fill="#FFFFFF"/>
    `),
    repair: wrap(`
      <rect x="22" y="13" width="20" height="7" rx="3" fill="#64748B" stroke="#111827" stroke-width="3"/>
      <rect x="8" y="20" width="48" height="34" rx="6" fill="#DC2626" stroke="#111827" stroke-width="3"/>
      <rect x="8" y="33" width="48" height="5" fill="#991B1B"/>
      <rect x="28" y="31" width="8" height="9" rx="1.5" fill="#FACC15" stroke="#111827" stroke-width="2"/>
    `),
    fuel: wrap(`
      <rect x="14" y="14" width="36" height="42" rx="6" fill="#EF4444" stroke="#111827" stroke-width="3"/>
      <path d="M22 14v-4a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4" fill="none" stroke="#111827" stroke-width="3"/>
      <path d="M22 28l20 18M42 28L22 46" stroke="#991B1B" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="10" width="8" height="6" rx="1.5" fill="#FACC15" stroke="#111827" stroke-width="2"/>
    `),
    vest: wrap(`
      <path d="M18 10h9l5 8 5-8h9l6 14v28a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V24l6-14z" fill="#1D4ED8" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <rect x="20" y="26" width="24" height="20" rx="3" fill="#1E40AF" stroke="#111827" stroke-width="2"/>
    `),
    fish: wrap(`
      <path d="M12 32c6-12 20-16 32-8l12-8v32l-12-8c-12 8-26 4-32-8z" fill="#38BDF8" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="24" cy="29" r="3" fill="#111827"/>
      <circle cx="25" cy="28" r="1" fill="#FFF"/>
    `),
    gem: wrap(`
      <polygon points="32,8 52,24 32,56 12,24" fill="#A855F7" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="32,8 42,24 32,56 22,24" fill="#C084FC"/>
      <line x1="12" y1="24" x2="52" y2="24" stroke="#111827" stroke-width="2.5"/>
    `),
    ingot: wrap(`
      <polygon points="14,44 22,22 46,22 54,44" fill="#F59E0B" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="22,22 46,22 42,30 18,30" fill="#FDE047"/>
    `),
    food: wrap(`
      <circle cx="32" cy="36" r="19" fill="#EF4444" stroke="#111827" stroke-width="3"/>
      <path d="M32 17c0-6 5-10 10-10-1 6-5 10-10 10z" fill="#22C55E" stroke="#111827" stroke-width="2.5"/>
      <path d="M22 29c2-4 6-6 10-6" fill="none" stroke="#FCA5A5" stroke-width="3" stroke-linecap="round"/>
    `),
    parachute: wrap(`
      <path d="M8 30C8 15 19 8 32 8s24 7 24 22H8z" fill="#F97316" stroke="#111827" stroke-width="3"/>
      <path d="M8 30l24 20L56 30M20 30l12 20M44 30L32 50" stroke="#E2E8F0" stroke-width="2"/>
      <circle cx="32" cy="52" r="4" fill="#1E293B" stroke="#111827" stroke-width="2"/>
    `),
    box: wrap(`
      <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" fill="#D97706" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
      <polyline points="10,20 32,32 54,20" fill="none" stroke="#111827" stroke-width="3"/>
      <line x1="32" y1="32" x2="32" y2="56" stroke="#111827" stroke-width="3"/>
      <polygon points="32,8 54,20 32,32 10,20" fill="#F59E0B" stroke="#111827" stroke-width="2.5"/>
    `),
  };

  const OX_BASE = "https://raw.githubusercontent.com/overextended/ox_inventory/main/web/images/";

  window.getItemIconURL = function (itemName) {
    const n = String(itemName || "").toLowerCase();
    const map = [
      ["dirty cash", "black_money.png"],
      ["cash", "money.png"],
      ["money", "money.png"],
      ["debit card", "card_bank.png"],
      ["key card", "card_bank.png"],
      ["id card", "card_id.png"],
      ["driver license", "card_id.png"],
      ["car license", "card_id.png"],
      ["weapon license", "card_id.png"],
      ["identification", "card_id.png"],
      ["cellphone", "phone.png"],
      ["phone", "phone.png"],
      ["walkie", "radio.png"],
      ["radio", "radio.png"],
      ["silenced pistol", "WEAPON_COMBATPISTOL.png"],
      ["colt", "WEAPON_PISTOL.png"],
      ["pistol", "WEAPON_PISTOL.png"],
      ["deagle", "WEAPON_PISTOL50.png"],
      ["taser", "WEAPON_STUNGUN.png"],
      ["spas", "WEAPON_ASSAULTSHOTGUN.png"],
      ["shotgun", "WEAPON_PUMPSHOTGUN.png"],
      ["cuntgun", "WEAPON_MUSKET.png"],
      ["mp5", "WEAPON_SMG.png"],
      ["tec9", "WEAPON_MACHINEPISTOL.png"],
      ["uzi", "WEAPON_MICROSMG.png"],
      ["ak-47", "WEAPON_ASSAULTRIFLE.png"],
      ["ak47", "WEAPON_ASSAULTRIFLE.png"],
      ["m4", "WEAPON_CARBINERIFLE.png"],
      ["sniper", "WEAPON_SNIPERRIFLE.png"],
      ["rocket", "WEAPON_RPG.png"],
      ["rpg", "WEAPON_RPG.png"],
      ["knife", "WEAPON_KNIFE.png"],
      ["katana", "WEAPON_MACHETE.png"],
      ["bat", "WEAPON_BAT.png"],
      ["golf club", "WEAPON_GOLFCLUB.png"],
      ["brass", "WEAPON_KNUCKLE.png"],
      ["nitestick", "WEAPON_NIGHTSTICK.png"],
      ["nightstick", "WEAPON_NIGHTSTICK.png"],
      ["hammer", "WEAPON_HAMMER.png"],
      ["pool cue", "WEAPON_POOLCUE.png"],
      ["crowbar", "WEAPON_CROWBAR.png"],
      ["flashlight", "WEAPON_FLASHLIGHT.png"],
      ["extinguisher", "WEAPON_FIREEXTINGUISHER.png"],
      ["grenade", "WEAPON_GRENADE.png"],
      ["teargas", "WEAPON_BZGAS.png"],
      ["molotov", "WEAPON_MOLOTOV.png"],
      ["cuff key", "key.png"],
      ["cuff", "WEAPON_HANDCUFFS.png"],
      ["prop key", "key.png"],
      ["9mm", "ammo-9.png"],
      [".50", "ammo-50.png"],
      ["12-gauge", "ammo-shotgun.png"],
      ["7.62", "ammo-rifle2.png"],
      ["5.56", "ammo-rifle.png"],
      ["cartridge", "at_clip_extended.png"],
      ["clip", "at_clip_extended.png"],
      ["burger", "burger.png"],
      ["pizza slice", "pizza_ham_slice.png"],
      ["pizza", "pizza_ham.png"],
      ["water", "water.png"],
      ["sprunk", "sprunk.png"],
      ["beer", "WEAPON_BOTTLE.png"],
      ["vodka", "WEAPON_BOTTLE.png"],
      ["wine", "WEAPON_BOTTLE.png"],
      ["alcohol", "WEAPON_BOTTLE.png"],
      ["bandage", "bandage.png"],
      ["first kit", "medikit.png"],
      ["medic", "medikit.png"],
      ["painkiller", "medikit.png"],
      ["joint", "weed.png"],
      ["weed", "weed.png"],
      ["marijuana", "weed.png"],
      ["marlboro", "cigarettes_redwood.png"],
      ["camel", "cigarettes_redwood.png"],
      ["cigarette", "cigarette.png"],
      ["jerry can", "WEAPON_PETROLCAN.png"],
      ["repair", "advancedkit.png"],
      ["vest", "armour.png"],
      ["parachute", "parachute.png"],
      ["trash", "trash.png"],
      ["rope", "ziptie.png"],
      ["scrap", "scrapmetal.png"],
      ["metal", "scrapmetal.png"],
      ["iron", "scrapmetal.png"],
      ["steel", "scrapmetal.png"],
      ["aluminum", "scrapmetal.png"],
      ["copper", "scrapmetal.png"],
    ];
    for (const [key, file] of map) {
      if (n.includes(key)) return OX_BASE + file;
    }
    return null;
  };

  window.renderItemIcon = function (itemName) {
    const url = window.getItemIconURL(itemName);
    const svg = window.getItemIconSVG(itemName);
    if (url) {
      return `<img src="${url}" alt="" draggable="false" onerror="this.style.display='none';if(this.nextSibling)this.nextSibling.style.display='block';" /><span style="display:none">${svg}</span>`;
    }
    return svg;
  };

  window.getItemIconSVG = function (itemName) {
    const n = String(itemName || "").toLowerCase();
    if (n.includes("dirty cash")) return ICONS.dirty_cash;
    if (n.includes("cash") || n.includes("money")) return ICONS.cash;
    if (n.includes("debit") || n.includes("key card")) return ICONS.card;
    if (n.includes("id card") || n.includes("license") || n.includes("insurance") || n.includes("membership")) return ICONS.idcard;
    if (n.includes("badge")) return ICONS.badge;
    if (n.includes("helmet")) return ICONS.helmet;
    if (n.includes("phone") || n.includes("mdc")) return ICONS.phone;
    if (n.includes("walkie") || n.includes("radio")) return ICONS.walkie;
    if (n.includes("gps")) return ICONS.gps;
    if (n.includes("silenced") || n.includes("pistol") || n.includes("colt") || n.includes("deagle") || n.includes("taser")) return ICONS.pistol;
    if (n.includes("ak") || n.includes("m4") || n.includes("mp5") || n.includes("uzi") || n.includes("tec") || n.includes("shotgun") || n.includes("spas") || n.includes("sniper") || n.includes("cunt") || n.includes("rocket") || n.includes("rpg")) return ICONS.rifle;
    if (n.includes("9mm") || n.includes("ae") || n.includes("gauge") || n.includes("7.62") || n.includes("5.56") || n.includes("cartridge") || n.includes("clip") || n.includes("ammo")) return ICONS.ammo;
    if (n.includes("bat") || n.includes("knife") || n.includes("katana") || n.includes("hammer") || n.includes("shovel") || n.includes("crowbar") || n.includes("cue") || n.includes("golf") || n.includes("brass") || n.includes("stick") || n.includes("chainsaw")) return ICONS.melee;
    if (n.includes("grenade") || n.includes("teargas") || n.includes("molotov")) return ICONS.grenade;
    if (n.includes("lighter")) return ICONS.lighter;
    if (n.includes("taco")) return ICONS.taco;
    if (n.includes("burger")) return ICONS.burger;
    if (n.includes("pizza")) return ICONS.pizza;
    if (n.includes("coffee") || n.includes("tea")) return ICONS.coffee;
    if (n.includes("beer") || n.includes("wine") || n.includes("vodka") || n.includes("alcohol")) return ICONS.alcohol;
    if (n.includes("water") || n.includes("juice") || n.includes("milk") || n.includes("sprunk")) return ICONS.drink;
    if (n.includes("apple") || n.includes("banana") || n.includes("orange") || n.includes("cake") || n.includes("meat") || n.includes("biryani")) return ICONS.food;
    if (n.includes("joint") || n.includes("weed") || n.includes("marijuana")) return ICONS.joint;
    if (n.includes("cigarette") || n.includes("marlboro") || n.includes("camel")) return ICONS.cigarette;
    if (n.includes("bandage") || n.includes("painkiller") || n.includes("first kit") || n.includes("medic")) return ICONS.medkit;
    if (n.includes("repair") || n.includes("turbo") || n.includes("ecu") || n.includes("spark") || n.includes("intercooler") || n.includes("oil")) return ICONS.repair;
    if (n.includes("jerry") || n.includes("nos") || n.includes("nitrous") || n.includes("fuel")) return ICONS.fuel;
    if (n.includes("vest") || n.includes("shield")) return ICONS.vest;
    if (n.includes("fish") || n.includes("shark")) return ICONS.fish;
    if (n.includes("amethyst") || n.includes("emerald") || n.includes("ruby") || n.includes("sapphire")) return ICONS.gem;
    if (n.includes("gold") || n.includes("copper") || n.includes("iron") || n.includes("metal") || n.includes("steel") || n.includes("aluminum")) return ICONS.ingot;
    if (n.includes("parachute")) return ICONS.parachute;
    return ICONS.box;
  };
})();
