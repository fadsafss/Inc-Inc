# 09 · Simulationen

Alle Läufe entstanden mit den Quelldateien von `main` (`aa97b14`) in Node, mit den Bots des Projekts. Skripte und Spielstände liegen außerhalb des Repositories. Kein echter Spielstand wurde benutzt.

## Kennzeichnung

| Zeichen | Bedeutung |
|---|---|
| **S** | Tatsächliche Spielsimulation: jede Formel ist die des Spiels |
| **V** | Vereinfachte mathematische Simulation: gemessene Werte plus ein Modell |
| **R** | Hochrechnung |
| **D** | Grobe Designannahme |
| **?** | Noch nicht überprüfte Hypothese |

**Einschränkung zu S.** Die Läufe beginnen bei Ascension 7, mit 24 vorher erspielten Ständen (sechs Seeds, vier Spielweisen). Der Weg davor ist also ebenfalls gespielt, aber in einem früheren Lauf. Bots spielen fehlerfrei, schauen aber nie auf Condense. Menschen sind langsamer.

| Spielweise | Verhalten |
|---|---|
| aktiv | durchgehend am Spiel |
| normal | mit üblichen Lücken |
| halb | alle 15 min vier Minuten |
| auto | alle 15 min eine Minute |

## A · Late Game heute (S, 24 Läufe)

Stunden nach Ascension 8, Median, in Klammern kleinster und größter Wert. „3/6“ heißt: nur drei von sechs Läufen kamen in der erlaubten Rechenzeit dort an, der echte Median liegt höher.

| | aktiv | normal | halb | auto |
|---|---|---|---|---|
| Eternity 10 | 0,8 (0,6 bis 1,5) | 1,0 (0,5 bis 1,9) | 1,3 (0,8 bis 1,5) | 1,5 (0,5 bis 2,0) |
| Eternity 25 | 2,4 (2,1 bis 3,5) | 3,3 (1,7 bis 4,2) | 3,3 (2,3 bis 4,5) | 4,6 (2,3 bis 6,0) |
| Eternity 50 | 4,4 (3,6 bis 4,8) | 5,4 (4,2 bis 5,5) | 6,3 (4,3 bis 7,2) | 8,0 (5,5 bis 9,0) |
| Eternity 75 | 5,6 (4,8 bis 7,3) | 7,4 (5,6 bis 8,6) | 8,8 (6,5 bis 10,2) | 11,6 (10,5 bis 12,3) |
| Eternity 100 | 7,6 (7,2 bis 8,8) | 8,7 (7,7 bis 9,6) | 11,6 (9,0 bis 11,8) | 14,0 (13,5 bis 15,8) |
| Eternity 125 | 9,3 (8,9 bis 9,6) | 9,8 (8,9 bis 11,0) | 14,2 (11,1 bis 15,3) | 18,1 (16,8 bis 21,3) |
| Eternity 150 | 10,7 (10,1 bis 12,0) | 11,5 (10,0 bis 12,4) | 19,0 (13,8 bis 22,3) | 28,3 (21,3 bis 28,5), 5/6 |
| Eternity 175 | 14,5 (13,3 bis 16,3) | 14,3 (13,0 bis 15,9) | 26,8 (18,3 bis 34,8) | 36,5 (29,8 bis 38,2), 3/6 |

**Zustand an den Marken** (Median über alle Läufe)

