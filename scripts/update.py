#!/usr/bin/env python3
"""
PoE2 Marktanalyse – Daten-Updater
Holt die aktuellen Preise von poe.ninja (Path of Exile 2), speichert eine
kurze Preis-Historie und schreibt docs/data.js für die Webseite.

Nur Python-Standardbibliothek, keine Installation nötig.
Liest ausschließlich öffentliche Preisdaten von poe.ninja – berührt weder das
Spiel noch dein Konto.

Optionale Umgebungsvariablen:
  POE2_LEAGUE   Liga-ID erzwingen (Standard: aktuelle Challenge-Liga)
  MOCK_DIR      Ordner mit Test-Antworten statt echter Abfragen (nur für Tests)
"""
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone

BASE = "https://poe.ninja/poe2/api/economy"
USER_AGENT = "poe2-markt-dashboard/1.0 (privates Hobby-Projekt; stuendliche Abfrage)"

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HISTORY_FILE = os.path.join(ROOT, "data", "history.json")
OUT_FILE = os.path.join(ROOT, "docs", "data.js")

# Kategorien aus der Währungsbörse (Typ -> Anzeigename)
EXCHANGE_TYPES = {
    "Currency": "Währung",
    "Fragments": "Fragmente",
    "Abyss": "Abyss",
    "UncutGems": "Ungeschliffene Gems",
    "LineageSupportGems": "Lineage-Supports",
    "Essences": "Essenzen",
    "SoulCores": "Soul Cores",
    "Idols": "Idols",
    "Runes": "Runen",
    "Ritual": "Omen",
    "Expedition": "Expedition",
    "Delirium": "Liquid Emotions",
    "Breach": "Katalysatoren",
    "Verisium": "Verisium",
    "Forgemarks": "Forgemarks",
}
# Unique-Kategorien (Typ -> Anzeigename)
UNIQUE_TYPES = {
    "UniqueWeapons": "Unique Waffen",
    "UniqueArmours": "Unique Rüstungen",
    "UniqueAccessories": "Unique Schmuck",
    "UniqueFlasks": "Unique Flasks",
    "UniqueCharms": "Unique Charms",
    "UniqueJewels": "Unique Jewels",
    "UniqueSanctumRelics": "Unique Relikte",
    "UniqueTablets": "Unique Tablets",
}

HOURLY_KEEP = 50          # ~2 Tage stündliche Snapshots (für 1h/24h-Änderung)
RATE_KEEP_DAYS = 60       # Divine:Exalted-Verlauf für das Diagramm


def fetch(path, params):
    """GET auf poe.ninja (oder Test-Datei, wenn MOCK_DIR gesetzt ist)."""
    mock = os.environ.get("MOCK_DIR")
    if mock:
        name = path.strip("/").replace("/", "_")
        if "type" in params:
            name += "_" + params["type"]
        fn = os.path.join(mock, name + ".json")
        if not os.path.exists(fn):
            raise FileNotFoundError(fn)
        with open(fn, encoding="utf-8") as f:
            return json.load(f)
    url = BASE + path + ("?" + urllib.parse.urlencode(params) if params else "")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    last_err = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:  # noqa: BLE001
            last_err = e
            time.sleep(3 * (attempt + 1))
    raise last_err


def num(x):
    try:
        v = float(x)
        return v if v == v else None  # NaN raus
    except (TypeError, ValueError):
        return None


def spark_info(sp):
    """poe.ninja-Sparkline -> (7-Tage-Änderung in %, Punkte-Liste)."""
    if not isinstance(sp, dict):
        return None, []
    pts = [num(p) for p in (sp.get("data") or [])]
    pts = [p for p in pts if p is not None]
    total = num(sp.get("totalChange"))
    if total is None and pts:
        total = pts[-1]
    return total, [round(p, 1) for p in pts]


def pretty(id_):
    return " ".join(w.capitalize() for w in str(id_).replace("_", "-").split("-"))


