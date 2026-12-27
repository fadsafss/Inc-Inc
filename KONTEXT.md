# Button Runes: gemeinsamer Kontext für Claude und ChatGPT

Stand: 27.12.2026, Ascension 1 bis 5. **Enthält Spoiler.** Bei Widersprüchen gilt der Code in `src/`.

**GitHub (`main`) ist die einzige gemeinsame Quelle.** Live spielt der Freund des Nutzers `index.html`. Neues kommt in `neu.html`, bis der Nutzer es ausdrücklich freigibt. Regeln: Abschnitt 6 und 7.

## 1. Was es ist
2D-Incremental im Browser, nur GUI, zum Nebenbei-Spielen, für den Nutzer selbst und vielleicht Freunde. Eine einzige HTML-Datei, die offline läuft: reines JavaScript ohne Abhängigkeiten, Bilder und Schrift eingebettet. Gespielt wird in Firefox und auf einem iPad. Mit dem Nutzer Deutsch und per Du.

## 2. Entscheidungen des Nutzers (nicht zurückdrehen)
- **Buttons:** Jeder gibt genau x2 vom Button davor. Werte nicht runden, bis zu 2 Kommastellen genau zeigen. Preise glatt (1, 5, 20, 100 ...), Softcaps ab einem Punkt.
- **Halten:** Zahlentaste oder Linksklick halten drückt 5-mal pro Sekunde.
- **Entweder Runes oder Stats:** Runen rollen nur im offenen Runes-Menü, solange stehen Cash und Autos.
- **Runen:** linear je Kopie mit Cap, volle Buffs glatt (x2, x3, x5, x10), nicht zu schnell voll. Kein Opfern. Jedes Pack hat ein stimmiges Theme, keine Seltenheitsnamen wie Legendary.
- **Prestige:** richtet sich nach dem aktuellen Cash.
- **Wenig Text:** keine Erklärsätze, keine Max-Anzeigen, kein Bonus pro Kopie. Buffs erst zeigen, wenn man die Rune hat. Man soll Dinge selbst entdecken.
- **Namen:** Standard-Begriffe (Cash, Multiplier, Rebirth, Prestige, Achievements). Kein Pay-to-Win.
- **Look:** dunkel und ruhig, Richtung Roblox-Simulator und Rune-GUI, nicht grell.
- **Umfang:** nicht alle Features auf einmal, lieber wenige gute und später ausbauen.
- **Tempo:** rund 15 Stunden bis Ascension 3 (etwa 3 / 5 / 7). Wände von 20 bis 30 Minuten sind okay, länger nicht. Immer ein bisschen Fortschritt, kein Zwang zu AFK.
- **Automation:** fast alles, die letzte kommt mit Ascension 3. Was Ascension 3 selbst freischaltet (Fusion, neue Challenges), wird nie automatisch. Auch nicht automatisch: Runes und Stats gleichzeitig, Events anklicken, Achievements abholen, Prestige auslösen.
- **Im Chat mit dem Nutzer nicht ungefragt spoilern** (spätere Runen, zweites Pack, tiefe Mine, geheime Rune). In dieser Datei sind Spoiler erlaubt.

## 3. Spielmechanik
Alle Zahlen stehen oben in `src/logic.js` und `src/dungeon.js` in Tabellen und werden hier nicht doppelt gepflegt.
- **Werte:** Cash, Multiplier, Rebirth, Super Rebirth, ab Ascension 1 Evolution. Ein Button kostet den Wert davor und setzt alles darunter auf 0.
- **Runen:** Forest, Abyss, Volcanic (Asc 1), Celestial (Asc 2), Void (Asc 3), dazu geheim `secret`. Kopien über dem Cap werden zu Rune Dust für die Rune Upgrades.
- **Prestige** ab 1M Cash, tausendmal Cash = zehnmal Points. **Mine** mit Mining Credits.
- **Ascension 1 bis 3** setzt fast alles zurück und braucht Prestige Points und Minentiefe: 1M / Tiefe 25, 10T / Tiefe 80, 200Qa / Tiefe 135.
- **Ab Ascension 2:** Transcendence und Challenges. **Ab Ascension 3:** Rune Fusion (Singularity) und Rune Retention.

