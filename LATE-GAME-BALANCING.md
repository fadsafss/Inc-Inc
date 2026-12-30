# Late Game ab Dao 15: Regeln, Werte und Messungen

Stand 29.12.2026 · Zweig `rune-rework-balancing` · SV 6, FV 2 · **Enthält Spoiler**

Gemessen wird mit Bots, die nach den echten Regeln spielen. Kein Mensch hat diesen Abschnitt durchgespielt, ein Spieler braucht eher länger. Ganze Läufe und isolierte Messungen stehen getrennt. Die isolierten Messungen zu Dao, Rebirth 21 bis 41, Equipment, Offline und Leistung stammen von vor der letzten Senkung der PP für Ascension 8 und der Eternity-Preise. Beides berührt diese Bereiche nicht direkt.

## Auf einen Blick

| Baustein | Freischaltung | Code |
|---|---|---|
| Auto Equip, Auto Sell mit Reserve, Farm-Modus | wie bisher über Milestones | `src/dungeon.js`, `src/ausbau.js` |
| Dungeon Rebirth 1 bis 20, Auto Rebirth ab 10 | Ascension 7 | `RB` in `src/ausbau.js` |
| Rebirth 20 | nur Platzhalter „Coming Soon“ | `src/ausbau-ui.js` |
| 18 neue Runen, zwei je Pack | Ascension 7 (`NEUAB`) | `POOLS`, `YIN` in `src/logic.js`, `DRUNE`, `DRELIK` in `src/dungeon.js` |
| Globale Runen-Stats | Eternal Night, Eternal Day, Tree, River | `GLOBALE` in `src/logic.js` |
| Dao Tree, 29 Knoten | Dao 15 | `DAO_TREE` in `src/dao-tree.js` |
| Harmony River, 14 Becken | Dao 20 | `HARMONY` in `src/dao-tree.js` |
| Eternity | Ascension 8 | `ETERNITY` in `src/eternity.js` |
| 24 neue Milestones | rückwirkend | `MILES` in `src/ausbau.js` |

Ascension 8 braucht Dungeon Rebirth 20, Dao 20, alle 18 neuen Runen je einmal und 1e135 PP seit Ascension 7. Sie setzt nichts zurück.

## Messungen bis Ascension 8

Vier Spielweisen, Seeds ab 401. Von Null bis Ascension 7 ist jeder Lauf am Stück gespielt. Ab Ascension 7 beginnen die Läufe bei genau diesen erspielten Ständen, teils mehrmals mit anderen Seeds. Nötig war das, weil die PP für Ascension 8 nach der ersten Messung von 1e137 auf 1e135 gesenkt wurden: Vorher warteten aktive Läufe zuletzt 20 bis 119 Minuten nur auf PP. Nichts ist geschenkt. **aktiv** schaut laufend hin, **normal** seltener und mit schlechteren Käufen, **halb** alle 15 Minuten, **auto** nutzt freigeschaltete Automationen und greift nur in großen Abständen ein. Pflichtklicks (Ascension, Dao-Aufstieg, erste Rebirths) macht der Bot nur, wenn er gerade hinschaut. Kein Profil ist ein reiner AFK-Spieler. Bei „fertig“ steht, wie viele Läufe das Ziel erreicht haben. Nicht erreichte Ziele zählen in keinem Mittelwert mit, stehen aber in dieser Spalte.

### Bis Ascension 7

**aktiv** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 7 / 7 | 1,03 | 1,08 | 0,92 | 1,16 | 0,58 | 1,25 | 0,22 |
| Start → A5 | 7 / 7 | 4,97 | 4,92 | 4,81 | 5,15 | 4,76 | 5,21 | 0,19 |
| A5 → A6 | 7 / 7 | 2,31 | 2,04 | 1,85 | 2,70 | 1,74 | 3,34 | 0,58 |
| A6 → A7 | 7 / 7 | 3,29 | 3,25 | 3,11 | 3,43 | 3,01 | 3,72 | 0,23 |

**normal** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 6 / 6 | 1,26 | 1,26 | 1,09 | 1,43 | 1,09 | 1,44 | 0,15 |
| Start → A5 | 6 / 6 | 5,07 | 5,07 | 4,79 | 5,23 | 4,79 | 5,29 | 0,19 |
| A5 → A6 | 6 / 6 | 2,05 | 1,89 | 1,58 | 2,52 | 1,58 | 2,70 | 0,47 |
| A6 → A7 | 6 / 6 | 3,23 | 3,23 | 2,80 | 3,55 | 2,80 | 3,57 | 0,31 |

**halb** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 2 / 2 | 2,00 | 2,00 | 1,75 | 2,25 | 1,75 | 2,25 | 0,35 |
| Start → A5 | 2 / 2 | 8,00 | 8,00 | 7,25 | 8,75 | 7,25 | 8,75 | 1,06 |
| A5 → A6 | 2 / 2 | 3,15 | 3,15 | 2,54 | 3,75 | 2,54 | 3,75 | 0,85 |
| A6 → A7 | 2 / 2 | 4,74 | 4,74 | 4,46 | 5,01 | 4,46 | 5,01 | 0,39 |

**auto** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 2 / 2 | 1,38 | 1,38 | 1,31 | 1,46 | 1,31 | 1,46 | 0,11 |
| Start → A5 | 2 / 2 | 6,63 | 6,63 | 6,25 | 7,00 | 6,25 | 7,00 | 0,53 |
| A5 → A6 | 2 / 2 | 4,00 | 4,00 | 3,50 | 4,50 | 3,50 | 4,50 | 0,71 |
| A6 → A7 | 2 / 2 | 6,50 | 6,50 | 6,50 | 6,50 | 6,50 | 6,50 | 0,00 |


### Ascension 7 bis 8 (Stunden)

| Spielweise | Startstände | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|---|
| aktiv | 7 | 14 / 14 | 9,53 | 9,58 | 8,33 | 10,63 | 7,68 | 10,65 | 0,90 |
| normal | 6 | 12 / 12 | 9,30 | 9,50 | 8,49 | 10,11 | 6,93 | 10,78 | 0,95 |
| halb | 2 | 4 / 4 | 18,31 | 15,89 | 10,99 | 30,50 | 10,99 | 30,50 | 8,62 |
| auto | 2 | 4 / 4 | 14,81 | 14,00 | 12,25 | 19,00 | 12,25 | 19,00 | 2,94 |


| Spielweise | Läufe | Ascension 8 erreicht | Eternity 10 erreicht | nicht fertig |
|---|---|---|---|---|
| aktiv | 14 | 14 | 14 | 0 |
| normal | 12 | 12 | 12 | 0 |
| halb | 4 | 4 | 4 | 0 |
| auto | 4 | 4 | 4 | 0 |

Zuletzt fehlte für Ascension 8:

- aktiv: PP 8, Dungeon Rebirth 20 3, alle Runen 3
- normal: PP 6, alle Runen 4, Dungeon Rebirth 20 2
- halb: alle Runen 3, PP 1
- auto: alle Runen 4

### Dungeon nach Ascension 6

