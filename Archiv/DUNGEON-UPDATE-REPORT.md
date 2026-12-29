# Bericht: Stabilität, Dungeon und Fortschritt

Stand 28.12.2026. **Enthält Spoiler.** Alles liegt in `neu.html`. `index.html` ist unverändert.
Vergleichsfassung („vorher“) ist Commit 74e6b96.

**Woher die Zahlen kommen:** *gemessen* = echter Browser, *simuliert* = Bot mit den echten Spielregeln, *gerechnet* = aus Formeln, *geschätzt* = hochgerechnet.
Der Bot spielt ohne Pausen und fast perfekt. Menschen brauchen spürbar länger.

## 1. Behobene Fehler
| Punkt | Status | Was jetzt gilt |
|---|---|---|
| SAVE-01 Versionen | behoben | Format `v` 2 und Aufbau `sv` 4. Ältere Fassungen lehnen neue Stände beim Import ab, neuere Stände werden hier abgelehnt |
| SAVE-02 Backups | behoben | eigene Plätze je Anlass, Condense verdrängt keine wichtigen Sicherungen |
| SAVE-03 Fehlgeschlagene Sicherung | behoben | ohne geprüfte Sicherung kein Reset, Datei speichern als Ausweg |
| SAVE-04 Datei | behoben | Speichern und Laden als `ButtonRunes-Save-…json`, mit Vorschau |
| SAVE-05 Prüfung | behoben | ungültige Werte, doppelte IDs, kaputte Verweise |
| BUG-01 Auto Drill offline | behoben | zeitgenau gerechnet, online und offline unter 5 % Unterschied |
| BUG-02 Handarbeit | behoben | hält jede Automation an, die Schalter bleiben unberührt |
| BUG-03 Tiefe von Hand | behoben | schaltet das automatische Ziel aus |
| BUG-04 Stage-Wechsel | behoben | Leben, Respawn und Angriffszeiten laufen weiter |
| BUG-05 Gratis-Würfe in der Mine | behoben | jedes Feld behält seinen Wurf, auch nach dem Neuladen |
| BUG-06 Inventar-Limit | behoben | erst prüfen, dann tauschen, abgelehnte Funde ändern nichts |
| BUG-07 Loadouts | behoben | ändern sich nur auf Wunsch |
| BUG-08 Varianten | behoben | gehören zu ihrer Stage |
| BUG-09 Geode Finder | behoben | über 15 % Chance gibt es mehr Runen je Geode |
| BUG-10 Chests in Mengen | behoben | gebündelt gleich viel wie einzeln |
| Tempo Ascension 4 und 5 | offen, entscheidet der Nutzer | siehe Abschnitt 4 |
| Hauptspiel nach Ascension 6 | bewusst unverändert | verliert an Bedeutung, so gewollt |
| Dauer des Bestiary | bewusst unverändert | so gewollt |

## 2. Neue Funktionen
- Chests: „Alle öffnen“, Zusammenfassung, Verteilung je Stage, Auto Open ab 15.000 Dungeon Kills
- Relic Rune: zweites Dungeon-Pack mit 11 Runen ab Dungeon Rebirth 1, 1.000 Gems je Roll
- Farm-Ziel mit Rückkehr nach einer Niederlage
- Auto Sell erklärt die gewählten Filter
- Abwesenheit mit Fortschrittsanzeige. Neuladen mittendrin verliert und verdoppelt nichts
- Meldungen einstellbar für Equipment, Runen, Chest-Funde und Enchantments. Gleiches wird zusammengefasst
- Handy: kompaktere Dungeon-Leiste, Chests als Zeilen, größere Tippflächen

## 3. Geändertes Balancing
| Wert | vorher | jetzt |
|---|---|---|
| Name | Enchant Tokens | Enchant Stones |
| Dungeon Rebirth | ohne Ende | endet bei 41 |
| Enchantment-Chancen, Uncommon bis Divine | 1 zu 25, 143, 500, 1.667, 3.333, 10.000 | 1 zu 25, 150, 750, 2.500, 10.000, 70.000 |
| Arena-Boni | wachsen immer gleich weiter | ab Highscore 1e60 flacher, darunter gleich |
| Condense ab 100M | nichts | Bonus auf Auto Drill (`auto`) |
| Geode Finder | ab 15 % ohne Wirkung | mehr Runen je Geode |

