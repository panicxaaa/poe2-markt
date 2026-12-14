// Sprachumschaltung Deutsch / Englisch
(function () {
  "use strict";
  let lang = "de";
  try { lang = localStorage.getItem("poe2markt:lang") || "de"; } catch (e) {}
  if (lang !== "en") lang = "de";
  window.LANG = lang;
  window.LOC = lang === "en" ? "en-US" : "de-DE";
  document.documentElement.lang = lang;

  const EN = {
    // Reiter-Leiste & Kopf
    "Markt": "Market", "Normale (seltene) Bögen, Rüstungen usw. haben keine festen Marktpreise, weil jedes Rare andere Werte hat. Welche Rares in der Meta getragen werden und was sie kosten, findest du im Reiter": "Normal (rare) bows, armour etc. have no fixed market prices because every rare rolls differently. Which rares the meta uses and what they cost is in the tab", "Empfehlungen": "Recommendations", "Item-Finder": "Item Finder", "Marktanalyse": "Market Analysis",
    "↻ Aktualisieren": "↻ Refresh", "Liga:": "League:", "· Stand:": "· Updated:", "Stand": "Updated",
    "(vor {0} Min)": "({0} min ago)", "seit": "since", "24 Std": "24 h", "Beginn der Aufzeichnung": "start of tracking",
    "Einige Kategorien konnten beim letzten Abruf nicht geladen werden:": "Some categories could not be loaded in the last update:",
    "Noch keine Daten. Bitte den Workflow „Marktdaten aktualisieren“ einmal starten.": "No data yet. Please run the “Marktdaten aktualisieren” workflow once.",
    // Karten & Filter
    "📈 Steigt am stärksten": "📈 Biggest risers", "📉 Fällt am stärksten": "📉 Biggest fallers", "🔥 Momentum-Signale": "🔥 Momentum signals",
    "(1 Std)": "(1 h)", "(24 Std)": "(24 h)", "(7 Tage)": "(7 days)",
    "Noch keine Daten für diesen Zeitraum": "No data for this period yet", "Aktuell keine klaren Signale": "No clear signals right now",
    "Suchen … (z. B. divine, idol, hinekora)": "Search … (e.g. divine, idol, hinekora)",
    "Alles": "All", "Börse": "Exchange", "Uniques": "Uniques", "Alle Kategorien": "All categories",
    "Jeder Trend": "Any trend", "Nur steigend": "Rising only", "Nur fallend": "Falling only", "Nur mit Signal": "Signals only",
    "Zeitraum für Trend, Top-Listen und Sortierung": "Period for trend, top lists and sorting",
    "1 Std": "1 h", "7 Tage": "7 days", "Min. Div": "Min. Div", "Mindestpreis in Divine": "Minimum price in Divine",
    "nur aktiv gehandelt": "actively traded only", "★ nur Watchlist": "★ watchlist only", "Preise anzeigen in": "Show prices in",
    "Item": "Item", "Kategorie": "Category", "Preis": "Price", "Verlauf": "Trend", "Handel": "Volume",
    "Mehr anzeigen": "Show more", "Treffer": "results", "Keine Treffer – Filter lockern?": "No results – loosen the filters?",
    "Angeb.": "listings", "Watchlist": "Watchlist",
    "wenig Handel": "low volume", "Rebound?": "Rebound?", "Absturz": "Crash", "Momentum": "Momentum",
    // Kategorien
    "Währung": "Currency", "Fragmente": "Fragments", "Abyss": "Abyss", "Ungeschliffene Gems": "Uncut Gems",
    "Lineage-Supports": "Lineage Supports", "Essenzen": "Essences", "Soul Cores": "Soul Cores", "Idols": "Idols",
    "Runen": "Runes", "Omen": "Omens", "Expedition": "Expedition", "Liquid Emotions": "Liquid Emotions",
    "Katalysatoren": "Catalysts", "Verisium": "Verisium", "Forgemarks": "Forgemarks",
    "Unique Waffen": "Unique Weapons", "Unique Rüstungen": "Unique Armours", "Unique Schmuck": "Unique Accessories",
    "Unique Flasks": "Unique Flasks", "Unique Charms": "Unique Charms", "Unique Jewels": "Unique Jewels",
    "Unique Relikte": "Unique Relics", "Unique Tablets": "Unique Tablets",
    // Empfehlungen
    "Claudes Empfehlungen": "Claude's Recommendations", "Aktuell": "Current", "seit Empfehlung": "since recommendation",
    "seit Tipp": "since tip", "Risiko": "Risk", "niedrig": "low", "mittel": "medium", "hoch": "high",
    "Prognose": "Forecast", "bis": "to", "ca.": "approx.", "1–2 Wochen": "1–2 weeks", "3–7 Tage": "3–7 days",
    "Kaufen": "Buy", "Halten": "Hold", "Verkaufen": "Sell", "Spekulativ": "Speculative",
    "Geheimtipp": "Hidden gem", "Geheimtipp · spekulativ": "Hidden gem · speculative",
    "Geheimtipps – Low Budget (unter 1 Divine)": "Hidden gems – low budget (under 1 Divine)",
    "Automatische Signale": "Automatic Signals", "jede Stunde neu berechnet": "recalculated every hour",
    "📈 Kaufsignale": "📈 Buy signals", "🪙 Low-Budget-Signale (unter 1 Div)": "🪙 Low-budget signals (under 1 Div)",
    "🔄 Rebound-Kandidaten": "🔄 Rebound candidates", "🔥 Überhitzt – Verkaufen": "🔥 Overheated – sell", "Low Budget": "Low budget",
    "Diese Signale berechnet das Programm jede Stunde aus den Marktdaten, nach festen Regeln: Trend, Handelsvolumen, Überhitzung. Sie ergänzen meine Empfehlungen oben, kennen aber keine Meta oder Builds.":
      "These signals are recalculated every hour from the market data using fixed rules: trend, trading volume and overheating. They complement my recommendations above but know nothing about the meta or builds.",
    // Item-Finder
    "Item-Finder – Preis-Leistung": "Item Finder – Best Value", "Liga": "League",
    "💪 Stärkste Items im Budget": "💪 Strongest items within budget",
    "GUIDE_BEST": "<b>Opened on the trade site:</b> all items that reach at least <b>{0} points</b> (your minimum quality) – <b>cheapest first</b>. The first entries are your best value for money. Too few results? Set minimum quality to “Loose”. Too weak? Set it to “Strict”.",
    "GUIDE_STRONG": "<b>Opened on the trade site:</b> all items within your budget. <b>Important:</b> the trade site always sorts by price at first – click once on the line <b>“Sum: …”</b> on any item. Then the items with the <b>most points</b> are on top and you can see what the extra points cost.",
    "FINDER_INTRO": "Choose the item type and the stats you need, and set how important each stat is to you (0–10). <b>“Find best value”</b> opens the official trade site with every item that reaches your minimum quality, cheapest first. <b>“Strongest items within budget”</b> shows the best items you can afford.",
    "Item-Art": "Item type", "Budget (Divine)": "Budget (Divine)", "Vorlage": "Template", "Mindestqualität": "Minimum quality",
    "Alle Items": "All items", "Locker": "Loose", "Normal": "Normal", "Streng (nur starke Items)": "Strict (strong items only)",
    "nur Sofortkauf": "instant buyout only", "Wert": "Stat", "Wichtigkeit": "Importance", "Mindestwert": "Minimum value", "(optional)": "(optional)",
    "+ Wert hinzufügen": "+ Add stat", "🏆 Beste Preis-Leistung suchen": "🏆 Find best value",
    "💰 Günstigste mit Mindestwerten": "💰 Cheapest with minimum stats",
    "📋 Anfrage für Claude kopieren (Top 5 mit Begründung)": "📋 Copy request for Claude (top 5 with reasons)",
    "📥 Ergebnisse auswerten – Top 5": "📥 Analyze results – top 5",
    "PASTE_HELP": "How it works: 1. Click “Find best value” above. 2. On the trade site, scroll all the way down so more listings load. 3. Press <b>Ctrl+A</b> and <b>Ctrl+C</b>. 4. Paste below with <b>Ctrl+V</b>. The page then ranks all listings by value.",
    "Hier den kopierten Text der Trade-Seite einfügen (Strg+V) …": "Paste the copied text from the trade site here (Ctrl+V) …",
    "RANK_HELP": "<b>How ranking works:</b> each stat earns points = value on the item × importance. Points are normalised so a strong roll at importance 1 gives about 100 points, so e.g. 40% resistance and +1 skill level count fairly against each other. “Find best value” shows all items from your minimum quality up, cheapest first. “Strongest items within budget” shows everything up to your budget – after one click on “Sum”, strongest first. “Cheapest with minimum stats” shows the cheapest items that meet all minimum values you entered. Results come live from the official market.",
    "Noch keine Werte – füg einen hinzu oder wähl eine Vorlage.": "No stats yet – add one or pick a template.",
    "Entfernen": "Remove", "≈ {0} Exalted": "≈ {0} Exalted",
    "Bitte mindestens einen Wert mit Wichtigkeit über 0 wählen.": "Please pick at least one stat with importance above 0.",
    "Bitte mindestens einen Wert wählen.": "Please pick at least one stat.",
    "✅ Kopiert! Füg den Text jetzt im Chat mit Claude ein (Strg+V) und schick ihn ab.": "✅ Copied! Now paste it into your chat with Claude (Ctrl+V) and send it.",
    "Automatisches Kopieren ging nicht. Markier den Text und kopier ihn von Hand (Strg+A, Strg+C):": "Automatic copy failed. Select the text and copy it manually (Ctrl+A, Ctrl+C):",
    "Im eingefügten Text habe ich keine Angebote erkannt. Bitte auf der Trade-Seite Strg+A und Strg+C drücken, wenn die Angebote geladen sind, und alles einfügen.":
      "No listings found in the pasted text. On the trade site, press Ctrl+A and Ctrl+C once the listings have loaded, then paste everything.",
    "{0} Angebote erkannt, aber keins passt ins Budget oder hat einen bekannten Preis.": "{0} listings found, but none fits the budget or has a known price.",
    "{0} Angebote erkannt · {1} aussortiert (zu teuer, zu schwach oder unbekannte Währung) · Budget: {2}": "{0} listings found · {1} filtered out (too expensive, too weak or unknown currency) · Budget: {2}",
    "keins": "none", "Bestes Verhältnis aus Punkten und Preis in deiner Auswahl.": "Best ratio of points to price in your selection.",
    "{0} Punkte ({1} % vom stärksten Angebot) für {2} Ex → {3} Punkte pro Exalted.": "{0} points ({1}% of the strongest listing) for {2} Ex → {3} points per Exalted.",
    "Deine Wunschwerte:": "Your wanted stats:", "Bonus:": "Bonus:", "Preis ist verhandelbar (Asking Price).": "Price is negotiable (asking price).",
    "⚠ Verkäufer ist gerade AFK.": "⚠ Seller is currently AFK.", "Punkte": "Points", "Alle Werte anzeigen": "Show all stats",
    "Zur Trade-Suche ↗": "Open trade search ↗", "Verkäufer": "Seller", "Name kopieren": "Copy name", "✓ kopiert": "✓ copied",
    "TRADE_TIP": "Tip: on the trade site, press <b>Ctrl+F</b> and search for the seller's name to find the item instantly and use “Travel to Hideout” or “Whisper”.",
    // Item-Finder: Item-Arten
    "Schmuck": "Jewellery", "Ring": "Ring", "Amulett": "Amulet", "Gürtel": "Belt", "Rüstung": "Armour", "Helm": "Helmet",
    "Brustrüstung": "Body armour", "Handschuhe": "Gloves", "Stiefel": "Boots", "Schild": "Shield", "Buckler": "Buckler",
    "Fokus": "Focus", "Köcher": "Quiver", "Waffen": "Weapons", "Bogen": "Bow", "Armbrust": "Crossbow",
    "Einhand-Schwert": "One-hand sword", "Zweihand-Schwert": "Two-hand sword", "Einhand-Axt": "One-hand axe", "Zweihand-Axt": "Two-hand axe",
    "Einhand-Streitkolben": "One-hand mace", "Zweihand-Streitkolben": "Two-hand mace", "Speer": "Spear",
    "Kampfstab (Quarterstaff)": "Quarterstaff", "Dolch": "Dagger", "Klaue": "Claw", "Flegel": "Flail",
    "Zauberstab (Wand)": "Wand", "Stab (Staff)": "Staff", "Zepter": "Sceptre", "Sonstiges": "Other", "Juwel": "Jewel",
    // Item-Finder: Vorlagen
    "– Vorlage wählen –": "– choose a template –",
    "Blitz-Ring (Lightning Res, Chaos Res, Blitzschaden)": "Lightning ring (lightning res, chaos res, lightning damage)",
    "Resistenz-Ring (alle Res + Leben)": "Resistance ring (all res + life)", "Brustrüstung (Leben + Res)": "Body armour (life + res)",
    "Stiefel (Movespeed + Leben + Res)": "Boots (movement speed + life + res)", "Nahkampfwaffe (Master at Arms)": "Melee weapon (Master at Arms)",
    "Bogen (Physisch + Projektile)": "Bow (physical + projectiles)",
    // Item-Finder: Werte
    "Resistenzen": "Resistances", "Leben & Verteidigung": "Life & defence", "Attribute": "Attributes", "Schaden": "Damage", "Skill-Level": "Skill levels",
    "Feuer-Resistenz": "Fire resistance", "Kälte-Resistenz": "Cold resistance", "Blitz-Resistenz (Lightning)": "Lightning resistance",
    "Chaos-Resistenz": "Chaos resistance", "Elementar-Resistenzen gesamt": "Total elemental resistance", "Alle Resistenzen gesamt (inkl. Chaos)": "Total resistance (incl. chaos)",
    "Maximales Leben": "Maximum life", "Maximales Mana": "Maximum mana", "Energy Shield (flach)": "Energy shield (flat)", "Energy Shield (% erhöht)": "Energy shield (% increased)",
    "Rüstung (flach)": "Armour (flat)", "Rüstung (% erhöht)": "Armour (% increased)", "Ausweichen (flach)": "Evasion (flat)", "Ausweichen (% erhöht)": "Evasion (% increased)",
    "Spirit": "Spirit", "Lebensregeneration pro Sek.": "Life regeneration per second", "Stun Threshold": "Stun threshold", "Bewegungsgeschwindigkeit": "Movement speed",
    "Stärke": "Strength", "Geschick (Dexterity)": "Dexterity", "Intelligenz": "Intelligence", "Alle Attribute": "All attributes",
    "Blitzschaden zu Angriffen (flach)": "Lightning damage to attacks (flat)", "Feuerschaden zu Angriffen (flach)": "Fire damage to attacks (flat)",
    "Kälteschaden zu Angriffen (flach)": "Cold damage to attacks (flat)", "Physischer Schaden zu Angriffen (flach)": "Physical damage to attacks (flat)",
    "Waffe: Blitzschaden (flach)": "Weapon: lightning damage (flat)", "Waffe: Feuerschaden (flach)": "Weapon: fire damage (flat)",
    "Waffe: Kälteschaden (flach)": "Weapon: cold damage (flat)", "Waffe: Physischer Schaden (flach)": "Weapon: physical damage (flat)",
    "Physischer Schaden (% erhöht)": "Physical damage (% increased)", "Blitzschaden (% erhöht)": "Lightning damage (% increased)",
    "Feuerschaden (% erhöht)": "Fire damage (% increased)", "Kälteschaden (% erhöht)": "Cold damage (% increased)", "Chaosschaden (% erhöht)": "Chaos damage (% increased)",
    "Elementarschaden mit Angriffen (%)": "Elemental damage with attacks (%)", "Zauberschaden (% erhöht)": "Spell damage (% increased)",
    "Angriffsgeschwindigkeit": "Attack speed", "Zaubergeschwindigkeit": "Cast speed", "Kritische Trefferchance (%)": "Critical hit chance (%)",
    "Kritischer Schadensbonus (%)": "Critical damage bonus (%)", "Genauigkeit (Accuracy)": "Accuracy",
    "+ Level aller Skills": "+ level of all skills", "+ Level aller Nahkampf-Skills": "+ level of all melee skills", "+ Level aller Projektil-Skills": "+ level of all projectile skills",
    "+ Level aller Zauber-Skills": "+ level of all spell skills", "+ Level aller Angriffs-Skills": "+ level of all attack skills", "+ Level aller Minion-Skills": "+ level of all minion skills",
    "Seltenheit gefundener Items": "Rarity of items found", "Mana-Regeneration (%)": "Mana regeneration (%)",
    "Leben-Leech (physisch)": "Life leech (physical)", "Mana-Leech (physisch)": "Mana leech (physical)",
  };
  const DE = {
    "GUIDE_BEST": "<b>Auf der Trade-Seite geöffnet:</b> alle Items, die mindestens <b>{0} Punkte</b> erreichen (deine Mindestqualität) – <b>die günstigsten zuerst</b>. Die ersten Einträge sind deine beste Preis-Leistung. Zu wenige Treffer? Mindestqualität auf „Locker“ stellen. Zu schwach? Auf „Streng“.",
    "GUIDE_STRONG": "<b>Auf der Trade-Seite geöffnet:</b> alle Items in deinem Budget. <b>Wichtig:</b> Die Trade-Seite sortiert zuerst immer nach Preis – klick einmal auf die Zeile <b>„Sum: …“</b> bei irgendeinem Item. Dann stehen die Items mit den <b>meisten Punkten</b> oben, und du siehst, was die Extra-Punkte kosten.",
    "FINDER_INTRO": "Wähl die Item-Art und die Werte, die du brauchst, und sag, wie wichtig dir jeder Wert ist (0–10). <b>„Beste Preis-Leistung“</b> öffnet die offizielle Trade-Seite mit allen Items, die deine Mindestqualität erreichen, die günstigsten zuerst. <b>„Stärkste Items im Budget“</b> zeigt die besten Items, die du dir leisten kannst.",
    "PASTE_HELP": "So geht's: 1. Oben auf „Beste Preis-Leistung suchen“ klicken. 2. Auf der Trade-Seite einmal ganz nach unten scrollen, damit mehr Angebote laden. 3. <b>Strg+A</b> und <b>Strg+C</b> drücken. 4. Hier unten mit <b>Strg+V</b> einfügen. Eure Seite rankt dann alle Angebote nach Preis-Leistung.",
    "RANK_HELP": "<b>So wird gerankt:</b> Jeder Wert bekommt Punkte = Wert auf dem Item × Wichtigkeit. Die Punkte sind so normiert, dass ein starker Wurf bei Wichtigkeit 1 etwa 100 Punkte bringt. So zählen z. B. 40 % Resistenz und 1 Skill-Level fair gegeneinander. „Beste Preis-Leistung“ zeigt alle Items ab deiner Mindestqualität, die günstigsten zuerst. „Stärkste Items im Budget“ zeigt alles bis zu deinem Budget – nach einem Klick auf „Sum“ die stärksten zuerst. „Günstigste mit Mindestwerten“ zeigt die billigsten Items, die alle eingetragenen Mindestwerte erfüllen. Die Ergebnisse kommen live vom offiziellen Markt.",
    "TRADE_TIP": "Tipp: Auf der Trade-Seite mit <b>Strg+F</b> nach dem Verkäufernamen suchen, dann siehst du das Item sofort und kannst „Travel to Hideout“ bzw. „Whisper“ nutzen.",
  };
  const NOTE_EN = 'Data: <a href="https://poe.ninja/poe2/economy" target="_blank" rel="noopener">poe.ninja</a>, fetched automatically every hour. ' +
    '“Volume” = trading volume in Divine (exchange) or number of listings (uniques). Signals are calculated automatically and are no guarantee: ' +
    '<b>Momentum</b> = rising over 24 h and 7 days, <b>Rebound?</b> = rising slightly again after a big crash, <b>Crash</b> = falling sharply, ' +
    '<b>low volume</b> = price unreliable. 1 h and 24 h values appear once enough history has been collected.';

  window.t = function (s, ...a) {
    let r = (lang === "en" && EN[s] != null) ? EN[s] : (DE[s] != null ? DE[s] : s);
    a.forEach((v, i) => { r = r.split("{" + i + "}").join(v); });
    return r;
  };
  window.L = function (o, f) { return o ? ((lang === "en" && o[f + "_en"]) || o[f] || "") : ""; };
  window.setLang = function (l) { try { localStorage.setItem("poe2markt:lang", l); } catch (e) {} location.reload(); };

  // Feste Texte der Seite übersetzen (einmal, bevor die Skripte Inhalte erzeugen)
  window.i18nStatic = function () {
    const btn = document.getElementById("langBtn");
    if (btn) btn.querySelectorAll(".fl").forEach(a => a.classList.toggle("on", a.dataset.l === lang));
    if (lang !== "en") return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (n.parentElement && /^(SCRIPT|STYLE)$/.test(n.parentElement.tagName)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const s = n.nodeValue.trim();
      if (s && EN[s] != null) n.nodeValue = n.nodeValue.replace(s, EN[s]);
    });
    document.querySelectorAll("[placeholder],[title]").forEach(el => {
      ["placeholder", "title"].forEach(a => { const v = el.getAttribute(a); if (v && EN[v] != null) el.setAttribute(a, EN[v]); });
    });
    const note = document.getElementById("mnote");
    if (note) note.innerHTML = NOTE_EN;
  };
})();
