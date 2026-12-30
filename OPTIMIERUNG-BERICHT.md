# Optimierung, Balancing und QA · 30.12.2026

Zweig `rune-rework-balancing` · SV 6, FV 2 unverändert · **Enthält Spoiler**

So sind die Zahlen zu lesen:

- **Echte Läufe** spielen das ganze Spiel mit den echten Regeln, gespielt von Bots. Ein Mensch braucht eher länger.
- **Isoliert** heißt: nur ein Teil des Spiels ab einem erspielten Stand.
- **Hochrechnung** heißt: Rollzeiten aus echten Läufen, die Würfe selbst werden zehntausendfach gezogen.
- **Browser:** alles in Chromium ohne Fenster auf vier geteilten Kernen. Firefox, Edge und echte Handys gab es nicht.

## Das Wichtigste

| Thema | vorher | jetzt |
|---|---|---|
| 12 h offline, Stand mit Rebirth 40 | 70 s | 4,4 s |
| Eternity 100 nach Ascension 8 | nicht erreicht, Stillstand ab 95 | rund 11 h |
| Rebirth 19, Mittel | 41 min | 23,3 min |
| Automationen | über viele Menüs verteilt | eine Übersicht, jede einzeln schaltbar |
| Tests | 307 | 323 |

## 1. Änderungen

**Leistung**
- Offline rechnet das Hauptspiel in Schritten bis 10 s statt 1 s, nie über Event-Grenzen hinweg. Der Dungeon bleibt im Sekundentakt.
- Dungeon-Zwischenwerte werden gemerkt, solange sich nichts ändert. Viele gleichartige Funde werden als Gruppe gewürfelt und verkauft. Jeder Fund wird weiter gewürfelt, nie gemittelt.
- Performance Mode kennt Aus, An und Automatisch. Automatisch schaltet bei dauerhaft langsamen Bildern ein und erst mit Abstand wieder aus. Hintergrundtabs zählen nicht. Spieltempo, Zufall und Gewinne bleiben gleich.

**Balancing**
- **Eternity:** ab Einheit 60 steigen die Preise von Singularity (×1,98 statt ×2,1), Rebirth (×3,4 statt ×3,9) und Multiplier (×2 statt ×3,9) langsamer.
- **Harmony River:** Singular Well 2,2e40 statt 3,24e40 Yin, Transcendent Well 3e40 statt 3,6e40 Yang.
- **Rebirth:** Wachstum der Gegner-HP zwischen Stage 1.100 und 3.500 anders verteilt, siehe Abschnitt 6.
- Alles andere blieb, weil die Messwerte nah genug am Ziel liegen.

**Bedienung**
- **Automation** (Settings): alle freigeschalteten Automationen mit Schalter, auch Mine, Dungeon und Yin & Yang. Auto Drill lässt sich erstmals abschalten.
- **Zeiten** (Settings): Spielzeit aktiv und offline, Dauer je Ascension, Rebirth-Zeiten. Für alte Stände steht „nicht erfasst“ da, wo es keine Aufzeichnung gibt.
- **Stats** (Settings): zusätzlich Dungeon Rune Luck, Speed und Bulk, Gems, Enchant Stones, Yin und Yang. Anzeige und Spiel nutzen dieselbe Formel.
- **Offline-Bericht:** Verdientes und Ausgegebenes getrennt, dazu Fortschritt und seltene Runen, abschaltbar. Für Cash, Yin und Yang gibt es keinen Lebenszeit-Zähler, dort steht der Bestand vorher und nachher.

## 2. Gefundene und behobene Fehler

| Fehler | Folge | Status |
|---|---|---|
| Item mit unendlicher ID oder extremem Level im Spielstand | unendlicher Verkaufswert möglich | wird beim Laden abgelehnt oder begrenzt |
| Ungültiges Feld in der Mine | NaN in der Mine | Feld wird neu erzeugt |
| Auto-Equip-Gewicht 0 | sprang nach zweimaligem Laden auf den Standard zurück | behoben |
| Ertragsschätzung des Auto Drill schwankte um bis zu 15 % | Erzmenge offline je nach Zufall verschoben | Schätzung verfeinert früher |
| 320 px Breite: Runes und Stats liefen seitlich über | waagerechtes Scrollen | behoben |

Alle Fehler beim Laden stammen aus absichtlich beschädigten Testständen. Aus normalem Spiel ist keiner bekannt.

## 3. Performance vorher und nachher

**Desktop, 1600 × 900**, alle Automationen an, Runen rollen, Auto Fill läuft. Sechs Ansichten mit je 4 s, P95 und P99 sind jeweils die schlechteste Ansicht:

| Stand (Stage) | Fassung | Mittel | P95 | P99 | Bilder über 50 ms | Skript je s | Speicher |
|---|---|---|---|---|---|---|---|
| Ascension 7 (1.040) | alt | 16,7 ms | 19,8 | 26,5 | 0 | 38–65 ms | 3,9 MB |
| Ascension 7 (1.040) | neu | 16,6 ms | 18,7 | 21,6 | 0 | 43–75 ms | 4,1 MB |
| Rebirth 10 (1.780) | alt | 16,6 ms | 17,9 | 21,9 | 0 | 44–67 ms | 4,1 MB |
| Rebirth 10 (1.780) | neu | 16,6 ms | 18,5 | 21,7 | 0 | 40–79 ms | 4,2 MB |
| Rebirth 20 (2.900) | alt | 16,6 ms | 17,8 | 21,1 | 0 | 44–58 ms | 4,1 MB |
| Rebirth 20 (2.900) | neu | 16,6 ms | 18,4 | 20,6 | 0 | 46–76 ms | 4,2 MB |
| Rebirth 40 (5.000) | alt | 16,6 ms | 17,9 | 19,9 | 0 | 41–54 ms | 4,4 MB |
| Rebirth 40 (5.000) | neu | 16,6 ms | 18,2 | 21,9 | 0 | 40–59 ms | 4,4 MB |

**Handy-Ersatz, 390 × 844, CPU sechsfach gedrosselt**, Rebirth 40. Mittel / P95 / P99 in ms und Zahl der Bilder über 50 ms in 4 s, neu aus zwei Messungen:

| Ansicht | alt, aus | neu, aus | neu, an |
|---|---|---|---|
| Buttons | 17,1 / 26,3 / 51,9, 3 | 17,4 / 29,9 / 41,9, 2 | 17,8 / 29,5 / 38,7, 2 |
| Runes | 16,8 / 24,5 / 32,9, 1 | 17,1 / 28,3 / 35,1, 0 | 17,0 / 27,1 / 32,3, 0 |
| Mine | 21,7 / 54,8 / 69,3, 12 | 22,4 / 54,7 / 84,9, 8 | 18,4 / 37,9 / 55,2, 6 |
| Dungeon Battle | 21,0 / 44,7 / 101,2, 7 | 18,0 / 34,0 / 45,5, 2 | 17,7 / 29,0 / 46,8, 1 |
| Equipment | 16,9 / 24,9 / 30,6, 0 | 16,9 / 23,8 / 32,0, 0 | 17,2 / 24,9 / 35,5, 0 |
| Harmony River | 16,8 / 27,3 / 31,6, 0 | 17,0 / 27,0 / 36,7, 0 | 16,9 / 26,3 / 35,9, 0 |

- **Auf dem Desktop gibt es keinen messbaren Unterschied.** Das Spiel lief schon vorher mit 60 Bildern je Sekunde. Der Gewinn liegt in der Offline-Rechnung.
- Die Skriptlast liegt in der Buttons-Ansicht kurz nach dem Laden bis 20 % höher als vorher, danach rund 5 bis 10 %. Das sind höchstens 0,2 ms je Bild.
- **Performance Mode „An“** hilft vor allem in der Mine, dort halbiert sich die Layout-Arbeit (von rund 170 auf 75 ms je Sekunde). In den übrigen Ansichten liegt der Unterschied im Rauschen.
- „Automatisch“ hat in den kurzen Messfenstern nicht umgeschaltet, das ist so gewollt. Ein- und Ausschalten prüfen feste Tests.
- Je 33 Event Listener vorher und nachher, unverändert beim Wechsel der Ansichten. Speicher bleibt bei rund 4 MB.
- **Große Mengen:** 12 h bei Rebirth 40 enthalten 4,1 Mio Items und dauern 4,4 statt 72 s. Rune Rolls werden als Verteilung gezogen, die Dauer hängt nicht von der Zahl der Rolls ab.
- Die Werte gelten für diesen Rechner. FPS auf echten Handys sind damit nicht belegt.

## 4. Offline

Ziel: 1 h unter 0,5 s, 6 h unter 2 s, 12 h unter 3 s. 24 h gibt es nicht, das Limit bleibt bei 12 h.

| Stand | 1 h | 6 h | 12 h | Ziel erreicht |
|---|---|---|---|---|
| Early Game | 0,09 → **0,05** | 0,27 → **0,08** | 0,48 → **0,10** | 1 h ja, 6 h ja, 12 h ja |
| Ascension 3 | 0,07 → **0,03** | 0,22 → **0,05** | 0,37 → **0,07** | 1 h ja, 6 h ja, 12 h ja |
| Ascension 5 | 0,50 → **0,27** | 2,41 → **0,48** | 4,35 → **0,67** | 1 h ja, 6 h ja, 12 h ja |
| Ascension 6 | 0,56 → **0,31** | 2,25 → **0,54** | 4,12 → **0,71** | 1 h ja, 6 h ja, 12 h ja |
| Ascension 7 | 0,97 → **0,47** | 3,09 → **0,79** | 5,45 → **1,16** | 1 h ja, 6 h ja, 12 h ja |
| Ascension 8 | 1,54 → **0,81** | 6,72 → **1,61** | 10,34 → **2,29** | 1 h nein, 6 h ja, 12 h ja |
| Rebirth 10 | 1,72 → **1,00** | 8,87 → **2,25** | 15,54 → **3,63** | 1 h nein, 6 h nein, 12 h nein |
| Rebirth 20 | 2,03 → **0,96** | 6,92 → **2,29** | 20,20 → **3,18** | 1 h nein, 6 h nein, 12 h nein |
| Rebirth 40 | 3,30 → **0,74** | 34,76 → **2,31** | 72,38 → **4,40** | 1 h nein, 6 h nein, 12 h nein |

Sekunden, alt → neu, je ein Lauf einzeln gerechnet, reine Rechenzeit ohne Anzeige. **Bis Ascension 7 sind alle Ziele erreicht.** Ab Ascension 8 dauert 1 h bis zu 1,0 s, ab Rebirth 10 brauchen 6 h bis 2,3 s und 12 h 3,2 bis 4,4 s. Dort fallen in 12 h bis zu vier Millionen Items an. Das Spiel bleibt dabei bedienbar und zeigt echten Fortschritt.

**Gleicher Ertrag:** alte Rechnung, neue Rechnung und Online-Spiel mit 10 Schritten je Sekunde verglichen, je 2 h, Stände A6, A8 und Rebirth 10, 10 / 10 / 4 Seeds. Keine Abweichung über dem Zufallsrauschen. Die übrigen Stände sind nur auf Laufzeit geprüft. Dazu kommen feste Tests für verschiedene Schrittlängen und für Neuladen mitten in der Rechnung.

## 5. Gesamtprogression

120 echte Läufe, 30 je Spielweise, Seeds 501 bis 530, von Null bis zehn Eternity, ohne geschenkten Fortschritt. Angaben in Stunden. Nicht abgeschlossene Läufe stehen in der Spalte „fertig“.

- **aktiv** schaut laufend hin, **normal** seltener und kauft schlechter.
- **halb** schaut alle 15 Minuten, **auto** nutzt Automationen und greift selten ein.
- Lange Offline-Abschnitte als fünfte Spielweise wurden nicht simuliert. Offline und online bringen gleich viel, siehe Abschnitt 4.

