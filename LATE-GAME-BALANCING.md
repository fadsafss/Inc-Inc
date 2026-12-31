# Late Game ab Dao 15: Regeln, Werte und Messungen

Stand 30.12.2026 · Zweig `rune-rework-balancing` · SV 6, FV 2 · **Enthält Spoiler**

Gemessen wird mit Bots, die nach den echten Regeln spielen. Kein Mensch hat diesen Abschnitt durchgespielt, ein Spieler braucht eher länger. Ganze Läufe und isolierte Messungen stehen getrennt. Die isolierte Messung zu Dao 15 bis 20 stammt vom 29.12.2026, an Yin & Yang bis Dao 20 hat sich seitdem nichts geändert. Alles Weitere zum Update vom 30.12.2026, auch der Vergleich mit vorher, steht in [OPTIMIERUNG-BERICHT.md](OPTIMIERUNG-BERICHT.md).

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

Vier Spielweisen, je 30 Läufe mit den neuen Seeds 501 bis 530. Jeder Lauf ist von Null bis nach zehn Eternity am Stück gespielt, nichts ist geschenkt. **aktiv** schaut laufend hin, **normal** seltener und mit schlechteren Käufen, **halb** alle 15 Minuten, **auto** nutzt freigeschaltete Automationen und greift nur in großen Abständen ein. Pflichtklicks (Ascension, Dao-Aufstieg, erste Rebirths) macht der Bot nur, wenn er gerade hinschaut. Kein Profil ist ein reiner AFK-Spieler. Bei „fertig“ steht, wie viele Läufe das Ziel erreicht haben. Nicht erreichte Ziele zählen in keinem Mittelwert mit, stehen aber in dieser Spalte.

### Bis Ascension 7

**aktiv** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 30 / 30 | 1,01 | 1,02 | 0,79 | 1,25 | 0,75 | 1,25 | 0,16 |
| Start → A5 | 30 / 30 | 4,93 | 4,96 | 4,68 | 5,12 | 4,47 | 5,49 | 0,21 |
| A5 → A6 | 30 / 30 | 2,22 | 2,11 | 1,67 | 2,85 | 1,55 | 3,54 | 0,51 |
| A6 → A7 | 30 / 30 | 3,26 | 3,23 | 3,10 | 3,56 | 2,91 | 3,69 | 0,18 |

**normal** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 30 / 30 | 1,34 | 1,30 | 1,09 | 1,59 | 0,93 | 1,59 | 0,18 |
| Start → A5 | 30 / 30 | 5,14 | 5,15 | 4,79 | 5,43 | 4,63 | 5,60 | 0,24 |
| A5 → A6 | 30 / 30 | 2,18 | 2,05 | 1,69 | 2,61 | 1,53 | 4,40 | 0,53 |
| A6 → A7 | 30 / 30 | 3,35 | 3,33 | 2,99 | 3,70 | 2,84 | 3,85 | 0,26 |

**halb** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 30 / 30 | 2,08 | 2,25 | 1,76 | 2,25 | 1,75 | 2,50 | 0,23 |
| Start → A5 | 30 / 30 | 7,67 | 7,50 | 7,00 | 8,75 | 6,75 | 9,00 | 0,68 |
| A5 → A6 | 30 / 30 | 3,01 | 3,00 | 2,75 | 3,26 | 2,50 | 4,25 | 0,37 |
| A6 → A7 | 30 / 30 | 4,76 | 4,76 | 4,51 | 5,01 | 4,25 | 5,26 | 0,23 |

**auto** (Stunden)

| Abschnitt | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Start → A1 | 30 / 30 | 1,22 | 1,25 | 0,96 | 1,42 | 0,89 | 1,48 | 0,20 |
| Start → A5 | 30 / 30 | 6,47 | 6,50 | 6,00 | 7,00 | 5,75 | 7,25 | 0,49 |
| A5 → A6 | 30 / 30 | 3,76 | 3,75 | 3,50 | 4,25 | 3,25 | 4,50 | 0,32 |
| A6 → A7 | 30 / 30 | 6,43 | 6,50 | 6,25 | 6,75 | 6,01 | 7,01 | 0,21 |


### Ascension 7 bis 8 (Stunden)

