# Arbeitsauftrag für Claude – Mine, Performance und Codepflege

Führe die Änderungen selbst durch und teste sie. Erst die Mine reparieren, danach die übrigen Ansichten anhand von Messungen optimieren. Die folgenden Messungen beziehen sich auf 9e7421e. Prüfe vorab den aktuellen Stand. Bei bereits behobenen Punkten nur verifizieren.

## Projektgrenzen

- Lies AGENTS.md, CLAUDE.md und KONTEXT.md. Prüfe lokale Änderungen, synchronisiere main ohne fremde Arbeit zu überschreiben. Bearbeite die Quellen in src/ und die Tests. Baue neu.html aus den Quellen. index.html ist die laufende Version und bleibt bytegleich.
- Einzelne offline spielbare HTML, bestehende Optik, mobile Bedienung, Speicher-Schlüssel, Import/Export, alte Saves, F8 und isolierte Teststände erhalten. Keine neuen Abhängigkeiten im Spiel.
- Keine Balanceänderungen. Kosten, Erträge, Wahrscheinlichkeiten, Auto Drill, Respawn, Multi Mine, Offline-Fortschritt und Dungeon-Timing beibehalten. Schnellere Reaktion auf echte Eingaben ist gewollt. Quantifiziere den Effekt aufs manuelle Mining separat. Keine automatischen Ausgleichsänderungen.

## Ausgangsmessungen

Lokales Headless-Chromium, 1600 × 900, GPU aus, künstliche Teststände, keine echten Spielstände. Kurztests, keine allgemeine FPS-Garantie.

- Vier Sekunden gezielte Klicks im Minenraster bei Tiefe 10. Bei 170 ms Abstand 23 von 23 manuellen Schlägen, bei 100 ms 20 von 40, bei 40 ms 25 von 100. Gemessen wurden Aufrufe von swing, nicht automatisch abgebaute Erze. Bei 100 ms blieb die Bildrate nahe 60 FPS.
- Gedrückt über 28 Felder bewegt, etwa 48 ms Pause je Ziel plus Browserlaufzeit. Nur 10 Schlagversuche, Felder 0, 3, 6 … 27.
- Tiefe 175 mit hohen Forge-Upgrades. Einzelne render-Aufrufe bis 48,8 ms und Bildabstände bis 66,7 ms bei schnellem Klicken. Spitzen erneut messen, ihre Ursache ist noch offen.
- Zusätzliches Profil je 2,4 s, Ascension 4, Tiefe 175 mit maximalen Forge-Upgrades. Summierte JS-Zeiten in ms, gerundet, verschachtelte Werte nicht addieren.

| Ansicht | render-Aufrufe | render gesamt | davon put für #inhalt | live gesamt | step gesamt |
|---|---:|---:|---:|---:|---:|
| Mine, gedrückt | 32 | 150 | 79 | 109 | 23 |
| Runen | 20 | 54 | 25 | 82 | 18 |
| Prestige | 20 | 67 | 17 | 109 | 13 |
| Buttons | 21 | 75 | 29 | 137 | 15 |

## 1. Mine – höchste Priorität

In src/ui.js bei tileAt, swing, tick und den Pointer-Handlern (ca. 599–626) sperrt holdT neue Klicks 140 ms lang über alle Felder hinweg. pointermove merkt sich nur das letzte Feld. Der nächste Schlag kommt nach mindestens 195 ms. Das erklärt das Überspringen selbst bei stabiler Bildrate.

