# Regeln für ChatGPT, Codex und andere Agenten

Button Runes: 2D-Incremental im Browser, eine HTML-Datei. Claude arbeitet am selben Repo, Regeln für Claude stehen in `CLAUDE.md`. Mit dem Nutzer Deutsch und per Du.

Neue Session? Lies zuerst [CLAUDE-UEBERGABE.md](CLAUDE-UEBERGABE.md). Die Berichte in Archiv/ sind historische Quellen.

## Entwicklungsstand vom 29.12.2026

Auf `main` und `rune-rework-balancing` gilt SV 9. Für diesen Auftrag immer den aktuellen Kopf dieses Zweigs verwenden. Freigabe vom 29.12.2026: Bei Spielupdates beide Pages-Fassungen auf main und die private Spielseite aktualisieren. Direktlink angeben. Bei Änderungen am Tempo zuerst die Vergleichsreihen in `RUNE-BALANCING.md` lesen.

- Ascension 6 braucht Stage 250 und 6e61 PP seit Ascension 5. Nur die bestätigte Ascension ruft `dgAscReset` auf. Beim Laden niemals einen Reset nachholen.
- Ascension 7 braucht Stage 1.000, Dao 15 und 4e87 PP. Der Dungeon läuft weiter. Rebirth bleibt für alte Stände mit mindestens einem Rebirth zugänglich.
- **Ascension 8** braucht Dungeon Rebirth 20, Dao 20, alle 18 neuen Runen und 1e135 PP. Sie setzt nichts zurück und schaltet Eternity frei. Regeln, Tabellen und Messungen ab Dao 15 stehen in `LATE-GAME-BALANCING.md`.
- Die zehn neuen seltenen Runen im Hauptspiel gibt es nur aus bezahlten Rolls im Runes-Menü, nie aus Geoden oder Erzen. Einzige Ausnahme sind die besonderen Geoden ab Mine Reforge 3 (Auftrag Resonance). Die Mine darf kein Wartepunkt für Ascensions sein (Wunsch des Nutzers vom 29.12.2026).
- Festgelegt vom Nutzer: Rebirth bis 41, Auto Rebirth ab 10 und Stopp bei 20, kostenloser Enchantment-Transfer, keine Rune oder Weapon Pity, Multi-Stage höchstens 10 mit einer Loot-Auszahlung, die ersten zehn Eternity einzeln.
- Update vom 30.12.2026: Messwerte, offene Punkte und Code-Stellen in `OPTIMIERUNG-BERICHT.md`. Offline rechnet in weiten Schritten und muss gleich viel bringen wie online. Übersichten stehen in `src/uebersicht-ui.js`.
- Update vom 30.12.2026, Rune-ETA: `src/eta.js` rechnet Dropzeit, Kosten und Dao-Restzeit nur mit den Funktionen des Spiels, `src/eta-ui.js` zeigt sie an. Neue Chancen immer über `rollChance`, `drChancen` und `yyChance`, nie doppelt pflegen. Eternal Flow gilt nur in Dao 19, sonst bricht das Tempo im Harmony River weg. Messwerte in `DAO19-UND-ETA.md`.
- Update vom 30.12.2026, Enchantments: Celestial und Eternal ab Dungeon Rebirth 5 (`ERAB`), Auto Enchant 10.000 Rolls je Sekunde über `eBulk`. Namen und Farben von Enchantments immer aus `EDR`, nicht `DRAR`.
- Update vom 30.12.2026, **Ancient Awakening** (SV 7): Ancient Equipment und Scrap ab Dungeon Rebirth 20 (`src/ancient.js`), Eternity Milestones und Automation (`src/komfort.js`), Tree-Knoten mit Feld `ew`, Rune Overcap und neues Condense (`src/logic.js`, `src/ausbau.js`). Regeln, Messwerte, Save-Schema und Hinweise für die Cloud-Prüfung in `ANCIENT-AWAKENING.md`. Vor neuen Messungen dort nachsehen.
- Festgelegt vom Nutzer: Eternity bis Ascension 9 höchstens 100 (`ETERNITY.cap`), danach 125/150/175/200 mit einem bis vier Siegeln, ältere höhere Werte bleiben, Condense nimmt nur Kopien über dem Cap, Ancient Items gehen nie von selbst verloren und werden beim Rebirth nicht schwächer, keine Pity und keine garantierten Ancient Drops. Verworfene Ideen und Geplantes in `ROADMAP.md`, nichts davon ohne Auftrag einbauen.
- Update vom 30.12.2026, **Resonance** (SV 8, ab Ascension 8): Mine Reforge, Erzvarianten, besondere Geoden, Companions, Unique Runes, Reinforcement, Rückkehr ab Rebirth 21, Dao Challenges, **Ascension 9** (Eternity 100, Rebirth 40, Reforge 7, Dao 23, 1,5e171 PP, kein Reset). Regeln, Code-Stellen und Save-Schema in `RESONANCE-UPDATE.md`, Messwerte in `RESONANCE-BALANCING.md`. Alle Boni laufen über `resQuellen` in `src/resonanz.js`, danach immer `resGeaendert(s)`. Neue Ideen nur in `RESONANCE-ROADMAP.md`, nichts davon ohne Auftrag einbauen.
- Festgelegt: Unique Runes ohne Luck und ohne Pity, Companions ohne Bezug zum Bestiary, Reinforcement nur mit Enchant Stones und ohne Fehlschlag, Rückkehr nur unter der eigenen Bestmarke und nie mit Extra-Loot, Auto Rebirth über 20 nur nach eigener Wahl, kein Pflicht-RNG für Ascension 9.
- Update vom 31.12.2026, **Balancing-Audit** (weiter SV 8): Button-Automationen rechnen im festen Sekundentakt (`knopfZeit` in `src/logic.js`), nie wieder mit der Schrittlänge multiplizieren. `startWerte` ersetzt ein vergessenes Prestige. Offline bringt 100 % von online, keine Minderung ohne Auftrag. Singularity-Preis der Eternity ×2,6/2,13/2,09: Schon leicht höhere Preise machen aus 4 h über 20 h. Berichte: `SOFTCAP-ANALYSE.md`, `OFFLINE-BALANCING-AUDIT.md`.
- Update vom 31.12.2026, **Zenith** (SV 9, ab Ascension 9): sieben Siegel, Eternity bis 200, 16 Tree-Knoten, 13 Milestones, zweite Flussstufe, Zenith Challenges, Reforge 11 und 12, Stage 6.000, **Ascension 10** (Eternity 200 und vier beliebige von sieben Siegeln, kein Reset, keine PP). Regeln, Code-Stellen und Save-Schema in `ZENITH-CONTENT.md`, Messwerte in `ZENITH-BALANCING.md`. Kern in `src/zenith.js`, Grenzen immer über `ewCap(s)`, `ancMax()`, `compMax()`, `stCap()` lesen.
- Festgelegt mit Zenith: kein Pflichtsiegel, kein Siegel nur über RNG, nichts über Eternity als Button, Ancient oder Eternal. Der Singularity-Preis ab Eternity 150 (`f5`) ist sehr empfindlich: Bei den Endwerten ergab 2,285 im Median 13,5 h, 2,305 dagegen 18,2 h (40 aktive Läufe). Nie mit weniger als 30 Läufen einstellen, sechs Seeds haben Ausreißer bis 62 h verdeckt. Der Legacy-Reset ist nur geplant (`LEGACY-PLANUNG.md`), nicht ohne Auftrag bauen.
- Auto Upgrade und Auto Level ab Ascension 6 auch offline prüfen. Keine doppelte Anwendung der Coin-Meilensteine.
- Vergleich mit `src/tempo.py` und `alles=1`, zusätzlich `dgauto=0`. Mit `node=1` läuft der Bot ohne Browser. Bei geänderten Regeln vor Ascension 5 die Startstände neu erspielen.

