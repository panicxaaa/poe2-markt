// Item-Finder: gewichtete Suche nach Preis-Leistung auf der offiziellen PoE2-Trade-Seite.
// Die Werte-IDs stammen aus https://www.pathofexile.com/api/trade2/data/stats (Stand 14.12.2026).
(function () {
  "use strict";

  // [Label, Trade-ID, Normierung (≈ 100 / starker Wurf), Gruppe]
  const STATS = [
    ["Feuer-Resistenz", "pseudo.pseudo_total_fire_resistance", 2.2, "Resistenzen"],
    ["Kälte-Resistenz", "pseudo.pseudo_total_cold_resistance", 2.2, "Resistenzen"],
    ["Blitz-Resistenz (Lightning)", "pseudo.pseudo_total_lightning_resistance", 2.2, "Resistenzen"],
    ["Chaos-Resistenz", "pseudo.pseudo_total_chaos_resistance", 3.7, "Resistenzen"],
    ["Elementar-Resistenzen gesamt", "pseudo.pseudo_total_elemental_resistance", 0.8, "Resistenzen"],
    ["Alle Resistenzen gesamt (inkl. Chaos)", "pseudo.pseudo_total_resistance", 0.7, "Resistenzen"],

    ["Maximales Leben", "pseudo.pseudo_total_life", 0.8, "Leben & Verteidigung"],
    ["Maximales Mana", "pseudo.pseudo_total_mana", 0.7, "Leben & Verteidigung"],
    ["Energy Shield (flach)", "pseudo.pseudo_total_energy_shield", 1.0, "Leben & Verteidigung"],
    ["Energy Shield (% erhöht)", "pseudo.pseudo_increased_energy_shield", 1.0, "Leben & Verteidigung"],
    ["Rüstung (flach)", "explicit.stat_809229260", 0.5, "Leben & Verteidigung"],
    ["Rüstung (% erhöht)", "explicit.stat_2866361420", 1.0, "Leben & Verteidigung"],
    ["Ausweichen (flach)", "explicit.stat_2144192055", 0.5, "Leben & Verteidigung"],
    ["Ausweichen (% erhöht)", "explicit.stat_2106365538", 1.0, "Leben & Verteidigung"],
    ["Spirit", "explicit.stat_3981240776", 2.0, "Leben & Verteidigung"],
    ["Lebensregeneration pro Sek.", "explicit.stat_3325883026", 3.3, "Leben & Verteidigung"],
    ["Stun Threshold", "explicit.stat_915769802", 0.5, "Leben & Verteidigung"],
    ["Bewegungsgeschwindigkeit", "pseudo.pseudo_increased_movement_speed", 3.3, "Leben & Verteidigung"],

    ["Stärke", "pseudo.pseudo_total_strength", 3.3, "Attribute"],
    ["Geschick (Dexterity)", "pseudo.pseudo_total_dexterity", 3.3, "Attribute"],
    ["Intelligenz", "pseudo.pseudo_total_intelligence", 3.3, "Attribute"],
    ["Alle Attribute", "pseudo.pseudo_total_all_attributes", 6.6, "Attribute"],

    ["Blitzschaden zu Angriffen (flach)", "explicit.stat_1754445556", 5.0, "Schaden"],
    ["Feuerschaden zu Angriffen (flach)", "explicit.stat_1573130764", 5.5, "Schaden"],
    ["Kälteschaden zu Angriffen (flach)", "explicit.stat_4067062424", 5.5, "Schaden"],
    ["Physischer Schaden zu Angriffen (flach)", "explicit.stat_3032590688", 8.0, "Schaden"],
    ["Waffe: Blitzschaden (flach)", "explicit.stat_3336890334", 1.0, "Schaden"],
    ["Waffe: Feuerschaden (flach)", "explicit.stat_709508406", 1.0, "Schaden"],
    ["Waffe: Kälteschaden (flach)", "explicit.stat_1037193709", 1.0, "Schaden"],
    ["Waffe: Physischer Schaden (flach)", "explicit.stat_1940865751", 1.5, "Schaden"],
    ["Physischer Schaden (% erhöht)", "explicit.stat_1509134228", 0.7, "Schaden"],
    ["Blitzschaden (% erhöht)", "explicit.stat_2231156303", 2.5, "Schaden"],
    ["Feuerschaden (% erhöht)", "explicit.stat_3962278098", 2.5, "Schaden"],
    ["Kälteschaden (% erhöht)", "explicit.stat_3291658075", 2.5, "Schaden"],
    ["Chaosschaden (% erhöht)", "explicit.stat_736967255", 2.5, "Schaden"],
    ["Elementarschaden mit Angriffen (%)", "explicit.stat_387439868", 2.5, "Schaden"],
    ["Zauberschaden (% erhöht)", "explicit.stat_2974417149", 1.25, "Schaden"],
    ["Angriffsgeschwindigkeit", "explicit.stat_681332047", 4.0, "Schaden"],
    ["Zaubergeschwindigkeit", "explicit.stat_2891184298", 3.3, "Schaden"],
    ["Kritische Trefferchance (%)", "explicit.stat_587431675", 2.5, "Schaden"],
    ["Kritischer Schadensbonus (%)", "explicit.stat_3556824919", 2.5, "Schaden"],
    ["Genauigkeit (Accuracy)", "explicit.stat_803737631", 0.33, "Schaden"],

    ["+ Level aller Skills", "explicit.stat_4283407333", 33, "Skill-Level"],
    ["+ Level aller Nahkampf-Skills", "explicit.stat_9187492", 33, "Skill-Level"],
    ["+ Level aller Projektil-Skills", "explicit.stat_1202301673", 33, "Skill-Level"],
    ["+ Level aller Zauber-Skills", "explicit.stat_124131830", 33, "Skill-Level"],
    ["+ Level aller Angriffs-Skills", "explicit.stat_3035140377", 33, "Skill-Level"],
    ["+ Level aller Minion-Skills", "explicit.stat_2162097452", 33, "Skill-Level"],

    ["Seltenheit gefundener Items", "explicit.stat_3917489142", 4.0, "Sonstiges"],
    ["Mana-Regeneration (%)", "explicit.stat_789117908", 1.6, "Sonstiges"],
    ["Leben-Leech (physisch)", "explicit.stat_2557965901", 12, "Sonstiges"],
    ["Mana-Leech (physisch)", "explicit.stat_707457662", 12, "Sonstiges"],
  ];
  const BY_ID = Object.fromEntries(STATS.map(s => [s[1], s]));

  const CATS = [
    ["Schmuck", [["accessory.ring", "Ring"], ["accessory.amulet", "Amulett"], ["accessory.belt", "Gürtel"]]],
    ["Rüstung", [["armour.helmet", "Helm"], ["armour.chest", "Brustrüstung"], ["armour.gloves", "Handschuhe"], ["armour.boots", "Stiefel"],
                 ["armour.shield", "Schild"], ["armour.buckler", "Buckler"], ["armour.focus", "Fokus"], ["armour.quiver", "Köcher"]]],
    ["Waffen", [["weapon.bow", "Bogen"], ["weapon.crossbow", "Armbrust"], ["weapon.onesword", "Einhand-Schwert"], ["weapon.twosword", "Zweihand-Schwert"],
                ["weapon.oneaxe", "Einhand-Axt"], ["weapon.twoaxe", "Zweihand-Axt"], ["weapon.onemace", "Einhand-Streitkolben"], ["weapon.twomace", "Zweihand-Streitkolben"],
                ["weapon.spear", "Speer"], ["weapon.warstaff", "Kampfstab (Quarterstaff)"], ["weapon.dagger", "Dolch"], ["weapon.claw", "Klaue"],
                ["weapon.flail", "Flegel"], ["weapon.wand", "Zauberstab (Wand)"], ["weapon.staff", "Stab (Staff)"], ["weapon.sceptre", "Zepter"]]],
    ["Sonstiges", [["jewel", "Juwel"]]],
  ];

  const PRESETS = {
    "": { label: "– Vorlage wählen –" },
    blitzring: { label: "Blitz-Ring (Lightning Res, Chaos Res, Blitzschaden)", cat: "accessory.ring",
      rows: [["pseudo.pseudo_total_lightning_resistance", 6], ["pseudo.pseudo_total_chaos_resistance", 5], ["explicit.stat_1754445556", 7]] },
    resring: { label: "Resistenz-Ring (alle Res + Leben)", cat: "accessory.ring",
      rows: [["pseudo.pseudo_total_elemental_resistance", 8], ["pseudo.pseudo_total_chaos_resistance", 5], ["pseudo.pseudo_total_life", 6]] },
    lebenbrust: { label: "Brustrüstung (Leben + Res)", cat: "armour.chest",
      rows: [["pseudo.pseudo_total_life", 9], ["pseudo.pseudo_total_elemental_resistance", 7], ["explicit.stat_2866361420", 4]] },
    stiefel: { label: "Stiefel (Movespeed + Leben + Res)", cat: "armour.boots",
      rows: [["pseudo.pseudo_increased_movement_speed", 10], ["pseudo.pseudo_total_life", 6], ["pseudo.pseudo_total_elemental_resistance", 6]] },
    nahkampf: { label: "Nahkampfwaffe (Master at Arms)", cat: "weapon.onesword",
      rows: [["explicit.stat_1509134228", 8], ["explicit.stat_1940865751", 8], ["explicit.stat_681332047", 6], ["explicit.stat_587431675", 4]] },
    bogen: { label: "Bogen (Physisch + Projektile)", cat: "weapon.bow",
      rows: [["explicit.stat_1509134228", 8], ["explicit.stat_1940865751", 8], ["explicit.stat_1202301673", 7], ["explicit.stat_681332047", 5]] },
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem("poe2finder:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("poe2finder:" + k, JSON.stringify(v)); } catch (e) {} },
  };
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function init() {
    const box = document.getElementById("finder");
    if (!box) return;
    const D = window.MARKT_DATEN || {};
    const league = D.league || "Conquerors of Wraeclast";
    const epd = D.exPerDiv || null;

    let st = store.get("state", null) || { cat: "accessory.ring", budget: 5, instant: false,
      rows: [["pseudo.pseudo_total_lightning_resistance", 6], ["pseudo.pseudo_total_chaos_resistance", 5], ["explicit.stat_1754445556", 7]] };
    st.rows = st.rows.map(r => [r[0], r[1] ?? 5, r[2] ?? ""]);

    const catOpts = CATS.map(([g, list]) => `<optgroup label="${esc(g)}">${list.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join("")}</optgroup>`).join("");
    const groups = [...new Set(STATS.map(s => s[3]))];
    const statOpts = groups.map(g => `<optgroup label="${esc(g)}">${STATS.filter(s => s[3] === g).map(s => `<option value="${s[1]}">${esc(s[0])}</option>`).join("")}</optgroup>`).join("");

    box.innerHTML = `
      <div class="reco-head"><h2>🔎 Item-Finder – Preis-Leistung</h2><span class="flat">Liga: ${esc(league)}</span></div>
      <p class="reco-intro">Wähl die Item-Art und die Werte, die du brauchst, und sag, wie wichtig dir jeder Wert ist (0–10).
        Der Finder öffnet die offizielle Trade-Seite so eingestellt, dass oben die Items mit den <b>meisten Punkten für dein Budget</b> stehen.</p>
      <div class="f-grid">
        <label>Item-Art<select id="f-cat">${catOpts}</select></label>
        <label>Budget (Divine)<input id="f-budget" type="number" min="0" step="0.5"><small id="f-budget-ex" class="flat"></small></label>
        <label>Vorlage<select id="f-preset">${Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${esc(p.label)}</option>`).join("")}</select></label>
        <label class="chk f-chk"><input type="checkbox" id="f-instant"> nur Sofortkauf</label>
      </div>
      <table class="f-table"><thead><tr><th class="l">Wert</th><th>Wichtigkeit</th><th>Mindestwert <span class="flat">(optional)</span></th><th></th></tr></thead><tbody id="f-rows"></tbody></table>
      <button class="f-btn f-add" id="f-add">+ Wert hinzufügen</button>
      <div class="f-actions">
        <button class="f-btn f-main" id="f-best">🏆 Beste Preis-Leistung suchen</button>
        <button class="f-btn" id="f-cheap">💰 Günstigste mit Mindestwerten</button>
        <button class="f-btn f-claude" id="f-copy">📋 Anfrage für Claude kopieren (Top 5 mit Begründung)</button>
      </div>
      <div id="f-copied" class="f-help"></div>
      <p class="flat f-help"><b>So wird gerankt:</b> Jeder Wert bekommt Punkte = Wert auf dem Item × Wichtigkeit. Die Punkte sind so normiert, dass ein starker Wurf
        bei Wichtigkeit 1 etwa 100 Punkte bringt. So zählen z. B. 40 % Resistenz und 1 Skill-Level fair gegeneinander.
        „Beste Preis-Leistung“ zeigt alle Items bis zu deinem Budget, sortiert nach den meisten Punkten.
        „Günstigste mit Mindestwerten“ zeigt die billigsten Items, die alle eingetragenen Mindestwerte erfüllen.
        Die Ergebnisse kommen live vom offiziellen Markt.</p>`;

    const $ = s => box.querySelector(s);
    $("#f-cat").value = st.cat;
    $("#f-budget").value = st.budget;
    $("#f-instant").checked = !!st.instant;

    function save() { store.set("state", st); }
    function budgetHint() {
      const b = parseFloat(st.budget);
      $("#f-budget-ex").textContent = (epd && b > 0) ? `≈ ${Math.round(b * epd).toLocaleString("de-DE")} Exalted` : "";
    }
    function renderRows() {
      $("#f-rows").innerHTML = st.rows.map((r, i) => `<tr>
        <td class="l"><select data-i="${i}" data-k="0">${statOpts}</select></td>
        <td><input type="range" min="0" max="10" step="1" value="${r[1]}" data-i="${i}" data-k="1"> <b class="f-w">${r[1]}</b></td>
        <td><input type="number" class="f-min" placeholder="–" value="${esc(r[2])}" data-i="${i}" data-k="2"></td>
        <td><button class="f-del" data-del="${i}" title="Entfernen">✕</button></td></tr>`).join("") ||
        '<tr><td colspan="4" class="flat">Noch keine Werte – füg einen hinzu oder wähl eine Vorlage.</td></tr>';
      $("#f-rows").querySelectorAll("select").forEach(s => { s.value = st.rows[+s.dataset.i][0]; });
      $("#f-rows").querySelectorAll("[data-k]").forEach(el => el.addEventListener("input", () => {
        const i = +el.dataset.i, k = +el.dataset.k;
        st.rows[i][k] = k === 1 ? +el.value : el.value;
        if (k === 1) el.parentElement.querySelector(".f-w").textContent = el.value;
        save();
      }));
      $("#f-rows").querySelectorAll("[data-del]").forEach(b => b.onclick = () => { st.rows.splice(+b.dataset.del, 1); save(); renderRows(); });
    }

    $("#f-cat").onchange = e => { st.cat = e.target.value; save(); };
    $("#f-budget").oninput = e => { st.budget = e.target.value; save(); budgetHint(); };
    $("#f-instant").onchange = e => { st.instant = e.target.checked; save(); };
    $("#f-add").onclick = () => { st.rows.push(["pseudo.pseudo_total_life", 5, ""]); save(); renderRows(); };
    $("#f-preset").onchange = e => {
      const p = PRESETS[e.target.value]; if (!p || !p.rows) return;
      st.cat = p.cat; st.rows = p.rows.map(r => [r[0], r[1], ""]);
      $("#f-cat").value = st.cat; save(); renderRows();
    };

    function baseQuery() {
      const filters = {
        type_filters: { filters: { category: { option: st.cat }, rarity: { option: "nonunique" } } },
      };
      const b = parseFloat(st.budget);
      if (b > 0) {
        filters.trade_filters = { filters: { price: epd ? { max: Math.round(b * epd) } : { max: b, option: "divine" } } };
      }
      return { status: { option: st.instant ? "securable" : "online" }, filters };
    }
    function tradeUrl(q) {
      return "https://www.pathofexile.com/trade2/search/poe2/" + encodeURIComponent(league) + "?q=" + encodeURIComponent(JSON.stringify(q));
    }
    function open(q) { window.open(tradeUrl(q), "_blank", "noopener"); }
    function bestQuery() {
      const rows = st.rows.filter(r => r[1] > 0 && BY_ID[r[0]]);
      if (!rows.length) return null;
      const q = baseQuery();
      q.stats = [{ type: "weight", value: { min: 1 },
        filters: rows.map(r => ({ id: r[0], value: { weight: +(r[1] * BY_ID[r[0]][2]).toFixed(2) } })) }];
      const and = st.rows.filter(r => r[2] !== "" && !isNaN(parseFloat(r[2])) && BY_ID[r[0]]);
      if (and.length) q.stats.push({ type: "and", filters: and.map(r => ({ id: r[0], value: { min: parseFloat(r[2]) } })) });
      return { query: q, sort: { "statgroup.0": "desc" } };
    }
    $("#f-best").onclick = () => {
      const q = bestQuery();
      if (!q) { alert("Bitte mindestens einen Wert mit Wichtigkeit über 0 wählen."); return; }
      open(q);
    };
    $("#f-cheap").onclick = () => {
      const rows = st.rows.filter(r => BY_ID[r[0]]);
      if (!rows.length) { alert("Bitte mindestens einen Wert wählen."); return; }
      const q = baseQuery();
      q.stats = [{ type: "and", filters: rows.map(r => {
        const m = parseFloat(r[2]);
        return { id: r[0], value: isNaN(m) ? {} : { min: m } };
      }) }];
      open({ query: q, sort: { price: "asc" } });
    };

    $("#f-copy").onclick = async () => {
      const q = bestQuery();
      if (!q) { alert("Bitte mindestens einen Wert mit Wichtigkeit über 0 wählen."); return; }
      const catLabel = (CATS.flatMap(c => c[1]).find(c => c[0] === st.cat) || [st.cat, st.cat])[1];
      const lines = st.rows.filter(r => BY_ID[r[0]]).map(r =>
        `- ${BY_ID[r[0]][0]}: Wichtigkeit ${r[1]}/10` + ((r[2] !== "" && !isNaN(parseFloat(r[2]))) ? `, mindestens ${r[2]}` : ""));
      const txt = `Claude, such mir bitte die Top 5 nach Preis-Leistung:\n` +
        `Item-Art: ${catLabel}\nBudget: ${st.budget || "egal"} Divine${st.instant ? " (nur Sofortkauf)" : ""}\nLiga: ${league}\n` +
        `Werte:\n${lines.join("\n")}\n` +
        `Sortier überteuerte und unbrauchbare Items aus und begründe deine Auswahl.\nTrade-Suche: ${tradeUrl(q)}`;
      let ok = false;
      try { await navigator.clipboard.writeText(txt); ok = true; } catch (e) {}
      $("#f-copied").innerHTML = ok
        ? "✅ Kopiert! Füg den Text jetzt im Chat mit Claude ein (Strg+V) und schick ihn ab."
        : `Automatisches Kopieren ging nicht. Markier den Text und kopier ihn von Hand (Strg+A, Strg+C):<br><textarea rows="9" style="width:100%;background:#221e1a;color:#ece4d8;border:1px solid #332d27;border-radius:7px">${esc(txt)}</textarea>`;
    };

    budgetHint();
    renderRows();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
