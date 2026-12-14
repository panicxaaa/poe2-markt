// Meta-Übersicht: was gerade gespielt wird (Quelle: poe.ninja Builds), verknüpft mit den Marktpreisen.
// Diese Datei pflegt Claude bei jeder Aktualisierung der Empfehlungen.
window.META = {
  stand: "14.12.2026, 23:00",
  stand_en: "14 Dec 2026, 11 pm",
  chars: 108509,
  quelle: "https://poe.ninja/poe2/builds/conquerorsofwraeclast",
  klassen: [["Master at Arms", 19], ["Infiltrator", 12], ["Acolyte of Chayula", 11], ["Deadeye", 7], ["Infernalist", 7], ["Assassin", 6],
    ["Gemling Legionnaire", 4], ["Knight", 3], ["Lich", 3], ["Titan", 3], ["Stormweaver", 3], ["Spirit Walker", 2]],
  skills: [["Shroud", 13], ["Ice Shot", 10], ["Snipe", 10], ["Engage", 10], ["Freezing Mark", 10], ["Eviscerate", 10],
    ["Despair", 8], ["Infernal Cry", 8], ["Tornado Shot", 8], ["Elemental Weakness", 8], ["Dart Traps", 7], ["Herald of Ash", 7]],
  spirit: [["Wind Dancer", 24], ["Herald of Ice", 19], ["Ghost Dance", 18], ["Herald of Ash", 18], ["War Banner", 18],
    ["Blood of the Arena", 15], ["Blasphemy", 13], ["Berserk", 11]],
  waffen: [["Bogen / Köcher", "Bow / Quiver", 16], ["Zwei Dolche", "Dual Dagger", 13], ["Zweihand-Schwert", "Two-Handed Sword", 10], ["Stab", "Staff", 10],
    ["Armbrust", "Crossbow", 7], ["Fallen (Trap)", "Trap", 6], ["Zwei Zweihand-Schwerter", "Dual Two-Handed Sword", 6], ["Zweihand-Schwert + Schild", "Two-Handed Sword / Shield", 3]],
  uniques: [["Beira's Anguish", 10], ["Arakaali's Gift", 8], ["Sanguis Heroum", 7], ["Nascent Hope", 6], ["Birth of Fury", 5], ["Valako's Roar", 5],
    ["Amor Mandragora", 5], ["Ngamahu's Chosen", 5], ["Prism of Belief", 5], ["The Flame of Hope", 4], ["Constricting Command", 4],
    ["Heart of the Well", 3], ["Ryslatha's Coil", 3], ["Blood Price", 3], ["Winter's Bite", 3], ["Chernobog's Pillar", 3],
    ["Midnight Braid", 3], ["Wake of Destruction", 3], ["Enfolding Dawn", 2], ["The Fall of the Axe", 2]],
  // [Anzeigename DE, EN, Anteil %, Trade-Kategorie]
  rares: [["Ring", "Ring", 98, "accessory.ring"], ["Amulett", "Amulet", 89, "accessory.amulet"], ["Handschuhe", "Gloves", 84, "armour.gloves"],
    ["Brustrüstung", "Body Armour", 81, "armour.chest"], ["Stiefel", "Boots", 81, "armour.boots"], ["Helm", "Helmet", 81, "armour.helmet"],
    ["Gürtel", "Belt", 79, "accessory.belt"], ["Juwel", "Jewel", 58, "jewel"], ["Dolch", "Dagger", 24, "weapon.dagger"],
    ["Zweihand-Schwert", "Two-Handed Sword", 18, "weapon.twosword"], ["Bogen", "Bow", 12, "weapon.bow"], ["Köcher", "Quiver", 11, "armour.quiver"],
    ["Stab", "Staff", 10, "weapon.staff"], ["Zepter", "Sceptre", 10, "weapon.sceptre"], ["Armbrust", "Crossbow", 7, "weapon.crossbow"],
    ["Schild", "Shield", 7, "armour.shield"], ["Talisman", "Talisman", 5, "weapon.talisman"], ["Einhand-Schwert", "One-Handed Sword", 4, "weapon.onesword"],
    ["Zweihand-Streitkolben", "Two-Handed Mace", 3, "weapon.twomace"]],
};