Arena, gerechnet: Cash-Bonus bei 1e222 vorher ×1,3e24, jetzt ×2e13. Bei 1e68 1,56e9 gegen 1,23e9.

## 4. Fortschritt vorher und nachher
### Hauptspiel (simuliert, je vier Spielweisen)
| Ziel | vorher, 1-s-Schritte | vorher, feine Schritte (2 Spielweisen) | jetzt |
|---|---|---|---|
| Ascension 1 | 0,6 bis 0,9 h | 0,7 bis 0,9 h | 0,5 bis 0,9 h |
| Ascension 2 | 1,6 bis 2,1 h | 1,6 bis 2,1 h | 1,3 bis 2,1 h |
| Ascension 3 | 3,3 bis 3,8 h | 3,4 bis 3,8 h | 2,7 bis 3,3 h |
| Ascension 4 | 5,8 bis 6,4 h | 4,6 bis 4,9 h | 3,8 bis 4,3 h |
| Ascension 5 | 7,7 bis 8,2 h | 4,9 bis 5,3 h | 4,0 bis 4,5 h |

**Wichtig:** Die früher gemeldeten 8 h bis Ascension 5 waren ein Messfehler. Der Bot rechnete in 1-s-Schritten, und genau dabei verlor der alte Auto Drill den größten Teil seiner Leistung.
Im offenen Spiel läuft er in viel kleineren Schritten. So gemessen brauchte schon die alte Fassung nur rund 5 h. Die Korrektur macht es noch etwa 0,8 h schneller.
Das Ziel von 4 h und 8 h wird also verfehlt, vor allem Ascension 4 bis 5 geht mit rund 0,2 h viel zu schnell. Nicht geändert, weil der Auftrag kein neues Balancing wollte.

### Dungeon (simuliert)
| Ziel | vorher | jetzt |
|---|---|---|
| Stage 100 ab Ascension 5 | 2,6 bis 3,1 h | 2,4 bis 3,4 h |
| Stage 500 | 11,5 bis 20,3 h | 12,8 bis 27,7 h |
| Stage 1.000, Ascension 6 (4 Läufe) | 13,8 bis 23,3 h, Mittel 20,5 h | 15,9 bis 31,5 h, Mittel 21,4 h |
| Rebirth 1 auf 6 (3 Läufe) | 7,5 bis 7,6 h | 6,5 bis 7,8 h |
| Runde bei Rebirth 6 bis 9 | nicht gemessen | 1,4 bis 1,5 h |
| Runde bei Rebirth 13 bis 16 | nicht gemessen | 1,7 bis 1,9 h |
| Runde bei Rebirth 21 bis 24 | nicht gemessen | 2,1 bis 2,3 h |
| Runde auf Rebirth 41 (3 Läufe) | nicht gemessen | 3,3 bis 4,6 h, erste Runde nach künstlichem Start, also eher zu lang |

Stage 1.000 streut stark. Der Unterschied liegt innerhalb des Zufalls.

### Verlauf
| Spielzeit | Stand | Art |
|---|---|---|
| 1 h | Ascension 1, Tiefe 16, 2,4e5 Credits | simuliert, ein Lauf |
| 5 h | Ascension 5, Tiefe 272, 1,4e17 Credits, 1.024 Condensed Dust | simuliert, ein Lauf |
| 10 h | Tiefe 595, 5,3e19 Credits, 8.192 Condensed Dust | simuliert, ein Lauf |
| 15 h | Tiefe 2.500, die tiefste | simuliert, ein Lauf |
| 24 h | Ascension 5, Dungeon kurz vor Stage 1.000 | aus zwei Simulationen zusammengesetzt |
| 50 h | etwa Rebirth 16 | geschätzt aus den Rundenzeiten |
| 100 h | etwa Rebirth 35, das letzte nach grob 120 h | geschätzt, grob |
| 250 h | Rebirth 41, danach Farmen für Relic Runes und Divine | geschätzt |