| Abschnitt | Spielweise | fertig | Mittel | Median | P10 | P90 | Min | Max |
|---|---|---|---|---|---|---|---|---|
| Start bis A5 | aktiv | 30 / 30 | 4,93 | 4,96 | 4,68 | 5,12 | 4,47 | 5,49 |
| Start bis A5 | normal | 30 / 30 | 5,14 | 5,15 | 4,79 | 5,43 | 4,63 | 5,60 |
| Start bis A5 | halb | 30 / 30 | 7,67 | 7,50 | 7,00 | 8,75 | 6,75 | 9,00 |
| Start bis A5 | auto | 30 / 30 | 6,47 | 6,50 | 6,00 | 7,00 | 5,75 | 7,25 |
| A5 bis A6 | aktiv | 30 / 30 | 2,22 | 2,11 | 1,67 | 2,85 | 1,55 | 3,54 |
| A5 bis A6 | normal | 30 / 30 | 2,18 | 2,05 | 1,69 | 2,61 | 1,53 | 4,40 |
| A5 bis A6 | halb | 30 / 30 | 3,01 | 3,00 | 2,75 | 3,26 | 2,50 | 4,25 |
| A5 bis A6 | auto | 30 / 30 | 3,76 | 3,75 | 3,50 | 4,25 | 3,25 | 4,50 |
| A6 bis A7 | aktiv | 30 / 30 | 3,26 | 3,23 | 3,10 | 3,56 | 2,91 | 3,69 |
| A6 bis A7 | normal | 30 / 30 | 3,35 | 3,33 | 2,99 | 3,70 | 2,84 | 3,85 |
| A6 bis A7 | halb | 30 / 30 | 4,76 | 4,76 | 4,51 | 5,01 | 4,25 | 5,26 |
| A6 bis A7 | auto | 30 / 30 | 6,43 | 6,50 | 6,25 | 6,75 | 6,01 | 7,01 |
| A7 bis A8 | aktiv | 30 / 30 | 9,83 | 9,89 | 8,40 | 10,97 | 8,18 | 12,57 |
| A7 bis A8 | normal | 30 / 30 | 10,13 | 9,70 | 8,94 | 11,85 | 8,65 | 12,92 |
| A7 bis A8 | halb | 30 / 30 | 13,21 | 12,99 | 10,99 | 15,99 | 8,31 | 18,77 |
| A7 bis A8 | auto | 30 / 30 | 14,63 | 13,75 | 11,74 | 18,99 | 10,24 | 24,25 |
| A7 bis alle 18 Runen | aktiv | 30 / 30 | 9,47 | 9,57 | 7,98 | 10,96 | 7,38 | 12,58 |
| A7 bis alle 18 Runen | normal | 30 / 30 | 9,63 | 9,15 | 8,48 | 11,83 | 7,54 | 12,93 |
| A7 bis alle 18 Runen | halb | 30 / 30 | 13,13 | 12,89 | 10,94 | 15,91 | 7,89 | 18,78 |
| A7 bis alle 18 Runen | auto | 30 / 30 | 14,45 | 13,25 | 11,65 | 18,81 | 9,09 | 24,13 |
| A7 bis Rebirth 20 | aktiv | 30 / 30 | 8,52 | 8,69 | 7,39 | 9,66 | 6,85 | 10,89 |
| A7 bis Rebirth 20 | normal | 30 / 30 | 8,85 | 8,79 | 7,63 | 10,59 | 7,04 | 12,41 |
| A7 bis Rebirth 20 | halb | 30 / 30 | 9,07 | 9,10 | 7,80 | 10,31 | 7,42 | 11,31 |
| A7 bis Rebirth 20 | auto | 30 / 30 | 8,96 | 8,72 | 7,92 | 10,46 | 7,47 | 11,20 |
| A8 bis Eternity 10 | aktiv | 30 / 30 | 1,27 | 1,11 | 0,65 | 2,29 | 0,21 | 2,91 |
| A8 bis Eternity 10 | normal | 30 / 30 | 1,22 | 1,24 | 0,56 | 1,84 | 0,33 | 2,30 |
| A8 bis Eternity 10 | halb | 30 / 30 | 0,95 | 0,72 | 0,29 | 1,94 | 0,01 | 3,50 |
| A8 bis Eternity 10 | auto | 30 / 30 | 0,85 | 0,50 | 0,01 | 1,75 | 0,01 | 4,50 |
| Start bis A8 | aktiv | 30 / 30 | 20,25 | 20,19 | 18,93 | 21,71 | 18,19 | 23,00 |
| Start bis A8 | normal | 30 / 30 | 20,80 | 20,47 | 19,72 | 22,34 | 18,61 | 23,73 |
| Start bis A8 | halb | 30 / 30 | 28,64 | 28,50 | 26,50 | 31,28 | 23,56 | 33,54 |
| Start bis A8 | auto | 30 / 30 | 31,28 | 30,63 | 28,00 | 35,00 | 26,25 | 41,00 |

**Einordnung (aktiv):** Ascension 5 liegt mit 4,9 h am Ziel von 5 h, A5 bis A6 mit 2,2 h im Rahmen von 2 bis 3 h. **A6 bis A7 bleibt mit 3,3 h knapp unter** 3,5 bis 4 h. A7 bis A8 liegt mit 9,8 h im Mittel an der unteren Grenze von 10 bis 15 h, alle Runen nach 9,5 h bei Ziel 10 h. Rebirth 20 nach 8,5 h und zehn Eternity nach 1,3 h passen. Die beiden kleinen Abweichungen habe ich nicht erzwungen korrigiert.

### Anforderungen je Ascension

