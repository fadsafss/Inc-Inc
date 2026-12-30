# Runen-Umbau und Balancing

Stand 29.12.2026 auf `rune-rework-balancing`. Die Messreihe zu Ascension 5–7 entstand vor der Dao-Automatik. Neuere isolierte Dao-Zeiten stehen in [der Übergabe](CLAUDE-UEBERGABE.md). Die früheren Messungen weiter unten dokumentieren den Runen-Umbau.

## Tiefe ist kein Wartepunkt mehr · 29.12.2026

Der Nutzer möchte nicht, dass man für eine Ascension stumpf in der Mine farmt. Die Tiefen sind gesenkt, die Prestige Points entscheiden. Gültige Ziele:

| Ascension | PP | Tiefe |
|---|---|---|
| 1 | 2e10 | 18 |
| 2 | 1e30 | 80 |
| 3 | 2e39 | 180 |
| 4 | 5e51 | 290 |
| 5 | 1e58 | 750 |

Wer die Ziele der Zwischenfassung schon erfüllt hatte, darf diese eine Ascension noch so auslösen (`ZIEL7`).

Gemessen in 17 Läufen von Null an (7 aktiv, 6 normal, 2 halb, 2 auto, Seeds ab 401):

| Ascension | Tiefe zuletzt erreicht | längste Wartezeit nur auf die Tiefe (min) |
|---|---|---|
| 1 | 1 / 17 | 0 |
| 2 | 0 / 17 | 0 |
| 3 | 0 / 17 | 0 |
| 4 | 0 / 17 | 0 |
| 5 | 0 / 17 | 0 |

## Zwischenfassung: Ascension 1 bis 5 gestreckt · 29.12.2026

Ziel des Nutzers: 5 h bis Ascension 5. Geändert sind nur die Ziele in `ASC`, keine Boni, Preise oder Blockmengen.

| Ascension | davor PP / Tiefe | Zwischenfassung PP / Tiefe |
|---|---|---|
| 1 | 6e7 / 18 | 3e9 / 25 |
| 2 | 2e29 / 58 | 1e30 / 100 |
| 3 | 2e37 / 108 | 2e39 / 240 |
| 4 | 4e50 / 136 | 5e50 / 440 |
| 5 | 2,5e51 / 170 | 1e58 / 1.200 |

Zeit ab Spielstart in h:mm, Median und Spanne. Alle 64 neuen Läufe erreichten Ascension 7. Vorher je 30 Läufe (Seeds 1–30), jetzt 20 (aktiv, normal, Seeds 1–20) bzw. 12 (halb, auto, Seeds 1–12).

| Ascension | aktiv vorher | aktiv jetzt | normal vorher | normal jetzt | halb jetzt | auto jetzt |
|---|---|---|---|---|---|---|
| 1 | 0:40 | 0:59 (0:54–1:04) | 1:05 | 1:34 (1:25–1:34) | 2:33 | 1:24 |
| 2 | 1:38 | 2:03 (1:53–2:16) | 2:04 | 2:44 (2:24–2:54) | 4:30 | 2:33 |
| 3 | 2:25 | 3:11 (2:43–3:36) | 2:59 | 3:44 (3:16–4:14) | 6:03 | 3:43 |
| 4 | 3:02 | 4:15 (3:53–4:36) | 3:44 | 4:54 (4:34–5:24) | 7:24 | 5:30 |
| 5 | 3:05 | 4:58 (4:43–5:20) | 3:46 | 5:35 (5:11–6:04) | 8:15 | 6:23 |
| 6 | 5:15 | 7:11 (6:29–8:22) | 5:53 | 7:48 (6:59–8:35) | 11:16 | 10:00 |
| 7 | 8:45 | 10:26 (9:43–11:34) | 9:06 | 11:01 (10:12–11:55) | 16:16 | 16:31 |

- Dauer je Abschnitt im aktiven Profil (Median): 0:59, 1:03, 1:10, 1:00, 0:44. Danach A5 bis A6 2:12 und A6 bis A7 3:18, deshalb bleiben deren Ziele unverändert.
- Längste Pause ohne großen Fortschritt bis Ascension 5: 28 min (aktiv, normal), 30 min (halb, auto).
- Bei Ascension 1 und 4 fehlt zuletzt die Tiefe, bei 2, 3 und 5 fehlen die Prestige Points.
- Prestige Points flachen nach dem steilen Anstieg stark ab. Bei Ascension 5 wirkt mehr Tiefe kaum, weil Eternium dort schnell durch die Ebenen führt.

## Ascension 5 bis 7 · Messreihe vom 29.12.2026

Ausgangspunkt ist der Zwischenstand `d129ed3`. Die neue Fassung liegt nur auf dem Entwicklungszweig. Das aktive Profil ist die Referenz für die Zeitziele. Abwesenheit und Kaufverhalten der anderen Profile bleiben Teil der Simulation.

### Ergebnis im aktiven Profil

Alle 252 Fortsetzungen erreichten Ascension 7. Mit Automation waren es 30 Läufe pro Profil, ohne die beiden Schalter ebenfalls 30 und zur Kontrolle drei neue Seeds pro Profil. Zusätzlich wurden vor und nach der Anpassung jeweils 60 isolierte Dao-Läufe ausgewertet.

| Abschnitt | Ziel in Minuten | Mittel aktiv in Minuten |
|---|---:|---:|
| A5 bis Stage 250 | 120–180 | 133,17 |
| PP für A6 | 120–180 | 131,93 |
| A5 bis A6 | 120–180 | 134,87 |
| A6 bis Stage 100 | 10 | 6,31 |
| A6 bis Stage 250 | 24 | 17,11 |
| Stage 250 bis 1.000 nach A6 | 180 | 186,43 |
| Dungeon nach A6 gesamt | 205 | 203,54 |
| Dao 5 | 49 | 44,60 |
| Dao 10 | 114 | 119,71 |
| Dao 15 | 220 | 237,72 |
| PP für A7 | 210 | 205,08 |
| A6 bis A7 | 210–240 | 239,75 |
| Dao 20 isoliert | 420 | 432,86 |

Der erste Teil des neuen Dungeon-Laufs ist noch knapp sieben Minuten schneller als vorgesehen. Der lange Abschnitt ist gut sechs Minuten langsamer. Das Gesamtziel wird damit im Mittel fast genau getroffen. Dao 15 war in 28 von 30 aktiven Läufen die letzte Bedingung, die Stage in zwei. Nur 15 der 30 Einzelzeiten für A6 bis A7 lagen zwischen 210 und 240 Minuten. Die Gegenprobe mit drei neuen aktiven Seeds ergab 216,57 Minuten. Der Mittelwert allein sagt wenig über einen konkreten Spielstand aus.

| Profil | Dungeon mit Auto in Minuten | ohne | Zeitgewinn |
|---|---:|---:|---:|
| aktiv | 203,54 | 203,99 | 0,45 |
| normal | 199,25 | 205,60 | 6,35 |
| halb | 271,19 | 312,07 | 40,88 |
| auto | 313,65 | 382,99 | 69,34 |

Beim Profil auto sinkt die Dungeon-Zeit um mehr als eine Stunde. Wegen des parallel laufenden Dao-Ziels kommt der Aufstieg dadurch nicht zwingend früher. Gleiche Startseeds erzwingen nach unterschiedlichen Käufen keine identischen Zufallsfolgen für den Rest des Spiels.

### Prüfstand

- Lokal mit `python -X utf8 src/build.py` gebaut. `neu.html` bleibt lokal. Sechs Screenshots in Firefox bei 1600 × 900 und 390 × 844 für Dungeon-Upgrades, Equipment → Automation und Ascension visuell geprüft. Überlappende Stufennamen wurden getrennt. Auf dem Handy stehen vier und drei Stufen pro Reihe.
- `test/rundgang.py` in Chromium bei 1600 × 900, 1280 × 720, 1180 × 820 und 390 × 844 mit jeweils 45 Ansichten und 786, 783, 786 und 786 geprüften Knöpfen. Keine gemeldeten Fehler. Für Mobil wurde die Fenstergröße simuliert.
- Im letzten vollständigen Durchlauf je 275 Tests bestanden und 0 fehlgeschlagen in Firefox 153 und Chromium 158, zusätzlich einmal Neuladen in Firefox bestanden. Microsoft Edge 155 konnte hier seinen Prozess-Socket nicht öffnen. Der im Skript „Edge“ genannte zweite Browser war deshalb Chromium.
- Der normale Starter `test/run.py` brach unter Last einzelne Testgruppen vorzeitig ab. Für den vollständigen Durchlauf waren in einer lokalen Kopie des Starters nur die äußeren Wartefristen auf 60 s für den Start und 240 s für eine Gruppe verlängert. Keine Testgrenze wurde gelockert. Die 12-Stunden-Offline-Prüfung benötigte zuletzt 8,7 und 8,9 s bei einer Grenze von 9 s. Vorher dauerte sie teils bis 13 s. Laufzeit bleibt ein Risiko. Auch die Stichproben zu Auto Drill und Chest-Mittelwert verfehlten in einem früheren Lauf ihre Toleranz. Die Prüfungen blieben unverändert.
- Zwei weitere Grenztests für Multi-Stage und Stage 1.001 nutzen für den Boss auf Stage 1.000 einen schlagkräftigen Teststand auf Ascension 6 mit höherem Damage-Level. Diese künstlichen Werte gelten nur für die Funktionstests. Die Progressionsmessung verwendet keine solchen Vorgaben.

### Entscheidungen

