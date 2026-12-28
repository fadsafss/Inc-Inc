# Regeln für ChatGPT, Codex und andere Agenten

Button Runes: 2D-Incremental im Browser, eine HTML-Datei. Claude arbeitet am selben Repo, Regeln für Claude stehen in `CLAUDE.md`. Mit dem Nutzer Deutsch und per Du.

## Immer
1. **Vor der Arbeit synchronisieren:** `git pull --ff-only`. GitHub (`main`) ist die einzige gemeinsame Quelle.
2. **`KONTEXT.md` zuerst lesen** (mit Spoilern), nach größeren Änderungen Stand und Protokoll dort aktualisieren.
3. **`index.html` nie ohne Freigabe ändern** (zuletzt freigegeben am 28.12.2026). Ein Freund des Nutzers spielt sie live. Neues wird in `src/` gemacht und mit `neu.html` getestet (nur lokal, eigener Speicher, nicht im Repo), bis der Nutzer die Fassung ausdrücklich freigibt.
4. Entscheidungen zu Spiel und GUI erhalten, Pixel-Art und Aussehen nicht ungefragt umbauen.
5. **Fremde Arbeit nie überschreiben.** Vor dem Push `git fetch`; hat sich etwas geändert, zusammenführen und neu testen. Nie force-push. Geht kein direkter Push: Branch und Pull Request.
6. Erhalten bleiben: eine einzige HTML-Datei, die offline läuft, gültige alte Spielstände, Testmodus (F8).
7. Verständliche Commit-Nachrichten, keine doppelten Dateien, alle Doku auf Deutsch.
8. Keine Tokens, Passwörter, E-Mail-Adressen oder echten Namen ins Repo: Es ist öffentlich.
9. Nichts als hochgeladen oder getestet melden, was es nicht ist. Nach dem Push auf GitHub nachsehen.

## Arbeiten
Nur in `src/` ändern, `index.html` und `neu.html` werden gebaut. **Im Repo gibt es genau eine Spielfassung: `index.html`.** Keine weiteren Spielkopien anlegen, Zweige nach dem Zusammenführen löschen.
```
python -X utf8 src/build.py          baut neu.html zum Testen (nur lokal)
python -X utf8 src/build.py freigabe baut index.html, nur nach Freigabe
python -X utf8 test/run.py           Tests von neu.html in Firefox und Edge, andere Fassung mit datei=index.html
python -X utf8 test/run.py nur=Regex nur passende Tests
python -X utf8 test/rundgang.py      alle Ansichten und Knöpfe in vier Größen
python -X utf8 test/run.py bilder    Screenshots nach test/bilder/
python -X utf8 test/perf.py          Eingabe und Bildzeiten mit echter Maus und Touch (Edge)
python -X utf8 src/tempo.py seeds=10  Tempo bis Ascension 5 mit festen Seeds, Ergebnisse in RUNE-BALANCING.md
python -X utf8 src/sim.py std=17 halt=3 ms=45000                 Tempo bis Ascension 3
python -X utf8 src/sim.py dungeon=1 std=250 ms=40000 arten=klug  Tempo im Dungeon
```
Node wird nicht gebraucht. Nach jeder Balancing-Änderung das Tempo messen. Neue Felder im Spielstand: `newState()` bzw. `dgNeuStand()` und Prüfung in `mergeState()` bzw. `dgMerge()`. Speicher-Schlüssel nie umbenennen.

Die Entscheidungen des Nutzers stehen in `KONTEXT.md`, Abschnitt 2. Sie werden nicht zurückgedreht.