| Spielweise | Startstände | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|---|
| aktiv | 30 | 30 / 30 | 9,83 | 9,89 | 8,40 | 10,97 | 8,18 | 12,57 | 1,16 |
| normal | 30 | 30 / 30 | 10,13 | 9,70 | 8,94 | 11,85 | 8,65 | 12,92 | 1,20 |
| halb | 30 | 30 / 30 | 13,21 | 12,99 | 10,99 | 15,99 | 8,31 | 18,77 | 2,14 |
| auto | 30 | 30 / 30 | 14,63 | 13,75 | 11,74 | 18,99 | 10,24 | 24,25 | 3,43 |


| Spielweise | Läufe | Ascension 8 erreicht | Eternity 10 erreicht | nicht fertig |
|---|---|---|---|---|
| aktiv | 30 | 30 | 30 | 0 |
| normal | 30 | 30 | 30 | 0 |
| halb | 30 | 30 | 30 | 0 |
| auto | 30 | 30 | 30 | 0 |

Zuletzt fehlte für Ascension 8:

- aktiv: PP 20, alle Runen 9, Dungeon Rebirth 20 1
- normal: PP 22, alle Runen 7, Dungeon Rebirth 20 1
- halb: alle Runen 26, PP 4
- auto: alle Runen 27, PP 2, Dungeon Rebirth 20 1

### Dungeon nach Ascension 6

**aktiv** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 30 / 30 | 6 | 7 | 3 | 8 | 3 | 8 | 2 |
| 250 | 30 / 30 | 17 | 19 | 9 | 23 | 7 | 24 | 6 |
| 500 | 30 / 30 | 47 | 44 | 33 | 63 | 22 | 81 | 15 |
| 750 | 30 / 30 | 93 | 92 | 76 | 110 | 62 | 117 | 13 |
| 1000 | 30 / 30 | 196 | 194 | 186 | 214 | 175 | 221 | 11 |

**normal** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 30 / 30 | 6 | 7 | 3 | 8 | 2 | 9 | 2 |
| 250 | 30 / 30 | 17 | 20 | 9 | 23 | 4 | 24 | 6 |
| 500 | 30 / 30 | 50 | 44 | 26 | 69 | 17 | 112 | 22 |
| 750 | 30 / 30 | 99 | 99 | 72 | 126 | 52 | 144 | 22 |
| 1000 | 30 / 30 | 201 | 200 | 180 | 222 | 170 | 231 | 16 |

**halb** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 30 / 30 | 7 | 8 | 5 | 9 | 2 | 14 | 2 |
| 250 | 30 / 30 | 20 | 22 | 13 | 24 | 6 | 28 | 5 |
| 500 | 30 / 30 | 55 | 53 | 38 | 73 | 33 | 80 | 13 |
| 750 | 30 / 30 | 100 | 96 | 84 | 115 | 78 | 141 | 14 |
| 1000 | 30 / 30 | 273 | 276 | 245 | 299 | 228 | 307 | 22 |

**auto** (Minuten ab A6)

| Stage | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 100 | 30 / 30 | 11 | 10 | 7 | 16 | 3 | 16 | 4 |
| 250 | 30 / 30 | 24 | 23 | 19 | 30 | 7 | 30 | 6 |
| 500 | 30 / 30 | 66 | 64 | 52 | 78 | 32 | 133 | 17 |
| 750 | 30 / 30 | 113 | 111 | 94 | 131 | 71 | 176 | 19 |
| 1000 | 30 / 30 | 355 | 356 | 336 | 373 | 325 | 392 | 16 |


Ziele: Stage 100 nach 7–10 min, Stage 250 nach 17–25 min, 250 bis 1.000 in rund 3 h.

**Gegner-HP angepasst.** Eternal Night und Eternal Day geben jetzt auch globale Runen-Stats und werden oft schon vor Ascension 7 gefunden. Dadurch fiel Stage 1.000 im Mittel nach 137 statt früher 196 Minuten (8 gegen 20 Läufe, aktiv). Das Wachstum je Stage steigt deshalb von 1,085 auf 1,0875 (ab 350) und von 1,08545 auf 1,0901 (ab 500), dafür sinkt es zwischen 1.000 und 1.100 von 1,14 auf 1,112. Das war am 29.12.2026, danach kam die zweite Anpassung:

**Stage 1.100 bis 3.500, 30.12.2026:** Wachstum je Stage 1,0814 (ab 1.100), 1,087 (ab 2.100), 1,0835 (ab 2.300), 1,0795 (ab 2.900) und 1,078 (ab 3.500). Rebirth 14 bis 16 waren zu schnell, 18 bis 20 zu langsam.

### Yin & Yang ab Ascension 6

**aktiv** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 30 / 30 | 45 | 45 | 45 | 45 | 45 | 45 | 0 |
| 10 | 30 / 30 | 115 | 115 | 109 | 120 | 103 | 126 | 6 |
| 15 | 30 / 30 | 170 | 173 | 154 | 184 | 129 | 198 | 16 |
| 16 | 30 / 30 | 192 | 192 | 167 | 215 | 131 | 237 | 24 |

**normal** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 30 / 30 | 45 | 45 | 45 | 45 | 45 | 45 | 0 |
| 10 | 30 / 30 | 116 | 116 | 107 | 126 | 98 | 129 | 8 |
| 15 | 30 / 30 | 176 | 176 | 160 | 191 | 150 | 202 | 13 |
| 16 | 30 / 30 | 202 | 203 | 176 | 227 | 163 | 241 | 22 |

**halb** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 30 / 30 | 90 | 90 | 88 | 90 | 87 | 101 | 2 |
| 10 | 30 / 30 | 209 | 210 | 197 | 225 | 195 | 239 | 11 |
| 15 | 30 / 30 | 284 | 285 | 271 | 301 | 255 | 316 | 14 |
| 16 | 30 / 30 | 320 | 315 | 300 | 345 | 270 | 360 | 19 |

**auto** (Minuten ab A6)

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 5 | 30 / 30 | 165 | 165 | 165 | 165 | 164 | 165 | 0 |
| 10 | 30 / 30 | 309 | 315 | 300 | 315 | 285 | 330 | 10 |
| 15 | 30 / 30 | 386 | 390 | 375 | 405 | 361 | 421 | 13 |
| 16 | 30 / 30 | 414 | 405 | 390 | 450 | 390 | 450 | 21 |


**aktiv** (Stunden ab A7). Wer einen Rang schon vor A7 hatte, zählt hier nicht mit.