- Ascension 6 braucht Stage 250 und 6e61 PP in dieser Ascension. Nur der bestätigte Aufstieg startet den Dungeon bei Stage 1 neu. `DG_LAUF` in `src/ausbau.js` grenzt den Lauf von den dauerhaften Werten ab. Alle Boni, insbesondere ×1,10 Damage und Health sowie ×1,15 Coins, bleiben erhalten.
- Ascension 7 braucht Stage 1.000, Dao 15 und 4e87 PP in dieser Ascension. Die Zähler der Ascension beginnen neu, der Dungeon läuft weiter. Rebirth bleibt bei vorhandenen Rebirths freigeschaltet.
- Mehr Siege pro Stage brachten in den Vorversuchen zusätzliche Drops und damit schneller neue Ausrüstung. Die Abschlussfassung lässt Siegziele, Preise der Coin-Upgrades und ihre Boni unverändert. Nur der HP-Zuwachs je Stage wurde für die Abschnitte ab 1, 100, 250, 350 und 500 auf 12,1 %, 11,7 %, 9,6 %, 8,5 % und 8,545 % gesetzt. Ab 1.000 gelten wieder 8 %. Keine zusätzliche Wartezeit.
- Bei Yin und Yang schwankt vor allem der Zeitpunkt der ersten Primordial-Kopie je Seite. Beide seltenen Runen wirken auf die Produktion, die Luck für diese Würfe ist auf ×2 begrenzt. Das macht hohe Schlussforderungen besonders empfindlich für späte Treffer. Die Anforderungen je Seite ab Dao 15 betragen nun 1,15e28, 3e31, 1e32, 3e32, 1,1e33 und 4e33. Ein Teil der Kosten liegt damit früher. Chancen und Runenboni bleiben gleich. Die Varianz sinkt in beiden Stichproben, einzelne lange Läufe bleiben möglich.

### Dao 20 isoliert in Minuten

Je 30 Läufe mit `yin=1`. Das ist ein eigener Test ohne parallelen Dungeon. Die 30 Kontrollseeds dieser Tabelle sind unabhängig von der kleineren Gegenprobe im vollständigen Spiel.

| Seeds und Stand | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1–30 vorher | 457,63 | 436,08 | 312,92 | 611,50 | 217,67 | 908,58 | 150,98 | 0 |
| 1–30 neu | 432,86 | 388,83 | 308,83 | 575,08 | 189,17 | 761,08 | 132,29 | 0 |
| 101–130 vorher | 442,56 | 451,62 | 294,50 | 650,58 | 224,33 | 695,00 | 121,81 | 0 |
| 101–130 neu | 405,47 | 401,00 | 276,67 | 532,67 | 240,67 | 630,58 | 101,02 | 0 |

### Alte Stände und Gegner

Acht konstruierte SV-5-Stände auf Ascension 6 mit je acht getragenen Items wurden auf SV 6 geladen. Stage, höchste Stage, Rebirths (0 oder 2), Inventargröße, acht belegte Slots und DPS blieben erhalten. Die garantierten Treffer und Kills waren bereits freigeschaltet. Die folgende Tabelle vergleicht direkt `feind(st).hp`. Alle anderen Gegnerwerte sind unverändert.

| Stage | HP vorher | HP jetzt | Faktor |
|---|---:|---:|---:|
| 100 | 3,925e6 | 6,110e6 | 1,56 |
| 250 | 3,699e13 | 9,863e13 | 2,67 |
| 500 | 2,706e22 | 1,948e23 | 7,20 |
| 750 | 6,142e30 | 1,556e32 | 25,33 |
| 1.000 | 1,394e39 | 1,243e41 | 89,16 |
| 1.500 | 7,180e55 | 6,402e57 | 89,16 |
| 2.500 | 1,905e89 | 1,698e91 | 89,16 |
| 5.000 | 6,907e172 | 6,158e174 | 89,16 |

Zusätzlich drei aktive Läufe mit dem ursprünglichen Zwischenstand bis mindestens Stage 1.000. Beim ersten Erreichen oder Überspringen von 250, 500, 750 und 1.000 wurde jeweils derselbe Stand in beide Fassungen geladen. Die zwölf Vergleiche ergaben identische aktuelle und höchste Stage, Rebirths, Inventargröße, ausgerüstete IDs und DPS. Je ein frischer Kampf mit derselben Zufallsfolge in Schritten von 0,05 Sekunden endete in beiden Fassungen jeweils mit einem Sieg. Die letzten drei Kämpfe dauerten auf Stage 1.000 vorher je 0,4 s und jetzt 22,8 bzw. 34,6 s sowie auf Stage 1.001 vorher 0,2 s und jetzt 4,4 s. Das ist keine Garantie für andere Ausrüstung. Bei 45 Sekunden Kampflimit können alte Stände auf einer bereits erreichten Stage verlieren. In diesem Fall auf einer früheren Stage farmen.

### Die 13 gemeldeten Fehler

1. Transferstaffel. Einzelnes Runden verzerrte die Staffel. Jetzt wird nur der Grundpreis gerundet, dann gelten exakt ×1, ×2 und ×4. Höchste Stage und Werte ohne Equipment bleiben die Basis.
2. Transferdauer. Die feste Angriffszeit von 0,4 s überschätzte das Einkommen langsamer Figuren. Der Preis nutzt jetzt die tatsächliche Angriffsdauer ohne Ausrüstung und bei einem Boss die normale Stage davor. Die ursprüngliche Fünf-Minuten-Prüfung mit unveränderter Toleranz bleibt bestehen. Der Grenzfall 0,496 trat beim ersten Firefox-Lauf hier nicht erneut auf.
3. Rebirth-Grenze. Der Teststand muss den ersten Rebirth auf Ascension 7 auslösen. Erhalt und Reset werden weiter verglichen.
4. Rebirth-Menü. Die Sichtbarkeit hängt vom Freischaltstand ab. Die Prüfung umfasst die Bestätigung.
5. Enchantments. Der frühere Test erreichte den Reset nicht. Die genauen Storage-Mengen werden weiter geprüft.
6. Alter Stand auf Ascension 6. Ohne früheren Rebirth bleibt der Zugang bis Ascension 7 gesperrt. Eigene Tests prüfen beide Fälle mit SV 5.
7. Volle Sicherung. Der Rebirth-Fall brauchte einen berechtigten Stand, die Abbruchprüfung bleibt unverändert.
8. Auto Open. Nur vor dem anschließenden Rebirth wird Ascension 7 gesetzt. Die Grenze bleibt bei 15.000 Kills.
9. Ascension 6. Getrennte Prüfungen für Stage 250, PP, den aktiven Laufreset und die bleibenden Werte ersetzen die alte Regel.
10. Limit Break. Die Rechnung trennt den dauerhaften Damage-Faktor von der unveränderten Umwandlung der Überschüsse.
11. Verkauf. Level 50 Gear Drop Rate enthält zwei Meilensteine. Der Erwartungswert nutzt die wirksame Rate. Die Toleranz und die Verkaufsformel sind unverändert.
12. Relic. Auf Ascension 7 ist das gesperrte Pack sichtbar. Erst der erste Rebirth öffnet es.
13. Coin Multiplier. Der Test prüft die aktuelle Bezeichnung im Breakdown und weiterhin alle Faktoren. Ein eigener Test prüft auch die Grenze bei Level 20 für die übrigen Basiswerte.

### Messmethode

Die vier Profile spielen mit den regulären Aktionen von `runBot`, `dgSpieler` und `yySpieler`. Die 132 Startstände wurden ab neuem Spiel bis Ascension 5 erspielt und geprüft. Jeder Fortsetzungslauf beginnt mit dem zum Profil und Seed passenden Stand. Die beiden Hauptserien verwenden dieselben Startstände. Bei `dgauto=0` kauft der Bot weiter von Hand. Andere freigeschaltete Hilfen bleiben verfügbar. Keine geschenkten Werte. Der Aufstieg erfolgt über `ascend`. Die komplette Strecke endet bei Ascension 7. Die Angaben sind simulierte Spielzeit, keine Rechenzeit.

Der Vorher-Nachher-Vergleich für Dao verwendet dieselben Seeds. Ein Zeitversatz zwischen Entscheidung und Dao-Prüfung verhinderte im Profil normal zuvor den ersten Rang. Die Prüfung läuft nun nach der eigenen Spieluhr. Dao-Zeiten laufen ab Ascension 6 auch über Ascension 7 hinweg. Die Abschlussläufe liefen in isolierten Aufrufen der Spiel- und Botdateien mit Node.js 24.24.0, maximal 24 simulierte Stunden je Fortsetzung und 500 Sekunden Rechenzeit. Der neue Schalter `node=1` in `src/tempo.py` reproduzierte für aktiv, Seed 1, dieselben Zeiten, Stage-Marken, Bedingungen und Wände.

```bash
ORDNER=$(mktemp -d)
python -X utf8 src/tempo.py node=1 ms=500000 std=60 seeds=30 halt=5 dump="$ORDNER"
python -X utf8 src/tempo.py node=1 ms=500000 std=24 seeds=30 halt=7 alles=1 von="$ORDNER"
python -X utf8 src/tempo.py node=1 ms=500000 std=24 seeds=30 halt=7 alles=1 dgauto=0 von="$ORDNER"
python -X utf8 src/tempo.py node=1 ms=500000 std=60 ab=101 seeds=3 halt=5 dump="$ORDNER"
python -X utf8 src/tempo.py node=1 ms=500000 std=24 ab=101 seeds=3 halt=7 alles=1 von="$ORDNER"
python -X utf8 src/tempo.py node=1 yin=1 seeds=30
python -X utf8 src/tempo.py node=1 yin=1 ab=101 seeds=30
```

Alle nachfolgenden Zeiten sind Minuten ab Beginn der jeweils genannten Ascension oder Teilstrecke. Die Dao- und PP-Werte laufen parallel zum Dungeon. P10 und P90 verwenden den gerundeten Index auf der sortierten Reihe wie in `tempo.py`. σ ist die Standardabweichung der Grundgesamtheit. Offene Läufe zählen nur für erreichte Zwischenziele. Bei drei Kontrollläufen entsprechen P10 und P90 den Extremen.


### Wände im Dungeon