**aktiv** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 7 / 7 | 8 | 8 | 8 | 8 | 8 | 9 | 0 |
| 250 | 7 / 7 | 22 | 22 | 22 | 23 | 17 | 23 | 2 |
| 500 | 7 / 7 | 51 | 54 | 46 | 61 | 31 | 63 | 11 |
| 750 | 7 / 7 | 98 | 102 | 87 | 109 | 79 | 109 | 11 |
| 1000 | 7 / 7 | 197 | 195 | 187 | 206 | 181 | 223 | 14 |

**normal** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 6 / 6 | 7 | 7 | 5 | 8 | 5 | 8 | 1 |
| 250 | 6 / 6 | 20 | 21 | 15 | 22 | 15 | 22 | 3 |
| 500 | 6 / 6 | 55 | 53 | 36 | 68 | 36 | 82 | 18 |
| 750 | 6 / 6 | 103 | 102 | 74 | 124 | 74 | 134 | 23 |
| 1000 | 6 / 6 | 193 | 194 | 164 | 213 | 164 | 214 | 20 |

**halb** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 2 / 2 | 6 | 6 | 6 | 7 | 6 | 7 | 1 |
| 250 | 2 / 2 | 19 | 19 | 17 | 21 | 17 | 21 | 3 |
| 500 | 2 / 2 | 60 | 60 | 57 | 62 | 57 | 62 | 4 |
| 750 | 2 / 2 | 107 | 107 | 106 | 108 | 106 | 108 | 2 |
| 1000 | 2 / 2 | 278 | 278 | 262 | 293 | 262 | 293 | 22 |

**auto** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 2 / 2 | 15 | 15 | 14 | 16 | 14 | 16 | 1 |
| 250 | 2 / 2 | 29 | 29 | 29 | 30 | 29 | 30 | 1 |
| 500 | 2 / 2 | 61 | 61 | 53 | 70 | 53 | 70 | 12 |
| 750 | 2 / 2 | 113 | 113 | 110 | 116 | 110 | 116 | 4 |
| 1000 | 2 / 2 | 367 | 367 | 349 | 384 | 349 | 384 | 25 |


Ziele: Stage 100 nach 7–10 min, Stage 250 nach 17–25 min, 250 bis 1.000 in rund 3 h.

**Gegner-HP angepasst.** Eternal Night und Eternal Day geben jetzt auch globale Runen-Stats und werden oft schon vor Ascension 7 gefunden. Dadurch fiel Stage 1.000 im Mittel nach 137 statt früher 196 Minuten (8 gegen 20 Läufe, aktiv). Das Wachstum je Stage steigt deshalb von 1,085 auf 1,0875 (ab 350) und von 1,08545 auf 1,0901 (ab 500), dafür sinkt es zwischen 1.000 und 1.100 von 1,14 auf 1,112. Ab Stage 1.100 sind die HP wie vorher.

### Yin & Yang ab Ascension 6

**aktiv** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 7 / 7 | 45 | 45 | 45 | 45 | 45 | 45 | 0 |
| 10 | 7 / 7 | 115 | 115 | 107 | 121 | 106 | 122 | 6 |
| 15 | 7 / 7 | 172 | 171 | 169 | 176 | 162 | 184 | 7 |
| 16 | 7 / 7 | 202 | 200 | 195 | 214 | 175 | 223 | 15 |

**normal** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 6 / 6 | 45 | 45 | 45 | 45 | 45 | 45 | 0 |
| 10 | 6 / 6 | 115 | 113 | 106 | 120 | 106 | 126 | 7 |
| 15 | 6 / 6 | 173 | 170 | 161 | 186 | 161 | 189 | 12 |
| 16 | 6 / 6 | 197 | 202 | 174 | 208 | 174 | 210 | 14 |

**halb** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 2 / 2 | 89 | 89 | 87 | 90 | 87 | 90 | 2 |
| 10 | 2 / 2 | 217 | 217 | 207 | 227 | 207 | 227 | 14 |
| 15 | 2 / 2 | 284 | 284 | 267 | 301 | 267 | 301 | 24 |
| 16 | 2 / 2 | 314 | 314 | 282 | 345 | 282 | 345 | 44 |

**auto** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 2 / 2 | 165 | 165 | 165 | 165 | 165 | 165 | 0 |
| 10 | 2 / 2 | 315 | 315 | 315 | 315 | 315 | 315 | 0 |
| 15 | 2 / 2 | 390 | 390 | 390 | 390 | 390 | 390 | 0 |
| 16 | 2 / 2 | 405 | 405 | 405 | 405 | 405 | 405 | 0 |


**aktiv** (Stunden ab A7). Wer einen Rang schon vor A7 hatte, zählt hier nicht mit.

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 16 | 8 / 14 | 0,27 | 0,30 | 0,02 | 0,47 | 0,02 | 0,47 | 0,18 |
| 17 | 12 / 14 | 0,74 | 0,63 | 0,31 | 1,47 | 0,26 | 1,57 | 0,41 |
| 18 | 14 / 14 | 1,53 | 1,29 | 0,28 | 2,70 | 0,28 | 3,33 | 0,93 |
| 19 | 14 / 14 | 2,17 | 1,93 | 0,91 | 3,33 | 0,91 | 3,97 | 0,93 |
| 20 | 14 / 14 | 2,91 | 2,67 | 1,65 | 4,08 | 1,65 | 4,70 | 0,93 |


**Isoliert gemessen**, nur Yin & Yang, je 16 Seeds. Minuten für den einzelnen Schritt, Mittel / Median:

| Schritt | mit allem | ohne Dao Tree | ohne Eternal-Runen | ohne Primordial-Runen |
|---|---|---|---|---|
| 15 → 16 | 25 / 25 | 30 / 24 | 112 / 79 | 39 / 39 |
| 16 → 17 | 27 / 27 | 63 / 62 | 119 / 102 | 107 / 107 |
| 17 → 18 | 40 / 32 | 185 / 154 | 218 / 190 | 847 / 854 |
| 18 → 19 | 38 / 38 | 472 / 472 | 258 / 258 | nicht in 30 h |
| 19 → 20 | 44 / 44 | nicht in 30 h | 314 / 314 | nicht in 30 h |

- 15 → 16 dauerte vor dem Update 62 min im Median. Ziel waren 20 bis 30.
- Die Spalten ohne Runen sind theoretisch, sie sperren die Rune ganz. In den 16 normalen Läufen lag Dao 20 zwischen 307 (P10) und 405 min (Max).
- Ab Dao 17 ist der Dao Tree der eigentliche Motor. Wer ihn auslässt, kommt kaum weiter.

## Dungeon Rebirth

Profil aktiv, Dauer in Minuten. Rebirth 1 ist im Augenblick von Ascension 7 möglich, weil beide Stage 1.000 verlangen.