def pick_league():
    forced = os.environ.get("POE2_LEAGUE")
    leagues = fetch("/leagues", {})
    if isinstance(leagues, dict):  # falls die API einmal ein Objekt liefert
        leagues = leagues.get("leagues") or leagues.get("items") or []
    if forced:
        for l in leagues:
            if forced in (l.get("id"), l.get("name")):
                return l.get("id"), l.get("name")
        return forced, forced
    if not leagues:
        raise RuntimeError("Keine Ligen von poe.ninja erhalten")
    return leagues[0].get("id"), leagues[0].get("name") or leagues[0].get("id")


class Converter:
    """Rechnet Werte aus der Basiswährung der API in Divine und Exalted um."""

    def __init__(self, core):
        self.primary = (core or {}).get("primary") or "divine"
        rates = {k: num(v) for k, v in ((core or {}).get("rates") or {}).items()}
        self.rates = {k: v for k, v in rates.items() if v}
        self.rates[self.primary] = 1.0

    def to(self, value, target):
        if value is None:
            return None
        r = self.rates.get(target)
        if r is None:
            return None
        return value * r

    def ex_per_div(self):
        # Wie viele Exalted kostet 1 Divine?
        d, e = self.rates.get("divine"), self.rates.get("exalted")
        if d and e:
            v = e / d
            return v if v > 1 else 1 / v  # Plausibilitätscheck: 1 Div > 1 Ex
        return None


def auto_signals(items, epd):
    """Regelbasierte Kauf-/Verkaufssignale, jede Stunde neu berechnet."""
    def liquid(it):
        if it["grp"] == "Uniques":
            return (it.get("listings") or 0) >= 20
        return (it.get("vol") or 0) >= 20

    def pct(v):
        return f"{v:+.0f} %".replace("-", "−")

    def pct_en(v):
        return f"{v:+.0f}%"

    def entry(it, warum, von, bis, warum_en=""):
        return {"id": it["id"], "name": it["name"], "cat": it["cat"], "warum_en": warum_en,
                "div": it.get("div"), "ex": it.get("ex") or ((it.get("div") or 0) * (epd or 0)) or None,
                "c7": it.get("c7"), "c24": it.get("c24"), "warum": warum,
                "prognose": {"von": int(round(von)), "bis": int(round(bis)), "zeitraum": "3–7 Tage"}}

    skip = {"x:divine", "x:exalted", "x:chaos"}
    # Schrott-Uniques aussortieren: viele Uniques stehen auf demselben Mindestpreis
    # und haben tausende Angebote - deren Prozentwerte sind bedeutungslos.
    floor = {}
    for it in items:
        if it["grp"] == "Uniques" and it.get("div"):
            k = round(it["div"], 4)
            floor[k] = floor.get(k, 0) + 1

    def junk(it):
        return it["grp"] == "Uniques" and ((it.get("listings") or 0) > 1000 or floor.get(round(it["div"], 4), 0) >= 5)

    pool = [it for it in items if it["id"] not in skip and it.get("div") and it.get("c7") is not None
            and liquid(it) and not junk(it) and it["div"] >= 0.02]

    def score(it):
        size = (it.get("vol") or it.get("listings") or 1)
        return it["c7"] * (1 + min(size, 5000) ** 0.3)

    kaufen = []
    for it in sorted([i for i in pool if 20 <= i["c7"] <= 150 and (i.get("c24") is None or i["c24"] > 0)], key=score, reverse=True):
        c24 = it.get("c24")
        warum = f"Steigt stetig ({pct(it['c7'])} in 7 Tagen" + (f", {pct(c24)} in 24 Std" if c24 is not None else "") + ") bei viel Handel, noch nicht überhitzt."
        warum_en = f"Rising steadily ({pct_en(it['c7'])} in 7 days" + (f", {pct_en(c24)} in 24 h" if c24 is not None else "") + ") with strong volume, not overheated yet."
        kaufen.append(entry(it, warum, 3, min(40, max(10, it["c7"] / 4)), warum_en))
        if len(kaufen) >= 4:
            break

    budget = []
    for it in sorted([i for i in pool if i["div"] < 1 and 15 <= i["c7"] <= 200 and (i.get("c24") is None or i["c24"] >= 0)], key=score, reverse=True):
        if any(k["id"] == it["id"] for k in kaufen):
            continue
        budget.append(entry(it, f"Günstig (unter 1 Div) und im Aufwärtstrend ({pct(it['c7'])} in 7 Tagen) bei solidem Handelsvolumen.", 0, min(35, max(10, it["c7"] / 4)),
                             f"Cheap (under 1 Div) and trending up ({pct_en(it['c7'])} in 7 days) with solid volume."))
        if len(budget) >= 4:
            break

    rebound = []
    for it in sorted([i for i in pool if i["c7"] <= -40 and (i.get("c24") or 0) >= 3], key=lambda i: i.get("c24") or 0, reverse=True):
        rebound.append(entry(it, f"Nach {pct(it['c7'])} in 7 Tagen zieht der Preis wieder an ({pct(it['c24'])} in 24 Std). Mögliche Erholung, spekulativ.", -10, 30,
                             f"After {pct_en(it['c7'])} in 7 days the price is picking up again ({pct_en(it['c24'])} in 24 h). Possible recovery, speculative."))
        if len(rebound) >= 4:
            break

    verkaufen = []
    for it in sorted([i for i in pool if i["c7"] >= 300], key=lambda i: i["c7"], reverse=True):
        verkaufen.append(entry(it, f"Stark überhitzt ({pct(it['c7'])} in 7 Tagen). Solche Spitzen fallen oft wieder, wer eins hat: Gewinn mitnehmen.", -50, -15,
                               f"Heavily overheated ({pct_en(it['c7'])} in 7 days). Spikes like this often fall back – if you own one, take profits."))
        if len(verkaufen) >= 4:
            break

    return {"kaufen": kaufen, "budget": budget, "rebound": rebound, "verkaufen": verkaufen}