### Farmen je Stunde (simuliert, je 2 h)
| Rebirth | Chests | Enchant Stones | Gems | ein Divine im Mittel (gerechnet) |
|---|---|---|---|---|
| 1 | 5.900 | 3.500 | 4,6M | 20,1 h |
| 5 | 6.700 | 6.100 | 5,2M | 11,5 h |
| 6 | 6.700 | 6.200 | 5,9M bis 6,3M | 11,3 h |
| 40 | 6.600 | 6.300 | 6,1M | 11,2 h |

- Relic Runes nach rund 10 h bei Rebirth 20: 4.107 Relic, 416 Ethereal, 42 Phantom, 5 Celestial, 2 Seraph. Die seltensten drei bleiben ein sehr langes Ziel.
- Arena-Highscore: 1e66 bis 1e72 bei Rebirth 2, 1e77 bis 1e84 bei Rebirth 4, rund 1e157 bei Rebirth 20, 1e207 bis 1e222 bei Rebirth 41.

**Grenzen:** Nach Ascension 6 lief kein Lauf am Stück über 250 h. Rebirth 10, 20 und 40 starten mit einem hochgesetzten Stand. Die vorherige Fassung hat dafür keine Vergleichswerte.

## 5. Tests
- `test/run.py`: 215 Tests je in Firefox und Edge bestanden, dazu echtes Neuladen. Kein Fehler offen. Vorher waren es 162, keiner wurde entfernt.
- `test/rundgang.py` (Edge, offline): 40 Ansichten und rund 740 Knöpfe in jeder der Größen 1600×900, 1280×720, 1180×820 und 390×844. Keine Fehler in der Konsole, kein seitliches Überlaufen, Speichern mit Neuladen und F8 gehen. Zur Probe eingebaute Fehler hat er gefunden.
- Nicht geprüft: echtes Handy oder iPad, macOS und Linux, komplettes Durchspielen durch einen Menschen.

## 6. Leistung (gemessen, schneller Windows-PC)
- Abwesenheit: Rechnen in Häppchen von rund 35 ms, vorher stand das Spiel mehrere Sekunden.
- Loot eines großen Rainbow-Bosses: mit Auto Equip 60 auf 37 ms, mit Auto Sell 66 auf 39 ms, volles Inventar 150 auf etwa 110 bis 120 ms. Mengen und Verteilung sind gleich.
- Schnelles Klicken in der Mine: unverändert 60 Bilder je Sekunde, Last 140 auf 127 ms je Sekunde.
- Performance Mode ändert nur die Anzeige.

## 7. Bekannte technische Punkte
- Edge startet im Test manchmal nicht. Dann gibt es genau einen zweiten Versuch.
- Volles Inventar mit sehr viel Loot kostet noch rund 0,1 s in einem Schritt.
- macOS und Linux: Browser-Suche eingebaut (`src/browser.py`), dort nicht ausprobiert.

## 8. Bewusst nicht gebaut
Ascension 7, endlose Rebirths, weitere Hauptsysteme und Währungen, Sets, Pets, Daily Rewards, Haltbarkeit, neue Chest-Arten, neues GUI-Design, neue Figuren.

## 9. Wichtig für ChatGPT
- Nur in `src/` ändern, dann `python -X utf8 src/build.py`. `index.html` nie ohne Freigabe.
- Spielstände: `FV` und `SV` in `src/logic.js` erhöhen, wenn eine ältere Fassung den Stand nicht mehr versteht.
- Intern heißen die Stones weiter `tok`. IDs nie umbenennen.
- Mine immer über `mineStep()` rechnen, nie Treffer je Schritt begrenzen.
- `save()` zieht noch nicht gerechnete Abwesenheit ab (`abw.rest`). Das muss so bleiben.
- Nach Änderungen an `s.dg` außerhalb von `dungeon.js` `dgNeu()` rufen. Auto Equip merkt sich darüber den Wert der getragenen Items.
- Icons der Relic Runes (`dr_*`, `drpack_relic`), `ench` und `dtok` sind Platzhalter für echte Pixel-Art.

## 10. Empfehlungen
1. Tempo von Ascension 3 bis 5 entscheiden: so lassen oder Mining-Bedarf (`ASC`, `quotaPlus`, `quotaQuad`) erhöhen, bis 8 h erreicht sind.
2. Auf einem echten Handy und iPad testen.
3. Relic Runes einmal echt spielen und dann über Preis und Caps reden.
4. Danach `neu.html` freigeben. Neue Funktionen erst später.