| Rebirth | Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. | davon bis zur alten Bestmarke, Median | seit A7 (h), Median |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1000 | 14 / 14 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,00 |
| 2 | 1100 | 14 / 14 | 28,4 | 27,8 | 23,9 | 35,5 | 22,3 | 35,7 | 4,4 | 12,0 | 0,46 |
| 3 | 1200 | 14 / 14 | 44,3 | 43,6 | 30,2 | 60,7 | 29,7 | 74,6 | 12,0 | 19,4 | 1,22 |
| 4 | 1300 | 14 / 14 | 27,0 | 26,8 | 23,8 | 31,8 | 22,0 | 33,0 | 3,2 | 20,7 | 1,67 |
| 5 | 1400 | 14 / 14 | 30,3 | 29,7 | 26,6 | 33,4 | 26,6 | 35,2 | 2,8 | 23,5 | 2,19 |
| 6 | 1500 | 14 / 14 | 26,9 | 26,2 | 25,2 | 29,6 | 25,2 | 36,2 | 3,0 | 21,9 | 2,62 |
| 7 | 1600 | 14 / 14 | 26,0 | 25,0 | 22,2 | 31,7 | 22,2 | 31,7 | 3,4 | 20,4 | 3,02 |
| 8 | 1700 | 14 / 14 | 23,4 | 21,9 | 20,3 | 28,2 | 20,2 | 30,1 | 3,0 | 18,2 | 3,44 |
| 9 | 1800 | 14 / 14 | 21,9 | 20,8 | 18,8 | 25,7 | 18,8 | 27,8 | 2,8 | 16,6 | 3,81 |
| 10 | 1900 | 14 / 14 | 25,8 | 22,2 | 21,7 | 33,2 | 20,2 | 36,8 | 5,4 | 18,5 | 4,20 |
| 11 | 2000 | 14 / 14 | 22,1 | 18,7 | 17,1 | 28,1 | 17,1 | 39,4 | 6,4 | 14,6 | 4,49 |
| 12 | 2100 | 14 / 14 | 19,8 | 19,7 | 18,3 | 22,7 | 18,3 | 23,0 | 1,5 | 15,2 | 4,81 |
| 13 | 2200 | 14 / 14 | 23,0 | 17,8 | 16,4 | 41,6 | 16,1 | 64,2 | 13,5 | 14,5 | 5,31 |
| 14 | 2300 | 14 / 14 | 20,2 | 18,7 | 17,0 | 27,6 | 17,0 | 31,0 | 4,2 | 14,0 | 5,64 |
| 15 | 2400 | 14 / 14 | 20,6 | 15,8 | 14,2 | 23,0 | 13,9 | 72,3 | 15,1 | 11,6 | 5,96 |
| 16 | 2500 | 14 / 14 | 26,1 | 17,7 | 15,3 | 44,3 | 14,5 | 53,2 | 13,2 | 12,9 | 6,36 |
| 17 | 2600 | 14 / 14 | 28,2 | 25,7 | 16,7 | 40,6 | 15,5 | 44,0 | 10,2 | 13,4 | 6,80 |
| 18 | 2700 | 14 / 14 | 35,2 | 29,5 | 15,7 | 65,8 | 14,8 | 77,3 | 20,4 | 12,9 | 7,34 |
| 19 | 2800 | 14 / 14 | 45,6 | 42,2 | 16,6 | 76,1 | 15,1 | 79,2 | 18,9 | 14,7 | 8,07 |
| 20 | 2900 | 14 / 14 | 29,6 | 28,7 | 17,2 | 47,4 | 17,1 | 56,2 | 11,3 | 13,8 | 8,55 |


- aktiv: Rebirth 20 nach 8,74 h im Mittel, Median 8,55, 6,74 bis 10,65 (14 / 14)
- normal: Rebirth 20 nach 8,47 h im Mittel, Median 8,61, 6,93 bis 9,23 (12 / 12)
- halb: Rebirth 20 nach 8,88 h im Mittel, Median 8,72, 8,70 bis 9,36 (4 / 4)
- auto: Rebirth 20 nach 8,57 h im Mittel, Median 8,48, 7,65 bis 9,67 (4 / 4)

Die Tabelle nennt die Dauer seit dem Rebirth davor. „Alte Bestmarke“ ist die Stage, die vor dem Rebirth schon erreicht war.

| Rebirth | Stage | dauerhafte Belohnung |
| --- | --- | --- |
| 1 | 1000 | Start ab Stage 25, Damage ×1,5, Health ×1,5 |
| 2 | 1100 | Start ab Stage 50, Coins ×2, Enchant Stones ×1,25 |
| 3 | 1200 | Damage ×1,5, Health ×1,5, Roll Quality +10 %, Rune Dust ×1,5 |
| 4 | 1300 | Start ab Stage 100, Coins ×2, Mining Credits ×1,5 |
| 5 | 1400 | 80 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Enchant Stones ×1,25 |
| 6 | 1500 | Start ab Stage 150, 80 % der Siege auf bekannten Stages, Roll Quality +10 %, Coins ×2 |
| 7 | 1600 | Start ab Stage 200, 80 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,5 |
| 8 | 1700 | 80 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,2 |
| 9 | 1800 | Damage ×1,2, Health ×1,2, Coins ×2, Enchant Stones ×1,25 |
| 10 | 1900 | Start ab Stage 300, 75 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,5 |
| 11 | 2000 | Damage ×1,5, Health ×1,5, Coins ×2 |
| 12 | 2100 | 75 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,2 |
| 13 | 2200 | Roll Quality +10 %, Damage ×1,2, Health ×1,2, Coins ×2 |
| 14 | 2300 | Start ab Stage 400, 75 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,5 |
| 15 | 2400 | Damage ×1,5, Health ×1,5, Coins ×1,2 |
| 16 | 2500 | Damage ×1,2, Health ×1,2, Coins ×2, Enchant Stones ×1,25 |
| 17 | 2600 | Start ab Stage 500, 75 % der Siege auf bekannten Stages, Damage ×1,5, Health ×1,5, Coins ×1,5 |
| 18 | 2700 | Damage ×1,5, Health ×1,5, Coins ×1,2 |
| 19 | 2800 | Damage ×1,5, Health ×1,5, Coins ×2 |
| 20 | 2900 | Damage ×2, Health ×2, Coins ×2 |
| 21 bis 41, je | 3.000 bis 5.000 | Damage ×1,2, Health ×1,2, Coins ×1,2 |

- **Bremse:** Bis zur alten Bestmarke vor allem die Zahl der nötigen Siege, danach Damage gegen die neuen 100 Stages.
- **Automatik:** 1 bis 9 von Hand. Ab 10 läuft Auto Rebirth, wenn es eingeschaltet ist. Es wartet bei gesperrten Items, laufendem Auto Enchant und vollem Enchantment Storage und schaltet sich bei 20 ab. 21 bis 41 gehen nur von Hand.
- **21 bis 41** (ein Lauf nur mit dem Dungeon, ab einem Stand mit Rebirth 23): je 16 bis 47 min, Median 24. Rebirth 41 nach weiteren 8,6 h, keine Sackgasse.

## Neue Runen

Keine Pity. Rune Luck wirkt normal. Eine Entdeckung zählt für immer, auch wenn Condense die Kopien nimmt.

**Nur bezahlte Rolls im Runes-Menü.** Geoden und Erze rollen nach Ascension 7 rund zehntausendmal so viel wie das Menü. Im ersten Messlauf waren dadurch alle zehn neuen Hauptspiel-Runen nach einer Stunde da, ohne dass jemand gerollt hat. Die Mine sollte kein Wartepunkt sein, deshalb zählen Gratis-Rolls für diese zehn Runen nicht. Für alle anderen Runen gelten sie unverändert.