| Ascension | Spielweise | erfüllt nach (Median, h ab letzter Ascension) | zuletzt offen (Läufe) |
|---|---|---|---|
| 1 | aktiv | PP 1,02, Tiefe 0,72 | PP 30 |
| 1 | normal | PP 1,30, Tiefe 1,07 | PP 30 |
| 1 | halb | PP 2,25, Tiefe 1,81 | PP 21, Tiefe 9 |
| 1 | auto | PP 1,25, Tiefe 0,90 | PP 29, Tiefe 1 |
| 2 | aktiv | PP 1,04, Tiefe 0,48 | PP 30 |
| 2 | normal | PP 1,13, Tiefe 0,56 | PP 30 |
| 2 | halb | PP 1,75, Tiefe 1,00 | PP 30 |
| 2 | auto | PP 1,13, Tiefe 0,53 | PP 30 |
| 3 | aktiv | PP 1,11, Tiefe 0,78 | PP 30 |
| 3 | normal | PP 1,17, Tiefe 0,80 | PP 30 |
| 3 | halb | PP 1,54, Tiefe 1,28 | PP 30 |
| 3 | auto | PP 1,17, Tiefe 0,89 | PP 30 |
| 4 | aktiv | PP 0,99, Tiefe 0,43 | PP 30 |
| 4 | normal | PP 0,78, Tiefe 0,62 | PP 30 |
| 4 | halb | PP 1,46, Tiefe 1,00 | PP 30 |
| 4 | auto | PP 2,05, Tiefe 1,37 | PP 30 |
| 5 | aktiv | PP 0,74, Tiefe 0,39 | PP 30 |
| 5 | normal | PP 0,75, Tiefe 0,48 | PP 30 |
| 5 | halb | PP 0,75, Tiefe 0,50 | PP 30 |
| 5 | auto | PP 0,75, Tiefe 0,50 | PP 30 |
| 6 | aktiv | PP 2,11, Stage 250 2,06 | PP 21, Stage 250 9 |
| 6 | normal | PP 2,04, Stage 250 2,05 | PP 17, Stage 250 13 |
| 6 | halb | PP 3,00, Stage 250 2,55 | PP 30 |
| 6 | auto | PP 3,75, Stage 250 3,00 | PP 30 |
| 7 | aktiv | PP 3,23, Stage 1.000 2,89, Dao 15 2,16 | PP 30 |
| 7 | normal | PP 3,33, Stage 1.000 2,94, Dao 15 2,24 | PP 30 |
| 7 | halb | PP 4,62, Stage 1.000 4,75, Dao 15 3,76 | Stage 1.000 21, PP 9 |
| 7 | auto | PP 6,00, Stage 1.000 6,50, Dao 15 5,49 | Stage 1.000 28, PP 2 |
| 8 | aktiv | Rebirth 20 8,69, 18 Runen 9,56, Dao 20 2,44, PP 9,75 | PP 20, 18 Runen 9, Rebirth 20 1 |
| 8 | normal | Rebirth 20 8,79, 18 Runen 9,15, Dao 20 2,54, PP 9,70 | PP 22, 18 Runen 7, Rebirth 20 1 |
| 8 | halb | Rebirth 20 9,24, 18 Runen 12,99, Dao 20 3,49, PP 10,98 | 18 Runen 26, PP 4 |
| 8 | auto | Rebirth 20 8,86, 18 Runen 13,25, Dao 20 3,49, PP 11,12 | 18 Runen 27, PP 2, Rebirth 20 1 |

Die Mine ist in keinem aktiven oder normalen Lauf die letzte Hürde.

## 6. Dungeon Rebirth 1 bis 41

Echte Läufe, aktiv, Minuten. Rebirth 1 ist mit Ascension 7 sofort möglich. „Vorher“ sind 21 Läufe mit den alten Gegnerwerten. Ab Rebirth 23 enden immer mehr Läufe, weil dort schon zehn Eternity erreicht sind.

| RB | Stage | Läufe | Mittel | Median | P10 | P90 | schnellster | langsamster | bis alte Bestmarke | neue Stages | vorher Mittel / Median |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1000 | 30 / 30 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 | 0,0 / 0,0 |
| 2 | 1100 | 30 / 30 | 30,8 | 30,4 | 24,3 | 33,5 | 23,4 | 47,2 | 13,5 | 16,4 | 28,7 / 28,1 |
| 3 | 1200 | 30 / 30 | 41,5 | 38,7 | 32,9 | 55,8 | 30,8 | 62,8 | 19,9 | 19,6 | 42,2 / 41,7 |
| 4 | 1300 | 30 / 30 | 28,3 | 27,1 | 23,5 | 33,2 | 21,9 | 41,8 | 20,2 | 7,7 | 25,8 / 24,9 |
| 5 | 1400 | 30 / 30 | 35,8 | 29,6 | 27,0 | 49,6 | 26,0 | 85,7 | 23,3 | 6,7 | 29,9 / 29,7 |
| 6 | 1500 | 30 / 30 | 28,0 | 26,0 | 25,2 | 31,2 | 23,7 | 44,2 | 21,9 | 4,2 | 27,3 / 25,9 |
| 7 | 1600 | 30 / 30 | 29,7 | 26,1 | 23,7 | 43,7 | 22,2 | 66,9 | 20,4 | 5,7 | 27,0 / 24,8 |
| 8 | 1700 | 30 / 30 | 24,8 | 22,7 | 20,5 | 28,3 | 20,2 | 48,9 | 18,6 | 4,5 | 24,2 / 22,0 |
| 9 | 1800 | 30 / 30 | 26,1 | 20,3 | 18,8 | 48,0 | 18,8 | 57,2 | 17,1 | 3,7 | 24,5 / 21,2 |
| 10 | 1900 | 30 / 30 | 23,8 | 22,0 | 20,6 | 29,3 | 20,2 | 34,8 | 18,5 | 4,0 | 25,0 / 22,4 |
| 11 | 2000 | 30 / 30 | 21,6 | 18,7 | 17,2 | 28,6 | 17,1 | 66,7 | 15,5 | 3,2 | 21,1 / 18,7 |
| 12 | 2100 | 30 / 30 | 22,6 | 20,0 | 18,5 | 27,6 | 18,3 | 69,6 | 16,7 | 3,4 | 20,1 / 19,8 |
| 13 | 2200 | 30 / 30 | 23,0 | 18,0 | 16,4 | 34,9 | 16,1 | 58,6 | 13,3 | 4,3 | 21,5 / 17,8 |
| 14 | 2300 | 30 / 30 | 27,8 | 20,1 | 17,2 | 43,7 | 17,0 | 70,4 | 15,4 | 6,2 | 21,6 / 18,7 |
| 15 | 2400 | 30 / 30 | 23,4 | 19,5 | 14,3 | 37,5 | 13,9 | 51,2 | 12,3 | 8,2 | 20,8 / 16,2 |
| 16 | 2500 | 30 / 30 | 22,2 | 18,0 | 14,8 | 31,1 | 14,8 | 51,0 | 11,8 | 6,2 | 25,9 / 21,4 |
| 17 | 2600 | 30 / 30 | 29,2 | 23,8 | 16,6 | 51,2 | 15,2 | 75,6 | 13,7 | 10,5 | 32,1 / 29,6 |
| 18 | 2700 | 30 / 30 | 26,5 | 20,0 | 15,7 | 46,0 | 14,2 | 78,3 | 12,7 | 8,2 | 35,2 / 27,4 |
| 19 | 2800 | 30 / 30 | 23,3 | 18,4 | 15,8 | 39,7 | 15,1 | 57,9 | 13,2 | 5,3 | 41,4 / 40,4 |
| 20 | 2900 | 30 / 30 | 22,8 | 19,9 | 16,9 | 31,3 | 15,6 | 50,5 | 13,8 | 7,0 | 31,3 / 30,1 |
| 21 | 3000 | 30 / 30 | 19,2 | 17,7 | 16,0 | 21,3 | 15,9 | 58,9 | 13,1 | 3,4 | 22,7 / 18,8 |
| 22 | 3100 | 30 / 30 | 20,5 | 18,0 | 16,8 | 29,8 | 16,5 | 36,3 | 14,9 | 3,4 | 19,5 / 18,1 |
| 23 | 3200 | 29 / 30 | 20,7 | 18,6 | 17,1 | 28,2 | 17,1 | 34,2 | 15,5 | 3,4 | 19,5 / 18,6 |
| 24 | 3300 | 28 / 30 | 20,5 | 19,2 | 17,9 | 21,2 | 17,8 | 44,2 | 16,0 | 3,2 | 19,1 / 19,2 |
| 25 | 3400 | 24 / 30 | 19,6 | 19,7 | 18,2 | 21,8 | 18,2 | 23,2 | 15,5 | 3,3 | 22,3 / 19,8 |
| 26 | 3500 | 23 / 30 | 22,1 | 20,4 | 19,0 | 23,6 | 18,8 | 42,6 | 17,2 | 3,4 | 20,1 / 20,2 |
| 27 | 3600 | 18 / 30 | 23,7 | 21,5 | 20,2 | 26,7 | 19,3 | 38,8 | 17,8 | 3,8 | 21,9 / 20,9 |
| 28 | 3700 | 11 / 30 | 22,0 | 21,4 | 19,9 | 24,1 | 19,9 | 26,0 | 18,4 | 3,1 | 26,1 / 21,6 |
| 29 | 3800 | 7 / 30 | 22,8 | 22,3 | 22,0 | 24,4 | 20,7 | 25,5 | 18,9 | 3,4 | 23,0 / 23,5 |