- **Ascension 4 und 5** (`weich:true` in `ASC`) setzen nichts zurück, nur den Zähler `ascPP`/`ascT` für die nächste. Es gibt keine eigenen „Ascension Trees“, nur den Prestige Tree, und der bleibt. Voraussetzung: 10Sx PP / Tiefe 175 und 50Sx PP / Tiefe 220.

### Ore Index (ab Mine, nicht erst ab Ascension 4)
- `s.index`: Zähler je Erz (`'s'` = Stein, sonst Index in `ORES`), gilt für immer. Tabelle `INDEX`: 7 Meilensteine ×1,02 bis ×1,8, seltene Erze brauchen weniger. Jedes Erz stärkt einen eigenen Wert, nie All Stats.
- Alte Stände starten mit den Erzen seit ihrer letzten Ascension (mehr wissen sie nicht).
- Mine hat drei Reiter: Mine, Upgrades, Ore Index. Frühere Tiefen sind frei wählbar.

### Ascension 4: Mining Expansion
- Sechs Erze mit eigener Wirkung (`x` in `ORES`): Titanium hart, Amethyst rollt Runen, Mythril nimmt 2 Felder mit, Celestium gibt Cash, Aetherium füllt die Wand, Eternium zählt 50-mal für die Tiefe. Mine bis 2.500.
- Upgrades: Ore Luck, Multi Mine, Double Ore, Critical Mine, Ore Magnet, Index Power. Multi Mine und Mythril lösen keine Ketten aus.

### Ascension 5: Dungeon (`src/dungeon.js`, Stand in `s.dg`)
- Läuft in jedem Menü mit, `dgStep()` hängt in `step()`. Sechs Reiter: Battle, Equipment, Upgrades, Chests, Runes, Arena.
- 3 bis 75 Siege je Stage (steigend, `dgSiege()`), jede 10. ein einzelner Boss. Wer verliert oder nach 45 s nicht fertig ist, fällt eine Stage zurück und versucht es nach 15 Siegen wieder. Nichts geht verloren. Acht Umgebungen (`zone()`), kein Ende bei 1.000: Es geht bis 5.000 weiter (`DCFG.stMax`).
- **Wachstum je Stage** steht zentral in `WEG` (`wuchs(k, stage)`): Leben ×1,115 → 1,112 (ab 100) → 1,087 (ab 250) → 1,0768 (ab 350). Schaden ×1,085 → 1,101 → 1,088 → 1,0768. Stage Power ×1,075 → 1,099 → 1,084 → 1,0768. Coins ×1,08. Items ×1,065 je Level.
- Reduktion = Defense / (Defense + Stage Power). Attack Speed höchstens 5/s, Crit Chance 100 %. Überschuss verfällt.
- Base Damage/Health/Defense: bis Level 500, je Level Grundwert ×1,08 und der ganze Wert ×1,025.
- **Acht Slots:** links Helmet, Chestplate, Leggings, Boots, rechts Amulet, Main Hand, Off Hand, Ring. Leggings (`hose`) haben nur Health und Defense. Ohne Leggings zeigt die Figur ihre eigene Stoffhose.
- Items speichern nur Würfe (0 bis 1), der Wert folgt aus Level, Rarity und Art. Der Score ist ein Schätzwert; Equip Best rechnet mit echten Werten und vergleicht Zweihänder mit Einhänder plus Schild.
- Inventar voll: Das schwächste ungesperrte Item unter Legendary wird verkauft. Legendary und höher dürfen 50 Plätze über das Limit, danach fällt nichts mehr. Auto Sell gilt nur für neue Funde.
- Chests geben nur Gems und sehr selten permanente Upgrades (je Chest-Art einmal, Tabelle `PERM`). Multi-Kill: jeder zählt als Sieg für die Stage und gibt Belohnung.
- **Multi-Stage** (`dgSkip()`, Chance 1/2.500 je Chest): je Chest-Art einmal +2, also 0/2/4/6/8/10, **hart höchstens 10**. Greift nur, wenn die höchste Stage normal geschafft wurde und dort jeder Gegner in einem Angriff fiel (Multi-Hit zählt mit). Übersprungen wird nur, was der normale Angriff ohne Crit-Glück mit einem Schlag schafft. Nie Bosse, nie die erste Stage einer Umgebung, nicht in Farm, Arena oder durch Stage-Wechsel, nie rekursiv. Loot: genau eine Stage, gerechnet auf der letzten übersprungenen, abzüglich des schon Ausgezahlten (`paid`, `rolls`).
- Dungeon Runes haben eigene Luck, Speed und Bulk. Kopien zählen unbegrenzt, der Bonus ist linear mit Cap wie bei den normalen Runen.
- Rune-Packs des Dungeons stehen in `DPACK`. Bisher gibt es nur „Dungeon Rune“; ein weiteres Pack braucht dort nur einen Eintrag und ein Icon `drpack_<id>`.
- **Arena:** 30 s, feste Werte vom Start, der Dungeon pausiert. Schwierigkeit in Fünferschritten, entspricht den Gegnern dieser Stage, wählbar bis 50 über der höchsten eigenen.
  - Treffer (1 je Sekunde) = Gegnerschaden dieser Stage × 1,6 × Phase × (1 − Defense / (Defense + Stage Power × 1,5)), höchstens 25 % der Health. Phasen: ×0,2 / 0,5 / 1,2 / 3 / 7 / 16, alle 5 s eine neue.
  - Score = Schaden × (Zeit / 30) × Score-Faktor^((Zeit / 30)²), bei vollen 30 s × 1,25. Score-Faktor = (Gegnerschaden dieser Stage / der auf Stage 5)^0,8. Früh sterben lohnt nie, die beste Wahl ist die höchste Schwierigkeit, die man ganz übersteht.
  - Belohnungen (`ARENA.lohn`): zwölf wachsen mit jeder Zehnerpotenz, neun einmalige Meilensteine bis 1e55. Nie All Stats, nie weniger als in der alten Fassung.