| Pack | Rune | Basis 1 zu | Cap | Boni bei vollem Cap (Kopien bis voll) | Dust je Extra-Kopie ohne Boni |
| --- | --- | --- | --- | --- | --- |
| Forest Rune | Verdant Crown | 1e51 | 5 | Cash ×10 (5), Multiplier ×3 (5), Rebirth ×2 (4), Prestige Points ×2 (3), Rune Dust ×2 (3) | 5,48e25 |
| Forest Rune | Worldtree | 7e55 | 3 | Prestige Points ×5 (3), Multiplier ×5 (3), Cash ×50 (2), Global Rune Luck ×1,25 (3), Rune Dust ×3 (2) | 1,45e28 |
| Abyss Rune | Charybdis | 1e52 | 5 | Mining Credits ×10 (5), Super Rebirth ×3 (5), Prestige Points ×3 (4), Rune Dust ×3 (3) | 1,73e26 |
| Abyss Rune | Poseidon | 1e56 | 3 | Global Rune Bulk ×1,25 (3), Rune Dust ×5 (3), Prestige Points ×5 (3), Super Rebirth ×5 (2), Rebirth ×5 (2) | 1,73e28 |
| Volcanic Rune | Worldforge | 3e52 | 5 | Mining Damage ×10 (5), Mining Credits ×5 (5), Evolution ×2 (4), Rune Speed ×1,5 (3) | 3e26 |
| Volcanic Rune | Ragnarok | 1,5e56 | 3 | Global Rune Speed ×1,25 (3), Mining Damage ×25 (3), Evolution ×3 (3), Prestige Points ×5 (2), Cash ×20 (2) | 2,12e28 |
| Celestial Rune | Hypernova | 3e53 | 5 | Transcendence ×5 (5), Rune Luck ×2 (5), Evolution ×2 (4), Rune Dust ×3 (3) | 9,49e26 |
| Celestial Rune | Firmament | 2e56 | 3 | Global Rune Luck ×1,25 (3), Transcendence ×10 (3), Prestige Points ×5 (3), Super Rebirth ×5 (2), Rune Dust ×5 (2) | 2,45e28 |
| Void Rune | Vacuum Decay | 1e54 | 5 | Singularity ×2 (5), Evolution ×2 (5), Rune Speed ×1,5 (4), Rune Dust ×3 (3) | 1,73e27 |
| Void Rune | Nonbeing | 2,5e56 | 3 | Singularity ×3 (3), Condensed Dust ×1,5 (3), Transcendence ×10 (3), Prestige Points ×10 (2), Global Rune Bulk ×1,25 (2) | 2,74e28 |
| Dungeon Rune | Warlord | 3e9 | 5 | Damage ×3 (5), Coins ×3 (5), Gear Drop Rate ×1,5 (5), Crit Damage +100 % (5) | – |
| Dungeon Rune | Godslayer | 7e9 | 3 | Damage ×4 (3), Health ×4 (3), Defense ×4 (3), Gems ×1,5 (2) | – |
| Relic Rune | Samsara | 4e9 | 5 | Damage ×3 (5), Health ×3 (5), Coins ×3 (5), Enchant Stones ×1,5 (5), Rune Dust ×3 (5) | – |
| Relic Rune | Akasha | 1,3e10 | 3 | Damage ×4 (3), Global Rune Luck ×1,3 (3), Prestige Points ×5 (2), Transcendence ×10 (3), Enchantment Luck ×1,5 (2) | – |
| Yin Rune | Hollow Moon | 7e11 | 5 | Yin ×2 (5), Transcendence ×5 (5), Prestige Points ×5 (4), Luck der Yin & Yang Runes ×1,5 (4), Condensed Dust ×1,5 (3) | 5e6 |
| Yin Rune | Tai Yin | 2,4e12 | 3 | Yin und Yang ×2 (3), Global Rune Luck ×1,25 (3), Singularity ×3 (3), Prestige Points ×10 (2), Rune Dust ×5 (2) | 1e7 |
| Yang Rune | Zenith Crown | 7e11 | 5 | Yang ×2 (5), Cash ×100 (5), Evolution ×5 (4), Mining Credits ×5 (4), Speed der Yin & Yang Runes ×1,5 (3) | 5e6 |
| Yang Rune | Tai Yang | 2,4e12 | 3 | Yin und Yang ×2 (3), Global Rune Speed ×1,25 (3), Rebirth ×50 (3), Damage ×10 (2), Evolution ×10 (2) | 1e7 |

Eternal Night: Yang ×2 (2), Yin ×3 (2), Rune Dust ×3 (2), Singularity ×3 (2), Prestige Points ×5 (1), Rune Luck ×1,5 (1), Global Rune Luck ×2 (2), Global Rune Speed ×1,5 (2)

Eternal Day: Yin ×2 (2), Yang ×3 (2), Multiplier ×100 (2), Super Rebirth ×25 (2), Evolution ×10 (1), Damage ×5 (1), Global Rune Bulk ×2 (2), Global Rune Effect ×1,5 (2)

„Dust je Extra-Kopie“ gilt ohne jeden Dust-Bonus. Die effektive Chance ist die Basis geteilt durch die aktuelle Rune Luck und steht im Spiel bei jeder Rune.

### Zeit bis zur ersten Kopie (Stunden ab A7, echte Läufe, aktiv)

| Rune | Pack | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|---|
| Verdant Crown | Forest Rune | 14 / 14 | 2,8 | 2,8 | 1,8 | 3,7 | 1,8 | 3,8 | 0,7 |
| Worldtree | Forest Rune | 14 / 14 | 6,9 | 6,9 | 6,1 | 7,8 | 5,7 | 8,1 | 0,7 |
| Charybdis | Abyss Rune | 14 / 14 | 3,9 | 4,0 | 2,6 | 4,7 | 2,0 | 4,7 | 0,8 |
| Poseidon | Abyss Rune | 14 / 14 | 7,2 | 7,1 | 6,4 | 7,9 | 6,1 | 8,0 | 0,6 |
| Worldforge | Volcanic Rune | 14 / 14 | 4,9 | 5,1 | 4,3 | 5,4 | 3,5 | 6,0 | 0,6 |
| Ragnarok | Volcanic Rune | 14 / 14 | 7,7 | 7,8 | 6,1 | 9,2 | 6,0 | 10,0 | 1,2 |
| Hypernova | Celestial Rune | 14 / 14 | 5,5 | 5,8 | 4,4 | 6,4 | 4,0 | 6,6 | 0,8 |
| Firmament | Celestial Rune | 14 / 14 | 7,5 | 7,6 | 6,3 | 8,7 | 6,1 | 9,0 | 0,9 |
| Vacuum Decay | Void Rune | 14 / 14 | 6,1 | 6,0 | 5,3 | 7,1 | 3,7 | 7,8 | 0,9 |
| Nonbeing | Void Rune | 14 / 14 | 7,7 | 7,7 | 6,5 | 9,2 | 6,2 | 9,4 | 1,0 |
| Warlord | Dungeon Rune | 14 / 14 | 4,5 | 4,8 | 1,8 | 7,0 | 1,4 | 7,0 | 1,9 |
| Godslayer | Dungeon Rune | 14 / 14 | 5,3 | 5,5 | 2,4 | 9,1 | 1,5 | 9,1 | 2,5 |
| Samsara | Relic Rune | 14 / 14 | 4,0 | 4,1 | 1,3 | 6,8 | 0,7 | 8,5 | 2,2 |
| Akasha | Relic Rune | 14 / 14 | 7,5 | 7,8 | 5,2 | 9,6 | 1,8 | 10,0 | 2,2 |
| Hollow Moon | Yin Rune | 14 / 14 | 5,4 | 5,4 | 4,2 | 6,7 | 1,3 | 8,4 | 1,6 |
| Tai Yin | Yin Rune | 14 / 14 | 7,5 | 8,4 | 3,9 | 9,3 | 3,3 | 10,1 | 2,1 |
| Zenith Crown | Yang Rune | 14 / 14 | 5,4 | 5,4 | 3,3 | 7,3 | 2,7 | 7,5 | 1,5 |
| Tai Yang | Yang Rune | 14 / 14 | 7,5 | 8,2 | 4,7 | 9,6 | 3,8 | 9,9 | 2,0 |