## Immer
1. **Vor der Arbeit synchronisieren:** `git pull --ff-only`. Den beauftragten GitHub-Zweig synchronisieren.
2. **`KONTEXT.md` zuerst lesen** (mit Spoilern), nach größeren Änderungen Stand und Protokoll dort aktualisieren.
3. Spielstände der beiden Fassungen getrennt erhalten, keine Zugangsdaten veröffentlichen.
4. Entscheidungen zu Spiel und GUI erhalten, Pixel-Art und Aussehen nicht ungefragt umbauen.
5. **Fremde Arbeit nie überschreiben.** Vor dem Push `git fetch`; hat sich etwas geändert, zusammenführen und neu testen. Nie force-push. Geht kein direkter Push: Branch und Pull Request.
6. Erhalten bleiben: eine einzige HTML-Datei, die offline läuft, gültige alte Spielstände, Testmodus (F8).
7. Verständliche Commit-Nachrichten, keine doppelten Dateien, alle Doku auf Deutsch.
8. Keine Tokens, Passwörter, E-Mail-Adressen oder echten Namen ins Repo: Es ist öffentlich.
9. Nichts als hochgeladen oder getestet melden, was es nicht ist. Nach dem Push auf GitHub nachsehen.

## Arbeiten
Nur in `src/` ändern. Für main beide HTML-Dateien bauen. Keine weiteren Spielkopien anlegen.
```
python -X utf8 src/build.py          baut neu.html lokal, auf main veröffentlichen
python -X utf8 src/build.py freigabe baut index.html, für main bei Spielupdates
python -X utf8 test/run.py           Tests von neu.html in Firefox und Edge, andere Fassung mit datei=index.html
python -X utf8 test/run.py nur=Regex nur passende Tests
python -X utf8 test/rundgang.py      alle Ansichten und Knöpfe in neun Größen
python -X utf8 test/run.py bilder    Screenshots nach test/bilder/
python -X utf8 test/perf.py          Eingabe und Bildzeiten mit echter Maus und Touch (Edge)
python -X utf8 src/tempo.py seeds=10  Tempo bis Ascension 5 mit festen Seeds, Ergebnisse in RUNE-BALANCING.md
python -X utf8 src/sim.py std=17 halt=3 ms=45000                 Tempo bis Ascension 3
python -X utf8 src/sim.py dungeon=1 std=250 ms=40000 arten=klug  Tempo im Dungeon
```
Node wird nicht gebraucht. Nach jeder Balancing-Änderung das Tempo messen. Neue Felder im Spielstand: `newState()` bzw. `dgNeuStand()` und Prüfung in `mergeState()` bzw. `dgMerge()`. Speicher-Schlüssel nie umbenennen.

Die Entscheidungen des Nutzers stehen in `KONTEXT.md`, Abschnitt 2. Sie werden nicht zurückgedreht.