- Nur der Arena-Highscore wirkt auf das restliche Spiel (`dgBoni`), umgekehrt wirkt nichts auf den Dungeon.
- Rune Effect ×1,1 stärkt nur den Teil über ×1 und nicht All-Stats-Runen, wie Rune Power.
- Bewusst nicht drin: Enchantments, Sets, Pets, Crafting, Item-Fusion, Ascension 6, Dungeon Rune Dust, Gear Luck, weitere Währungen.

### Automation (Schalter: Settings, Reiter Automation; Liste `AUTOS`, ausgeschaltete in `s.autoAus`)
| Ascension | automatisch |
|---|---|
| 0 | Auto Multiplier, Auto Rebirth, Auto Super |
| 1 | Auto Mine (Mine Upgrades) |
| 2 | Auto Evolution, Auto Dust (Rune Upgrades), Auto Tree (`h4`) |
| 3 | Passive Prestige, die letzte |

Ein Klick statt vieler: „Alle kaufen“ (Mine, Rune Upgrades, Prestige), „Alle abholen“ (Achievements), „Fuse All“ mit Popup (Asc 3).
Von Hand: Runes oder Stats wählen, Prestige, Ascension, Challenges, Events, Achievements, Fusion, Transcendence-Anteil.

### Tempo (Bot, 27.12.2026)
| | Dauer |
|---|---|
| Ascension 1 | 2,3 bis 3,5 h |
| Ascension 2 | weitere 4,0 bis 5,2 h |
| Ascension 3 | weitere 4,9 bis 5,2 h, zusammen 11,2 bis 13,5 h |
| Ascension 4 | weitere rund 8 h (eine Spielweise) |
| Ascension 5 | weitere rund 6,5 h (eine Spielweise) |