### Zeit bis alle 18 gefunden sind (Stunden ab A7, echte Läufe)

| Spielweise | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| aktiv | 14 / 14 | 9,21 | 9,31 | 8,33 | 9,95 | 7,46 | 10,05 | 0,74 |
| normal | 12 / 12 | 8,74 | 9,00 | 7,59 | 9,98 | 6,63 | 10,11 | 1,06 |
| halb | 4 / 4 | 18,19 | 15,89 | 10,64 | 30,36 | 10,64 | 30,36 | 8,65 |
| auto | 4 / 4 | 14,72 | 13,97 | 12,06 | 18,86 | 12,06 | 18,86 | 2,93 |


Zuletzt gefunden: Akasha 5, Tai Yin 3, Nonbeing 3, Tai Yang 2, Ragnarok 1 (aktiv). Tai Yin 3, Tai Yang 3, Godslayer 2, Hollow Moon 1, Ragnarok 1, Nonbeing 1 (normal).

### Verteilung mit 100.000 Ziehungen

Rolls mal Luck je Pack stammen aus den echten Läufen. Je Ziehung wird eine dieser Kurven gewählt und für jede Rune unabhängig gewürfelt.

```
aktiv: 14 echte Kurven, 100000 Ziehungen, Mittel 12.65 h, Std-Abw. 4.74, P5 8.2 P10 8.8 P25 9.8 P50 11.4 P75 14.1 P90 17.9 P95 21.2 P99 31.1, max 80, offen nach 80 h: 0.00%
  Anteil länger als 10 h: 70.0%, 15 h: 19.8%, 20 h: 6.4%, 30 h: 1.2%, 50 h: 0.1%
  zuletzt Nonbeing 20%, Tai Yin 16%, Tai Yang 16%, Firmament 14%, Akasha 14%, Ragnarok 8%, Godslayer 4%, Poseidon 3%
  Median je Rune Verdant Crown 2.9, Worldtree 7.1, Charybdis 3.8, Poseidon 7.4, Worldforge 4.4, Ragnarok 7.6, Hypernova 5.4, Firmament 7.9, Vacuum Decay 5.8, Nonbeing 8.1, Warlord 4.1, Godslayer 5.8, Samsara 4.6, Akasha 7.1, Hollow Moon 5.4, Tai Yin 7.9, Zenith Crown 5.4, Tai Yang 7.9
  zum Vergleich echte Läufe: 14/14, Mittel 9.21, Median 9.31, 7.5 bis 10.1
normal: 12 echte Kurven, 100000 Ziehungen, Mittel 11.74 h, Std-Abw. 3.46, P5 7.9 P10 8.6 P25 9.4 P50 10.9 P75 13.1 P90 16.1 P95 18.4 P99 24.4, max 49, offen nach 80 h: 0.00%
  Anteil länger als 10 h: 64.8%, 15 h: 13.7%, 20 h: 3.2%, 30 h: 0.2%, 50 h: 0.0%
  zuletzt Nonbeing 18%, Tai Yin 18%, Tai Yang 18%, Akasha 15%, Firmament 13%, Ragnarok 7%, Godslayer 4%, Poseidon 3%
  Median je Rune Verdant Crown 2.6, Worldtree 6.9, Charybdis 3.4, Poseidon 7.1, Worldforge 4.1, Ragnarok 7.4, Hypernova 5.2, Firmament 7.8, Vacuum Decay 5.6, Nonbeing 8.1, Warlord 3.9, Godslayer 5.6, Samsara 4.4, Akasha 6.8, Hollow Moon 5.1, Tai Yin 7.9, Zenith Crown 5.1, Tai Yang 7.9
  zum Vergleich echte Läufe: 12/12, Mittel 8.74, Median 9.00, 6.6 bis 10.1
```

Packs mit fehlenden Runen teilen sich die gemessene Rollzeit, fertige geben ihre ab. Nicht enthalten ist, dass gefundene Runen die nächsten beschleunigen. Die Rechnung liegt deshalb etwas über den echten Läufen (letzte Zeile). Sie ist eine Hochrechnung, keine Messung, und zeigt vor allem Streuung und Pech.

## Dao

| Von | Nach | Kosten je Seite |
| --- | --- | --- |
| 14 | 15 | 1,15e28 |
| 15 | 16 | 2,3e31 |
| 16 | 17 | 4,1e32 |
| 17 | 18 | 2,4e34 |
| 18 | 19 | 3e35 |
| 19 | 20 | 1,2e37 |

## Dao Tree

Knoten bleiben beim Dao-Aufstieg. Bezahlt wird mit Yin und Yang.