| | A8 | E10 | E25 | E50 | E75 | E100 | E125 | E150 | E175 |
|---|---|---|---|---|---|---|---|---|---|
| Mining Credits | 1e44,7 | 1e47,0 | 1e47,9 | 1e48,9 | 1e49,4 | 1e49,9 | 1e50,3 | 1e50,4 | 1e50,8 |
| Rune Dust | 1e87,4 | 1e95,0 | 1e97,3 | 1e100,1 | 1e101,9 | 1e102,9 | 1e103,7 | 1e104,0 | 1e104,5 |
| Condensed Dust möglich | 1e27,6 | 1e31,0 | 1e32,0 | 1e33,3 | 1e34,1 | 1e34,5 | 1e34,9 | 1e35,0 | 1e35,3 |
| Prestige Points | 1e136,1 | 1e149,4 | 1e155,6 | 1e157,7 | 1e158,8 | 1e159,4 | 1e159,7 | 1e159,8 | 1e160,2 |
| Transcendence | 1e70,3 | 1e79,1 | 1e86,0 | 1e95,5 | 1e104,2 | 1e112,2 | 1e120,0 | 1e128,0 | 1e136,0 |
| Singularity | 1e20,1 | 1e25,8 | 1e30,7 | 1e38,8 | 1e46,5 | 1e54,1 | 1e61,5 | 1e68,9 | 1e76,8 |
| Mining Damage | 1e42,4 | 1e45,3 | 1e45,9 | 1e46,9 | 1e47,6 | 1e48,1 | 1e48,1 | 1e48,1 | 1e48,1 |
| Rune Luck | 1e28,1 | 1e31,1 | 1e31,9 | 1e33,0 | 1e33,8 | 1e34,1 | 1e34,1 | 1e34,2 | 1e34,2 |
| Rolls je Sekunde | 1e26,1 | 1e29,6 | 1e30,4 | 1e31,6 | 1e32,4 | 1e33,0 | 1e33,1 | 1e33,2 | 1e33,2 |
| Enchant Stones verdient | 1e6,4 | 1e6,5 | 1e6,7 | 1e6,9 | 1e7,0 | 1e7,2 | 1e7,4 | 1e7,5 | 1e7,8 |
| davon verrollt | 1e6,4 | 1e6,5 | 1e6,7 | 1e6,9 | 1e7,0 | 1e7,2 | 1e7,2 | 1e7,3 | 1e7,3 |
| Arena-Rekord | 1e160,4 | 1e165,1 | 1e181,6 | 1e185,1 | 1e215,7 | 1e234,1 | 1e234,3 | 1e234,4 | 1e234,4 |
| Dungeon Rebirth | 21 | 25 | 30 | 35 | 40 | 41 | 41 | 41 | 41 |
| Höchste Stage | 3051 | 3496 | 4104 | 4711 | 5000 | 5000 | 5000 | 5000 | 5000 |
| Volle Becken | 7 | 9 | 11 | 13 | 14 | 14 | 14 | 14 | 14 |
| Celestial gezogen | 8 | 12 | 20 | 32 | 44 | 61 | 80 | 83 | 86 |
| Eternal gezogen | 0 | 0 | 1 | 2 | 4 | 7 | 8 | 8 | 8 |
| **Fertige Bereiche von 15** | **9** | **9** | **10** | **12** | **13** | **14** | **14** | **15** | **15** |

Fertige Bereiche: Prestige Tree, Mine Upgrades, Dust Upgrades, Hauptrunen, Relic Runes, Chest-Funde, Dao Tree, Harmony River, Rebirth 41, Stage 5.000, Dao 20, Challenges, Tiefe 2.500, Cash am Deckel, acht Eternal-Funde. Enchant Stones: Die Differenz zwischen verdient und verrollt ist der Überschuss. Er entsteht erst ab Eternity 125.

**Wann was fertig wird** (negativ = vor Ascension 8)

| | aktiv | normal | halb | auto |
|---|---|---|---|---|
| Rebirth 20 | -0,6 (-1,2 bis -0,0) | -0,5 (-0,6 bis -0,0) | -0,6 (-1,6 bis -0,1) | -0,4 (-1,4 bis -0,1) |
| Rebirth 30 | 2,9 (2,1 bis 3,2) | 3,0 (2,7 bis 3,2) | 3,4 (2,2 bis 3,9) | 4,5 (3,8 bis 4,8) |
| Rebirth 41 | 7,6 (6,8 bis 7,9) | 7,8 (7,4 bis 7,9) | 8,9 (7,8 bis 9,4) | 10,0 (9,2 bis 10,2) |
| 7 Becken | -1,0 (-1,6 bis 0,4) | -0,3 (-1,6 bis 0,6) | -0,1 (-1,1 bis 0,4) | -1,4 (-2,2 bis -0,1) |
| 10 Becken | 1,4 (1,1 bis 1,9) | 2,1 (1,1 bis 2,6) | 2,0 (1,7 bis 2,2) | 2,0 (0,7 bis 2,2) |
| 14 Becken | 5,8 (3,9 bis 6,1) | 6,3 (5,3 bis 6,8) | 5,7 (3,9 bis 6,6) | 7,3 (5,5 bis 8,3) |
| erstes Celestial | -3,5 (-6,6 bis -2,4) | -3,8 (-5,7 bis -1,5) | -4,0 (-5,8 bis -2,0) | -4,0 (-4,8 bis -2,2) |
| erstes Eternal | 3,6 (0,8 bis 7,2) | 4,6 (1,3 bis 6,3) | 0,5 (-6,0 bis 2,3) | 1,6 (-3,5 bis 10,2) |
| volles Celestial-Set | -0,1 (-0,8 bis 1,0) | -0,2 (-1,0 bis 0,4) | 0,3 (-1,2 bis 2,5) | 0,3 (-1,2 bis 2,3) |
| volles Eternal-Set | 9,3 (8,8 bis 12,2) | 9,9 (9,3 bis 11,6) | 9,2 (6,3 bis 11,5) | 11,9 (5,3 bis 13,8) |

