# Zenith: Inhalte und Technik

Stand 31.12.2026, Spielstand SV 9. **Enthält Spoiler.** Messwerte und Begründungen in [ZENITH-BALANCING.md](ZENITH-BALANCING.md), Ausblick in [LEGACY-PLANUNG.md](LEGACY-PLANUNG.md).

Zenith füllt den Abschnitt zwischen Ascension 9 und 10. Es gibt keinen neuen Haupttab, keine neue Währung, keinen Reset und keinen Button über Eternity.

## Ascension 10

- Bedingung: **200 Eternity und vier beliebige von sieben Siegeln.** Keine PP-Pflicht.
- Setzt nichts zurück.
- Boni: Prestige Points ×10, Rune Luck ×3, Rune Bulk ×2, Mining Credits ×5, Singularity ×3, Dungeon Damage und Health ×10, Rune Overcap ×1,25, Ancient Drops, Erzvarianten und Hatching ×1,5.

## Die sieben Siegel

Reiter „Seals“ im Ascension-Menü. Ein Siegel kommt von selbst, sobald alle seine Bedingungen zugleich erfüllt sind, auch offline, und bleibt für immer.

SIEGELTABELLE

## Eternity 100 bis 200

- Cap 100, danach 125, 150, 175 und 200 mit einem, zwei, drei und vier Siegeln (`ZEN.cap`, `ewCap`). Alte Stände über dem Cap behalten alles und kaufen nur nichts dazu.
- Das Eternity-Feld nennt und umrandet den Wert, der am weitesten fehlt.
- Milestones:

MEILENTABELLE

## Prestige Tree

16 neue Knoten, sichtbar ab Ascension 9, teils zusätzlich ab einer Zahl Eternity:

BAUMTABELLE

Alle fünf Basic Packs zugleich zu rollen gibt es schon seit Ancient Awakening („Quintuple Runes“ ab Eternity 45). Zenith baut dafür nichts Zweites.

## Erweiterte Systeme

| System | Neu ab Ascension 9 |
|---|---|
| Harmony River | zweite Stufe: Sind alle 14 Becken voll, lässt sich jedes noch einmal füllen, für das 10.000-Fache, und gibt seinen Bonus ein zweites Mal. Auto Fill läuft weiter |
| Dao Challenges | fünf Zenith Challenges, dieselben Aufgaben mit engeren Feldern und höherem Tempo. Sie zählen für ein Siegel |
| Mine Reforge | Stufe 11 und 12 |
| Dungeon | Stages bis 6.000 statt 5.000 |
| Ancient Equipment | Level bis 150 statt 100, Sprünge bei 125 (Grundwert ×3) und 150 (Slots ×1,5) |
| Companions | Level bis 40 statt 30, vierter Slot über einen Milestone |
| Unique Runes | vierter Slot über einen Milestone. Keine neuen Unique Runes |
| Condense | „Careful Condense“ lässt den halben Overcap stehen, statt ihn ganz zu nehmen |
| Automation | Auto Ancient Level, Auto Reforge und Auto Reinforcement über Milestones, jeweils abschaltbar unter Settings, Automation |
| Logbuch | Attack Speed und Crit Chance ohne Limit und der Damage aus dem Überschuss, Zahl der Siegel im Offline-Bericht, Zenith Challenges |
| Nächstes Ziel | wechselt zwischen dem Wert, der bei Eternity fehlt, und dem Siegel, das am nächsten ist |

## Technik

| Thema | Stelle |
|---|---|
| Siegel, Cap, Automationen, einmal je Sekunde Spielzeit | `src/zenith.js` (`SIEGEL`, `ZEN`, `zenithStep`) |
| Preise der Eternity in fünf Stücken | `src/eternity.js` (`ewStuecke`, `f4` ab 100, `f5` ab 150) |
| Milestones mit Boni | `src/komfort.js` (`EWM`, viertes Feld = Bonus) |
| Tree-Knoten n1 bis n16, Ascension 10 | `src/logic.js` (`TREE`, `ASC[9]`) |
| Zweite Flussstufe | `src/dao-tree.js` (`HARMONY.tief`, `fluss.d`, `fluss.t`) |
| Schwere Challenges | `src/dao-challenges.js` (`HART`), `src/resonanz.js` (`daoFrei`, `dao.m`) |
| Grenzen, die mit Ascension 9 wachsen | `RX.alv`, `RX.clv`, `RX.stage` über `ASC[8].x`, gelesen mit `ancMax()`, `compMax()`, `stCap()` |
| Oberfläche | `sealPage` und `art.siegel` in `src/spaet-ui.js`, `resZiel`, `ewFehlt`, `siegelNah` in `src/resonanz-ui.js` |
| Testmenü (F8) | Seite „Zenith“ in `src/dev.js` |

**Spielstand SV 9:** neu sind `zen.sig` ({Siegel-ID: Spielzeit}), `yy.fluss.d` und `yy.fluss.t`, `res.dao.m`, die Listen `res.dao.v`, `b`, `z` mit zehn statt fünf Plätzen und die Schalter `komfort.ref`, `anc`, `rf`. Alles wird beim Laden geprüft, fehlende Felder starten leer. Stände der Fassung 8 laden ohne Verlust. Ältere Fassungen des Spiels lehnen SV 9 beim Import ab, statt ihn zu beschädigen.

**Private Spielseite:** nicht angefasst. Ihre eigene Prüfung der Spielstände kennt SV 9 noch nicht. Wer dort einen neuen Stand laden will, braucht erst ein Update der Seite.

**Regel für neue Boni:** Alles läuft über `resQuellen` in `src/resonanz.js` und steht damit von selbst im Stat Breakdown. Nach jeder Änderung `resGeaendert(s)`.

## Grafiken für ChatGPT

Platzhalter, die schon funktionieren und nur ersetzt werden müssen:

- **Siegel-Icon** `art.siegel` in `src/spaet-ui.js`, benutzt im Reiter und in der Ascension-Leiste. Schöner wären sieben eigene Siegel (Schmiede, Gleichgewicht, Eroberung, Fluss, Begleiter, Ancient, Sternbild), jeweils offen und erreicht. Im Code das Feld `b` in `SIEGEL`.
- **Tree-Knoten n1 bis n16** nutzen vorhandene Bilder, Zuordnung in `BAUMBILD` in `src/ui.js`.
- **Zweite Flussstufe:** eigenes Aussehen für ein doppelt gefülltes Becken.
- **Zenith Challenges:** Kennzeichen, das sie von den normalen unterscheidet.
- **Ancient Items ab Level 125 und 150:** eigener Rahmen wäre möglich.