- **Hauptursache:** Bis zur alten Bestmarke bremst die Zahl der nötigen Siege, danach Damage gegen die neuen 100 Stages. Bei Rebirth 2, 3 und 17 überwiegen die neuen Stages.
- **Ausreißer** über 60 Minuten sind einzelne Läufe an einer neuen Stage-Grenze, deshalb liegt das Mittel dort klar über dem Median.
- **21 bis 41** isoliert ab Rebirth 20, drei Läufe: 16 min bei Rebirth 23, langsam steigend auf 28 min bei Rebirth 40, keine Wand. Rebirth 41 zusammen nach 7,3 h.
- Belohnungen, Stopp bei 20 und Obergrenze 41 sind unverändert.

## 7. Eternity

**Ursache der Wand:** Cash liegt ab etwa Einheit 21 an der Zahlengrenze 1e300. Der Multiplier wächst je Einheit nur noch um den Eternity-Faktor ×2, sein Preis aber um ×3,9. Singularity limitiert schon vorher mit Preis ×2,1 gegen rund ×2 Ertrag.

Aktiver Bot, isoliert ab Ascension 8, Stunden seit Ascension 8:

| Einheit | vorher | Lauf 1 | Lauf 2 | Zeit seit letztem Kauf (Lauf 1 / 2) | Engpass | Singularity: hat / braucht | Multiplier: hat / braucht | Preis je Einheit Singularity |
|---|---|---|---|---|---|---|---|---|
| 1 | 0,09 h | 0,26 h | 0,26 h | 15 / 15 min | Singularity | 1.3e24/1.0e23 | 4.2e154/1.0e152 | ×2 |
| 5 | 0,14 h | 0,37 h | 0,42 h | 6 / 10 min | Singularity | 5.7e24/1.6e24 | 2.2e158/2.6e154 | ×2 |
| 10 | 0,66 h | 0,76 h | 0,61 h | 7 / 1 min | Singularity | 5.3e25/5.1e25 | 2.4e161/2.6e157 | ×2 |
| 15 | 1,59 h | 1,26 h | 0,95 h | 18 / 2 min | Singularity | 2.2e27/2.0e27 | 4.9e164/2.4e160 | ×2,1 |
| 20 | 2,53 h | 2,09 h | 1,42 h | 10 / 7 min | Singularity | 1.1e29/8.1e28 | 1.1e167/2.2e163 | ×2,1 |
| 25 | 3,09 h | 2,66 h | 2,09 h | 4 / 5 min | Singularity | 5.2e30/3.3e30 | 1.3e171/2.0e166 | ×2,1 |
| 30 | 3,97 h | 3,59 h | 2,92 h | 10 / 19 min | Singularity | 2.0e32/1.4e32 | 5.4e174/1.8e169 | ×2,1 |
| 40 | 5,83 h | 5,92 h | 4,44 h | 8 / 21 min | Singularity | 2.4e35/2.3e35 | 1.3e181/1.5e175 | ×2,1 |
| 50 | 7,42 h | 6,80 h | 6,26 h | 2 / 13 min | Singularity | 4.8e38/3.8e38 | 2.1e188/1.2e181 | ×2,1 |
| 60 | 7,76 h | 7,09 h | 7,09 h | 0 / 9 min | Singularity | 1.4e42/3.0e41 | 7.8e195/2.5e186 | ×2,1 |
| 75 | 8,92 h | 7,92 h | 7,84 h | 10 / 3 min | Singularity | 3.4e46/1.9e46 | 1.8e202/6.1e191 | ×1,98 |
| 90 | 15,04 h | 9,09 h | 8,98 h | 20 / 4 min | Singularity | 9.9e50/5.3e50 | 1.1e206/2.0e196 | ×1,98 |
| 95 | 17,28 h | 9,64 h | 9,49 h | 0 / 14 min | Singularity | 3.0e52/1.6e52 | 2.1e207/6.4e197 | ×1,98 |
| 100 | nicht erreicht | 10,92 h | 10,59 h | 30 / 0 min | Singularity | 5.8e53/4.9e53 | 1.1e209/2.1e199 | ×1,98 |
| 125 | nicht erreicht | 13,42 h | 14,42 h | 10 / 20 min | Singularity | 2.6e61/6.5e60 | 1.1e215/3.5e206 | ×1,98 |
| 150 | nicht erreicht | 16,80 h | 22,59 h | 2 / 347 min | Transcendence / Singularity | 1.7e69/3.3e68 | 1.0e300/2.3e214 | ×1,98 |
| 200 | nicht erreicht | nicht in 60 h | nicht in 60 h | – | – | – | – | ×1,98 |