**Längste Pause zwischen zwei Eternity-Käufen, dazu Kaufmomente je Stunde**

| Abschnitt | aktiv | normal | halb | auto |
|---|---|---|---|---|
| 10 bis 50 | 18 min, 12,0 je Stunde | 28 min, 8,9 je Stunde | 30 min, 7,4 je Stunde | 30 min, 5,0 je Stunde |
| 50 bis 100 | 26 min, 12,7 je Stunde | 22 min, 12,7 je Stunde | 36 min, 7,8 je Stunde | 60 min, 5,8 je Stunde |
| 100 bis 125 | 21 min, 12,0 je Stunde | 12 min, 18,4 je Stunde | 37 min, 6,7 je Stunde | 75 min, 4,1 je Stunde |
| 125 bis 150 | 25 min, 12,9 je Stunde | 20 min, 11,1 je Stunde | 67 min, 4,4 je Stunde | 211 min, 1,7 je Stunde |
| 150 bis 175 | 42 min, 6,6 je Stunde | 39 min, 6,7 je Stunde | 202 min, 2,5 je Stunde | 225 min, 2,2 je Stunde |

**Befund.** Aktiv und normal liegen bis Eternity 175 gleichauf. Wer nur kurz hineinschaut, braucht ab Eternity 125 etwa doppelt so lange, weil Käufe und Fuse All warten. Genau da helfen Auto Eternity und Auto Fuse All.

## B · Celestial und Eternal

| Frage | Antwort | Art |
|---|---|---|
| Erstes Celestial | rund 4 h vor Ascension 8 (Spanne 1,5 bis 6,6 h) | S |
| Erstes Eternal | sehr breit: von 6 h vor bis 10 h nach Ascension 8 | S |
| Volles Celestial-Set oder besser | um Ascension 8 herum | S |
| Volles Eternal-Set | 5 bis 14 h nach Ascension 8 | S |
| Welche Werte haben den größten Effekt? | siehe unten | S |

**Wie stark sind die Hauptspielboni der Enchantments?** Zwölf Läufe, in denen alle Boni der Enchantments im Hauptspiel ab Celestial abgeschaltet sind, sonst gleich (S):

| | aktiv heute | aktiv ohne Hauptspielboni | auto heute | auto ohne Hauptspielboni |
|---|---|---|---|---|
| Eternity 10 | 0,8 (0,6 bis 1,5) | 0,7 (0,4 bis 1,9) | 1,5 (0,5 bis 2,0) | 1,1 (0,3 bis 2,8) |
| Eternity 25 | 2,4 (2,1 bis 3,5) | 2,7 (1,7 bis 4,1) | 4,6 (2,3 bis 6,0) | 3,8 (1,8 bis 6,8) |
| Eternity 50 | 4,4 (3,6 bis 4,8) | 7,1 (3,7 bis 8,6) | 8,0 (5,5 bis 9,0) | 7,5 (6,3 bis 10,3) |
| Eternity 75 | 5,6 (4,8 bis 7,3) | 9,2 (7,0 bis 9,5) | 11,6 (10,5 bis 12,3) | 11,5 (10,3 bis 12,5), 5/6 |
| Eternity 100 | 7,6 (7,2 bis 8,8) | 10,8 (9,0 bis 12,9), 5/6 | 14,0 (13,5 bis 15,8) | 18,3 (17,3 bis 18,8), 3/6 |

**Lesart.** Aktiv kosten die fehlenden Boni ungefähr drei Stunden bis Eternity 100. Bei auto ist bis Eternity 75 kein klarer Unterschied zu sehen, die Streuung ist größer als der Effekt. Danach kam nur ein Teil dieser Läufe in der Rechenzeit an.

**Welcher Slot zuerst?** Ein Faktor in der Höhe des Eternal-Bonus wurde ab Eternity 10 einzeln eingeschaltet. Eternity nach drei Stunden, je drei gleiche Seeds (S, kleine Stichprobe):

| Faktor | drei Läufe | Mittel | Unterschied |
|---|---|---|---|
| **Yin & Yang Production ×5 (Amulett)** | 56, 78, 59 | 64 | +33 |
| Rune Speed ×3,75 (Stiefel) | 43, 38, 27 | 36 | +5 |
| Rune Bulk ×3,75 (Ring) | 43, 38, 27 | 36 | +5 |
| Rune Luck ×7,5 (Helm) | 41, 34, 24 | 33 | +2 |
| keiner | 40, 31, 22 | 31 | – |
| Prestige Points ×7,5 (Brust) | 40, 31, 22 | 31 | +0 |
| Mining Credits ×7,5 (Schild) | 40, 31, 22 | 31 | +0 |