- Der Ore Index beschleunigt den Weg bis Ascension 3. Dafür sind Ascension 2 und 3 teurer geworden (vorher 3T / 75 und 50Qa / 125).
- Bis Ascension 3 höchstens 30 Minuten zwischen Meilensteinen, danach bis zu rund 100 Minuten.
- Dungeon (`src/dgbot.js`, je ein Lauf mit echten Formeln, ohne geschenktes Equipment). Zeiten bis Stage:

| Spielweise | 100 | 250 | 500 | 750 | 1.000 |
|---|---|---|---|---|---|
| gemischt | 2,2 h | 5,7 h | 9,2 h | 10,9 h | 11,9 h |
| offensiv | 1,5 h | 5,9 h | 10,1 h | 11,1 h | 12,0 h |
| ausgewogen | 2,1 h | 6,3 h | 11,2 h | 12,1 h | 13,1 h |
| defensiv | 2,3 h | 7,9 h | 13,4 h | 15,4 h | 16,8 h |
| Bosse farmen | 1,8 h | 5,4 h | 8,4 h | 9,9 h | 11,2 h |
| AFK, seltene Besuche | 6,1 h | 17,0 h | 31,2 h | 46,2 h | 66,0 h |

- Der Bot kauft und tauscht ohne Pausen perfekt. Menschen brauchen spürbar länger. Aktiv keine Wand über 1 h, AFK höchstens 1,7 h. Einzelne Läufe streuen um mehrere Stunden.
- Multi-Stage greift vor allem ab etwa Stage 650 (0 bis 44 Stages je Lauf bis 1.000).
- Kein Mensch hat die Fassung bisher ganz durchgespielt.

## 4. Offen
- Kopfzeile bei Ascension 3 auf Desktop angepasst. Mobil horizontal scrollbar. Auf echten Geräten noch prüfen.
- Nur aufgefallen, nicht geändert: Haken an gekauften Tree-Knoten unsichtbar (Grün auf Grün); unentdeckte Rune ist im Detailfeld ein schwarzer Kreis.
- Tempo mit echtem Spielen vergleichen. Alle Zahlen ab Ascension 4 sind erste Schätzungen.
- Lange Pausen zwischen Meilensteinen nach Ascension 3.
- Nach Stage 500 geht es schneller als davor (rund 3 h bis 1.000). Mit echtem Spielen prüfen, Stellschraube ist der letzte Wert in `WEG.hp`.
- In der Arena liegen offensiv, ausgewogen und defensiv im Score eng beieinander (offensiv leicht vorn, defensiv schafft höhere Schwierigkeiten).
- Sehr hohe Highscores (ab etwa 1e40) geben große Boni. Wirkung auf das Spiel nach Ascension 5 ist nicht gemessen.
- GUI für Dungeon, Ore Index und Mine-Reiter ist funktional, das Design macht der Nutzer. Figuren: `FIG`, `figurSvg()`, `feindSvg()`, Icons: `dungeonArt()` in `src/dungeon-ui.js`, CSS am Ende von `rahmen.html`.
- Handy-Ansicht nur per Screenshot bei 500 px geprüft, nicht auf einem echten Gerät.

- Schnelles Klicken und Ziehen in der Mine bringt seit dem Leistungsumbau mehr Credits, weil jeder Treffer zählt (Zahlen in `OPTIMIERUNG.md`). Mit echtem Spielen prüfen, ob die frühe Mine dadurch zu schnell geht.

## 5. Dateien
| Pfad | Inhalt |
|---|---|
| `index.html` | **live, spielt der Freund. Nicht ändern**, bis der Nutzer freigibt |
| `neu.html` | neue Fassung zum Testen, **wird gebaut, nie direkt ändern** |
| `src/logic.js` | Regeln und Balancing-Tabellen, ohne Oberfläche |
| `src/dungeon.js`, `src/dungeon-ui.js` | Dungeon: Regeln und Tabellen, Oberfläche |
| `src/mine-ui.js` | Mine: Ansicht, Felder, Eingabe mit Maus und Touch |
| `src/ui.js`, `src/dev.js` | übrige Oberfläche, Spielschleife, Speichern; Testmodus (F8) |
| `src/rahmen.html` | HTML, CSS, Bilder und Schrift, mit Platzhaltern für die JS-Dateien |
| `src/build.py`, `src/bot.js`, `src/dgbot.js`, `src/sim.py` | bauen, Tempo messen |
| `test/run.py`, `test/tests.js` | Tests in Firefox und Edge, Screenshots |
| `test/perf.py` | misst Trefferquote, Bildzeiten und Last mit echten Eingaben, auch zwei Fassungen im Vergleich |
| `OPTIMIERUNG.md` | Auftrag, Umsetzung und Messwerte des Leistungsumbaus |
| `KONTEXT.md`, `CLAUDE.md`, `AGENTS.md` | dieser Kontext, Regeln für Claude, Regeln für ChatGPT/Codex und andere |