| Zweig | Knoten | ab Dao | braucht | Yin | Yang | Wirkung |
| --- | --- | --- | --- | --- | --- | --- |
| Start | Dao Tree | 15 | – | 1,6e29 | 1,6e29 | Yin und Yang ×1,25 |
| Production | Twin Current | 15 | Dao Tree | 7,6e29 | 7,6e29 | Yin und Yang ×1,5 |
| Production | Deep Yin | 15 | Twin Current | 3e30 | 7,6e29 | Yin ×1,5 |
| Production | High Yang | 15 | Twin Current | 7,6e29 | 3e30 | Yang ×1,5 |
| Production | Rank Echo | 16 | Twin Current | 5,3e31 | 5,3e31 | Produktion +3 % je Dao-Rang |
| Production | Pure Source | 17 | Deep Yin | 4,1e33 | 1,2e33 | Pure Essence: +50 % Basis, Yin ×1,25 |
| Production | Strong Resonance | 17 | High Yang | 1,2e33 | 4,1e33 | Resonance: +2 % je Level, Yang ×1,25 |
| Production | Boundless Essence | 19 | Rank Echo | 2,6e36 | 2,6e36 | Essence-Level +2 über dem Cap |
| Rune Knowledge | Quick Hands | 15 | Dao Tree | 1,1e30 | 3,8e29 | Speed der Yin & Yang Runes ×1,5, Rollkosten ×0,5 |
| Rune Knowledge | Global Luck | 15 | Quick Hands | 3,8e30 | 2,3e30 | Global Rune Luck ×1,25 |
| Rune Knowledge | Global Speed | 15 | Quick Hands | 2,3e30 | 3,8e30 | Global Rune Speed ×1,25 |
| Rune Knowledge | Full Baskets | 16 | Quick Hands | 5,3e31 | 5,3e31 | Bulk der Yin & Yang Runes ×1,5 |
| Rune Knowledge | Golden Dust | 17 | Global Luck | 4,1e33 | 4,1e33 | Rune Dust ×3, Condensed Dust ×1,25 |
| Rune Knowledge | Rune Memory | 18 | Global Speed | 6e34 | 6e34 | Produktionsboni der Yin- und Yang-Runen +15 % |
| Rune Knowledge | Global Bulk | 19 | Full Baskets | 2,6e36 | 2,6e36 | Global Rune Bulk ×1,25 |
| Prosperity | Rising Prestige | 15 | Dao Tree | 7,6e29 | 7,6e29 | Prestige Points ×3 |
| Prosperity | First Steps | 15 | Rising Prestige | 3e30 | 1,6e30 | Cash ×10, Multiplier ×5 |
| Prosperity | Rich Mine | 15 | Rising Prestige | 1,6e30 | 3e30 | Mining Credits ×5, Damage ×3 |
| Prosperity | Ten Thousand Things | 16 | Rising Prestige | 5,3e31 | 5,3e31 | Prestige Points ×1,02 je entdeckter Rune |
| Prosperity | Higher Rebirth | 17 | First Steps | 4,1e33 | 2e33 | Rebirth ×10, Super Rebirth ×5 |
| Prosperity | Transcendent Way | 18 | Rich Mine | 3e34 | 6e34 | Transcendence ×5, Singularity ×2 |
| Prosperity | Evolving Dao | 19 | Ten Thousand Things | 2,6e36 | 2,6e36 | Evolution ×1,1 je Dao-Rang |
| Automation | Auto Essence V | 15 | Dao Tree | 6,1e29 | 6,1e29 | Auto Buy kauft Essence V |
| Automation | Auto Essence VI | 15 | Auto Essence V | 2,3e30 | 2,3e30 | Auto Buy kauft Essence VI |
| Automation | Alternating Packs | 15 | Auto Essence V | 2,3e30 | 2,3e30 | Wechselt alle 5 min zwischen Yin und Yang Rune |
| Automation | Lasting Essence | 16 | Auto Essence V | 5,3e31 | 5,3e31 | 25 % der Essence-Level bleiben beim Aufstieg |
| Automation | Auto Empowerment | 17 | Auto Essence VI | 4,1e33 | 4,1e33 | Auto Buy kauft auch spätere Empowerments |
| Automation | Smart Order | 18 | Alternating Packs | 6e34 | 6e34 | Auto Buy nimmt zuerst, was am schnellsten zurückkommt |
| Automation | Enduring Essence | 19 | Lasting Essence | 2,6e36 | 2,6e36 | 25 % der Essence-Level bleiben beim Aufstieg |

## Harmony River

Einzahlen geht in Teilen, eingezahltes bleibt beim Becken. Auto Fill nimmt 10 bis 100 % der laufenden Produktion, nie das Ersparte.

| Becken | frei ab vollen | Yin | Yang | Bonus, dauerhaft |
| --- | --- | --- | --- | --- |
| Moonlit Spring | 0 | 1,3e38 | 1,3e38 | Yin ×1,5 |
| Sunlit Spring | 0 | 1,8e38 | 1,8e38 | Yang ×1,5 |
| Lucky Pool | 0 | 4,8e38 | 1,6e38 | Global Rune Luck ×1,25 |
| Swift Pool | 0 | 3e38 | 9e38 | Global Rune Speed ×1,25 |
| Dust Basin | 3 | 1,8e39 | 6e38 | Rune Dust ×2, Condensed Dust ×1,5 |
| Miners Basin | 3 | 1,6e39 | 4,8e39 | Damage ×3, Mining Credits ×3 |
| Merchant Basin | 3 | 9e39 | 9e39 | Dungeon Coins ×1,5 |
| Warrior Basin | 3 | 1,4e39 | 1,26e40 | Dungeon Damage ×1,5, Dungeon Health ×1,25 |
| Singular Well | 6 | 3,24e40 | 3,6e39 | Singularity ×2, Prestige Points ×3 |
| Transcendent Well | 6 | 4e39 | 3,6e40 | Transcendence ×3 |
| Overflowing Lake | 6 | 2,5e40 | 2,5e40 | Global Rune Bulk ×1,25 |
| Twin Lake | 9 | 3,2e40 | 3,2e40 | Yin und Yang ×2 |
| Mirror Lake | 9 | 6,3e40 | 7e39 | Global Rune Effect ×1,1 |
| Sea of Harmony | 12 | 1,2e41 | 1,2e41 | All Stats ×3, Global Rune Luck ×1,25, Global Rune Speed ×1,25 |

| Ereignis | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Dao Tree vollständig | 14 / 14 | 2,80 | 2,56 | 1,54 | 3,97 | 1,54 | 4,59 | 0,93 |
| 1. Becken voll | 14 / 14 | 3,02 | 2,78 | 1,77 | 4,19 | 1,77 | 4,82 | 0,93 |
| 3. Becken voll | 14 / 14 | 3,41 | 3,18 | 2,16 | 4,58 | 2,16 | 5,11 | 0,92 |
| 7. Becken voll | 14 / 14 | 9,10 | 9,00 | 8,02 | 10,44 | 7,87 | 10,49 | 0,83 |
| 14. Becken voll | 0 / 14 | – | – | – | – | – | – | – |


## Eternity

- Eine Einheit verlangt alle sieben Werte zugleich. Jede Einheit verdoppelt den Gewinn dieser sieben Werte, `2^n`.
- Beim Kauf gehen Cash bis Evolution auf 0, von Transcendence geht nur der Preis ab, Singularity wird nur verlangt.
- Die ersten zehn gibt es einzeln. Danach werden aus `k` bezahlbaren Einheiten `floor(1 + (k − 1)^0,64)`: aus 5 werden 3, aus 10 werden 5, aus 100 werden 19. Bezahlt wird genau, was es gibt.
- Preis der Einheit n+1: `erste × f^min(n,10) × f2^max(0,n−10)`.

| Wert | 1. Einheit | ×/Einheit bis 10 | ×/Einheit danach | beim Kauf |
| --- | --- | --- | --- | --- |
| Singularity | 1e23 | 2 | 2,1 | bleibt |
| Transcendence | 1e73 | 2,2 | 2,3 | nur der Preis geht ab |
| Evolution | 2e83 | 4 | 3,9 | auf 0 |
| Super Rebirth | 1e93 | 4 | 3,9 | auf 0 |
| Rebirth | 1e101 | 4 | 3,9 | auf 0 |
| Multiplier | 1e152 | 4 | 3,9 | auf 0 |
| Cash | 1e273 | 7 | 3 | auf 0 |

Letzte rechenbare Einheit: 234

**aktiv** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 14 / 14 | 0,13 | 0,11 | 0,01 | 0,26 | 0,01 | 0,26 | 0,09 |
| 2 | 14 / 14 | 0,14 | 0,12 | 0,02 | 0,26 | 0,01 | 0,26 | 0,09 |
| 3 | 14 / 14 | 0,18 | 0,17 | 0,03 | 0,42 | 0,01 | 0,46 | 0,14 |
| 5 | 14 / 14 | 0,41 | 0,32 | 0,14 | 0,77 | 0,13 | 0,77 | 0,25 |
| 10 | 14 / 14 | 1,33 | 1,42 | 0,59 | 1,85 | 0,52 | 1,92 | 0,48 |