Eine Wand ist eine abgeschlossene Spanne von mehr als zehn Minuten ohne neue höchste Stage seit dem letzten Fortschritt im jeweiligen Lauf. Die Statistik endet beim Aufstieg. Ein beim Ende noch laufender Stillstand wird vom Bot nicht als abgeschlossene Wand gezählt. „Läufe“ zählt betroffene Seeds. Stage und Seed bezeichnen das längste Ereignis.

| Auto | Profil | Asc | Läufe | über 10 min | davon über 30 min | Max min | Stage | Seed |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| an | aktiv | 5 | 14 | 17 | 1 | 30,42 | 20 | 18 |
| an | aktiv | 6 | 0 | 0 | 0 | 0,00 | – | – |
| an | normal | 5 | 11 | 12 | 0 | 20,08 | 50 | 8 |
| an | normal | 6 | 0 | 0 | 0 | 0,00 | – | – |
| an | halb | 5 | 28 | 63 | 1 | 42,67 | 40 | 21 |
| an | halb | 6 | 0 | 0 | 0 | 0,00 | – | – |
| an | auto | 5 | 30 | 79 | 2 | 46,62 | 40 | 25 |
| an | auto | 6 | 0 | 0 | 0 | 0,00 | – | – |
| aus | aktiv | 5 | 14 | 17 | 1 | 30,42 | 20 | 18 |
| aus | aktiv | 6 | 0 | 0 | 0 | 0,00 | – | – |
| aus | normal | 5 | 11 | 12 | 0 | 20,08 | 50 | 8 |
| aus | normal | 6 | 0 | 0 | 0 | 0,00 | – | – |
| aus | halb | 5 | 28 | 63 | 1 | 42,67 | 40 | 21 |
| aus | halb | 6 | 0 | 0 | 0 | 0,00 | – | – |
| aus | auto | 5 | 30 | 79 | 2 | 46,62 | 40 | 25 |
| aus | auto | 6 | 0 | 0 | 0 | 0,00 | – | – |
| Kontrolle | aktiv | 5 | 1 | 1 | 0 | 12,72 | 30 | 103 |
| Kontrolle | aktiv | 6 | 0 | 0 | 0 | 0,00 | – | – |
| Kontrolle | normal | 5 | 1 | 1 | 0 | 10,78 | 30 | 103 |
| Kontrolle | normal | 6 | 0 | 0 | 0 | 0,00 | – | – |
| Kontrolle | halb | 5 | 3 | 5 | 0 | 16,52 | 30 | 103 |
| Kontrolle | halb | 6 | 0 | 0 | 0 | 0,00 | – | – |
| Kontrolle | auto | 5 | 3 | 7 | 0 | 20,67 | 81 | 102 |
| Kontrolle | auto | 6 | 0 | 0 | 0 | 0,00 | – | – |

### Mit Automation · Seeds 1–30

#### aktiv · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 133,17 | 126,42 | 115,63 | 165,57 | 99,93 | 175,82 | 18,75 | 0 |
| PP für A6 | 131,93 | 124,47 | 120,98 | 154,77 | 98,60 | 181,78 | 19,47 | 0 |
| A5 → A6 | 134,87 | 126,42 | 120,98 | 165,57 | 99,93 | 181,78 | 19,62 | 0 |
| A6 → Stage 100 | 6,31 | 7,23 | 3,12 | 7,95 | 2,40 | 9,25 | 1,86 | 0 |
| A6 → Stage 250 | 17,11 | 19,58 | 8,47 | 22,72 | 6,93 | 23,10 | 5,57 | 0 |
| A6 → Stage 500 | 46,47 | 44,85 | 31,10 | 63,35 | 23,15 | 69,07 | 13,19 | 0 |
| A6 → Stage 750 | 84,28 | 86,08 | 66,70 | 100,98 | 49,25 | 113,98 | 15,18 | 0 |
| A6 → Stage 1000 | 203,54 | 202,93 | 188,30 | 219,80 | 179,40 | 223,82 | 11,71 | 0 |
| Stage 250 → 1000 | 186,43 | 185,74 | 175,58 | 198,62 | 163,05 | 214,68 | 11,14 | 0 |
| Dao 5 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 0,00 | 0 |
| Dao 10 | 119,71 | 119,89 | 110,85 | 128,43 | 99,68 | 135,77 | 8,01 | 0 |
| Dao 15 | 237,72 | 238,39 | 222,93 | 259,27 | 175,60 | 264,10 | 19,95 | 0 |
| PP für A7 | 205,08 | 209,43 | 187,50 | 217,82 | 172,08 | 226,45 | 13,04 | 0 |
| A6 → A7 | 239,75 | 238,39 | 222,93 | 259,27 | 198,17 | 264,10 | 15,03 | 0 |
| A5 → A7 | 374,63 | 372,13 | 343,38 | 407,15 | 320,80 | 445,88 | 24,78 | 0 |

#### normal · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 128,11 | 124,80 | 101,63 | 155,57 | 95,47 | 186,45 | 23,15 | 0 |
| PP für A6 | 127,55 | 123,67 | 98,17 | 153,83 | 94,92 | 181,83 | 23,27 | 0 |
| A5 → A6 | 129,89 | 124,83 | 101,67 | 155,58 | 95,50 | 186,50 | 23,30 | 0 |
| A6 → Stage 100 | 6,56 | 7,40 | 3,58 | 7,85 | 2,10 | 8,05 | 1,68 | 0 |
| A6 → Stage 250 | 17,46 | 20,07 | 9,25 | 21,87 | 6,10 | 23,32 | 4,94 | 0 |
| A6 → Stage 500 | 47,95 | 45,75 | 33,92 | 66,10 | 30,03 | 72,23 | 12,20 | 0 |
| A6 → Stage 750 | 86,07 | 83,52 | 69,85 | 103,83 | 61,97 | 113,20 | 11,98 | 0 |
| A6 → Stage 1000 | 199,25 | 198,98 | 184,92 | 216,38 | 174,18 | 227,97 | 12,28 | 0 |
| Stage 250 → 1000 | 181,79 | 181,38 | 165,50 | 198,35 | 153,30 | 206,87 | 12,63 | 0 |
| Dao 5 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 0,00 | 0 |
| Dao 10 | 116,97 | 117,17 | 108,83 | 125,58 | 102,42 | 134,67 | 7,45 | 0 |
| Dao 15 | 236,53 | 241,25 | 218,08 | 254,33 | 177,42 | 257,92 | 17,91 | 0 |
| PP für A7 | 202,08 | 202,58 | 191,58 | 215,67 | 154,92 | 223,92 | 12,93 | 0 |
| A6 → A7 | 237,88 | 241,25 | 220,83 | 254,33 | 193,83 | 257,92 | 14,85 | 0 |
| A5 → A7 | 367,78 | 369,25 | 331,42 | 408,00 | 312,17 | 430,42 | 28,56 | 0 |

#### halb · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 182,78 | 182,31 | 157,48 | 217,23 | 132,53 | 231,62 | 23,58 | 0 |
| PP für A6 | 165,49 | 163,42 | 136,00 | 193,77 | 132,30 | 210,03 | 20,80 | 0 |
| A5 → A6 | 186,07 | 182,43 | 163,37 | 223,30 | 132,53 | 238,77 | 23,77 | 0 |
| A6 → Stage 100 | 7,77 | 7,55 | 6,92 | 9,10 | 3,15 | 14,57 | 1,93 | 0 |
| A6 → Stage 250 | 20,71 | 21,85 | 17,83 | 23,30 | 8,87 | 28,92 | 3,71 | 0 |
| A6 → Stage 500 | 63,18 | 62,88 | 52,45 | 74,15 | 42,72 | 81,85 | 9,03 | 0 |
| A6 → Stage 750 | 116,27 | 116,58 | 104,37 | 128,03 | 92,95 | 142,82 | 11,76 | 0 |
| A6 → Stage 1000 | 271,19 | 272,62 | 245,93 | 292,43 | 237,40 | 306,10 | 17,48 | 0 |
| Stage 250 → 1000 | 250,48 | 251,75 | 226,60 | 269,02 | 218,43 | 297,23 | 18,20 | 0 |
| Dao 5 | 92,55 | 90,00 | 89,40 | 101,57 | 88,37 | 102,03 | 5,02 | 0 |
| Dao 10 | 216,52 | 221,38 | 198,90 | 226,77 | 180,37 | 237,97 | 13,44 | 0 |
| Dao 15 | 340,53 | 346,65 | 300,00 | 372,93 | 256,77 | 391,83 | 28,93 | 0 |
| PP für A7 | 290,22 | 292,20 | 270,00 | 315,00 | 195,00 | 330,00 | 25,51 | 0 |
| A6 → A7 | 341,00 | 346,65 | 300,00 | 372,93 | 270,63 | 391,83 | 27,68 | 0 |
| A5 → A7 | 527,07 | 532,10 | 479,07 | 570,17 | 450,13 | 615,47 | 37,16 | 0 |