- Unterscheide bewusstes Tippen, Wechsel auf ein anderes Feld beim Ziehen und automatisches Wiederholen auf demselben Feld. Ein gültiger neuer Klick und der erste Eintritt in ein anderes belegtes Feld beim Ziehen sollen unmittelbar reagieren. Kein globaler Cooldown für verschiedene Felder. Bei gehaltenem Zeiger auf demselben Feld den bestehenden Wiederholtakt beibehalten. Beim Wechsel keine sofortige doppelte Wiederholung.
- Pro Eingabe höchstens ein manueller Angriff, keine doppelten Touch-/Mausereignisse, keine mehrfachen Hits durch Zappeln innerhalb desselben Felds. Leere Slots nicht belohnen. Geoden und Kristalle mit ihren eigenen HP-Regeln erhalten. Halten über Respawn muss weitergehen.
- Aktive Pointer-ID verwalten. Beim Verlassen des Rasters nicht unsichtbar auf dem letzten Feld weiterhauen. Bei Rückkehr, pointerup, pointercancel, lostpointercapture, Fokusverlust, Dialog, Ansichtswechsel und Teststandwechsel sauber behandeln. Touch-Scrollen außerhalb der Spielfläche erhalten. Bei schnellen Pfaden echte Pointer-Samples berücksichtigen. Keine nie berührten Felder erfinden.
- Direktes render() in swing() vermeiden. Derzeit konkurrieren Schläge, weitere Aktionen, das 120-ms-Intervall und requestAnimationFrame. Eingaben sofort logisch verarbeiten, sichtbare Änderungen gesammelt pro Bild ausgeben. Kein Verlust von Klicks oder Loot durch Render-Bündelung.
- vGrube, ring, put und morph prüfen. Nur geänderte Felder, HP, Countdown, Tiefe, Fortschritt, Guthaben und geänderte Tabellenwerte aktualisieren. Statische SVGs und Tabellenstruktur behalten. Chancen bei Änderungen an Tiefe, Luck, Wetter, Upgrades und Freischaltungen korrekt aktualisieren. Bei Kettenabbau und Auto Drill alle betroffenen Slots berücksichtigen.

## 2. Gesamtes Spiel profilieren und gezielt optimieren

- src/ui.js: live() sucht bei jedem Bild alle data-num und data-bar, zusätzlich ruft render() live(0) auf. Doppelte Durchläufe vermeiden. Aktive DOM-Referenzen nach Strukturänderungen erneuern, unveränderte Texte und Styles nicht schreiben. Keine veralteten Balken bei Tabwechsel, Import oder Reset. Layout-Lesen und Schreiben trennen. Auch Navigation, Ziele, letzte Drops, Tooltips und Prestige-Baum messen.
- src/logic.js: advance() berechnet compute(s) für die Schrittweite und step() direkt erneut. Im Minenprofil 424 compute-Aufrufe bei 139 Schritten. Für kleine Zeitschritte bis 0,5 s ist die Schrittzahl ohnehin eins. Prüfe diesen einfachen schnellen Pfad zuerst. Keine pauschalen Caches über Spielzustandswechsel. Offline-Schritte und Reihenfolge der Käufe und Zufallsziehungen erhalten.
- src/dungeon.js und src/dungeon-ui.js: volles Inventar, Sortierung, Equip Best, viele Loot-Rolls, Arena und Dungeon im Hintergrund testen. Bestehende merke- und dgW-Caches berücksichtigen. runLog nutzt shift und mehrere reduce-Durchläufe. Prüfe besonders Offline-Nachholen und F8-Vorspulen, damit keine großen Rückstände entstehen. Nur bei messbarem Gewinn umbauen.
- src/dev.js, src/rahmen.html und Speicherung: F8 geschlossen/offen, Animationen, SVG-Filter, große Spielstände und Autosave getrennt messen. Prüfe auf Speicherwachstum, alte DOM-Referenzen, doppelte Listener und Timer. Keine Offline-Assets auslagern, keine Sicherungen auslassen.
- Diese Punkte sind Prüfhypothesen. Ein einzelner langsamer Frame beweist keine bestimmte Ursache. Nutze Browser-Profile für JS, Layout, Paint und lange Tasks.

## 3. Code organisieren

Trenne Eingaben, Spiellogik und Darstellung klar. Halte die Dateien nachvollziehbar benannt, führe doppelte Logik zusammen und entferne nur nachweislich ungenutzten Code. Dokumentiere Zuständigkeiten und Aktualisierungsregeln knapp. Bestehenden Builder und Testzugang erhalten, auch wenn Module aufgeteilt werden. Kein Framework-Wechsel und keine großflächige Neuformatierung. Trenne funktionale Fixes und reines Aufräumen in nachvollziehbare Commits.