- Zum Zeitpunkt des Kaufs, Werte aus Lauf 2. Der Ertrag je Einheit ist immer ×2, alle übrigen Forderungen waren deutlich übererfüllt.
- Lauf 1 stand nach 60 h bei 183, Lauf 2 bei 182.
- **Lauf 2 wartete vor Einheit 150 knapp 6 h auf einen Kauf.** Ab etwa 125 können einzelne lange Pausen vorkommen. Zwei Läufe reichen nicht, um das genau zu beziffern.
- „Vorher“ ist ein Lauf mit anderem Startstand. Abweichungen bis Einheit 60 sind Zufall, dort sind die Preise gleich.

**Verglichene Lösungen**, ab Einheit 60 gemessen:

| Preisfaktor Singularity | Einheit 100 | Einheit 125 | Einheit 150 |
|---|---|---|---|
| 2,1 (alt) | nicht erreicht | – | – |
| 2,03 | – | 32 h | – |
| 2,0 | 4,3 h | – | 31 h |
| **1,98 (gewählt)** | 4,0 h | 7,5 h | 14,5 h |
| 1,95 | – | – | 7,3 h |

Bei allen neuen Varianten steigen Rebirth und Multiplier ebenfalls langsamer. 1,98 hält die Abstände spürbar, ohne stillzustehen. Einheit 1 bis 60, ×2 je Einheit und die Regel für Mehrfachkäufe sind unverändert. Ab etwa 180 wird es wieder sehr zäh. Rechnerisch endet der Kauf bei 334 statt 234.

## 8. Harmony River

Isoliert ab Dao 20, nur Yin & Yang. Mittel aus vier Seeds, je Strategie „billigstes zuerst“, Stunden bis zum n-ten vollen Becken:

| Becken | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| vorher | 0,1 | 0,2 | 0,4 | 0,6 | 1,4 | 2,6 | 6,0 | 7,7 | 11,7 | 13,3 | 16,1 | 18,5 | 20,3 | 23,9 |
| jetzt | 0,1 | 0,2 | 0,4 | 0,6 | 1,4 | 2,6 | 6,0 | 7,7 | 10,1 | 12,5 | 15,4 | 17,8 | 19,5 | 23,2 |

Strategien im Vergleich, Stunden bis zum 13. Becken, vor der Anpassung, **nur ein Seed**:

| Strategie | Stunden |
|---|---|
| Produktion zuerst / optimiert aktiv | 17,9 |
| billigstes zuerst | 18,7 |
| gleichmäßig | 19,9 |
| Auto Fill 100 % | 20,9 |
| halbaktiv | 32 |
| Auto Fill 25 % | 55,7 |

Freischaltung, Kosten und Wirkung je Becken:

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

Geändert wurden nur die zwei Brunnen, vor denen die größte Lücke lag. Der Sprung davor sinkt von 3,9 auf 2,3 h.

## 9. Runen-RNG

Hochrechnung aus den 30 aktiven Läufen, 100.000 Ziehungen, Stunden ab Ascension 7. Sie liegt über den echten Läufen, weil sie nicht einrechnet, dass gefundene Runen die nächsten beschleunigen.

| Rune | Pack | Basis 1 zu | Mittel | Median | P10 | P90 | P95 | P99 | > 15 h | > 20 h | > 30 h | zuletzt |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Verdant Crown | Forest Rune | 1e+51 | 2,5 | 2,6 | 1,8 | 3,4 | 3,6 | 3,9 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Worldtree | Forest Rune | 7e+55 | 7,6 | 7,4 | 6,2 | 9,1 | 9,8 | 11,4 | 0,0 % | 0,0 % | 0,0 % | 2 % |
| Charybdis | Abyss Rune | 1e+52 | 3,7 | 3,8 | 2,6 | 4,6 | 4,9 | 5,4 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Poseidon | Abyss Rune | 1e+56 | 7,9 | 7,8 | 6,4 | 9,8 | 10,6 | 12,9 | 0,2 % | 0,0 % | 0,0 % | 4 % |
| Worldforge | Volcanic Rune | 3e+52 | 4,3 | 4,2 | 3,1 | 5,4 | 5,6 | 6,1 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Ragnarok | Volcanic Rune | 2e+56 | 8,5 | 8,1 | 6,6 | 10,8 | 12,1 | 15,6 | 1,3 % | 0,1 % | 0,0 % | 10 % |
| Hypernova | Celestial Rune | 3e+53 | 5,4 | 5,4 | 4,4 | 6,6 | 6,9 | 7,2 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Firmament | Celestial Rune | 2e+56 | 9,0 | 8,4 | 6,8 | 11,9 | 13,4 | 17,9 | 2,7 % | 0,5 % | 0,0 % | 16 % |
| Vacuum Decay | Void Rune | 1e+54 | 6,0 | 5,9 | 4,9 | 7,1 | 7,4 | 8,1 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Nonbeing | Void Rune | 3e+56 | 9,4 | 8,8 | 6,8 | 12,9 | 15,1 | 20,6 | 5,0 % | 1,2 % | 0,1 % | 22 % |
| Warlord | Dungeon Rune | 3e+09 | 4,1 | 4,1 | 1,6 | 6,6 | 7,4 | 9,2 | 0,0 % | 0,0 % | 0,0 % | 0 % |
| Godslayer | Dungeon Rune | 7e+09 | 5,9 | 5,6 | 2,4 | 9,4 | 10,9 | 14,9 | 1,0 % | 0,2 % | 0,0 % | 4 % |
| Samsara | Relic Rune | 4e+09 | 4,5 | 4,4 | 1,8 | 7,2 | 8,1 | 10,1 | 0,0 % | 0,0 % | 0,0 % | 1 % |
| Akasha | Relic Rune | 1e+10 | 7,5 | 7,1 | 3,2 | 11,9 | 14,2 | 20,1 | 4,0 % | 1,0 % | 0,1 % | 14 % |
| Hollow Moon | Yin Rune | 7e+11 | 5,1 | 4,9 | 2,8 | 7,9 | 8,8 | 10,4 | 0,1 % | 0,0 % | 0,0 % | 1 % |
| Tai Yin | Yin Rune | 2e+12 | 8,0 | 7,8 | 3,9 | 11,8 | 14,1 | 20,8 | 3,8 % | 1,2 % | 0,2 % | 13 % |
| Zenith Crown | Yang Rune | 7e+11 | 5,1 | 4,9 | 2,8 | 7,9 | 8,8 | 10,4 | 0,1 % | 0,0 % | 0,0 % | 1 % |
| Tai Yang | Yang Rune | 2e+12 | 8,0 | 7,8 | 3,9 | 11,8 | 14,1 | 20,8 | 3,9 % | 1,2 % | 0,2 % | 13 % |
| **alle 18** | | | 12,5 | 11,6 | 8,9 | 17,2 | 19,9 | 26,9 | 18,4 % | 4,8 % | 0,5 % | |