#### auto · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 228,13 | 221,03 | 195,63 | 274,98 | 183,82 | 305,07 | 30,95 | 0 |
| PP für A6 | 179,30 | 179,33 | 165,00 | 195,00 | 150,00 | 225,00 | 17,43 | 0 |
| A5 → A6 | 235,88 | 225,30 | 195,63 | 284,27 | 194,60 | 314,33 | 30,96 | 0 |
| A6 → Stage 100 | 9,73 | 7,88 | 4,35 | 15,75 | 2,38 | 16,28 | 4,65 | 0 |
| A6 → Stage 250 | 22,02 | 22,51 | 10,53 | 30,13 | 7,05 | 31,58 | 6,97 | 0 |
| A6 → Stage 500 | 71,55 | 71,02 | 53,15 | 83,70 | 48,93 | 95,98 | 12,06 | 0 |
| A6 → Stage 750 | 137,35 | 129,71 | 120,88 | 168,07 | 112,00 | 184,20 | 18,60 | 0 |
| A6 → Stage 1000 | 313,65 | 296,55 | 276,95 | 386,43 | 260,53 | 412,47 | 41,76 | 0 |
| Stage 250 → 1000 | 291,62 | 276,98 | 253,48 | 363,30 | 244,57 | 390,47 | 42,14 | 0 |
| Dao 5 | 164,93 | 165,00 | 165,00 | 165,00 | 164,07 | 165,00 | 0,22 | 0 |
| Dao 10 | 330,43 | 330,00 | 315,00 | 345,00 | 314,37 | 345,00 | 9,87 | 0 |
| Dao 15 | 484,93 | 480,00 | 465,00 | 510,00 | 449,37 | 525,00 | 21,75 | 0 |
| PP für A7 | 399,45 | 390,07 | 375,00 | 420,00 | 374,37 | 450,00 | 19,58 | 0 |
| A6 → A7 | 484,93 | 480,00 | 465,00 | 510,00 | 449,37 | 525,00 | 21,75 | 0 |
| A5 → A7 | 720,80 | 705,00 | 675,00 | 780,00 | 645,00 | 809,13 | 43,45 | 0 |

### Ohne Auto Upgrade und Auto Level · Seeds 1–30

#### aktiv · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 133,17 | 126,42 | 115,63 | 165,57 | 99,93 | 175,82 | 18,75 | 0 |
| PP für A6 | 131,93 | 124,47 | 120,98 | 154,77 | 98,60 | 181,78 | 19,47 | 0 |
| A5 → A6 | 134,87 | 126,42 | 120,98 | 165,57 | 99,93 | 181,78 | 19,62 | 0 |
| A6 → Stage 100 | 6,64 | 7,54 | 3,87 | 8,18 | 2,68 | 9,80 | 1,83 | 0 |
| A6 → Stage 250 | 17,51 | 17,97 | 10,45 | 22,47 | 7,38 | 24,37 | 4,86 | 0 |
| A6 → Stage 500 | 46,59 | 43,79 | 32,73 | 63,90 | 23,17 | 71,68 | 11,35 | 0 |
| A6 → Stage 750 | 87,00 | 87,23 | 72,15 | 103,90 | 54,12 | 109,02 | 12,95 | 0 |
| A6 → Stage 1000 | 203,99 | 203,86 | 187,70 | 221,90 | 178,67 | 241,60 | 14,60 | 0 |
| Stage 250 → 1000 | 186,48 | 182,28 | 168,10 | 200,50 | 165,58 | 231,45 | 14,29 | 0 |
| Dao 5 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 0,00 | 0 |
| Dao 10 | 115,92 | 113,47 | 106,93 | 128,93 | 102,35 | 137,02 | 9,01 | 0 |
| Dao 15 | 227,36 | 235,43 | 210,43 | 251,68 | 158,52 | 257,18 | 23,60 | 0 |
| PP für A7 | 198,67 | 202,07 | 187,47 | 213,68 | 129,15 | 226,67 | 19,95 | 0 |
| A6 → A7 | 231,32 | 235,43 | 212,85 | 251,68 | 190,15 | 257,18 | 15,38 | 0 |
| A5 → A7 | 366,19 | 365,18 | 339,62 | 395,52 | 314,02 | 434,30 | 25,57 | 0 |

#### normal · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 128,11 | 124,80 | 101,63 | 155,57 | 95,47 | 186,45 | 23,15 | 0 |
| PP für A6 | 127,55 | 123,67 | 98,17 | 153,83 | 94,92 | 181,83 | 23,27 | 0 |
| A5 → A6 | 129,89 | 124,83 | 101,67 | 155,58 | 95,50 | 186,50 | 23,30 | 0 |
| A6 → Stage 100 | 6,81 | 7,62 | 4,68 | 7,97 | 2,90 | 8,68 | 1,60 | 0 |
| A6 → Stage 250 | 18,33 | 21,67 | 10,83 | 23,23 | 7,10 | 23,60 | 5,10 | 0 |
| A6 → Stage 500 | 50,55 | 50,55 | 39,83 | 62,57 | 26,48 | 73,32 | 10,19 | 0 |
| A6 → Stage 750 | 88,68 | 88,25 | 72,73 | 104,35 | 62,18 | 115,98 | 12,53 | 0 |
| A6 → Stage 1000 | 205,60 | 203,77 | 193,92 | 225,47 | 186,23 | 236,63 | 12,56 | 0 |
| Stage 250 → 1000 | 187,27 | 183,72 | 173,58 | 212,05 | 167,72 | 225,80 | 14,10 | 0 |
| Dao 5 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 0,00 | 0 |
| Dao 10 | 117,59 | 117,71 | 106,00 | 130,67 | 99,75 | 136,25 | 9,35 | 0 |
| Dao 15 | 223,80 | 226,96 | 183,17 | 249,00 | 146,08 | 260,67 | 27,28 | 0 |
| PP für A7 | 197,77 | 198,12 | 175,33 | 218,50 | 125,08 | 231,00 | 20,15 | 0 |
| A6 → A7 | 228,81 | 226,96 | 206,25 | 249,00 | 194,25 | 260,67 | 19,04 | 0 |
| A5 → A7 | 358,70 | 360,96 | 316,33 | 404,08 | 304,42 | 426,42 | 31,11 | 0 |

#### halb · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 182,78 | 182,31 | 157,48 | 217,23 | 132,53 | 231,62 | 23,58 | 0 |
| PP für A6 | 165,49 | 163,42 | 136,00 | 193,77 | 132,30 | 210,03 | 20,80 | 0 |
| A5 → A6 | 186,07 | 182,43 | 163,37 | 223,30 | 132,53 | 238,77 | 23,77 | 0 |
| A6 → Stage 100 | 10,98 | 11,48 | 8,55 | 13,48 | 3,33 | 15,08 | 2,56 | 0 |
| A6 → Stage 250 | 29,25 | 30,17 | 25,43 | 32,15 | 18,72 | 34,07 | 3,43 | 0 |
| A6 → Stage 500 | 81,89 | 80,27 | 66,35 | 94,88 | 60,77 | 105,07 | 10,79 | 0 |
| A6 → Stage 750 | 144,52 | 143,54 | 132,22 | 155,52 | 125,93 | 165,17 | 10,14 | 0 |
| A6 → Stage 1000 | 312,07 | 310,86 | 291,22 | 329,95 | 276,18 | 366,78 | 18,32 | 0 |
| Stage 250 → 1000 | 282,82 | 279,45 | 265,02 | 306,10 | 246,12 | 335,55 | 17,86 | 0 |
| Dao 5 | 92,55 | 90,00 | 89,40 | 101,57 | 88,37 | 102,03 | 5,02 | 0 |
| Dao 10 | 211,33 | 211,13 | 197,47 | 225,00 | 180,73 | 225,80 | 11,92 | 0 |
| Dao 15 | 336,57 | 344,35 | 285,00 | 376,03 | 255,67 | 391,70 | 32,97 | 0 |
| PP für A7 | 299,01 | 301,82 | 266,57 | 329,33 | 238,90 | 345,00 | 24,63 | 0 |
| A6 → A7 | 345,42 | 345,88 | 316,40 | 376,03 | 311,67 | 391,70 | 22,19 | 0 |
| A5 → A7 | 531,50 | 525,83 | 494,97 | 572,03 | 449,87 | 600,47 | 34,01 | 0 |

#### auto · 30 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 228,13 | 221,03 | 195,63 | 274,98 | 183,82 | 305,07 | 30,95 | 0 |
| PP für A6 | 179,30 | 179,33 | 165,00 | 195,00 | 150,00 | 225,00 | 17,43 | 0 |
| A5 → A6 | 235,88 | 225,30 | 195,63 | 284,27 | 194,60 | 314,33 | 30,96 | 0 |
| A6 → Stage 100 | 14,63 | 15,20 | 10,57 | 16,27 | 7,58 | 21,75 | 2,50 | 0 |
| A6 → Stage 250 | 39,19 | 37,58 | 34,72 | 45,27 | 31,30 | 60,85 | 5,67 | 0 |
| A6 → Stage 500 | 105,92 | 105,78 | 91,58 | 131,18 | 82,60 | 155,50 | 16,20 | 0 |
| A6 → Stage 750 | 187,21 | 176,75 | 165,53 | 239,80 | 153,67 | 265,35 | 30,31 | 0 |
| A6 → Stage 1000 | 382,99 | 359,94 | 340,55 | 479,83 | 332,48 | 537,67 | 58,54 | 0 |
| Stage 250 → 1000 | 343,81 | 321,98 | 304,20 | 430,65 | 295,52 | 500,52 | 55,12 | 0 |
| Dao 5 | 164,93 | 165,00 | 165,00 | 165,00 | 164,07 | 165,00 | 0,22 | 0 |
| Dao 10 | 326,93 | 330,00 | 315,00 | 345,00 | 315,00 | 345,00 | 9,78 | 0 |
| Dao 15 | 478,98 | 480,00 | 450,00 | 510,00 | 420,60 | 525,00 | 22,78 | 0 |
| PP für A7 | 405,95 | 404,70 | 375,13 | 450,00 | 345,00 | 480,00 | 27,63 | 0 |
| A6 → A7 | 482,98 | 480,00 | 450,00 | 510,00 | 420,60 | 540,00 | 25,72 | 0 |
| A5 → A7 | 718,86 | 705,00 | 675,00 | 780,00 | 660,60 | 809,33 | 45,05 | 0 |

### Gegenprobe mit Automation · Seeds 101–103