**Reihenfolge zum Verzaubern ab Ascension 8: Amulett, dann Ring und Stiefel, dann Helm, dann der Rest.** Das Amulett hebt die Yin- und Yang-Produktion. Die naheliegende Erklärung: Der Harmony River füllt sich schneller, und dessen Becken heben Rune Luck, Speed, Bulk und Singularity. Damit wäre der Fluss in den ersten Stunden der verdeckte Engpass von Eternity. Die Wirkung ist gemessen, die Ursache abgeleitet. Sobald alle 14 Becken voll sind, verliert das Amulett diese Wirkung. Speed und Bulk wirken gleich, weil nur ihr Produkt zählt. PP, Credits und Mining Damage bewegen Eternity gar nicht. Vor Ascension 8, solange der Dungeon bremst, zählt Dungeon Damage auf Waffe und Rüstung (Einschätzung, nicht einzeln gemessen).

## Condense: der größte Hebel (S, zwölf Läufe)

Gleicher Bot, der ab Ascension 8 alle 15 Minuten condenst, sobald sich Condensed Dust verzehnfacht:

| | aktiv heute | aktiv mit Condense | auto heute | auto mit Condense |
|---|---|---|---|---|
| Eternity 10 | 0,8 (0,6 bis 1,5) | 0,3 (0,2 bis 0,5) | 1,5 (0,5 bis 2,0) | 1,3 (0,5 bis 2,0) |
| Eternity 25 | 2,4 (2,1 bis 3,5) | 1,0 (0,6 bis 1,2) | 4,6 (2,3 bis 6,0) | 2,8 (1,5 bis 4,0) |
| Eternity 50 | 4,4 (3,6 bis 4,8) | 3,0 (1,7 bis 4,2) | 8,0 (5,5 bis 9,0) | 5,5 (3,0 bis 8,5) |
| Eternity 75 | 5,6 (4,8 bis 7,3) | 4,2 (3,1 bis 5,3) | 11,6 (10,5 bis 12,3) | 7,8 (5,0 bis 10,5) |
| Eternity 100 | 7,6 (7,2 bis 8,8) | 4,6 (4,1 bis 6,3) | 14,0 (13,5 bis 15,8) | 9,8 (6,8 bis 11,0) |
| Eternity 125 | 9,3 (8,9 bis 9,6) | 4,9 (4,6 bis 7,1) | 18,1 (16,8 bis 21,3) | 10,9 (8,5 bis 12,3) |
| Eternity 150 | 10,7 (10,1 bis 12,0) | 5,3 (4,9 bis 7,7) | 28,3 (21,3 bis 28,5), 5/6 | 11,5 (9,5 bis 13,0) |
| Eternity 175 | 14,5 (13,3 bis 16,3) | 5,8 (5,4 bis 8,0) | 36,5 (29,8 bis 38,2), 3/6 | 12,8 (11,0 bis 13,8) |

**Condense halbiert den Weg.** Bis Eternity 100 aktiv 4,6 statt 7,6 h, bis 175 sogar 5,8 statt 14,5 h. Bei auto schrumpft vor allem das zähe Ende. Dungeon Rebirths werden davon nicht schneller.

Warum so stark: Condense hebt Speed, Luck und Bulk zugleich. Am gemessenen Stand bei Ascension 8 stiegen Rolls je Sekunde um 1,2 Zehnerpotenzen. Nach rund sechs Sekunden waren alle Kopien wieder da.

## Empfindlichkeit von Eternity gegen Singularity (S, je drei Läufe)

| Faktor auf Singularity | nach 1 h | 2 h | 3 h | 4 h |
|---|---|---|---|---|
| ×1 | 15, 14, 15 | 28, 20, 20 | 40, 31, 22 | 54, 56, 36 |
| ×1,25 | 16, 16, 16 | 31, 22, 21 | 44, 34, 23 | 58, 59, 38 |
| ×3 | 20, 20, 21 | 41, 30, 29 | 57, 45, 32 | 77, 75, 50 |

## C · Mine Reforge

**Rückkehr in die Tiefe** (echte Minenrechnung am Stand von Ascension 8, je fünf Läufe, S). Ergebnisse stehen in [03](03-MINE-REFORGE.md).