## 4. Abnahme

1. Reproduzierbaren Eingabe- und Performance-Test in test/ ergänzen. Gleiche Teststände, Browser, Fenstergröße, Aufwärmzeit und Eingabefolge vor und nach den Änderungen. Mindestens drei Wiederholungen je intensivem Szenario, auch über mehrere Autosaves. Messcode nur in Tests oder F8.
2. Auto Drill und Multi Mine für isolierte Eingabetests deaktivieren. 28 belegte Standardfelder jeweils einmal treffen, mit Klicks alle 100 ms und mit gedrücktem Ziehen über alle Feldmitten. Prüfe tatsächlich abgebaute Felder und Belohnungen. Dann Sondererze, schnelle Respawns, Ketten, leere Slots, Abbruch und Touch testen. Keine doppelten Auszahlungen. Separater Stresstest mit aktivierten Automationen.
3. Framezeiten p50/p95/p99, Frames über 33 und 50 ms, Eingabe bis sichtbarer Reaktion, Zahl der vollständigen Render-Aufrufe, Trefferquote und Ressourcen pro Minute vor und nachher berichten. Ziel: keine systematisch übersprungenen gültigen Eingaben und weniger Spitzen. Keine Tricks durch langsamere Simulation oder seltenere Eingabeverarbeitung.
4. Alle Tabs, insbesondere Rune Rolls, Prestige-Zoom, volles Inventar, Arena, Offline-Fortschritt, F8, alten Save laden, speichern und neu laden testen. Bestehende Tests mit python -X utf8 src/build.py und danach python -X utf8 test/run.py ausführen. Für visuelle Vergleiche python -X utf8 test/run.py bilder. Falls Browser fehlen, verfügbare Alternativen nutzen und Lücken benennen.
5. KONTEXT.md aktualisieren. Vor dem Push Remote-Stand und Diff prüfen, index.html unverändert lassen. Committen, pushen und Commit auf GitHub prüfen, bei geschütztem Hauptbranch per Pull Request. Keine fremden Änderungen überschreiben. Kurzer deutscher Abschlussbericht mit Messwerten, offenen Punkten und Commit-Link.

## Umsetzung (Claude, 27.12.2026)

Vorher ist `neu.html` aus 0f57c08. Gemessen mit `test/perf.py`: unsichtbares Edge, 1600x900, GPU aus, Prozessor auf ein Viertel gebremst (`cpu=4`), Median aus drei Läufen, fester Zufall. Die Läufe dauern je 2 bis 5 Sekunden, dazu kommt ein Dauerlauf in der Mine über 32 Sekunden und drei Autosaves.

### Eingabe (28 belegte Felder, ohne Auto Drill und Multi Mine)
| Ablauf | vorher | nachher |
|---|---|---|
| Klicks alle 100 ms | 14 / 28 | 28 / 28 |
| Klicks alle 40 ms | 7 / 28 | 28 / 28 |
| Ziehen, 48 ms je Feld | 7 / 28 | 28 / 28 |
| Ziehen, 20 ms je Feld | 3 / 28 | 28 / 28 |
| Touch, Tippen alle 50 ms | 9 / 28 | 28 / 28 |
| Touch, Wischen 30 ms je Feld | 5 / 28 | 28 / 28 |
| Halten auf einem Feld | rund 5 Schläge/s | rund 5 Schläge/s |

Von der Eingabe bis zum sichtbar geänderten Feld (p95): 27 bis 37 ms mit der Maus. Vorher lag der Wert bei Klicks über 1 s, weil verlorene Klicks nie etwas änderten.

**Folge für das Balancing:** Credits je Minute von Hand steigen bei schnellem Klicken und Ziehen im selben Verhältnis wie die Trefferquote, im Test 2-mal (100 ms) bis 9-mal (Ziehen mit 20 ms je Feld), jeweils solange volle Felder da sind. Im normalen Spiel begrenzt der Respawn. Mit Auto Drill, Multi Mine und schnellem Respawn waren es bei 20 Klicks je Sekunde 21 % mehr. Halten bleibt gleich. Nichts wurde ausgeglichen.