#### aktiv · 3 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 124,41 | 107,97 | 89,32 | 175,95 | 89,32 | 175,95 | 37,23 | 0 |
| PP für A6 | 121,93 | 99,93 | 93,02 | 172,85 | 93,02 | 172,85 | 36,11 | 0 |
| A5 → A6 | 125,64 | 107,97 | 93,02 | 175,95 | 93,02 | 175,95 | 36,09 | 0 |
| A6 → Stage 100 | 7,32 | 7,52 | 5,27 | 9,17 | 5,27 | 9,17 | 1,60 | 0 |
| A6 → Stage 250 | 20,11 | 22,73 | 14,53 | 23,05 | 14,53 | 23,05 | 3,94 | 0 |
| A6 → Stage 500 | 50,55 | 54,40 | 41,45 | 55,80 | 41,45 | 55,80 | 6,46 | 0 |
| A6 → Stage 750 | 84,49 | 84,40 | 82,62 | 86,45 | 82,62 | 86,45 | 1,57 | 0 |
| A6 → Stage 1000 | 201,78 | 200,13 | 184,35 | 220,85 | 184,35 | 220,85 | 14,95 | 0 |
| Stage 250 → 1000 | 181,67 | 185,60 | 161,62 | 197,80 | 161,62 | 197,80 | 15,03 | 0 |
| Dao 5 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 44,60 | 0,00 | 0 |
| Dao 10 | 118,85 | 119,02 | 115,43 | 122,10 | 115,43 | 122,10 | 2,72 | 0 |
| Dao 15 | 198,54 | 188,10 | 163,02 | 244,52 | 163,02 | 244,52 | 34,08 | 0 |
| PP für A7 | 175,73 | 172,48 | 139,97 | 214,73 | 139,97 | 214,73 | 30,61 | 0 |
| A6 → A7 | 216,57 | 220,85 | 184,35 | 244,52 | 184,35 | 244,52 | 24,75 | 0 |
| A5 → A7 | 342,22 | 337,53 | 292,32 | 396,80 | 292,32 | 396,80 | 42,78 | 0 |

#### normal · 3 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 115,22 | 102,80 | 98,38 | 144,48 | 98,38 | 144,48 | 20,77 | 0 |
| PP für A6 | 109,39 | 94,92 | 94,67 | 138,58 | 94,67 | 138,58 | 20,64 | 0 |
| A5 → A6 | 115,25 | 102,83 | 98,42 | 144,50 | 98,42 | 144,50 | 20,76 | 0 |
| A6 → Stage 100 | 8,17 | 7,73 | 7,65 | 9,12 | 7,65 | 9,12 | 0,67 | 0 |
| A6 → Stage 250 | 17,89 | 17,73 | 16,28 | 19,67 | 16,28 | 19,67 | 1,39 | 0 |
| A6 → Stage 500 | 44,61 | 45,93 | 39,50 | 48,40 | 39,50 | 48,40 | 3,75 | 0 |
| A6 → Stage 750 | 85,93 | 84,90 | 84,42 | 88,48 | 84,42 | 88,48 | 1,81 | 0 |
| A6 → Stage 1000 | 206,46 | 209,40 | 195,00 | 214,98 | 195,00 | 214,98 | 8,42 | 0 |
| Stage 250 → 1000 | 188,57 | 193,12 | 177,27 | 195,32 | 177,27 | 195,32 | 8,04 | 0 |
| Dao 5 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 44,58 | 0,00 | 0 |
| Dao 10 | 119,81 | 117,58 | 117,58 | 124,25 | 117,58 | 124,25 | 3,14 | 0 |
| Dao 15 | 234,67 | 247,67 | 191,50 | 264,83 | 191,50 | 264,83 | 31,32 | 0 |
| PP für A7 | 202,53 | 204,08 | 184,00 | 219,50 | 184,00 | 219,50 | 14,53 | 0 |
| A6 → A7 | 240,64 | 247,67 | 209,42 | 264,83 | 209,42 | 264,83 | 23,16 | 0 |
| A5 → A7 | 355,89 | 367,67 | 307,83 | 392,17 | 307,83 | 392,17 | 35,42 | 0 |

#### halb · 3 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 177,55 | 173,92 | 160,47 | 198,27 | 160,47 | 198,27 | 15,64 | 0 |
| PP für A6 | 162,34 | 153,90 | 151,53 | 181,60 | 151,53 | 181,60 | 13,65 | 0 |
| A5 → A6 | 184,20 | 179,97 | 163,37 | 209,27 | 163,37 | 209,27 | 18,98 | 0 |
| A6 → Stage 100 | 7,40 | 7,58 | 5,55 | 9,07 | 5,55 | 9,07 | 1,44 | 0 |
| A6 → Stage 250 | 17,62 | 16,55 | 13,07 | 23,25 | 13,07 | 23,25 | 4,23 | 0 |
| A6 → Stage 500 | 54,38 | 50,37 | 44,65 | 68,12 | 44,65 | 68,12 | 9,99 | 0 |
| A6 → Stage 750 | 111,78 | 110,95 | 106,33 | 118,05 | 106,33 | 118,05 | 4,82 | 0 |
| A6 → Stage 1000 | 273,18 | 267,03 | 265,82 | 286,70 | 265,82 | 286,70 | 9,57 | 0 |
| Stage 250 → 1000 | 255,56 | 253,97 | 249,27 | 263,45 | 249,27 | 263,45 | 5,90 | 0 |
| Dao 5 | 90,00 | 90,00 | 90,00 | 90,00 | 90,00 | 90,00 | 0,00 | 0 |
| Dao 10 | 210,72 | 212,17 | 195,00 | 225,00 | 195,00 | 225,00 | 12,29 | 0 |
| Dao 15 | 335,57 | 345,00 | 300,00 | 361,70 | 300,00 | 361,70 | 26,06 | 0 |
| PP für A7 | 295,00 | 300,00 | 270,00 | 315,00 | 270,00 | 315,00 | 18,71 | 0 |
| A6 → A7 | 335,57 | 345,00 | 300,00 | 361,70 | 300,00 | 361,70 | 26,06 | 0 |
| A5 → A7 | 519,77 | 541,67 | 463,37 | 554,27 | 463,37 | 554,27 | 40,21 | 0 |

#### auto · 3 Läufe

| Abschnitt in Minuten | Mittel | Median | P10 | P90 | Min | Max | σ | offen |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A5 → Stage 250 | 236,69 | 226,67 | 212,37 | 271,03 | 212,37 | 271,03 | 24,98 | 0 |
| PP für A6 | 179,78 | 180,00 | 165,00 | 194,33 | 165,00 | 194,33 | 11,98 | 0 |
| A5 → A6 | 249,78 | 240,00 | 225,00 | 284,33 | 225,00 | 284,33 | 25,19 | 0 |
| A6 → Stage 100 | 7,95 | 5,60 | 3,02 | 15,23 | 3,02 | 15,23 | 5,26 | 0 |
| A6 → Stage 250 | 17,50 | 15,00 | 8,18 | 29,32 | 8,18 | 29,32 | 8,81 | 0 |
| A6 → Stage 500 | 65,89 | 67,13 | 51,20 | 79,35 | 51,20 | 79,35 | 11,53 | 0 |
| A6 → Stage 750 | 141,84 | 139,62 | 119,50 | 166,40 | 119,50 | 166,40 | 19,21 | 0 |
| A6 → Stage 1000 | 319,61 | 307,73 | 276,50 | 374,58 | 276,50 | 374,58 | 40,91 | 0 |
| Stage 250 → 1000 | 302,11 | 278,42 | 268,32 | 359,58 | 268,32 | 359,58 | 40,85 | 0 |
| Dao 5 | 165,00 | 165,00 | 165,00 | 165,00 | 165,00 | 165,00 | 0,00 | 0 |
| Dao 10 | 330,00 | 330,00 | 330,00 | 330,00 | 330,00 | 330,00 | 0,00 | 0 |
| Dao 15 | 485,00 | 495,00 | 465,00 | 495,00 | 465,00 | 495,00 | 14,14 | 0 |
| PP für A7 | 395,04 | 390,13 | 390,00 | 405,00 | 390,00 | 405,00 | 7,04 | 0 |
| A6 → A7 | 485,00 | 495,00 | 465,00 | 495,00 | 465,00 | 495,00 | 14,14 | 0 |
| A5 → A7 | 734,78 | 720,00 | 705,00 | 779,33 | 705,00 | 779,33 | 32,10 | 0 |

## Kurz zum früheren Runen-Umbau
- Fast jede Rune ab der zweiten eines Packs hat mehrere Boni, seltene mehr als häufige. Jeder Bonus hat einen eigenen Cap. Kein Hauptbonus ist schwächer als vorher (geprüft je Rune: gleicher Wert, mindestens so viel je Kopie, gleicher Cap).
- Ausgeglichen wird nur über Preise, Ziele und die Chancen der späten Runen in Celestial und Void. Keine Boni gekürzt, keine Wartezeiten, kein versteckter Teiler.
- Öffnen kostet in den fünf normalen Packs jetzt Währung. Dungeon, Relic, Yin und Yang kosten wie vorher.

## Regeln
- **Boni:** Faktor = 1 + (voller Bonus − 1) × Kopien / Cap, danach wie bisher Rune Power, Rune Effect und Fusion auf den Teil über ×1. Capacity hebt jeden Cap einzeln.
- **Voll** ist eine Rune erst, wenn alle Boni voll sind. Erst Kopien darüber geben Rune Dust. Der höchste Einzel-Cap ist der alte Cap.
- **All Stats** haben nur Primordial und Eternity, wie vorher, ohne Rune Power, Effect, Capacity und Fusion.
- **Kosten:** Jedes aktive Pack zahlt je Roll aus der eigenen Währung. Reicht sie nicht für alle Rolls, rollt es so viele wie möglich. Bei 0 wartet nur dieses Pack und läuft von selbst weiter. Runen aus Geodes und Erzen sind gratis. Das Dungeon-Pack hält ohne Gems an wie bisher, Relic wartet.
- **Transcendence** zählt für ihre Boni die insgesamt verdiente Menge (`transTot`), Öffnen kostet also keinen Bonus.
- **Rückkopplung:** Rune Luck, Speed, Bulk, Dust und Rune Effect sind als Nebenbonus klein (meist höchstens ×1,5, Rune Dust bei den Yin Runes bis ×5), Rune Effect steht nur auf Abyssal und Origin.
- **Alte Stände (SV 5):** Kopien, Fusionen, Tree und Challenges bleiben. Wer das alte Ziel der nächsten Ascension oder des nächsten Dao schon erreicht hatte, behält das. Condense-Punkte bleiben, der nächste geht direkt weiter.