| Dao | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 16 | 17 / 30 | 0,24 | 0,26 | 0,03 | 0,41 | 0,02 | 0,48 | 0,16 |
| 17 | 22 / 30 | 0,57 | 0,53 | 0,16 | 1,12 | 0,14 | 1,21 | 0,34 |
| 18 | 28 / 30 | 1,16 | 1,19 | 0,37 | 1,94 | 0,17 | 2,35 | 0,65 |
| 19 | 30 / 30 | 1,70 | 1,70 | 0,93 | 2,58 | 0,25 | 2,98 | 0,72 |
| 20 | 30 / 30 | 2,44 | 2,44 | 1,68 | 3,32 | 0,99 | 3,73 | 0,72 |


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
| 1 | 1000 | 30 / 30 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,00 |
| 2 | 1100 | 30 / 30 | 30,8 | 30,4 | 24,3 | 33,5 | 23,4 | 47,2 | 5,1 | 13,5 | 0,51 |
| 3 | 1200 | 30 / 30 | 41,5 | 38,7 | 32,9 | 55,8 | 30,8 | 62,8 | 8,1 | 19,9 | 1,17 |
| 4 | 1300 | 30 / 30 | 28,3 | 27,1 | 23,5 | 33,2 | 21,9 | 41,8 | 4,7 | 20,2 | 1,67 |
| 5 | 1400 | 30 / 30 | 35,8 | 29,6 | 27,0 | 49,6 | 26,0 | 85,7 | 13,9 | 23,3 | 2,21 |
| 6 | 1500 | 30 / 30 | 28,0 | 26,0 | 25,2 | 31,2 | 23,7 | 44,2 | 5,2 | 21,9 | 2,67 |
| 7 | 1600 | 30 / 30 | 29,7 | 26,1 | 23,7 | 43,7 | 22,2 | 66,9 | 9,9 | 20,4 | 3,24 |
| 8 | 1700 | 30 / 30 | 24,8 | 22,7 | 20,5 | 28,3 | 20,2 | 48,9 | 6,8 | 18,6 | 3,62 |
| 9 | 1800 | 30 / 30 | 26,1 | 20,3 | 18,8 | 48,0 | 18,8 | 57,2 | 11,3 | 17,1 | 4,00 |
| 10 | 1900 | 30 / 30 | 23,8 | 22,0 | 20,6 | 29,3 | 20,2 | 34,8 | 3,6 | 18,5 | 4,37 |
| 11 | 2000 | 30 / 30 | 21,6 | 18,7 | 17,2 | 28,6 | 17,1 | 66,7 | 9,5 | 15,5 | 4,67 |
| 12 | 2100 | 30 / 30 | 22,6 | 20,0 | 18,5 | 27,6 | 18,3 | 69,6 | 9,6 | 16,7 | 4,99 |
| 13 | 2200 | 30 / 30 | 23,0 | 18,0 | 16,4 | 34,9 | 16,1 | 58,6 | 11,0 | 13,3 | 5,33 |
| 14 | 2300 | 30 / 30 | 27,8 | 20,1 | 17,2 | 43,7 | 17,0 | 70,4 | 13,6 | 15,4 | 5,74 |
| 15 | 2400 | 30 / 30 | 23,4 | 19,5 | 14,3 | 37,5 | 13,9 | 51,2 | 10,8 | 12,3 | 6,24 |
| 16 | 2500 | 30 / 30 | 22,2 | 18,0 | 14,8 | 31,1 | 14,8 | 51,0 | 10,4 | 11,8 | 6,61 |
| 17 | 2600 | 30 / 30 | 29,2 | 23,8 | 16,6 | 51,2 | 15,2 | 75,6 | 15,3 | 13,7 | 7,22 |
| 18 | 2700 | 30 / 30 | 26,5 | 20,0 | 15,7 | 46,0 | 14,2 | 78,3 | 14,7 | 12,7 | 7,79 |
| 19 | 2800 | 30 / 30 | 23,3 | 18,4 | 15,8 | 39,7 | 15,1 | 57,9 | 11,0 | 13,2 | 8,26 |
| 20 | 2900 | 30 / 30 | 22,8 | 19,9 | 16,9 | 31,3 | 15,6 | 50,5 | 7,8 | 13,8 | 8,69 |


- aktiv: Rebirth 20 nach 8,52 h im Mittel, Median 8,69, 6,85 bis 10,89 (30 / 30)
- normal: Rebirth 20 nach 8,85 h im Mittel, Median 8,79, 7,04 bis 12,41 (30 / 30)
- halb: Rebirth 20 nach 9,07 h im Mittel, Median 9,10, 7,42 bis 11,31 (30 / 30)
- auto: Rebirth 20 nach 8,96 h im Mittel, Median 8,72, 7,47 bis 11,20 (30 / 30)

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
- **21 bis 41** isoliert ab Rebirth 20, drei Läufe: 16 min bei Rebirth 23, langsam steigend auf 28 min bei Rebirth 40, keine Wand.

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
| Verdant Crown | Forest Rune | 30 / 30 | 2,6 | 2,7 | 1,8 | 3,3 | 1,2 | 3,7 | 0,6 |
| Worldtree | Forest Rune | 30 / 30 | 7,4 | 7,3 | 6,3 | 8,6 | 5,9 | 9,2 | 0,9 |
| Charybdis | Abyss Rune | 30 / 30 | 3,8 | 3,8 | 2,9 | 4,6 | 2,2 | 5,2 | 0,7 |
| Poseidon | Abyss Rune | 30 / 30 | 7,4 | 7,3 | 6,2 | 9,1 | 5,3 | 10,0 | 1,2 |
| Worldforge | Volcanic Rune | 30 / 30 | 4,4 | 4,4 | 3,7 | 5,4 | 2,2 | 6,5 | 0,9 |
| Ragnarok | Volcanic Rune | 30 / 30 | 7,5 | 7,2 | 6,1 | 9,0 | 3,9 | 10,6 | 1,4 |
| Hypernova | Celestial Rune | 30 / 30 | 5,7 | 5,8 | 4,5 | 6,9 | 3,5 | 8,1 | 1,0 |
| Firmament | Celestial Rune | 30 / 30 | 7,8 | 7,6 | 6,4 | 9,3 | 5,7 | 11,3 | 1,3 |
| Vacuum Decay | Void Rune | 30 / 30 | 6,3 | 6,1 | 5,2 | 7,5 | 4,8 | 8,4 | 0,9 |
| Nonbeing | Void Rune | 30 / 30 | 8,1 | 8,0 | 6,8 | 9,7 | 6,4 | 10,1 | 1,1 |
| Warlord | Dungeon Rune | 30 / 30 | 4,2 | 4,0 | 1,2 | 7,3 | 0,7 | 7,8 | 2,0 |
| Godslayer | Dungeon Rune | 30 / 30 | 5,6 | 6,1 | 2,1 | 8,4 | 1,0 | 9,2 | 2,4 |
| Samsara | Relic Rune | 30 / 30 | 4,9 | 4,5 | 2,9 | 7,5 | 1,1 | 9,1 | 1,9 |
| Akasha | Relic Rune | 30 / 30 | 6,9 | 7,3 | 4,4 | 8,9 | 1,1 | 12,6 | 2,3 |
| Hollow Moon | Yin Rune | 30 / 30 | 4,9 | 4,7 | 3,4 | 6,5 | 2,9 | 8,7 | 1,5 |
| Tai Yin | Yin Rune | 30 / 30 | 8,0 | 8,6 | 4,6 | 10,4 | 2,7 | 12,1 | 2,5 |
| Zenith Crown | Yang Rune | 30 / 30 | 5,2 | 4,7 | 2,7 | 7,7 | 1,6 | 10,2 | 2,2 |
| Tai Yang | Yang Rune | 30 / 30 | 6,8 | 6,7 | 3,8 | 10,3 | 2,4 | 12,1 | 2,7 |