### Last (Millisekunden Arbeit je Sekunde, gebremster Prozessor)
| Ansicht | Skript | Stilberechnung | gesamt |
|---|---|---|---|
| Mine | 234 → 114 | 142 → 22 | 760 → 492 |
| Buttons | 247 → 137 | 210 → 106 | 819 → 593 |
| Runes | 171 → 98 | 1,5 → 1,5 | 258 → 179 |
| Prestige | 164 → 96 | 136 → 16 | 695 → 484 |
| Achievements | 225 → 125 | 139 → 17 | 734 → 485 |
| Dungeon, Battle | 216 → 117 | 183 → 61 | 689 → 482 |
| Dungeon, Equipment (200 Items) | 168 → 97 | 139 → 17 | 808 → 573 |
| Dungeon, Arena | 246 → 142 | 180 → 61 | 855 → 626 |
| Buttons mit F8 offen | 252 → 136 | 212 → 101 | 824 → 583 |

Bildzeiten in diesen Ansichten: p95 vorher und nachher 16,7 bis 16,8 ms, p99 in Mine und Arena von 33 auf 17 ms, kein Bild über 50 ms. Dauerlauf über drei Autosaves: p99 vorher und nachher 16,8 ms, gesamt 649 → 431 ms/s. Stresstest (Automation an, 20 Klicks je Sekunde): p95 bleibt bei 33 ms, p99 von 50 auf 33 ms, Bilder über 50 ms von 2 auf 0, volle Aufbauten je Sekunde von 12,2 auf 9. Die Gesamtlast steigt dort von 966 auf 1080 ms/s, weil fast dreimal so viele Schläge ankommen und gezeichnet werden.

12 Stunden Offline (Ascension 5, alles ausgebaut, Prozessor ungebremst): 5,4 → 2,5 s.

### Was geändert wurde
- **Mine-Eingabe** in `src/mine-ui.js`: keine Sperre mehr über verschiedene Felder, Zwischenpunkte schneller Bewegungen zählen mit, je Finger ein eigener Zustand. Anzeige höchstens einmal je Bild, nur geänderte Felder.
- **`live()`** sucht seine Elemente nur nach einem Umbau neu statt in jedem Bild, `render()` ruft es nicht mehr doppelt auf.
- **Zahlen** ändern den Textknoten statt ihn zu tauschen. Vorher rechnete der Browser bei jeder Zahl alle `:has()`-Regeln neu.
- **`runeDef()`** zerlegte bei jedem Aufruf die Id, das war ein Drittel der Offline-Rechnung. Jetzt feste Tabelle.
- **`advance()`** rechnet die Boni je Bild einmal statt zweimal.
- **Farm-Statistik** zählt 60 Sekunden Spielzeit. Vorher landete die ganze Offline-Zeit in der „letzten Minute“. Im Testmodus mit höherem Tempo gilt sie jetzt je Spielsekunde.

### Geprüft und bewusst gelassen
Equip Best (rund 12 ms), Loot bei vollem Inventar (0,02 ms je Item), Inventarliste (4 ms), Speichern (0,2 ms bei 30 KB), Sicherungen (1 bis 2 ms). Speicher bleibt nach 160 Runden durch alle Menüs bei rund 3 MB, Listener werden nicht mehr. Ein Umbau hätte dort keinen spürbaren Nutzen.

### Nachweis, dass nichts anders rechnet oder aussieht
- 20 Läufe (Ascension 0, 2, 3, 4, 5, je Stats und Runes, je offline und Bild für Bild mit Handschlägen) mit festem Zufall enden alt und neu mit demselben Spielstand, Wert für Wert.
- 48 Ansichten bei 1600x900, 1180x820 und 500x900: Texte gleich, höchstens 5 Bildpunkte minimal anders.

### Lücken
Kein echtes iPad und kein Safari. Die Bildzeiten stammen aus Edge ohne GPU, Firefox lief nur durch die Funktionstests. Die größte verbliebene Last ist das Zeichnen selbst (laufende Zahlen und Leisten), sie ließe sich nur über das Aussehen senken.