## Runen und Boni
Jede Zeile: Bonus bei vollem Cap (Kopien bis voll). Der erste ist der Hauptbonus. Jeder wächst linear und hat seinen eigenen Cap.

### Forest Rune (5 Cash je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Moss Rune | 3 | Cash ×3 (200), Multiplier ×1,5 (200) |
| Root Rune | 10 | Multiplier ×3 (200), Cash ×2 (100) |
| Leaf Rune | 50 | Cash ×10 (80), Multiplier ×2 (40) |
| Bloom Rune | 300 | Multiplier ×10 (80), Cash ×3 (40), Rebirth ×1,5 (80) |
| Vine Rune | 2500 | Rebirth ×10 (40), Cash ×5 (10), Multiplier ×3 (20) |
| Elder Rune | 100.000 | Rune Speed ×2 (20), Cash ×10 (5), Multiplier ×5 (10), Rebirth ×3 (20) |
| Spirit Rune | 5e7 | Rune Luck ×5 (20), Cash ×25 (2), Multiplier ×10 (5), Rebirth ×5 (10), Super Rebirth ×3 (10) |
| Primordial Rune | 1e12 | All Stats ×2 (10), Cash ×50 (1), Multiplier ×25 (2), Rebirth ×10 (4), Super Rebirth ×5 (10), Prestige Points ×2 (5) |

### Abyss Rune (1 Rebirth je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Bubble | 10 | Cash ×10 (450), Rebirth ×2 (450) |
| Coral | 120 | Rebirth ×5 (200), Cash ×3 (100) |
| Pearl | 2000 | Multiplier ×10 (90), Rebirth ×3 (45), Prestige Points ×1,2 (90) |
| Shark | 80.000 | Prestige Points ×3 (40), Rebirth ×5 (20), Cash ×10 (10) |
| Anglerfish | 5e6 | Super Rebirth ×5 (20), Rebirth ×5 (10), Multiplier ×5 (5), Rune Luck ×1,2 (20) |
| Kraken | 5e9 | Rune Bulk ×3 (20), Super Rebirth ×5 (10), Rebirth ×10 (5), Prestige Points ×2 (10), Cash ×50 (2) |
| Leviathan | 1e12 | Rune Luck ×5 (8), Super Rebirth ×5 (4), Rebirth ×20 (2), Multiplier ×25 (1), Prestige Points ×2 (8) |
| Atlantis | 1e14 | Prestige Points ×5 (4), Super Rebirth ×10 (2), Rebirth ×25 (1), Cash ×100 (1), Multiplier ×10 (2), Rune Luck ×1,25 (4) |

### Volcanic Rune (1 Super Rebirth je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Ember | 50 | Cash ×3 (200), Mining Damage ×2 (200) |
| Ash | 3000 | Multiplier ×3 (100), Mining Damage ×2 (50), Mining Credits ×1,25 (100) |
| Basalt | 500.000 | Mining Credits ×2 (50), Mining Damage ×3 (25), Super Rebirth ×3 (50) |
| Magma | 1e8 | Super Rebirth ×3 (40), Multiplier ×5 (10), Mining Damage ×3 (10), Evolution ×2 (20) |
| Salamander | 3e10 | Evolution ×2 (20), Cash ×25 (4), Super Rebirth ×5 (5), Mining Credits ×1,5 (10), Rune Speed ×1,1 (20) |
| Geyser | 1e13 | Rune Speed ×1,5 (10), Super Rebirth ×5 (2), Evolution ×3 (5), Mining Damage ×5 (5), Mining Credits ×1,5 (10) |
| Phoenix | 1e15 | Prestige Points ×3 (8), Cash ×100 (1), Super Rebirth ×10 (2), Evolution ×5 (4), Mining Damage ×3 (4), Mining Credits ×1,5 (8) |
| Caldera | 1e18 | Rune Luck ×3 (4), Super Rebirth ×20 (1), Evolution ×5 (2), Mining Damage ×5 (2), Mining Credits ×2 (4), Auto Drill ×2 (4), Rune Speed ×1,2 (4) |

### Celestial Rune (0,1 Evolution je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Stardust | 10.000 | Cash ×5 (200), Transcendence ×1,25 (200) |
| Comet | 3e6 | Rebirth ×3 (100), Cash ×10 (25), Transcendence ×1,5 (100) |
| Nebula | 1e9 | Rune Dust ×2 (50), Multiplier ×10 (10), Super Rebirth ×5 (25), Transcendence ×2 (50) |
| Eclipse | 1e13 (vorher 1e12) | Transcendence ×2 (20), Cash ×50 (5), Evolution ×3 (10), Prestige Points ×2 (20), Rune Luck ×1,1 (20) |
| Pulsar | 1e16 (vorher 3e14) | Rune Speed ×1,5 (10), Rebirth ×25 (2), Prestige Points ×2 (5), Transcendence ×2 (10), Rune Dust ×1,25 (10) |
| Quasar | 1e19 (vorher 1e17) | Rune Bulk ×2 (10), Super Rebirth ×20 (2), Evolution ×5 (3), Transcendence ×3 (10), Rune Luck ×1,2 (5), Dust seltener Runen ×1,25 (10) |
| Zodiac | 1e21 (vorher 1e19) | Prestige Points ×3 (8), Cash ×500 (1), Evolution ×5 (2), Transcendence ×3 (4), Rune Dust ×1,5 (8), Rune Luck ×1,2 (8) |
| Supernova | 1e23 (vorher 1e21) | Rune Luck ×3 (4), Rebirth ×100 (1), Super Rebirth ×50 (1), Prestige Points ×5 (4), Transcendence ×5 (4), Rune Bulk ×1,2 (2), Rune Speed ×1,2 (4) |

### Void Rune (100 Transcendence je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Shade | 1e10 (vorher 1e9) | Cash ×5 (200), Singularity ×1,1 (200) |
| Rift | 1e13 (vorher 1e12) | Multiplier ×3 (100), Cash ×20 (50), Singularity ×1,25 (100) |
| Echo | 1e16 (vorher 1e14) | Mining Credits ×3 (50), Mining Damage ×5 (25), Evolution ×3 (25), Rune Dust ×1,25 (50) |
| Eventide | 1e18 (vorher 1e16) | Rune Dust ×2 (20), Multiplier ×25 (5), Super Rebirth ×10 (5), Singularity ×1,5 (20), Dust seltener Runen ×1,25 (20) |
| Null | 1e21 (vorher 1e18) | Evolution ×2 (10), Rebirth ×50 (2), Transcendence ×2 (10), Singularity ×1,5 (10), Rune Dust ×1,25 (5) |
| Oblivion | 1e23 (vorher 1e20) | Rune Bulk ×2 (10), Cash ×500 (1), Evolution ×5 (2), Singularity ×1,5 (5), Dust seltener Runen ×1,5 (10), Rune Speed ×1,2 (10) |
| Entropy | 1e25 (vorher 1e22) | Singularity ×2 (4), Multiplier ×100 (1), Evolution ×10 (1), Transcendence ×5 (2), Prestige Points ×3 (4), Rune Dust ×1,5 (4), Rune Luck ×1,25 (4) |
| Eternity | 1e28 (vorher 1e24) | All Stats ×2 (4), Cash ×1000 (1), Multiplier ×250 (1), Super Rebirth ×50 (1), Evolution ×20 (2), Prestige Points ×5 (4), Singularity ×2 (4) |

**Glitched** (geheim, 1 / 400.000, Luck wirkt nicht, kostet nichts extra): Rune Luck ×2 (4), Cash ×20 (1), Multiplier ×5 (2), Mining Credits ×1,5 (4), Rune Speed ×1,1 (2), Rune Bulk ×1,1 (4)

### Dungeon Rune (1 Gem je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Soldier | 1 | Damage ×2 (100) |
| Guardian | 4 | Health ×2 (100), Defense ×1,25 (50) |
| Steel | 8 | Defense ×2 (100), Health ×1,25 (50) |
| Swift | 20 | Attack Speed ×1,2 (100), Damage ×1,25 (50) |
| Hunter | 50 | Dungeon Coins ×2 (50), Gear Drop Rate ×1,2 (40), Damage ×1,25 (25) |
| Assassin | 120 | Crit Chance +10 % (50), Crit Damage +50 % (50), Damage ×1,25 (25) |
| Berserker | 300 | Crit Damage +100 % (50), Damage ×1,5 (50), Health ×1,25 (25) |
| Treasure | 800 | Chest Drop Rate ×1,5 (25), Dungeon Coins ×2 (25), Gems ×1,5 (25), Gear Drop Rate ×1,2 (10) |
| Monarch | 3000 | Damage ×2 (20), Health ×2 (20), Defense ×2 (20), Dungeon Coins ×2 (10) |
| Immortal | 10.000 | Defense ×2 (10), Health ×2 (10), Damage ×1,5 (5), Gear Drop Rate ×1,25 (5) |
| Executioner | 40.000 | Damage ×2 (10), Crit Damage +100 % (10), Crit Chance +10 % (10), Attack Speed ×1,1 (5), Dungeon Coins ×2 (5) |
| Overlord | 200.000 | Damage ×3 (10), Health ×3 (10), Dungeon Coins ×3 (10), Defense ×3 (10), Gems ×1,5 (5), Chest Drop Rate ×1,5 (5) |