def main():
    league_id, league_name = pick_league()
    print(f"Liga: {league_name} ({league_id})")
    items, conv, errors = [], None, []

    for t, label in EXCHANGE_TYPES.items():
        try:
            data = fetch("/exchange/current/overview", {"league": league_id, "type": t})
        except Exception as e:  # noqa: BLE001
            errors.append(f"{t}: {e}")
            continue
        core = data.get("core") or {}
        c = Converter(core)
        if conv is None and core.get("rates"):
            conv = c
        names = {}
        for it in (core.get("items") or []) + (data.get("items") or []):
            if isinstance(it, dict) and it.get("id"):
                names[it["id"]] = it
        for ln in data.get("lines") or []:
            iid = ln.get("id")
            pv = num(ln.get("primaryValue"))
            if not iid or pv is None:
                continue
            meta = names.get(iid, {})
            ch7, pts = spark_info(ln.get("sparkline") or ln.get("sparkLine"))
            vol = num(ln.get("volumePrimaryValue"))
            items.append({
                "id": f"x:{iid}",
                "name": meta.get("name") or pretty(iid),
                "icon": meta.get("image") or meta.get("icon") or "",
                "cat": label,
                "grp": "Börse",
                "base": pv, "unit": c.primary,
                "div": c.to(pv, "divine"), "ex": c.to(pv, "exalted"),
                "vol": c.to(vol, "divine") if vol is not None else None,
                "c7": ch7, "sp": pts,
            })
        time.sleep(1.0)  # höflich bleiben

    for t, label in UNIQUE_TYPES.items():
        try:
            data = fetch("/stash/current/item/overview", {"league": league_id, "type": t})
        except Exception as e:  # noqa: BLE001
            errors.append(f"{t}: {e}")
            continue
        c = Converter(data.get("core")) if data.get("core") else conv
        for ln in data.get("lines") or []:
            pv = num(ln.get("primaryValue"))
            if pv is None:
                continue
            ch7, pts = spark_info(ln.get("sparkLine") or ln.get("sparkline"))
            name = ln.get("name") or pretty(ln.get("detailsId") or ln.get("id"))
            if ln.get("variant"):
                name += f" ({ln['variant']})"
            if ln.get("corrupted"):
                name += " [korrumpiert]"
            items.append({
                "id": f"u:{ln.get('detailsId') or ln.get('id')}{':c' if ln.get('corrupted') else ''}",
                "name": name,
                "base_type": ln.get("baseType") or "",
                "icon": ln.get("icon") or "",
                "cat": label,
                "grp": "Uniques",
                "base": pv, "unit": c.primary if c else "divine",
                "div": c.to(pv, "divine") if c else pv,
                "ex": c.to(pv, "exalted") if c else None,
                "listings": ln.get("listingCount"),
                "c7": ch7, "sp": pts,
            })
        time.sleep(1.0)

    if not items:
        print("Keine Daten erhalten:", *errors, sep="\n  ")
        sys.exit(1)

    now = int(time.time())
    hist = {"hourly": [], "rate": []}
    if os.path.exists(HISTORY_FILE):
        try:
            with open(HISTORY_FILE, encoding="utf-8") as f:
                hist = json.load(f)
        except Exception:  # noqa: BLE001
            pass
    if hist.get("league") != league_id:  # neue Liga -> Historie neu starten
        hist = {"league": league_id, "hourly": [], "rate": []}

    def snap_at(age):
        """Snapshot, der am nächsten an 'jetzt minus age Sekunden' liegt (±40 %)."""
        best = None
        for s in hist["hourly"]:
            d = abs((now - s["t"]) - age)
            if d <= age * 0.4 + 900 and (best is None or d < best[0]):
                best = (d, s)
        return best[1]["p"] if best else {}

    p1, p24 = snap_at(3600), snap_at(86400)
    for it in items:
        cur = it["div"]
        for key, ref in (("c1", p1), ("c24", p24)):
            old = ref.get(it["id"])
            it[key] = round((cur / old - 1) * 100, 1) if cur and old else None

    hist["hourly"].append({"t": now, "p": {it["id"]: round(it["div"], 6) for it in items if it["div"]}})
    hist["hourly"] = hist["hourly"][-HOURLY_KEEP:]
    epd = conv.ex_per_div() if conv else None
    if epd:
        hist["rate"].append([now, round(epd, 2)])
        hist["rate"] = [r for r in hist["rate"] if r[0] >= now - RATE_KEEP_DAYS * 86400]

    os.makedirs(os.path.dirname(HISTORY_FILE), exist_ok=True)
    with open(HISTORY_FILE, "w", encoding="utf-8") as f:
        json.dump(hist, f, separators=(",", ":"))

    for it in items:  # Zahlen kürzen -> kleinere Datei
        for k in ("div", "ex", "vol", "base"):
            if it.get(k) is not None:
                it[k] = float(f"{it[k]:.4g}")
        if it.get("c7") is not None:
            it["c7"] = round(it["c7"], 1)

    out_auto = auto_signals(items, epd)

    out = {
        "league": league_name,
        "auto": out_auto,
        "updated": datetime.fromtimestamp(now, timezone.utc).isoformat(),
        "exPerDiv": round(epd, 2) if epd else None,
        "rateHistory": hist["rate"],
        "errors": errors,
        "items": items,
    }
    os.makedirs(os.path.dirname(OUT_FILE), exist_ok=True)
    with open(OUT_FILE, "w", encoding="utf-8") as f:
        f.write("window.MARKT_DATEN = ")
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
        f.write(";\n")
    print(f"{len(items)} Einträge gespeichert. 1 Divine = {epd and round(epd, 1)} Exalted.")
    if errors:
        print("Hinweise:", *errors, sep="\n  ")


if __name__ == "__main__":
    main()