### Zeit bis alle 18 gefunden sind (Stunden ab A7, echte Läufe)

| Spielweise | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| aktiv | 30 / 30 | 9,47 | 9,57 | 7,98 | 10,96 | 7,38 | 12,58 | 1,35 |
| normal | 30 / 30 | 9,63 | 9,15 | 8,48 | 11,83 | 7,54 | 12,93 | 1,38 |
| halb | 30 / 30 | 13,13 | 12,89 | 10,94 | 15,91 | 7,89 | 18,78 | 2,18 |
| auto | 30 / 30 | 14,45 | 13,25 | 11,65 | 18,81 | 9,09 | 24,13 | 3,51 |


Zuletzt gefunden: Tai Yin 13, Tai Yang 6, Akasha 5, Nonbeing 3, Poseidon 1, Firmament 1 (aktiv). Tai Yang 6, Tai Yin 6, Nonbeing 6, Akasha 4, Ragnarok 2, Godslayer 2 (normal).

### Verteilung mit 100.000 Ziehungen

Rolls mal Luck je Pack stammen aus den echten Läufen. Je Ziehung wird eine dieser Kurven gewählt und für jede Rune unabhängig gewürfelt.

```
aktiv: 30 echte Kurven, 100000 Ziehungen, Mittel 12.52 h, Std-Abw. 3.88, P5 8.4 P10 8.9 P25 9.9 P50 11.6 P75 13.9 P90 17.2 P95 19.9 P99 26.9, max 62, offen nach 80 h: 0.00%
  Anteil länger als 10 h: 74.5%, 15 h: 18.4%, 20 h: 4.8%, 30 h: 0.5%, 50 h: 0.0%
  zuletzt Nonbeing 22%, Firmament 16%, Akasha 14%, Tai Yin 13%, Tai Yang 13%, Ragnarok 10%, Poseidon 4%, Godslayer 4%
  Median je Rune Verdant Crown 2.6, Worldtree 7.4, Charybdis 3.8, Poseidon 7.8, Worldforge 4.2, Ragnarok 8.1, Hypernova 5.4, Firmament 8.4, Vacuum Decay 5.9, Nonbeing 8.8, Warlord 4.1, Godslayer 5.6, Samsara 4.4, Akasha 7.1, Hollow Moon 4.9, Tai Yin 7.8, Zenith Crown 4.9, Tai Yang 7.8
  zum Vergleich echte Läufe: 30/30, Mittel 9.47, Median 9.57, 7.4 bis 12.6
normal: 30 echte Kurven, 100000 Ziehungen, Mittel 12.56 h, Std-Abw. 3.99, P5 8.4 P10 8.9 P25 9.9 P50 11.6 P75 13.9 P90 17.2 P95 20.1 P99 27.2, max 62, offen nach 80 h: 0.00%
  Anteil länger als 10 h: 73.8%, 15 h: 18.9%, 20 h: 5.1%, 30 h: 0.6%, 50 h: 0.0%
  zuletzt Nonbeing 18%, Tai Yin 17%, Tai Yang 17%, Akasha 14%, Firmament 13%, Ragnarok 8%, Godslayer 4%, Poseidon 3%
  Median je Rune Verdant Crown 2.6, Worldtree 7.6, Charybdis 3.8, Poseidon 7.8, Worldforge 4.2, Ragnarok 8.1, Hypernova 5.4, Firmament 8.2, Vacuum Decay 5.9, Nonbeing 8.6, Warlord 4.1, Godslayer 5.8, Samsara 4.4, Akasha 7.1, Hollow Moon 4.9, Tai Yin 8.1, Zenith Crown 4.9, Tai Yang 8.1
  zum Vergleich echte Läufe: 30/30, Mittel 9.63, Median 9.15, 7.5 bis 12.9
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

**Eternal Flow**, nur in Dao 19, je Seite: 10 Level zu ×1,25, Preis 1e35 mal 1,5 je Level, immer im Auto Buy. Dao 19 auf 20 dauert damit rund 33 statt 44 min. Läufe von Ascension 7 bis 8 vom 30.12.2026 stehen in [DAO19-UND-ETA.md](DAO19-UND-ETA.md) und ersetzen die älteren Zeiten zu Dao 20, neuen Runen und Ascension 8 in dieser Datei.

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
| Singular Well | 6 | 2,2e40 | 3,6e39 | Singularity ×2, Prestige Points ×3 |
| Transcendent Well | 6 | 4e39 | 3e40 | Transcendence ×3 |
| Overflowing Lake | 6 | 2,5e40 | 2,5e40 | Global Rune Bulk ×1,25 |
| Twin Lake | 9 | 3,2e40 | 3,2e40 | Yin und Yang ×2 |
| Mirror Lake | 9 | 6,3e40 | 7e39 | Global Rune Effect ×1,1 |
| Sea of Harmony | 12 | 1,2e41 | 1,2e41 | All Stats ×3, Global Rune Luck ×1,25, Global Rune Speed ×1,25 |

| Ereignis | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| Dao Tree vollständig | 30 / 30 | 2,33 | 2,33 | 1,57 | 3,21 | 0,88 | 3,62 | 0,72 |
| 1. Becken voll | 30 / 30 | 2,56 | 2,55 | 1,79 | 3,43 | 1,11 | 3,84 | 0,72 |
| 3. Becken voll | 30 / 30 | 2,94 | 2,95 | 2,18 | 3,83 | 1,50 | 4,23 | 0,72 |
| 7. Becken voll | 30 / 30 | 8,77 | 8,77 | 7,41 | 10,24 | 5,84 | 10,99 | 1,16 |
| 14. Becken voll | 0 / 30 | – | – | – | – | – | – | – |


## Eternity

- Eine Einheit verlangt alle sieben Werte zugleich. Jede Einheit verdoppelt den Gewinn dieser sieben Werte, `2^n`.
- Beim Kauf gehen Cash bis Evolution auf 0, von Transcendence geht nur der Preis ab, Singularity wird nur verlangt.
- Die ersten zehn gibt es einzeln. Danach werden aus `k` bezahlbaren Einheiten `floor(1 + (k − 1)^0,64)`: aus 5 werden 3, aus 10 werden 5, aus 100 werden 19. Bezahlt wird genau, was es gibt.
- Preis der Einheit n+1: `erste × f^min(n,10) × f2^max(0,n−10)`. Ab Einheit 60 (`knick`) gilt für Singularity, Rebirth und Multiplier der flachere Faktor `f3`. Vorher stand der Kauf ab etwa 95 still, weil diese Preise schneller stiegen als die Produktion.

| Wert | 1. Einheit | ×/Einheit bis 10 | ×/Einheit danach | ab Einheit 60 | beim Kauf |
| --- | --- | --- | --- | --- | --- |
| Singularity | 1e23 | 2,6 (seit 31.12.2026, vorher 2) | 2,13 (2,1) | 2,09 (1,98) | bleibt |
| Transcendence | 1e73 | 2,2 | 2,3 | gleich | nur der Preis geht ab |
| Evolution | 2e83 | 4 | 3,9 | gleich | auf 0 |
| Super Rebirth | 1e93 | 4 | 3,9 | gleich | auf 0 |
| Rebirth | 1e101 | 4 | 3,9 | 3,4 | auf 0 |
| Multiplier | 1e152 | 4 | 3,9 | 2 | auf 0 |
| Cash | 1e273 | 7 | 3 | gleich | auf 0 |

Letzte rechenbare Einheit: 334

**aktiv** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 30 / 30 | 0,10 | 0,06 | 0,01 | 0,24 | 0,00 | 0,26 | 0,08 |
| 2 | 30 / 30 | 0,12 | 0,10 | 0,02 | 0,24 | 0,00 | 0,33 | 0,09 |
| 3 | 30 / 30 | 0,14 | 0,11 | 0,04 | 0,26 | 0,01 | 0,49 | 0,11 |
| 5 | 30 / 30 | 0,38 | 0,35 | 0,13 | 0,69 | 0,07 | 0,92 | 0,22 |
| 10 | 30 / 30 | 1,27 | 1,11 | 0,65 | 2,29 | 0,21 | 2,91 | 0,69 |

**normal** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 30 / 30 | 0,10 | 0,09 | 0,02 | 0,24 | 0,01 | 0,28 | 0,08 |
| 2 | 30 / 30 | 0,12 | 0,11 | 0,02 | 0,24 | 0,01 | 0,28 | 0,08 |
| 3 | 30 / 30 | 0,16 | 0,15 | 0,03 | 0,28 | 0,01 | 0,46 | 0,10 |
| 5 | 30 / 30 | 0,43 | 0,42 | 0,15 | 0,76 | 0,06 | 1,11 | 0,25 |
| 10 | 30 / 30 | 1,22 | 1,24 | 0,56 | 1,84 | 0,33 | 2,30 | 0,54 |

**halb** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 30 / 30 | 0,09 | 0,04 | 0,00 | 0,25 | 0,00 | 0,25 | 0,10 |
| 2 | 30 / 30 | 0,11 | 0,05 | 0,00 | 0,25 | 0,00 | 0,26 | 0,11 |
| 3 | 30 / 30 | 0,14 | 0,06 | 0,00 | 0,25 | 0,00 | 0,50 | 0,13 |
| 5 | 30 / 30 | 0,32 | 0,25 | 0,01 | 0,69 | 0,00 | 1,00 | 0,25 |
| 10 | 30 / 30 | 0,95 | 0,72 | 0,29 | 1,94 | 0,01 | 3,50 | 0,76 |

**auto** (Stunden ab A8)

| Eternity | fertig | Mittel | Median | P10 | P90 | Min | Max | Std-Abw. |
|---|---|---|---|---|---|---|---|---|
| 1 | 30 / 30 | 0,14 | 0,24 | 0,00 | 0,25 | 0,00 | 0,26 | 0,13 |
| 2 | 30 / 30 | 0,15 | 0,24 | 0,00 | 0,25 | 0,00 | 0,50 | 0,14 |
| 3 | 30 / 30 | 0,17 | 0,25 | 0,00 | 0,25 | 0,00 | 0,51 | 0,15 |
| 5 | 30 / 30 | 0,28 | 0,25 | 0,00 | 0,51 | 0,00 | 1,01 | 0,28 |
| 10 | 30 / 30 | 0,85 | 0,50 | 0,01 | 1,75 | 0,01 | 4,50 | 0,93 |


**Langfristig**, zwei aktive Läufe über 60 h ab Ascension 8. Tabelle mit Zeit, Engpass und Preisen in [OPTIMIERUNG-BERICHT.md](OPTIMIERUNG-BERICHT.md), Abschnitt 7. Einheit 100 fällt nach rund 11 h, 150 nach 17 bis 23 h, dazwischen gab es eine Pause von knapp 6 h. Ab etwa 180 wird es sehr zäh.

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

Bei Ascension 8 sind im Mittel 27 % der neuen Stufen noch offen (Ziel 20 bis 30 %). `k` = Dungeon Kills, `o` = Ores Mined, jeweils in der Reihenfolge der Tabelle.

| Stufe | erreicht bis A8 (aktiv) |
|---|---|
| k1 | 30 / 30 |
| k2 | 30 / 30 |
| k3 | 30 / 30 |
| k4 | 30 / 30 |
| k5 | 30 / 30 |
| k6 | 30 / 30 |
| k7 | 30 / 30 |
| k8 | 30 / 30 |
| k9 | 16 / 30 |
| k10 | 0 / 30 |
| k11 | 0 / 30 |
| k12 | 0 / 30 |
| o1 | 30 / 30 |
| o2 | 30 / 30 |
| o3 | 30 / 30 |
| o4 | 30 / 30 |
| o5 | 30 / 30 |
| o6 | 30 / 30 |
| o7 | 30 / 30 |
| o8 | 30 / 30 |
| o9 | 30 / 30 |
| o10 | 3 / 30 |
| o11 | 0 / 30 |
| o12 | 0 / 30 |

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

Zeit mit vollem Inventar seit Ascension 7, Median: aktiv 2,5 min, normal 1,2 min, halb 2,0 min, auto 0,0 min.

## Offline

Laufzeiten und Vergleich mit online stehen in [OPTIMIERUNG-BERICHT.md](OPTIMIERUNG-BERICHT.md), Abschnitt 4. Das Spiel rechnet lange Abwesenheit in Teilen mit Fortschrittsanzeige. Das Limit von 12 Stunden ist unverändert.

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
| Verkauf offline wie online | zählt zusätzlich `verkaufeMenge` | Gruppen gleicher Items laufen nicht mehr einzeln über `verkaufe`, Sollwert und Grenze bleiben |
| Stat Breakdown | erwartet auch die sieben Werte aus `BD_MEHR` | neue Werte |
| Ascension 4 und 5 behalten alles, Grenze bei Rebirth | Statistikfeld `zeit` ausgenommen | es soll sich dort ändern |
| Testrahmen `run.py` | „hängt“ erst nach 30 s ohne neuen Test statt nach 30 s insgesamt | die Testreihe ist länger geworden |

## Was ChatGPT übernehmen kann

- **Platzhalter-Icons**, alle zentral in `src/spaet-ui.js`: `NEUSYM` und `NEUFARBE` für die Runen im Hauptspiel, Dungeon und Relic, `YYSYM` für die vier neuen Yin- und Yang-Runen. Dazu die Symbole für Eternity, Dao Tree und Harmony River.
- **Dao Tree:** Positionen stehen als `ort` in `DAO_TREE`, die Linien entstehen daraus.
- **Rebirth 20:** Platzhalter ohne Funktion, nur Text.
- **Private Spielseite:** nicht aktualisiert, aus der Entwicklungsumgebung gibt es keinen Zugriff. Sie braucht die neue `index.html` und `neu.html` von main. Stände bleiben SV 6, die neuen Felder (`neu`, `ewig`, `yy.tree`, `yy.fluss`, `yy.wechsel`, `dg.vf.res`, `dg.autoRb`, `dg.life.mk`) sind optional. Eine ältere Fassung kennt sie nicht und lässt sie beim nächsten Speichern weg. Vor dem ersten Sync sollten deshalb alle Geräte die neue Fassung haben.

## Offene Punkte

- **Condense nimmt auch die neuen Runen mit.** Die Entdeckung für Ascension 8 bleibt, der Buff geht verloren. Der Bot verzichtet auf Condense, sobald er eine neue Rune hat.
- Echte Handys und Firefox sind nicht geprüft.
- **Eternity ab etwa 180** wird sehr zäh, siehe dort. Rechenbar sind 334 Einheiten.
- **Ascension 6 bis 7** liegt in den Bots mit gut drei Stunden etwas unter dem Ziel von 3,5 bis 4 h.
- **Einzelne Runen** können viel Pech bringen, siehe Verteilung. Gewollt ohne Pity.
- Was Rebirth 20 freischaltet, ist noch nicht entschieden.

## Messungen wiederholen

```
python -X utf8 src/tempo.py seeds=30 ab=501 profile=aktiv,normal,halb,auto halt=8 alles=1 node=1 std=45 ms=2400000
python -X utf8 src/tempo.py yin=1 seeds=30 node=1
```