### Relic Rune (1000 Gems je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Fragment | 2 | Damage ×2 (20.000) |
| Ancient | 10 | Health ×2 (20.000), Defense ×2 (10.000) |
| Sacred | 100 | Dungeon Coins ×3 (20.000), Health ×2 (10.000) |
| Relic | 1000 | Gems ×2 (5000), Dungeon Coins ×3 (5000), Defense ×2 (2500) |
| Ethereal | 10.000 | Enchant Stones ×1,5 (2000), Damage ×2 (1000), Gems ×1,25 (1000) |
| Phantom | 100.000 | Gear Drop Rate ×2 (500), Chest Drop Rate ×1,5 (250), Damage ×2 (250), Dungeon Coins ×3 (500) |
| Celestial | 1e6 | Rune Dust ×3 (100), Prestige Points ×5 (100), Health ×3 (50), Defense ×3 (50) |
| Seraph | 1e7 | Rune Luck ×2 (50), Mining Credits ×5 (50), Damage ×3 (25), Health ×3 (25), Enchant Stones ×1,25 (25) |
| Eternal | 1e8 | Singularity ×3 (20), Transcendence ×3 (20), Dungeon Coins ×5 (20), Damage ×3 (10), Gems ×1,5 (20) |
| Forgotten | 1e9 | Enchantment Luck ×2 (10), Enchant Stones ×1,5 (10), Defense ×5 (10), Health ×5 (10), Prestige Points ×5 (10) |
| Origin | 1e11 | Rune Effect ×1,25 (5), Damage ×5 (5), Health ×5 (5), Dungeon Coins ×5 (5), Gems ×1,5 (5), Transcendence ×5 (5) |

### Yin Rune (4e11 Yin je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Shadow | 2 | Yin ×2 (500) |
| Mist | 10 | Rune Dust ×1,5 (300), Yin ×1,5 (150) |
| Eclipse | 50 | Rune Luck ×1,4 (150), Prestige Points ×2 (100), Yin ×1,5 (75) |
| Silence | 250 | Prestige Points ×3 (60), Rune Dust ×1,5 (40), Yin ×2 (30) |
| Phantom | 1000 | Transcendence ×2 (30), Prestige Points ×3 (20), Singularity ×1,5 (20), Yin ×2 (15) |
| Lunar | 10.000 | Singularity ×2 (10), Transcendence ×2 (10), Rune Dust ×2 (5), Rune Luck ×1,25 (5), Yin ×2 (5) |
| Abyssal | 100.000 | Rune Effect ×1,15 (4), Prestige Points ×5 (4), Transcendence ×3 (4), Singularity ×2 (2), Yin ×3 (2) |
| Eternal Night | 1e6 | Yang ×2 (2), Yin ×3 (2), Rune Dust ×3 (2), Singularity ×3 (2), Prestige Points ×5 (1), Rune Luck ×1,5 (1) |
| Primordial Yin | 1e7 | Yin und Yang ×3 (1), Yin ×3 (1), Prestige Points ×10 (1), Transcendence ×5 (1), Singularity ×3 (1), Rune Dust ×5 (1), Rune Bulk ×1,25 (1) |

### Yang Rune (4e11 Yang je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Light | 2 | Yang ×2 (500) |
| Spark | 10 | Cash ×10 (300), Yang ×1,5 (150) |
| Radiance | 50 | Multiplier ×10 (150), Cash ×50 (100), Yang ×1,5 (75) |
| Solar | 250 | Rebirth ×10 (60), Multiplier ×10 (40), Yang ×2 (30) |
| Flame | 1000 | Super Rebirth ×10 (30), Rebirth ×10 (20), Mining Damage ×2 (20), Yang ×2 (15) |
| Dawn | 10.000 | Evolution ×5 (10), Super Rebirth ×10 (10), Mining Damage ×3 (5), Mining Credits ×2 (5), Yang ×2 (5) |
| Celestial Sun | 100.000 | Mining Damage ×5 (4), Mining Credits ×5 (4), Cash ×1000 (4), Evolution ×5 (2), Yang ×3 (2) |
| Eternal Day | 1e6 | Yin ×2 (2), Yang ×3 (2), Multiplier ×100 (2), Super Rebirth ×25 (2), Evolution ×10 (1), Mining Damage ×5 (1) |
| Primordial Yang | 1e7 | Yin und Yang ×3 (1), Yang ×3 (1), Cash ×1e6 (1), Multiplier ×1000 (1), Rebirth ×100 (1), Super Rebirth ×50 (1), Evolution ×10 (1) |

## Geänderte Preise und Ziele
| | vorher | jetzt |
|---|---|---|
| Ascension 1, Prestige Points | 200.000 | 6e7 |
| Ascension 2, Prestige Points | 5e11 | 2e29 |
| Ascension 3, Prestige Points | 1e16 | 2e37 |
| Ascension 4, Prestige Points | 1e20 | 4e50 |
| Ascension 5, Prestige Points | 5e20 | 2,5e51 |
| Ascension 6, Prestige Points | 1e32 | 6e61 |
| Ascension 7, Prestige Points | – | 4e87 |
| Prestige Tree: Abyss Rune | 200 | 500 |
| Prestige Tree: More Prestige | 600 | 80.000 |
| Prestige Tree: Double Bulk | 2000 | 100.000 |
| Prestige Tree: Auto Super | 5000 | 200.000 |
| Prestige Tree: Stat Boost | 4000, Wachstum ×2,6 | 3e6, Wachstum ×6 |
| Prestige Tree: Super Lucky | 20.000 | 5e6 |
| Prestige Tree: Dual Runes | 100.000 | 2e8 |
| Prestige Tree: Rune Speed | 3000, Wachstum ×5 | 250.000, Wachstum ×60 |
| Prestige Tree: Mine Power | 500, Wachstum ×6 | 40.000, Wachstum ×200 |
| Prestige Tree: Volcanic Heat | 5e6 | 2e13 |
| Prestige Tree: Evolved Cash | 2e8 | 5e24 |
| Prestige Tree: Evolution Boost | 3e7, Wachstum ×4 | 1e15, Wachstum ×150 |
| Prestige Tree: Rich Veins | 1e6 | 5e12 |
| Prestige Tree: Auto Evolution | 1e10 | 5e25 |
| Prestige Tree: Auto Dust | 2e11 | 5e27 |
| Prestige Tree: Triple Runes | 5e12 | 5e33 |
| Prestige Tree: Passive Prestige | 3e19 | 1e50 |
| Prestige Tree: Auto Mine | 5e6 | 5e13 |
| Prestige Tree: Auto Tree | 1e14 | 1e34 |
| Challenge Handarbeit, Cash | 1e22 / 1e29 / 1e35 | 1e25 / 1e50 / 1e75 |
| Challenge Rune Silence, Cash | 1e19 / 1e23 / 1e26 | 1e17 / 1e20 / 1e24 |
| Challenge Inflation, Cash | 1e16 / 1e22 / 1e28 | 1e18 / 1e35 / 1e60 |
| Challenge Cave-in, Cash | 1e21 / 1e27 / 1e33 | 1e25 / 1e50 / 1e75 |
| Challenge Bare Roots, Cash | 1e29 / 1e32 / 1e35 | 1e75 / 1e85 / 1e95 |
| Condense ab Rune Dust | 3e22 | 1e27 |
| Dao 6, je Yin und Yang | 3,4e14 | 3,5e14 |
| Dao 7, je Yin und Yang | 2e15 | 3e15 |
| Dao 8, je Yin und Yang | 1,4e16 | 1e17 |
| Dao 9, je Yin und Yang | 1,3e19 | 2,5e20 |
| Dao 10, je Yin und Yang | 6,2e19 | 2,5e21 |
| Dao 11, je Yin und Yang | 3,6e20 | 2,8e22 |
| Dao 12, je Yin und Yang | 3,9e23 | 4,5e25 |
| Dao 13, je Yin und Yang | 2,1e24 | 7e26 |
| Dao 14, je Yin und Yang | 8,7e24 | 2,5e27 |
| Dao 15, je Yin und Yang | 3,8e25 | 1,15e28 |
| Dao 16, je Yin und Yang | 3e28 | 3e31 |
| Dao 17, je Yin und Yang | 1e29 | 1e32 |
| Dao 18, je Yin und Yang | 4,8e29 | 3e32 |
| Dao 19, je Yin und Yang | 2,6e30 | 1,1e33 |
| Dao 20, je Yin und Yang | 1,6e31 | 4e33 |

## Frühere Messungen zum Runen-Umbau vor der Anpassung von Ascension 5–7
Gesamtzeit in Stunden, vorher und nachher je 30 Läufe mit denselben Seeds 1 bis 30. Die Gegenprobe sind 30 weitere Läufe der neuen Fassung mit den Seeds 101 bis 130, auf die nicht abgestimmt wurde.