**Preis und Zuwachs** (V). Das Modell nimmt die gemessenen Mining Credits je halbe Stunde aus allen 24 Läufen. Jeder Reforge kostet das Dreißigfache des vorigen und hebt die Credits um einen festen Faktor. Während der neun Minuten Rückkehr kommt nur die Hälfte an. Angegeben ist der Median des Zeitpunkts in Stunden nach Ascension 8. Hinter dem letzten Messpunkt eines Laufs endet das Modell, spätere Werte sind deshalb **zu günstig**.

| | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
|---|---|---|---|---|---|---|---|---|---|---|
| kein Zuwachs | 0,7 | 3,9 | 8,7 | 30,0 (6/24) | – | – | – | – | – | – |
| Credits ×3 | 0,7 | 2,8 | 5,2 | 9,0 | 18,9 (12/24) | – | – | – | – | – |
| Credits ×5 | 0,7 | 2,2 | 4,1 | 6,5 | 9,8 | 17,3 (13/24) | – | – | – | – |
| **Credits ×10** | 0,7 | 1,6 | 3,0 | 4,0 | 5,3 | 7,1 | 9,1 | 11,4 | 17,8 (13/24) | 31,4 (6/24) |
| Credits ×20 | 0,7 | 1,3 | 1,8 | 2,5 | 3,1 | 3,6 | 4,0 | 4,3 | 4,9 | 5,5 |
| Credits ×30 | 0,7 | 1,2 | 1,5 | 1,8 | 2,0 | 2,3 | 2,5 | 2,8 | 2,9 | 3,1 |

**Mit und ohne Automation** (V, Preis 1e47, ×30, Credits ×10). „Blick“ heißt: Der Spieler drückt höchstens so oft auf Reforge.

| | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Auto Reforge | 0,7 | 1,6 | 3,0 | 4,0 | 5,3 | 7,1 | 9,1 | 11,4 | 17,8 (13/24) | 31,4 (6/24) |
| alle 15 min | 0,8 | 1,8 | 3,3 | 4,3 | 5,6 | 7,3 | 9,3 | 11,6 | 18,0 (13/24) | 31,9 (6/24) |
| alle 2 h | 2,0 | 4,0 | 6,0 | 8,0 | 10,0 | 12,0 | 14,0 (19/24) | 16,0 (13/24) | 22,0 (10/24) | 36,0 (1/24) |
| alle 8 h | 8,0 | 16,0 (13/24) | 24,0 (10/24) | 32,0 (5/24) | – | – | – | – | – | – |

**Lesart.** Starttiefe und Rückkehrzeit sind für das Tempo fast egal: In einer Vergleichsreihe (Preis 3e46, ×20) verschoben 9,2 statt 0 Minuten den zehnten Reforge nur um 0,2 Stunden. Der Zuwachs je Reforge entscheidet alles. Wer selten schaut, verliert ohne Auto Reforge Stunden, deshalb gehört sie auf Stufe 5 und muss mehrere Stufen nacheinander kaufen dürfen.

**Wiederholungsaufwand.** Zehn Reforges sind zehn Klicks und rund 90 Minuten Wiederaufbau, alles im Hintergrund. Würden Upgrades zurückgesetzt, kämen je Reforge bis zu 20 Upgrade-Reihen dazu, die Auto Mine übernimmt.

## D · Ascension 9 und 10

| Ziel | Ab wann erreicht (aktiv / auto) | Art |
|---|---|---|
| Eternity 125 | 9,3 / 18,1 h | S |
| 1e158 PP | zwischen Eternity 50 und 75 | S |
| Eternity 125 mit Condense | 4,9 / 10,9 h | S |
| Rebirth 40 | 7,2 / 9,5 h, unabhängig von Condense | S |
| Reforge 3 | 2,5 / 2,9 h | V |
| fünf neue Runen, Chancen 1e70 bis 1e72 | 13 min bis 22 h bei Eternity-100-Tempo | R |
| Eternity 200 | nicht gemessen, erst nach neuer Zahlenrechnung sinnvoll | ? |
| Siegel Wissen (30 Gegner auf Stufe 4) | rund 10 h im Hintergrund | R |
| Ascension 10 | 12 bis 20 h nach Ascension 9 | D |

## Was nicht simuliert wurde

- Keine der neuen Ideen lief im echten Spiel. Milestones, Spätzweig, Schichten, Adern und Siegel sind Konzepte.
- Zusammenwirken von Reforge, Condense und Auto Eternity. Zusammen dürften sie Ascension 9 deutlich früher bringen als jede einzelne Messung.
- Menschliche Fehler und Pausen über mehrere Stunden.
- Handys. Der Vergleich der Zahlenbibliotheken lief in Node auf einem Server.
