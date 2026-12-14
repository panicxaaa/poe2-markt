// Empfehlungen von Claude – wird regelmäßig aktualisiert.
// aktion: kaufen | halten | verkaufen | spekulativ
// prognose: geschätzte Preisänderung in % (von/bis) im Zeitraum
// preisDiv / preisEx = Preis zum Zeitpunkt der Empfehlung (für "seit Empfehlung")
window.EMPFEHLUNGEN = {
  stand: "14.12.2026, Tag 4 der Liga",
  intro: "Die Meta wird von Master at Arms (Charged Slash/Cyclone) und Infiltrator (Fallen) dominiert. Beide Builds brauchen kaum Uniques, sondern gute Rare-Waffen. Deshalb lohnt sich vor allem Crafting-Währung, die im Endgame gebraucht wird. Exalted verlieren stark an Wert, Divines sind der sichere Wertspeicher.",
  items: [
    { name: "Divine Orb", prognose: { von: 20, bis: 50, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "niedrig", preisEx: 152.4,
      warum: "Wertspeicher Nr. 1. In 7 Tagen +94 % gegenüber Exalted. Überschüssige Exalts regelmäßig in Divines tauschen." },
    { name: "Omen of Whittling", prognose: { von: 10, bis: 30, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 2.28,
      warum: "Wichtiges Endgame-Crafting-Omen mit riesigem Handelsvolumen, aktuell 24 % unter Wochenwert. Die Nachfrage steigt, sobald mehr Spieler craften. Rebound-Kandidat." },
    { name: "Perfect Jeweller's Orb", prognose: { von: 10, bis: 25, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 1.19,
      warum: "Wird für jedes Endgame-Item gebraucht, sehr liquide. Der Preis steigt stetig mit der Zahl der Spieler in den Maps." },
    { name: "Fracturing Orb", prognose: { von: 15, bis: 40, zeitraum: "1–2 Wochen" }, aktion: "kaufen", risiko: "mittel", preisDiv: 2.21,
      warum: "Kernstück für gecraftete Rare-Waffen, genau das, was die Meta-Builds brauchen. Bisher nur leicht gestiegen (+18 %), Luft nach oben." },
    { name: "Uncut Skill Gem (Level 20)", prognose: { von: -10, bis: 15, zeitraum: "1–2 Wochen" }, aktion: "halten", risiko: "mittel", preisDiv: 1.6,
      warum: "Jeder Build braucht Level-20-Gems fürs Endgame. Schon +192 % gestiegen, daher eher halten als nachkaufen." },
    { name: "Hinekora's Lock", prognose: { von: 0, bis: 30, zeitraum: "1–2 Wochen" }, aktion: "halten", risiko: "mittel", preisDiv: 160.7,
      warum: "Langfristiger Wertspeicher für große Beträge. Nach +242 % in einer Woche jetzt aber nicht hinterherkaufen." },
    { name: "Sevira's Devotion", prognose: { von: -30, bis: 60, zeitraum: "1–2 Wochen" }, aktion: "spekulativ", risiko: "hoch", preisDiv: 8.52,
      warum: "Lineage-Support mit −66 % in 7 Tagen und trotzdem viel Handel. Könnte zurückkommen, falls ein Build ihn entdeckt. Nur kleine Beträge." },
    { name: "Trickster's Shard", prognose: { von: -30, bis: 60, zeitraum: "1–2 Wochen" }, aktion: "spekulativ", risiko: "hoch", preisDiv: 4.17,
      warum: "−67 % nach dem Start-Hype. Für die neue Shadow-Klasse potenziell interessant. Reine Wette auf eine Erholung." },
    { name: "Exalted Orb", prognose: { von: -40, bis: -20, zeitraum: "1–2 Wochen", ohneZiel: true }, aktion: "verkaufen", risiko: "niedrig", preisDiv: 0.00656,
      warum: "−81 % in 7 Tagen. Nicht horten, sondern ausgeben oder in Divines tauschen." },
    { name: "Omen of Abyssal Echoes", prognose: { von: -60, bis: -30, zeitraum: "1–2 Wochen" }, aktion: "verkaufen", risiko: "mittel", preisDiv: 2.23,
      warum: "+224 %. Abyss-Items spiken erfahrungsgemäß früh in der Liga und stürzen dann ab. Gewinne mitnehmen." },
    { name: "Atalui's Bloodletting", prognose: { von: -70, bis: -40, zeitraum: "1–2 Wochen" }, aktion: "verkaufen", risiko: "mittel", preisDiv: 22.4,
      warum: "+794 % in 7 Tagen, stark überhitzt. Wer eins hat, sollte jetzt verkaufen." }
  ],
  hinweis: "Das sind Einschätzungen, keine Garantie. Die Liga ist erst wenige Tage alt und die Preise schwanken stark. Setz nie alles auf ein Item. Die Prognosen sind grobe Schätzungen auf Basis von Trend, Handelsvolumen, Meta und typischen Liga-Verläufen. Grün oder rot neben dem Preis zeigt, wie sich das Item seit der Empfehlung entwickelt hat."
};