| Spielweise | Ascension | vorher | nachher | Abweichung | Gegenprobe | Median | P10 bis P90 | schnellster bis langsamster | Streuung |
|---|---|---|---|---|---|---|---|---|---|
| aktiv | 1 | 0,62 | 0,68 | +9 % | 0,70 | 0,66 | 0,60 bis 0,75 | 0,57 bis 0,75 | 0,06 |
| aktiv | 2 | 1,56 | 1,58 | +1 % | 1,60 | 1,61 | 1,38 bis 1,77 | 1,30 bis 1,88 | 0,17 |
| aktiv | 3 | 2,49 | 2,45 | −2 % | 2,41 | 2,47 | 2,12 bis 2,62 | 2,08 bis 2,75 | 0,19 |
| aktiv | 4 | 3,06 | 3,10 | +1 % | 3,08 | 3,14 | 2,82 bis 3,24 | 2,73 bis 3,72 | 0,21 |
| aktiv | 5 | 3,12 | 3,14 | +0 % | 3,12 | 3,16 | 2,82 bis 3,28 | 2,78 bis 3,75 | 0,21 |
| normal | 1 | 1,01 | 1,07 | +6 % | 1,04 | 1,08 | 1,02 bis 1,09 | 0,98 bis 1,09 | 0,03 |
| normal | 2 | 2,01 | 2,09 | +4 % | 2,03 | 2,11 | 1,90 bis 2,26 | 1,89 bis 2,28 | 0,13 |
| normal | 3 | 3,03 | 2,97 | −2 % | 2,95 | 3,04 | 2,61 bis 3,27 | 2,59 bis 3,33 | 0,26 |
| normal | 4 | 3,83 | 3,63 | −5 % | 3,56 | 3,70 | 3,30 bis 3,84 | 3,21 bis 3,86 | 0,21 |
| normal | 5 | 3,88 | 3,67 | −5 % | 3,60 | 3,73 | 3,35 bis 3,87 | 3,25 bis 3,88 | 0,21 |
| halb-AFK | 1 | 1,66 | 1,84 | +11 % | 1,83 | 1,81 | 1,80 bis 2,00 | 1,75 bis 2,00 | 0,08 |
| halb-AFK | 2 | 3,26 | 3,46 | +6 % | 3,47 | 3,50 | 3,25 bis 3,50 | 3,25 bis 3,52 | 0,10 |
| halb-AFK | 3 | 4,81 | 4,87 | +1 % | 4,91 | 5,00 | 4,55 bis 5,00 | 4,50 bis 5,25 | 0,20 |
| halb-AFK | 4 | 5,96 | 5,94 | −0 % | 5,95 | 6,00 | 5,75 bis 6,00 | 5,75 bis 6,25 | 0,13 |
| halb-AFK | 5 | 6,12 | 5,97 | −2 % | 5,99 | 6,02 | 5,78 bis 6,03 | 5,77 bis 6,27 | 0,12 |
| spät stark automatisiert | 1 | 0,89 | 0,90 | +1 % | 0,90 | 0,91 | 0,89 bis 0,92 | 0,83 bis 0,92 | 0,02 |
| spät stark automatisiert | 2 | 1,90 | 1,88 | −1 % | 1,86 | 1,90 | 1,72 bis 1,97 | 1,72 bis 2,05 | 0,10 |
| spät stark automatisiert | 3 | 2,79 | 2,77 | −1 % | 2,72 | 2,75 | 2,44 bis 3,08 | 2,42 bis 3,14 | 0,24 |
| spät stark automatisiert | 4 | 4,39 | 4,42 | +1 % | 4,44 | 4,25 | 4,00 bis 4,75 | 4,00 bis 5,00 | 0,31 |
| spät stark automatisiert | 5 | 4,54 | 4,63 | +2 % | 4,60 | 4,63 | 4,25 bis 5,00 | 4,25 bis 5,25 | 0,30 |

Nicht fertig geworden: 0 von 240 Läufen. Längste Pause ohne größeren Fortschritt nachher: aktiv 25 min, normal 20 min, halb-AFK 30 min, spät stark automatisiert 30 min (halb-AFK schaut nur alle 15 min herein).

Anteil der Rollzeit, in der ein Pack auf seine Währung wartet:

| Spielweise | Forest Rune | Abyss Rune | Volcanic Rune | Celestial Rune | Void Rune |
|---|---|---|---|---|---|
| aktiv | 0 % | 0 % | 0 % | 0 % | 0 % |
| normal | 0 % | 0 % | 3 % | 0 % | 0 % |
| halb-AFK | 0 % | 7 % | 21 % | 0 % | 0 % |
| spät stark automatisiert | 0 % | 13 % | 7 % | 12 % | 0 % |

### Dungeon (Stunden ab Ascension 5)
| Stage | vorher | nachher | P10 bis P90 nachher | schnellster bis langsamster | Läufe |
|---|---|---|---|---|---|
| 50 | 1,1 | 0,9 | 0,7 bis 1,2 | 0,6 bis 1,3 | 30 / 30 |
| 100 | 2,1 | 1,7 | 1,3 bis 2,1 | 1,1 bis 2,4 | 30 / 30 |
| 250 | 3,8 | 2,6 | 2,2 bis 3,1 | 2,1 bis 3,8 | 30 / 30 |
| 500 | 6,3 | 3,8 | 3,3 bis 4,3 | 3,1 bis 5,1 | 30 / 30 |
| 1000 | 9,0 | 5,3 | 4,8 bis 6,0 | 4,7 bis 6,7 | 30 / 30 |

Wände über 1 h nachher: 0 von 30 Läufen, vorher 0 von 30. Läufe, die Stage 1.000 nicht erreichten: vorher 0, nachher 0.

### Yin & Yang (Minuten ab Ascension 6, je 30 Läufe)
| Dao | Vorgabe | vorher, aktiv | nachher, aktiv | Gegenprobe, Seeds 201 bis 230 | nachher, Blick alle 60 s |
|---|---|---|---|---|---|
| 1 | 4 | 4 | 4 | 4 | 8 |
| 3 | 20 | 16 | 16 | 16 | 34 |
| 5 | 49 | 45 | 45 | 45 | 73 |
| 10 | 114 | 115 | 113 | 115 | 178 |
| 15 | 220 | 224 | 230 | 224 | 330 |
| 20 | 420 | 428 | 458 | 404 | 574 |

## Zufall und Engpässe
- Die Streuung bis Ascension 5 ist klein, weil keine einzelne Rune nötig ist. Kein neuer Pity: Die Messung zeigt keinen Bedarf.
- Größter Glücksfaktor bleibt der Dungeon (Funde aus Chests). Die Garantien für Multi-Hit und Multi-Kill sind unverändert.
- Engpass im Hauptspiel sind die Prestige Points für das nächste Ziel. Kurz davor wachsen sie schnell, weil dann mehrere Käufe im Tree und seltene Runen zusammenkommen.

## Historische Abweichungen beim Runen-Umbau
- Der spätere Umbau auf Stage 250 mit Neustart und Ascension 7 bei Stage 1.000 ist im aktuellen Zweig enthalten.
- Der Dungeon-Vergleich in diesem Abschnitt wurde noch mit der früheren HP-Kurve durchgeführt.
- Der im Auftrag erwähnte Screenshot lag nicht bei.

## Frühere Leistung und Tests
- Gleich schnell wie vorher: Runes-Menü 28,6 statt 27,8 ms Skript je Sekunde, keine Bilder über 33 ms, 12 Stunden offline in 3,2 statt 3,7 s (Edge auf einem PC, `test/perf.py`).
- 269 Tests je in Firefox und Edge, dazu Neuladen und der Rundgang in vier Größen ohne Fehler. Nicht auf einem echten Handy geprüft.
- Einige alte Tests sind angepasst, weil sie das alte Format prüften: ein Bonus je Relic Rune, kostenloses Rollen, feste Condense-Schwelle, Zufall ohne feste Zahlen. Geprüft wird weiterhin dasselbe.

## Grenzen
- Alle Zeiten stammen von Bots, kein Mensch hat die Fassung durchgespielt. Menschen brauchen länger.
- Halb-AFK braucht bis Ascension 1 rund 11 % länger als vorher, alle anderen Gesamtzeiten bis Ascension 5 liegen unter 10 %.
- Phasen von wenigen Minuten (Ascension 4 bis 5) schwanken einzeln stärker als 10 %, die Gesamtzeiten nicht.
- Den Verlauf nach dem ersten Rebirth mit den neuen Gegnerwerten separat messen.
- Zahlen bleiben normale Gleitkommazahlen bis 1e300 (`ZMAX`). Im Bot wird Cash bis Ascension 5 rund 1e135 und kurz nach Ascension 6 rund 1e150. Eine Bibliothek für größere Zahlen ist noch nicht nötig.

## Werte von Hand ändern
| Was | Wo |
|---|---|
| Runen, Chancen, Boni, Caps, Öffnungskosten | `POOLS`, `SECRET` in `src/logic.js` |
| Dungeon und Relic Runes | `DRUNE`, `DRELIK`, `DPACK` in `src/dungeon.js` |
| Yin und Yang Runes, Dao-Ziele | `YIN.runen`, `YIN.ziel` in `src/logic.js` |
| Prestige Tree, Ascension, Challenges | `TREE`, `ASC`, `CHAL` in `src/logic.js` |
| Condense | `COND` in `src/ausbau.js` |

Ein Bonus im Hauptspiel ist `[Wert, voller Faktor, Kopien bis voll]`, im Dungeon `[Wert, Bonus je Kopie, Kopien bis voll]`. Danach immer messen.

## Ab Ascension 7
Neue Runen, Dao Tree, Rebirths und Eternity: siehe `LATE-GAME-BALANCING.md`. Die Zeiten zu Ascension 7 und Dao 15 bis 20 in dieser Datei sind älter.

## Empfehlung
1. Selbst bis Ascension 2 spielen und das Gefühl der neuen Preise prüfen.
2. Alte Spielstände insbesondere an hohen Boss-Stages manuell gegenprüfen.

## Messungen wiederholen
```
python -X utf8 src/tempo.py seeds=30 ab=1       Hauptspiel, vier Spielweisen, Seeds 1 bis 30
python -X utf8 src/tempo.py seeds=30 ab=101     Gegenprobe
python -X utf8 src/sim.py dungeon=1 std=250 ms=30000 auto=1 bis=1000 arten=klug,klug,klug
```
- Für „vorher“ lief dieselbe Messung auf `src/` aus Commit a0d73be (`dir=Ordner`).
- Spielweisen in `PROFILE` (`src/bot.js`): aktiv, normal, halb (schaut alle 15 min), auto.
- Yin & Yang: `runYin({seed, schau, std})` in `src/yybot.js`, Seeds 1 bis 30, Blick alle 5 oder 60 s. Der Dungeon-Bot hat keine festen Seeds, dort sind es 30 unabhängige Läufe je Fassung.