Zum Vergleich die echten Läufe (aktiv und normal, 60 Läufe):

| Rune | Pack | Mittel | Median | P10 | P90 | P95 | max |
|---|---|---|---|---|---|---|---|
| Verdant Crown | Forest Rune | 2,5 | 2,6 | 1,8 | 3,2 | 3,7 | 3,9 |
| Worldtree | Forest Rune | 7,6 | 7,5 | 6,5 | 8,6 | 8,9 | 10,6 |
| Charybdis | Abyss Rune | 3,8 | 3,7 | 2,8 | 4,8 | 5,0 | 5,2 |
| Poseidon | Abyss Rune | 7,7 | 7,7 | 6,6 | 9,0 | 9,2 | 10,8 |
| Worldforge | Volcanic Rune | 4,4 | 4,4 | 3,5 | 5,4 | 5,8 | 6,5 |
| Ragnarok | Volcanic Rune | 7,8 | 7,8 | 6,4 | 9,1 | 9,6 | 11,3 |
| Hypernova | Celestial Rune | 5,7 | 5,8 | 4,6 | 6,9 | 7,2 | 8,1 |
| Firmament | Celestial Rune | 8,1 | 8,0 | 6,7 | 9,7 | 10,0 | 12,0 |
| Vacuum Decay | Void Rune | 6,4 | 6,3 | 5,2 | 7,5 | 7,6 | 8,5 |
| Nonbeing | Void Rune | 8,4 | 8,2 | 7,1 | 10,0 | 10,7 | 11,4 |
| Warlord | Dungeon Rune | 4,3 | 4,2 | 1,6 | 7,4 | 7,8 | 8,8 |
| Godslayer | Dungeon Rune | 6,0 | 6,1 | 2,8 | 8,9 | 9,5 | 11,5 |
| Samsara | Relic Rune | 4,8 | 4,5 | 2,6 | 7,7 | 8,2 | 9,1 |
| Akasha | Relic Rune | 7,0 | 7,2 | 4,1 | 9,3 | 10,1 | 12,9 |
| Hollow Moon | Yin Rune | 5,3 | 4,7 | 3,1 | 8,6 | 9,0 | 10,4 |
| Tai Yin | Yin Rune | 7,9 | 8,3 | 4,8 | 10,2 | 11,0 | 12,1 |
| Zenith Crown | Yang Rune | 5,2 | 4,7 | 2,6 | 7,8 | 8,9 | 10,2 |
| Tai Yang | Yang Rune | 7,0 | 6,7 | 3,8 | 10,8 | 10,9 | 12,9 |

- **Angezeigte Chance = tatsächliche Chance.** Größte Abweichung 3,2 Standardabweichungen über alle Packs, bei so vielen Vergleichen im Rahmen des Zufalls.
- Schrittlänge und Offline ändern die Zeit bis zum ersten Fund nicht. Luck und Bulk zählen nur einmal.
- **Keine Pity, keine Garantie.** Kein Pack dominiert so stark, dass eine Änderung nötig wäre. Am häufigsten fehlt zuletzt Nonbeing.
- **Vorschlag, nicht umgesetzt:** Falls dir die seltenen Fälle über 20 h zu lang sind, wäre eine mildere Basis-Chance der letzten Rune von Void, Relic, Yin und Yang der kleinste Eingriff.

## 10. Equipment und Enchantments

- **Auto Sell**, je mindestens 100.000 Drops auf Stage 100, 500, 700, 1.000, 2.000, 3.000 und 5.000, mit Farm-Modus und mit Filtern: 49 bis 51 % der Gegner-Coins, nichts wegen vollem Inventar verloren. Damit genau an der Obergrenze von 50 %.
- **Auto Equip** gegen die Suche über alle Kombinationen: höchstens 0,3 % schlechter, kein Hin und Her.
- **Enchantments:** 12 Läufe mit je 2.500 zufälligen Aktionen (Anlegen, Ablegen, Verkaufen, Loadouts, Locks, Storage, Rebirth) auf drei Ständen. Nichts verloren, nichts verdoppelt.
- Hier war keine Änderung nötig.

### Spielstände und Zahlen