## 6. Technische Regeln
- `render()` baut die Menüs alle 120 ms per DOM-Abgleich, `live()` bewegt Leisten und Zahlen pro Bild. Klicks laufen über `data-a` und `ACT`.
- **Spielstände müssen gültig bleiben:** Schlüssel und IDs nicht umbenennen, neue Felder in `newState()`, Prüfung in `mergeState()`. Firefox speichert je Dateipfad.
- Eine einzige HTML-Datei, keine Abhängigkeiten.
- **Zwei Speicher:** `index.html` und `neu.html` liegen auf derselben Adresse. In `src/` stehen die Schlüssel `findling-save`, `-opt`, `-dev`; `build.py` macht daraus für `neu.html` `button-runes-neu-…`. Einen Stand nimmt man mit „Code kopieren“ und „Code laden“ mit.
- **Freigabe** (nur auf ausdrücklichen Wunsch des Nutzers): `python -X utf8 src/build.py freigabe` schreibt `index.html` mit den alten Schlüsseln, bestehende Stände laufen weiter.
- Testmodus: F8 oder Settings, Knopf „Testmodus öffnen“ (auch für Geräte ohne Tastatur).
- Nach jeder Änderung an `s.dg` außerhalb von `dungeon.js` `dgNeu()` rufen, sonst gelten alte Werte.
- `dungeon-ui.js` und `mine-ui.js` stehen vor `ui.js` und dürfen beim Laden nichts daraus benutzen.
- Ein Bild läuft so: `tick()` rechnet, `haltTick()` wiederholt gehaltene Buttons, `renderBald()`-Wünsche werden einmal gebaut, `minenBild()` zeigt geschlagene Felder, `live()` bewegt Leisten und Zahlen. Eingaben rechnen sofort, zeigen aber erst im Bild; darin nie direkt `render()` aufrufen.
- Wer `data-num` oder `data-bar` am DOM vorbei an `put()` einfügt, ruft danach `domNeu()` auf. Laufende Zahlen nur mit `schreibText()` setzen: `textContent` lässt den Browser alle `:has()`-Regeln neu rechnen.
- Mit `data-eigen="name"` lässt `put()` den Inhalt eines Elements in Ruhe. So gehören die Felder der Mine allein `wandBild()`.
- Mine-Eingabe: Druck und neu berührtes Feld schlagen sofort, dasselbe Feld frühestens nach `HALTEN` ms wieder (außer bei neuem Druck). Keine Sperre über verschiedene Felder legen.
- `runeDef()`, `tileChancen()` und `runenEffekt()` nutzen feste Tabellen, weil sich `POOLS` und `ASC` im Lauf nie ändern.
- Neue Automation: Tree-Eintrag, ID in `AUTOS`, Aufruf in `step()`, Platz in `ORT` (`ui.js`).
```
python -X utf8 src/build.py                       neu.html bauen
python -X utf8 test/run.py                        alle Tests
python -X utf8 test/run.py bilder                 Screenshots nach test/bilder/
python -X utf8 src/sim.py std=17 halt=3 ms=45000  Tempo bis Ascension 3, nach jeder Balancing-Änderung
python -X utf8 src/sim.py dungeon=1 std=250 ms=40000 bis=1000 arten=klug  Tempo im Dungeon (klug, off, def, bal, afk, boss; klug3 = mit 3 permanenten Funden je Art)
python -X utf8 src/sim.py builds=1 arten=x        Builds in der Arena vergleichen
```
`patch=datei.js` probiert Werte aus, ohne `logic.js` zu ändern; `snap` und `ev` zeigen Verlauf und Ereignisse.

