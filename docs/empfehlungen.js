// Empfehlungen von Claude – wird regelmäßig aktualisiert.
// aktion: kaufen | halten | verkaufen | spekulativ
// prognose: geschätzte Preisänderung in % (von/bis) im Zeitraum
// preisDiv / preisEx = Preis zum Zeitpunkt der Empfehlung (für "seit Empfehlung")
window.EMPFEHLUNGEN = {
  stand: "14.12.2026, Tag 4 der Liga",
  stand_en: "Dec 14, 2026, league day 4",
  intro: "Die Meta wird von Master at Arms (Charged Slash/Cyclone) und Infiltrator (Fallen) dominiert. Beide Builds brauchen kaum Uniques, sondern gute Rare-Waffen. Deshalb lohnt sich vor allem Crafting-Währung, die im Endgame gebraucht wird. Exalted verlieren stark an Wert, Divines sind der sichere Wertspeicher.",
  intro_en: "The meta is dominated by Master at Arms (Charged Slash/Cyclone) and Infiltrator (traps). Both builds need hardly any uniques but good rare weapons, so endgame crafting currency is the best investment. Exalted keep losing value, Divines are the safe store of value.",
  items: [
    { name: "Divine Orb", prognose: { von: 20, bis: 50, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "niedrig", preisEx: 152.4,
      warum: "Wertspeicher Nr. 1. In 7 Tagen +94 % gegenüber Exalted. Überschüssige Exalts regelmäßig in Divines tauschen.", warum_en: "Store of value #1. Up 94% against Exalted in 7 days. Regularly trade surplus Exalts into Divines." },
    { name: "Omen of Whittling", prognose: { von: 10, bis: 30, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 2.28,
      warum: "Wichtiges Endgame-Crafting-Omen mit riesigem Handelsvolumen, aktuell 24 % unter Wochenwert. Die Nachfrage steigt, sobald mehr Spieler craften. Rebound-Kandidat.", warum_en: "Key endgame crafting omen with huge trading volume, currently 24% below its weekly value. Demand grows as more players craft. Rebound candidate." },
    { name: "Perfect Jeweller's Orb", prognose: { von: 10, bis: 25, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 1.19,
      warum: "Wird für jedes Endgame-Item gebraucht, sehr liquide. Der Preis steigt stetig mit der Zahl der Spieler in den Maps.", warum_en: "Needed for every endgame item and very liquid. The price rises steadily with the number of players in maps." },
    { name: "Fracturing Orb", prognose: { von: 15, bis: 40, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 2.21,
      warum: "Kernstück für gecraftete Rare-Waffen, genau das, was die Meta-Builds brauchen. Bisher nur leicht gestiegen (+18 %), Luft nach oben.", warum_en: "Core of crafted rare weapons – exactly what the meta builds need. Only up 18% so far, room to grow." },
    { name: "Uncut Skill Gem (Level 20)", prognose: { von: -10, bis: 15, zeitraum: "1–2 Wochen" }, aktion: "halten", risiko: "mittel", preisDiv: 1.6,
      warum: "Jeder Build braucht Level-20-Gems fürs Endgame. Schon +192 % gestiegen, daher eher halten als nachkaufen.", warum_en: "Every build needs level 20 gems for the endgame. Already up 192%, so rather hold than buy more." },
    { name: "Hinekora's Lock", prognose: { von: 0, bis: 30, zeitraum: "1–2 Wochen" }, aktion: "halten", risiko: "mittel", preisDiv: 160.7,
      warum: "Langfristiger Wertspeicher für große Beträge. Nach +242 % in einer Woche jetzt aber nicht hinterherkaufen.", warum_en: "Long-term store of value for large amounts. After +242% in a week, don't chase it now." },
    { name: "Sevira's Devotion", prognose: { von: -30, bis: 60, zeitraum: "1–2 Wochen" }, aktion: "spekulativ", risiko: "hoch", preisDiv: 8.52,
      warum: "Lineage-Support mit −66 % in 7 Tagen und trotzdem viel Handel. Könnte zurückkommen, falls ein Build ihn entdeckt. Nur kleine Beträge.", warum_en: "Lineage support down 66% in 7 days but still heavily traded. Could come back if a build picks it up. Small amounts only." },
    { name: "Trickster's Shard", prognose: { von: -30, bis: 60, zeitraum: "1–2 Wochen" }, aktion: "spekulativ", risiko: "hoch", preisDiv: 4.17,
      warum: "−67 % nach dem Start-Hype. Für die neue Shadow-Klasse potenziell interessant. Reine Wette auf eine Erholung.", warum_en: "Down 67% after the launch hype. Potentially interesting for the new Shadow class. A pure bet on recovery." },
    { name: "Exalted Orb", prognose: { von: -40, bis: -20, zeitraum: "1–2 Wochen", ohneZiel: true }, aktion: "verkaufen", risiko: "niedrig", preisDiv: 0.00656,
      warum: "−81 % in 7 Tagen. Nicht horten, sondern ausgeben oder in Divines tauschen.", warum_en: "Down 81% in 7 days. Don't hoard them – spend them or trade them into Divines." },
    { name: "Omen of Abyssal Echoes", prognose: { von: -60, bis: -30, zeitraum: "1–2 Wochen" }, aktion: "verkaufen", risiko: "mittel", preisDiv: 2.23,
      warum: "+224 %. Abyss-Items spiken erfahrungsgemäß früh in der Liga und stürzen dann ab. Gewinne mitnehmen.", warum_en: "Up 224%. Abyss items usually spike early in a league and then crash. Take profits." },
    { name: "Atalui's Bloodletting", prognose: { von: -70, bis: -40, zeitraum: "1–2 Wochen" }, aktion: "verkaufen", risiko: "mittel", preisDiv: 22.4,
      warum: "+794 % in 7 Tagen, stark überhitzt. Wer eins hat, sollte jetzt verkaufen.", warum_en: "Up 794% in 7 days, heavily overheated. If you own one, sell now." }
  ],
  geheimIntro: "Günstige Chancen unter 1 Divine, ideal für kleines Budget. Tipp: lieber 3–4 Tipps mit je ein paar Exalted streuen als alles auf einen setzen. Preise in Exalted (Stand 14.12.2026, 21:30).",
  geheimIntro_en: "Cheap opportunities under 1 Divine, ideal for a small budget. Tip: spread a few Exalted over 3–4 tips rather than betting everything on one. Prices in Exalted (as of Dec 14, 2026, 21:30).",
  geheimtipps: [
    { name: "Greater Exalted Orb", aktion: "kaufen", risiko: "niedrig", preisEx: 14.1, prognose: { von: 10, bis: 30, zeitraum: "1–2 Wochen" },
      warum: "Standard-Upgrade beim Craften. Steigt seit Tagen stetig (+72 % in 7 Tagen) ohne Hype-Spitze und wird sehr viel gehandelt, also jederzeit schnell wieder verkaufbar.", warum_en: "Standard crafting upgrade. Rising steadily for days (+72% in 7 days) without a hype spike and very heavily traded, so easy to resell." },
    { name: "Greater Chaos Orb", aktion: "kaufen", risiko: "niedrig", preisEx: 15.6, prognose: { von: 10, bis: 30, zeitraum: "1–2 Wochen" },
      warum: "Gleiches Muster wie Greater Exalted: +80 % in 7 Tagen, über 900 Div Tagesvolumen. Die Nachfrage wächst mit jedem Spieler, der ins Endgame kommt.", warum_en: "Same pattern as Greater Exalted: +80% in 7 days with over 900 Div daily volume. Demand grows with every player reaching the endgame." },
    { name: "Incurable Hide", aktion: "kaufen", risiko: "mittel", preisEx: 51.2, prognose: { von: 5, bis: 30, zeitraum: "1–2 Wochen" },
      warum: "Das Crafting-Material mit dem größten Handelsvolumen unter 1 Divine. Stetiger Anstieg (+77 %) ohne Überhitzung.", warum_en: "The crafting material with the highest trading volume under 1 Divine. Steady rise (+77%) without overheating." },
    { name: "Deadly Fate", aktion: "kaufen", risiko: "mittel", preisEx: 47.5, prognose: { von: 0, bis: 40, zeitraum: "1–2 Wochen" },
      warum: "Die anderen Fate-Fragmente sind schon stark gestiegen (Victorious +101 %, Cowardly +153 %), Deadly Fate erst +45 %. Klassischer Nachzügler mit Aufholpotenzial.", warum_en: "The other Fate fragments have already risen sharply (Victorious +101%, Cowardly +153%), Deadly Fate only +45%. Classic laggard with catch-up potential." },
    { name: "Tul's Catalyst", aktion: "kaufen", risiko: "mittel", preisEx: 9.8, prognose: { von: 0, bis: 40, zeitraum: "1–2 Wochen" },
      warum: "Sehr billiger Einstieg. Andere Katalysatoren sind schon davongezogen (Reaver +157 %, Sibilant +116 %), Tul's hinkt mit +84 % hinterher.", warum_en: "Very cheap entry. Other catalysts have already taken off (Reaver +157%, Sibilant +116%), Tul's lags behind at +84%." },
    { name: "Omen of Sinistral Crystallisation", aktion: "spekulativ", risiko: "mittel", preisEx: 29.7, prognose: { von: -10, bis: 40, zeitraum: "1–2 Wochen" },
      warum: "Crafting-Omen nach −30 % Absturz, zieht in der letzten Stunde schon wieder an. Die Dextral-Variante kostet das Doppelte, hier ist Luft nach oben.", warum_en: "Crafting omen after a 30% drop, already picking up again in the last hour. The Dextral version costs twice as much – room to grow." }
  ],
  hinweis_en: "These are estimates, not guarantees. The league is only a few days old and prices swing a lot. Never put everything on one item. The forecasts are rough estimates based on trend, trading volume, meta and typical league patterns. Green or red next to the price shows how the item has moved since the recommendation.",
  hinweis: "Das sind Einschätzungen, keine Garantie. Die Liga ist erst wenige Tage alt und die Preise schwanken stark. Setz nie alles auf ein Item. Die Prognosen sind grobe Schätzungen auf Basis von Trend, Handelsvolumen, Meta und typischen Liga-Verläufen. Grün oder rot neben dem Preis zeigt, wie sich das Item seit der Empfehlung entwickelt hat."
};