- 5 Stände mit je 1.000 zufälligen Beschädigungen geladen: nach den Korrekturen keine kaputten Werte mehr.
- Export, Import, Datei, Backups, voller Speicher, mehrere Tabs und Neuladen während der Offline-Rechnung sind durch Tests abgedeckt.
- **Zahlen** von 1e50 bis 1e305 rechnen sauber. Laden begrenzt auf 1e300. 1e308 läuft nur künstlich gesetzt über.
- **Grenze:** Cash steht spät an 1e300. Für Inhalte danach braucht es große Zahlen, siehe Abschnitt 14.
- **Private Cloud:** kein Zugriff, nicht geprüft. Offen sind Konflikt neu gegen alt, Abbruch beim Übertragen und zwei echte Geräte.

## 11. Browser und Mobil

| Prüfung | Ergebnis |
|---|---|
| Testreihe `neu.html` und `index.html` | je 323 Tests, je zwei Durchgänge, dazu Neuladen: ohne Fehler |
| Rundgang durch alle Ansichten und Knöpfe | neun Größen, je mit Ascension 6 und 8: 0 Fehler, rund 12.800 Klicks |
| Testmodus F8 | 18 Funktionen einzeln ausgelöst, ohne Fehler |
| Unabhängige Gegenprobe | 120 ganze Läufe mit neuen Seeds (Abschnitt 5) |

- **Größen:** 320 × 640, 360 × 800, 390 × 844, 412 × 915, 768 × 1024, 1180 × 820, 1280 × 720, 1600 × 900, 1920 × 1080. **Alles Emulation**, keine echten Geräte.
- **Browser:** ausschließlich Chromium. Die Testreihe nennt ihre Durchgänge „Firefox“ und „Edge“, beide liefen hier in Chromium.
- **Alte Stände:** Spielstände aus der bisherigen Live-Fassung (Ascension 3, 6 und 8 mit Rebirth 40) im selben Browser mit beiden neuen Fassungen geöffnet. Fortschritt unverändert.
- **Veröffentlicht:** `main` [24e8d8c](https://github.com/fadsafss/Inc-Inc/commit/24e8d8cadd254c90f1c8525d05fb61896aeb5df4). Beide Dateien auf Pages sind bytegleich mit den getesteten Builds.
- 16 neue Tests seit dem Late-Game-Update. Kein Test gelöscht, keine Toleranz erhöht. Vier Erwartungen wurden angepasst, mit Begründung in `LATE-GAME-BALANCING.md` und im Test.

## 12. Verbleibende Probleme

- **Offline ab Ascension 8** verfehlt die Laufzeitziele um bis zu 1,4 s bei 12 h.
- **Eternity** hat ab etwa 125 einzelne lange Pausen und wird ab etwa 180 sehr zäh. Mit Preisen allein lässt sich das nicht lösen, weil Cash an der Zahlengrenze steht.
- **Pech bei Runen:** In der Hochrechnung dauern alle 18 Runen in 4,8 % der Fälle über 20 h. Gewollt ohne Pity.
- **Condense** nimmt die Kopien der neuen Runen mit, die Warnung davor ist erhalten.
- **Auto Sell** liegt genau an der Obergrenze von 50 %.
- **Nicht geprüft:** Firefox, Edge, Safari, echte Handys und Tablets, private Cloud, Gerätewechsel auf echten Geräten, echtes Durchspielen.
- **Private Spielseite:** nicht aktualisiert, kein Zugriff.

## 13. Empfehlungen für neue Features

- Neue dauerhafte Boni über `jederBonus`, `dgQuellen` oder `yyQuellen` anmelden. Dann stimmen Rechnung und Anzeige automatisch überein.
- Jede neue Automation in `AUTOLISTE` eintragen und offline testen.
- Neue Werte im Dungeon: nach Änderungen `dgNeu()` aufrufen, sonst gelten gemerkte Zwischenwerte.
- Tempo nie an einem Einzellauf beurteilen. Zwischen Glück und Pech liegen bis Ascension 8 fast zehn Stunden.

## 14. Risiken für Ascension 9

- **Zahlengrenze.** Cash ist schon ab Eternity 21 am Anschlag. Neue Multiplikatoren auf Cash wirken dann nicht mehr.
- **Plan für große Zahlen,** falls nötig: Werte als Logarithmus speichern (`{l: log10}`), zuerst Cash bis Evolution und deren Preise umstellen, alte Stände beim Laden umrechnen, SV erhöhen, dann Runenrolls und Dust. Betroffen sind vor allem `plus`, `compute`, `press`, `ewPreis` und die Zahlenanzeige. Bis dahin nicht nötig.
- **Eternity** verdoppelt sieben Werte je Einheit. Ein weiterer starker Multiplikator auf Singularity hebt die Preiskurve ab 60 aus.
- **Rebirth 20** ist nur ein Platzhalter, Auto Rebirth stoppt dort.
- **Condense** nimmt auch die neuen Runen mit.

## 15. Stellen im Code für neue GUI-Elemente

| Was | Wo |
|---|---|
| Automationsübersicht, Zeiten, Offline-Bericht | `src/uebersicht-ui.js` |
| Neue Automation in der Übersicht | Zeile in `AUTOLISTE`, `a` und `v` sind die vorhandene Aktion |
| Zeile im Offline-Bericht | `ABW` (Währungen), `ABWF` (Fortschritt) |
| Wert im Stat Breakdown | `BREAKDOWN`, `BD_DG`, `BD_MEHR` in `src/ausbau.js` |
| Reiter in Settings | `UNTER.opt` und `vOpt()` in `src/ui.js` |
| Kachel mit Schalter | `autoKachel()`, CSS `.autoTile` in `src/rahmen.html` |
| Performance Mode | `PERFA`, `perfBild()` in `src/ui.js`, CSS-Klasse über `optKlassen()` |
| Klicks | `data-a` und `ACT`, eigene Aktionen in `UEBERACT` |
| Icons | `sym('name')`, vorhandene Namen in `ART` |
| Eternity-Preise | `ETERNITY` in `src/eternity.js` (`knick`, `f3`) |
| Becken | `HARMONY` in `src/dao-tree.js` |
| Gegner-HP | `WEG.hp` in `src/dungeon.js` |

Regeln und Tabellen ab Dao 15 stehen in [LATE-GAME-BALANCING.md](LATE-GAME-BALANCING.md).