(function () {
  "use strict";
  const EN = window.LANG === "en";
  const T = (de, en) => EN ? en : de;
  const LOC = window.LOC || "de-DE";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (v, d) => v == null ? "–" : v.toLocaleString(LOC, { maximumFractionDigits: d ?? (Math.abs(v) >= 100 ? 0 : Math.abs(v) >= 10 ? 1 : 2) });
  const pct = v => v == null ? "–" : (v > 0 ? "+" : "") + v.toLocaleString(LOC, { maximumFractionDigits: Math.abs(v) >= 100 ? 0 : 1 }) + " %";
  const cls = v => v == null ? "flat" : v > 0.5 ? "up" : v < -0.5 ? "down" : "flat";

  function init() {
    const box = document.getElementById("meta");
    const M = window.META;
    if (!box || !M) return;
    const D = window.MARKT_DATEN || {};
    const league = D.league || "Conquerors of Wraeclast";
    const byName = new Map((D.items || []).map(i => [i.name.toLowerCase(), i]));
    // Viele Uniques auf exakt demselben Preis = Mindestpreis ohne echte Nachfrage
    const floorCnt = {};
    (D.items || []).forEach(i => { if (i.grp === "Uniques" && i.div) { const k = i.div.toFixed(4); floorCnt[k] = (floorCnt[k] || 0) + 1; } });
    const isFloor = it => it && it.grp === "Uniques" && it.div && floorCnt[it.div.toFixed(4)] >= 5;
    const price = it => !it ? "–" : (it.div != null && it.div >= 1 ? num(it.div) + " Div" : num(it.ex) + " Ex");
    const spark = (pts, up) => {
      if (!pts || pts.length < 2) return "";
      const w = 70, h = 20, mn = Math.min(...pts), mx = Math.max(...pts), r = (mx - mn) || 1;
      const p = pts.map((v, i) => `${(i / (pts.length - 1) * (w - 2) + 1).toFixed(1)},${(h - 2 - (v - mn) / r * (h - 4)).toFixed(1)}`).join(" ");
      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="var(--${up ? "up" : "down"})" stroke-width="1.5" points="${p}"/></svg>`;
    };
    const trade = q => "https://www.pathofexile.com/trade2/search/poe2/" + encodeURIComponent(league) + "?q=" + encodeURIComponent(JSON.stringify(q));
    const rareUrl = cat => trade({ query: { status: { option: "online" }, filters: { type_filters: { filters: { category: { option: cat }, rarity: { option: "rare" } } } } }, sort: { price: "asc" } });
    const uniqUrl = name => trade({ query: { status: { option: "online" }, name: name }, sort: { price: "asc" } });
    const bar = (label, v, max) => `<div class="m-row"><span class="m-n">${esc(label)}</span><span class="m-bar"><i style="width:${Math.max(2, v / max * 100)}%"></i></span><b class="m-v">${num(v, 1)} %</b></div>`;
    const list = (title, rows, getLabel) => {
      const max = Math.max(...rows.map(r => r[r.length - 1]));
      return `<div class="card m-card"><h3>${title}</h3>${rows.map(r => bar(getLabel(r), r[r.length - 1], max)).join("")}</div>`;
    };

    // Meta-Uniques mit Preis
    const uq = M.uniques.map(([n, share]) => { const it = byName.get(n.toLowerCase()); return { n, share, it, floor: isFloor(it) }; });
    const rising = uq.filter(u => u.it && !u.floor && u.it.c7 != null && u.it.c7 > 5).sort((a, b) => b.it.c7 - a.it.c7).slice(0, 3);
    const uRows = uq.map(u => {
      const it = u.it;
      return `<tr>
        <td class="l"><div class="nm">${it && it.icon ? `<img loading="lazy" src="${esc(it.icon)}" alt="">` : ""}<div>${esc(u.n)}<div class="flat" style="font-size:12px">${it ? esc(t(it.cat)) : T("kein Marktpreis", "no market price")}</div></div></div></td>
        <td>${num(u.share, 1)} %</td>
        <td><b>${price(it)}</b></td>
        <td class="${u.floor ? "flat" : cls(it && it.c7)}">${u.floor ? `<span title="${T("Liegt auf dem Mindestpreis – sehr viele Angebote, Prozentwerte sind hier nicht aussagekräftig.", "Sits at the minimum price – lots of listings, percentages are meaningless here.")}">${T("Mindestpreis", "floor price")}</span>` : pct(it && it.c7)}</td>
        <td class="hide-m">${it && !u.floor ? spark(it.sp, (it.c7 || 0) >= 0) : ""}</td>
        <td><a href="${uniqUrl(u.n)}" target="_blank" rel="noopener">${T("Trade ↗", "Trade ↗")}</a></td></tr>`;
    }).join("");

    const rRows = M.rares.map(([de, en, share, cat]) => `<div class="m-row">
        <span class="m-n">${esc(T(de, en))}</span><span class="m-bar"><i style="width:${share}%"></i></span><b class="m-v">${share} %</b>
        <span class="m-act"><a href="${rareUrl(cat)}" target="_blank" rel="noopener" title="${T("Günstigste seltene Items dieser Art auf der Trade-Seite", "Cheapest rare items of this type on the trade site")}">${T("Preise ↗", "Prices ↗")}</a>
        <a href="#finder" data-fcat="${cat}" title="${T("Im Item-Finder öffnen", "Open in item finder")}">🔎 ${T("Finder", "Finder")}</a></span></div>`).join("");

    box.innerHTML = `
      <div class="reco-head"><h2>⚔️ ${T("Meta – was gerade gespielt wird", "Meta – what people are playing")}</h2>
        <span class="flat">${T("Stand", "Updated")}: ${esc(EN ? M.stand_en : M.stand)} · ${num(M.chars, 0)} ${T("Charaktere", "characters")} · <a href="${M.quelle}" target="_blank" rel="noopener">poe.ninja Builds ↗</a></span></div>
      <p class="reco-intro">${T(
        "Die Anteile zeigen, wie viele der Top-Charaktere der Liga etwas benutzen. Was viele spielen, wird stark nachgefragt – deshalb steht bei den Meta-Uniques gleich der aktuelle Preis und die Entwicklung über 7 Tage.",
        "Shares show how many of the league's top characters use something. What many people play is in high demand – that is why the meta uniques list the current price and the 7-day trend right away.")}</p>
      ${rising.length ? `<div class="m-hint">📈 ${T("Meta-Uniques mit steigendem Preis:", "Meta uniques with rising prices:")} ${rising.map(u => `<b>${esc(u.n)}</b> <span class="up">${pct(u.it.c7)}</span>`).join(" · ")}</div>` : ""}
      <div class="m-grid">
        ${list("👑 " + T("Aszendenzen", "Ascendancies"), M.klassen, r => r[0])}
        ${list("✨ " + T("Haupt-Skills", "Main skills"), M.skills, r => r[0])}
        ${list("🌀 " + T("Spirit-Skills (Auren/Herolde)", "Spirit skills (auras/heralds)"), M.spirit, r => r[0])}
        ${list("🗡️ " + T("Waffen-Kombination", "Weapon setup"), M.waffen, r => EN ? r[1] : r[0])}
      </div>
      <h3 class="reco-sub">💎 ${T("Meta-Uniques & ihre Preise", "Meta uniques & their prices")}</h3>
      <div class="tablewrap"><table class="m-table"><thead><tr><th class="l">Item</th><th>${T("Genutzt", "Used")}</th><th>${T("Preis", "Price")}</th><th>${T("7 Tage", "7 days")}</th><th class="hide-m">${T("Verlauf", "Trend")}</th><th></th></tr></thead><tbody>${uRows}</tbody></table></div>
      <h3 class="reco-sub">🛡️ ${T("Seltene Items (Rares) in der Meta", "Rare items in the meta")}</h3>
      <p class="reco-intro flat">${T(
        "Für Rares gibt es keine festen Marktpreise – jedes hat andere Werte. Hier siehst du, welche Item-Arten als Rare getragen werden. „Preise ↗“ zeigt die günstigsten Angebote auf der Trade-Seite, „Finder“ öffnet den Item-Finder für diese Art.",
        "Rares have no fixed market price – every one rolls differently. This shows which item types are worn as rares. “Prices ↗” shows the cheapest listings on the trade site, “Finder” opens the item finder for that type.")}</p>
      <div class="card m-card m-rares">${rRows}</div>`;

    box.querySelectorAll("[data-fcat]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      try {
        const k = "poe2finder:state", s = JSON.parse(localStorage.getItem(k) || "null") || { budget: 5, instant: false, minq: 25, rows: [] };
        s.cat = a.dataset.fcat; localStorage.setItem(k, JSON.stringify(s));
      } catch (err) {}
      location.hash = "finder"; location.reload();
    }));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