**normal** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 12 / 12 | 0,14 | 0,19 | 0,03 | 0,24 | 0,03 | 0,25 | 0,09 |
| 2 | 12 / 12 | 0,16 | 0,19 | 0,04 | 0,24 | 0,03 | 0,25 | 0,08 |
| 3 | 12 / 12 | 0,18 | 0,20 | 0,09 | 0,26 | 0,08 | 0,35 | 0,08 |
| 5 | 12 / 12 | 0,45 | 0,40 | 0,23 | 0,57 | 0,08 | 1,02 | 0,23 |
| 10 | 12 / 12 | 1,36 | 1,27 | 0,60 | 2,03 | 0,33 | 3,12 | 0,73 |

**halb** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 4 / 4 | 0,14 | 0,14 | 0,02 | 0,25 | 0,02 | 0,25 | 0,11 |
| 2 | 4 / 4 | 0,18 | 0,23 | 0,02 | 0,25 | 0,02 | 0,25 | 0,11 |
| 3 | 4 / 4 | 0,19 | 0,23 | 0,02 | 0,26 | 0,02 | 0,26 | 0,11 |
| 5 | 4 / 4 | 0,31 | 0,24 | 0,02 | 0,75 | 0,02 | 0,75 | 0,31 |
| 10 | 4 / 4 | 0,75 | 0,73 | 0,04 | 1,50 | 0,04 | 1,50 | 0,60 |

**auto** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 4 / 4 | 0,13 | 0,13 | 0,00 | 0,25 | 0,00 | 0,25 | 0,14 |
| 2 | 4 / 4 | 0,13 | 0,13 | 0,00 | 0,25 | 0,00 | 0,25 | 0,14 |
| 3 | 4 / 4 | 0,13 | 0,13 | 0,00 | 0,25 | 0,00 | 0,25 | 0,14 |
| 5 | 4 / 4 | 0,13 | 0,13 | 0,01 | 0,26 | 0,01 | 0,26 | 0,14 |
| 10 | 4 / 4 | 0,63 | 0,63 | 0,26 | 1,00 | 0,26 | 1,00 | 0,32 |


**Langfristig**, ein einzelner Lauf über 60 h ab Ascension 8 (aktiv, Minuten): Eternity 10 nach 38, 20 nach 111, 30 nach 160, 40 nach 248, 50 nach 310, 75 nach 518, 90 nach 818, 95 nach 998. Danach wird es sehr zäh, nach 60 h stand der Lauf bei 97. Der Start gehört zu den schnelleren, im Mittel dauern zehn Eternity länger (Tabellen oben).

**Technische Grenze:** Zahlen enden im Spiel bei 1e300 (`ZMAX`). Cash erreicht diese Grenze zuerst, sein Preis bleibt deshalb bei 1e290 stehen, die übrigen Werte steigen weiter. Der Kauf endet bei der letzten Einheit, deren Preis noch genau rechenbar ist.

## Milestones

| Reihe | Schwelle | Belohnung |
| --- | --- | --- |
| Dungeon Kills | 1,25e5 | Dungeon Coins ×1,25 |
| Dungeon Kills | 1,5e5 | Dungeon Damage ×1,25 |
| Dungeon Kills | 1,75e5 | Health ×1,25 |
| Dungeon Kills | 2e5 | Chest Drop Rate ×1,2 |
| Dungeon Kills | 2,4e5 | Dungeon Damage ×1,25 |
| Dungeon Kills | 2,8e5 | Dungeon Coins ×1,5 |
| Dungeon Kills | 3,3e5 | Global Rune Speed ×1,1 |
| Dungeon Kills | 3,8e5 | Dungeon Damage ×1,5 |
| Dungeon Kills | 4,4e5 | Global Rune Luck ×1,1 |
| Dungeon Kills | 6e5 | Dungeon Coins ×2 |
| Dungeon Kills | 1e6 | Damage und Health ×1,5 |
| Dungeon Kills | 2e6 | Global Rune Bulk ×1,1 |
| Ores Mined | 2,5e6 | Mining Credits ×1,5 |
| Ores Mined | 1e7 | Mining Damage ×2 |
| Ores Mined | 3e7 | Rune Dust ×1,25 |
| Ores Mined | 6e7 | Mining Credits ×2 |
| Ores Mined | 1e8 | Prestige Points ×1,5 |
| Ores Mined | 1,5e8 | Mining Damage ×3 |
| Ores Mined | 2e8 | Cash ×5 |
| Ores Mined | 2,5e8 | Rune Dust ×1,5 |
| Ores Mined | 3e8 | Global Rune Luck ×1,1 |
| Ores Mined | 4e8 | Prestige Points ×2 |
| Ores Mined | 6e8 | Transcendence ×2 |
| Ores Mined | 1e9 | Singularity ×1,5 |

Bei Ascension 8 sind im Mittel 28 % der neuen Stufen noch offen (Ziel 20 bis 30 %). `k` = Dungeon Kills, `o` = Ores Mined, jeweils in der Reihenfolge der Tabelle.

| Stufe | erreicht bis A8 (aktiv) |
|---|---|
| k1 | 14 / 14 |
| k2 | 14 / 14 |
| k3 | 14 / 14 |
| k4 | 14 / 14 |
| k5 | 14 / 14 |
| k6 | 14 / 14 |
| k7 | 14 / 14 |
| k8 | 13 / 14 |
| k9 | 6 / 14 |
| k10 | 0 / 14 |
| k11 | 0 / 14 |
| k12 | 0 / 14 |
| o1 | 14 / 14 |
| o2 | 14 / 14 |
| o3 | 14 / 14 |
| o4 | 14 / 14 |
| o5 | 14 / 14 |
| o6 | 14 / 14 |
| o7 | 14 / 14 |
| o8 | 14 / 14 |
| o9 | 13 / 14 |
| o10 | 0 / 14 |
| o11 | 0 / 14 |
| o12 | 0 / 14 |

## Equipment und Auto Sell

- **Auto Equip** vergleicht die Werte der ganzen Ausrüstung nach dem Wechsel, mit Caps für Attack Speed und Crit. Einhand plus Schild und Zweihänder werden immer als Paar verglichen. Gewechselt wird erst ab 0,2 % Gewinn, bei Gleichstand bleibt das Getragene.
- **Enchantments ab Legendary** ziehen beim Wechsel kostenlos mit um. Aus Loadouts oder von gesperrten Items wird nichts genommen.
- **Reserve:** je Art bleiben 0, 1, 3 oder 5 der besten Items, einstellbar. Im Farm-Modus ist es ohne Einstellung eines.

Belastungstest mit echten Ständen, Farm-Modus, je 30 min auf einer Stage. Der erste Block stammt aus dem Stand direkt vor Ascension 7, der zweite aus einem Stand mit Rebirth 27:

| Stand | Stage | Items gefunden | Plätze belegt (Limit 50) | abgelehnt | Anteil des Verkaufs an den Gegner-Coins | Auto-Equip-Wechsel |
|---|---|---|---|---|---|---|
| vor A7 | 250 | 42.452 | 9 | 0 | 50 % | 4 |
| vor A7 | 500 | 58.361 | 9 | 0 | 50 % | 7 |
| vor A7 | 700 | 85.350 | 9 | 0 | 50 % | 4 |
| vor A7 | 1.000 | 102.972 | 9 | 0 | 50 % | 6 |
| Rebirth 27 | 250 | 59.104 | 9 | 0 | 50 % | 0 |
| Rebirth 27 | 700 | 119.616 | 9 | 0 | 50 % | 1 |
| Rebirth 27 | 1.000 | 207.088 | 9 | 0 | 50 % | 1 |

Der Verkauf liegt damit an der Obergrenze des Ziels von 20 bis 50 %.

Zeit mit vollem Inventar seit Ascension 7, Median: aktiv 3,0 min, normal 2,2 min, halb 4,2 min, auto 13,5 min.

## Offline

Stand mit Ascension 8 und Rebirth 28, offline gegen dieselbe Zeit am Stück gerechnet. Je ein Lauf, also mit Zufall:

| Dauer | Gegner offline / am Stück | höchste Stage | Erze | Rechenzeit offline |
|---|---|---|---|---|
| 1 h | 6.664 / 6.734 | 4.281 / 4.287 | 23,4 Mio / 24,0 Mio | 3,2 s |
| 4 h | 21.702 / 21.408 | 4.784 / 4.836 | 97,0 Mio / 98,4 Mio | 5,8 s |
| 12 h | 60.454 / nicht gerechnet | 5.000 | 294 Mio | 34 s |

Die 12 Stunden dauerten vor einer Verbesserung der Farm-Sortierung 48 s. Gemessen auf einem ausgelasteten Rechner. Das Spiel rechnet lange Abwesenheit in Teilen mit Fortschrittsanzeige. Das Limit von 12 Stunden ist unverändert.

## Technik und Tests

- **Testreihe:** 307 Tests, zweimal je Fassung, dazu Neuladen, ohne Fehler in `neu.html` und `index.html`. Beide Durchgänge liefen in Chromium. Firefox und Edge gab es in der Umgebung nicht.
- **Rundgang** über alle Ansichten und Knöpfe in 1600 × 900, 1280 × 720, 1180 × 820 und 390 × 844, je einmal mit Ascension 6 und 8: 0 Fehler.
- **Bilder** aller neuen Ansichten in 320 × 580, 360 × 800, 390 × 844, 412 × 915, 600 × 1000, 740 × 360, 1280 × 720, 1600 × 900 und 1920 × 1080 angesehen: kein Überlauf.
- **Leistung** mit vollem Late-Game-Stand in 1600 × 900: 60 Bilder je Sekunde in allen neun geprüften Ansichten, längstes Bild 31 ms, 57 bis 78 ms Skript je Sekunde. `test/perf.py` ohne Bilder über 33 ms. Kein echtes Handy.
- **Gerätewechsel:** Übertragungslink mit einem Rebirth-27-Stand in ein zweites Browserprofil übernommen, alle neuen Felder gleich. Die private Cloud ist nicht geprüft.

### Angepasste Tests

Keine Toleranz wurde erhöht. Geändert wurde nur, wo eine neue Regel es verlangt:

| Test | Änderung | Grund |
|---|---|---|
| Testhilfe `stand()` | gibt neue Runen erst ab ihrer Ascension | vorher gibt es sie nicht |
| Runen-Menüs, Relic-Zähler | Stand mit Ascension 7, Zahl aus `DRELIK.length` | zwei Runen je Pack mehr |
| Roll Quality | Grenze ist die Summe aus `RB.lohn` | neue Stufe bei Rebirth 13 |
| Reserve beim Laden | −1 ist erlaubt | Sonderwert „automatisch“ |
| Auto Sell | überzählige Items gleicher Art werden verkauft, Geschütztes bleibt | neue Reserve-Regel |
| Farm-Modus und Enchantments | Enchantment landet im Storage, das Item wird verkauft | Auftrag, Abschnitt 5 |
| Rune Luck aus Yin & Yang | getrennt von Global Rune Luck geprüft | neuer Stat |
| Relic Runes, höchster Bonus | ×10 für die neuen Runen | seltener und stärker |
| Rune Effect | Global Rune Effect ausgenommen, wie schon Rune Effect | würde sich sonst selbst verstärken |
| Auto Drill, Ertrag | beginnt mit erreichten Ore-Milestones | sonst springt der Ertrag mitten in der Messung |
| Neue Runen rollbar | bezahlte Rolls, dazu Prüfung, dass Gratis-Rolls keine bringen | neue Regel |
| Abwesenheit gleich viel wie am Stück | Mittel aus acht festen Seeds statt eines Zufallslaufs | ein einzelner Lauf streut bis 4 %, die Grenze bleibt 2 % |
| Testrahmen `run.py` | „hängt“ erst nach 30 s ohne neuen Test statt nach 30 s insgesamt | die Testreihe ist länger geworden |

## Was ChatGPT übernehmen kann

- **Platzhalter-Icons**, alle zentral in `src/spaet-ui.js`: `NEUSYM` und `NEUFARBE` für die Runen im Hauptspiel, Dungeon und Relic, `YYSYM` für die vier neuen Yin- und Yang-Runen. Dazu die Symbole für Eternity, Dao Tree und Harmony River.
- **Dao Tree:** Positionen stehen als `ort` in `DAO_TREE`, die Linien entstehen daraus.
- **Rebirth 20:** Platzhalter ohne Funktion, nur Text.
- **Private Spielseite:** nicht aktualisiert, aus der Entwicklungsumgebung gibt es keinen Zugriff. Sie braucht die neue `index.html` und `neu.html` von main. Stände bleiben SV 6, die neuen Felder (`neu`, `ewig`, `yy.tree`, `yy.fluss`, `yy.wechsel`, `dg.vf.res`, `dg.autoRb`, `dg.life.mk`) sind optional. Eine ältere Fassung kennt sie nicht und lässt sie beim nächsten Speichern weg. Vor dem ersten Sync sollten deshalb alle Geräte die neue Fassung haben.

## Offene Punkte

- **Condense nimmt auch die neuen Runen mit.** Die Entdeckung für Ascension 8 bleibt, der Buff geht verloren. Der Bot verzichtet auf Condense, sobald er eine neue Rune hat.
- Echte Handys und Firefox sind nicht geprüft.
- **Eternity ab etwa 95** steht fast still, siehe dort. Vor einem Inhalt nach Eternity müsste das neu eingestellt werden.
- **Ascension 6 bis 7** liegt in den Bots mit gut drei Stunden etwas unter dem Ziel von 3,5 bis 4 h.
- **halb und auto** haben nur wenige Läufe, ein Lauf brauchte wegen Pech bei einer Rune 30 h bis Ascension 8.
- Was Rebirth 20 freischaltet, ist noch nicht entschieden.

## Messungen wiederholen

```
python -X utf8 src/tempo.py seeds=30 ab=401 profile=aktiv,normal,halb,auto halt=8 alles=1 node=1 std=45 ms=2400000
python -X utf8 src/tempo.py yin=1 seeds=30 node=1
```