## 7. Zusammenarbeit
- Vor der Arbeit `git pull` und diese Datei lesen, danach Abschnitt 4 und das Protokoll aktualisieren.
- Änderungen in `src/` machen, dann bauen und testen. Hat ChatGPT nur eine fertige HTML, zuerst die JS-Teile nach `src/` zurückholen.
- Vor dem Hochladen erneut `git fetch`: Hat sich etwas geändert, zusammenführen. Nie force-push, nie fremde Arbeit überschreiben.
- Getestetes und Ungetestetes klar trennen.

### Protokoll
| Datum | Wer | Was | Getestet |
|---|---|---|---|
| 26.12.2026 | ChatGPT | GUI-Paket: Vorlagen, Icons, Runenbilder, Schrift | - |
| 26.12.2026 | Claude | neue Oberfläche und Nature-Runen gebaut, pausiert | nein |
| 27.12.2026 | ChatGPT | Ascension-Fassung mit neuer GUI, Dust, Fusion, Challenges | - |
| 27.12.2026 | Claude | Balancing bis Ascension 3, Auto Tree, Auto Mine früher, Automation-Einstellungen, Alle kaufen, Alle abholen, Fuse All | ja, Firefox und Edge, Tempo per Bot |
| 27.12.2026 | ChatGPT | Ascension mit eigenen Reitern, Automation-Ansicht, SVG-Icons (Atlas `ART` in `ui.js`); `logic.js` unverändert. Die separate Icons-Fassung hat noch das alte Balancing und gilt nicht | Chromium bei 1600x900, 1280x720, 390x844 |
| 27.12.2026 | Claude | Fassung unverändert als neuen Stand übernommen, Platzhalter in `rahmen.html` heißen hier `@@logic@@` statt `{{logic}}`, Bau ist zeichengleich | ja, Firefox und Edge |
| 27.12.2026 | Claude | Ascension 4 (Ore Index, Mining Expansion) und Ascension 5 (Dungeon mit Equipment, Chests, Runes, Arena), F8-Optionen, Ascension 2 und 3 teurer | ja, 68 Tests je in Firefox und Edge, Neuladen, Tempo per Bot, Screenshots 1600x900, 1280x720 und 500 px |
| 27.12.2026 | Claude | Testmodus-Knopf und Touch-Anpassung in `ButtonRunes-Dungeon-Asche.html` übernommen, `src/` noch nicht nachgezogen | ja, Firefox und Edge; ein Multi-Kill-Test passt nicht mehr zur neuen Sieg-Zählung |
| 27.12.2026 | ChatGPT | neues Dungeon-GUI mit Pixel-Art, Umgebungen, Gegnern und steigenden Siegen je Stage | - |
| 27.12.2026 | Claude | `src/` aus `index.html` zurückgeholt (Bau war zeichengleich). Leggings und acht Slots, Multi-Stage, Dungeon-Rune-Seite, Dungeon bis Stage 1.000 und darüber, Arena mit freier Schwierigkeit und neuen Belohnungen. Alles in `neu.html`, `index.html` unverändert | ja, 90 Tests je in Firefox und Edge, Neuladen, Tempo per Bot, Screenshots 1600x900, 1280x720, 1180x820 und 500 px. Nicht auf echtem iPad |
| 27.12.2026 | Claude | `OPTIMIERUNG.md` umgesetzt: Mine-Eingabe ohne verlorene Treffer (`src/mine-ui.js`), Anzeige und Offline-Rechnung schneller, Messwerkzeug `test/perf.py`. Kein Balancing geändert, `index.html` unverändert | ja, 105 Tests je in Firefox und Edge, Neuladen, Vorher-nachher-Messung, Bild- und Rechenvergleich mit der alten Fassung. Nicht auf echtem iPad |
