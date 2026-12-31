# Button Runes – Übergabe an die nächste Claude-Session

Stand 31.12.2026 · Deutsch, per Du · Enthält Spoiler

## Hier starten

Das Spiel läuft bereits. Lies diese Übergabe, dann CLAUDE.md, AGENTS.md und die relevanten Teile von KONTEXT.md. Prüfe den aktuellen Git-Stand, bevor du Änderungen planst. Falls du nur diese Datei bekommen hast, fasse den Stand kurz zusammen und warte auf den konkreten Auftrag. Die Ideen weiter unten sind keine Freigabe zur Umsetzung.

**Neu seit dem Late-Game-Update:** Dungeon Rebirth 1 bis 20 mit Auto Rebirth, 18 neue Runen, Dao Tree, Harmony River, Ascension 8 mit Eternity, 24 neue Milestones, Reserve für Auto Sell. Alle Regeln, Tabellen, Messwerte und offenen Punkte dazu stehen in [LATE-GAME-BALANCING.md](LATE-GAME-BALANCING.md). Zahlen weiter unten zu Dao und A7 sind älter, dort gilt die neue Datei.

**Neu am 30.12.2026, Optimierungs-Update:** Offline deutlich schneller, Performance Mode mit Automatik, Eternity ab 60 und Rebirth 15 bis 20 geglättet, Übersichten für Automation, Spielzeiten und Offline-Bericht, Fehler beim Laden behoben. Messwerte, offene Punkte, Risiken für Ascension 9 und Code-Stellen für neue GUI-Elemente: [OPTIMIERUNG-BERICHT.md](OPTIMIERUNG-BERICHT.md).

**Neu am 30.12.2026, Rune-ETA-Update:** Dropzeit und Kosten bei jeder Rune, Kennzeichen für bezahlte Runen, Roll-Statistik, Dao-Restzeit, Eternal Flow in Dao 19. Bericht mit Ablauf ab Ascension 7: [DAO19-UND-ETA.md](DAO19-UND-ETA.md). Wichtigster Befund: Die Arena ist der größte Hebel für das Runen-Tempo, im Runes-Menü weist nichts darauf hin.

**Neu am 30.12.2026, Enchantments:** Auto Enchant mit 10.000 Rolls je Sekunde, zwei neue Rarities ab Dungeon Rebirth 5. Das Balancing wurde dafür auf Wunsch nicht angepasst und nicht neu gemessen.

**Neu am 31.12.2026, Zenith (SV 9):** alles zwischen Ascension 9 und 10. Inhalte, Dateien und Save-Schema in [ZENITH-CONTENT.md](ZENITH-CONTENT.md), Messwerte in [ZENITH-BALANCING.md](ZENITH-BALANCING.md), der nächste Reset nur als Plan in [LEGACY-PLANUNG.md](LEGACY-PLANUNG.md).

**Neu am 31.12.2026, Balancing-Audit:** Button-Automationen rechnen im festen Sekundentakt, ein vergessenes Prestige kostet nichts mehr, Eternity, Ascension 9 und Mine Reforge sind neu eingestellt. Offline entspricht online. [OFFLINE-BALANCING-AUDIT.md](OFFLINE-BALANCING-AUDIT.md), [SOFTCAP-ANALYSE.md](SOFTCAP-ANALYSE.md).

**Neu am 30.12.2026, Resonance (SV 8):** alles ab Ascension 8 bis Ascension 9. Regeln, Dateien und Save-Schema in [RESONANCE-UPDATE.md](RESONANCE-UPDATE.md), Messwerte in [RESONANCE-BALANCING.md](RESONANCE-BALANCING.md), Verschobenes in [RESONANCE-ROADMAP.md](RESONANCE-ROADMAP.md).

**Neu am 30.12.2026, Ancient Awakening (SV 7):** Ancient Equipment und Scrap ab Dungeon Rebirth 20, Eternity Milestones mit Cap 100, Tree-Erweiterung, Rune Overcap, neues Condense. Alles mit Messwerten, Schema und Code-Stellen: [ANCIENT-AWAKENING.md](ANCIENT-AWAKENING.md). Die folgenden Updates sind nur geplant und stehen in [ROADMAP.md](ROADMAP.md).

**Als Nächstes:** das Spielgefühl ab Ascension 8 mit echtem Spielen bewerten, die Pixel-Art der Companions, Eggs und Unique Runes überarbeiten (`PIX`, `EGGPIX` und `resArt` in `src/resonanz-ui.js`), die private Spielseite auf SV 9 bringen.

| Zweck | Stand beim letzten Spielupdate |
|---|---|
| Repository | [fadsafss/Inc-Inc](https://github.com/fadsafss/Inc-Inc) |
| Entwicklung | [rune-rework-balancing](https://github.com/fadsafss/Inc-Inc/tree/rune-rework-balancing), Spielcommit [9cb4ffd](https://github.com/fadsafss/Inc-Inc/commit/9cb4ffd) |
| Auslieferung | [main](https://github.com/fadsafss/Inc-Inc/tree/main), Spielcommit [1ea00b5](https://github.com/fadsafss/Inc-Inc/commit/1ea00b5) |
| Spielen | [neu.html](https://fadsafss.github.io/Inc-Inc/neu.html) · [Hauptfassung](https://fadsafss.github.io/Inc-Inc/) |

Die beiden Commits markieren den Spielcode. Spätere Doku-Commits sind normal. Immer mit dem neuesten Zweig arbeiten. Alte Protokolle enthalten inzwischen überholte Angaben zu Stage 1.000 für A6, kostenpflichtigem Enchantment-Transfer, 50/50 erst ab Dao 10 und einer rein lokalen neu.html.

## Was bereits funktioniert

- **Hauptspiel** mit Buttons, Cash, Multiplier, Rebirth, Super Rebirth, Evolution, Prestige Tree, Transcendence, Challenges und Singularity. Cash und freigeschaltete Automationen laufen auch beim Runenrollen. Stats aufschlüsselbar, maximierte Upgrades ausblendbar.
- **Runen** mit sichtbaren Kosten, Chancen, mehreren Boni, gesamten und wirksamen Kopien. Überschuss liefert Rune Dust. Condense gibt permanente, stufenweise Boni und nimmt nur Dust und Kopien über dem Cap. Gewöhnliches Rollen, Condense und Dao sind verschiedene Vorgänge. Beim Balancing lieber Anforderungen anheben als bestehende Upgrades entwerten. Große Zahlen sind gewollt. All Stats sparsam einsetzen.
- **Mine** mit Erzchancen, Mining Credits, Ore Index, Overkill, Tiefenwahl, gezieltem Farmen und Meilensteinen. A4 erweitert die Mine, A5 öffnet den Dungeon.
- **Dungeon** mit Gegnerwellen, jedem zehnten Abschnitt als Boss, Farm-Modus, Arena, Bestiary, Equipment, Loadouts, fünf Chest-Typen und eigenen Dungeon-Runen. Multi-Stage bei One-Hits bleibt begrenzt. Keine kumulierten Belohnungen für übersprungene Stages. Beim Ändern den höchsten tatsächlich belohnten Abschnitt prüfen.
- **Equipment** mit acht Slots einschließlich Hose, Einhand plus Schild oder Zweihänder, gestaffelten Haupt- und Nebenwerten, Item-Level, Qualität und Score. Multi-Hit spätestens ab Stage 50, Multi-Kill ab 100, Chest Pity, ausdrücklich kein Weapon Pity. Auto Equip und Auto Sell sind Meilensteinfunktionen. Farm-Modus ab 100 Kills, Fortschritt ab 500. Besonders bei Stage 700 volle Inventare und geschützte Items testen. Verkaufsertrag über eine Farmminute mit Gegner-Coins vergleichen, grob 20–50 % zusätzlich für alle Drops zusammen.
- **Enchantments** ab A6, Stones aus Chests, passende Effekte je Slot, ab Legendary zusätzliche Hauptspielboni. Auto Enchant, Storage und kostenloser Transfer geeigneter Enchantments. Keine Sets vorgesehen. Dungeon Rebirth hat eine Obergrenze von 41. Relic Rune ab dem ersten Rebirth.

## Ascension und Spielstände

| Übergang | Anforderungen | Folgen |
|---|---|---|
| A5 → A6 | Dungeon Stage 250 und 6e61 PP seit A5 | Bestätigter Aufstieg setzt den Dungeon-Lauf zurück. Damage und Health jeweils ×1,10, Coins ×1,15. Auto Upgrade, Auto Level, Enchantments und Yin & Yang werden frei. |
| A6 → A7 | Stage 1.000, Dao 15 und 4e87 PP seit A6 | Kein Laufreset. Dungeon Rebirth wird frei. Alte Spieler mit Rebirth behalten Zugriff über rbFrei. |
| A7 → A8 | Dungeon Rebirth 20, Dao 20, alle 18 neuen Runen und 1e135 PP seit A7 | Kein Reset. Eternity wird frei. |

- A6 beginnt den neuen Lauf wieder bei Stage 1. Die genaue Reset-Grenze steht in DG_LAUF und dgAscReset in src/ausbau.js. Niemals einen Reset beim Laden nachholen. Bereits erreichte Stages, Equipment und Rebirths alter Saves schützen.
- Auto Level berücksichtigt getragene Items bis 25 Stages Rückstand und nutzt 10/25/50/100 % neuer Coins gemäß Auswahl. Coin-Upgrades erhalten ×1,25 bei Level 10 und 20. Der Coin Multiplier erhält seinen Bonus alle zehn Level genau einmal.
- Spielstand SV 9. Alte Stände und F8 erhalten. Neue Felder in Initialisierung und Ladeprüfung ergänzen. Nach externen Dungeon-Änderungen dgNeu() aufrufen. Testmodus vom normalen Speicher und von der Cloud getrennt halten.

## Yin & Yang nach dem letzten Update

1. Ab A6 läuft die Produktion im Hintergrund. Vor Dao 5 wird eine Seite gewählt. Jeder Aufstieg braucht beide Währungen und erfolgt manuell. Guthaben und lokale Upgrades einschließlich Runen-Skills werden zurückgesetzt. Kopien, permanente Dao-Boni, Auto-Buy-Auswahl und Fortschritt außerhalb des Systems bleiben.
2. Dao 5 startet mit 50 % pro Seite. Bis Dao 9 kann der Spieler gezielt auf eine Seite wechseln. Die zwei separaten Packs kosten jeweils die eigene Währung, Basis 4e11 pro Roll. Nur eines davon rollt gleichzeitig. Dual/Triple aus dem normalen Pool gilt hier nicht. Überschuss gibt normalen Dust.
3. Bei mehrstufigen Produktionsboni gibt die erste Kopie bereits 25 % des möglichen Zusatzbonus. Die übrigen Kopien steigern ihn linear bis zum Maximum.
4. Ab Dao 10 laufen beide Seiten dauerhaft mit jeweils 100 %. Auto Buy prüft jede Sekunde die **vor Dao 10** freigeschalteten Upgrades. Produktion, Empowerment und Runen-Upgrades sind getrennt abschaltbar. Produktion zuerst, für Nebenkäufe zusammen bis zu 5 % des Restguthabens pro Seite und Durchlauf. Ab 95 % des Ziels pausiert Auto Buy auf dieser Seite. Das schützt nicht vor Ausgaben durch aktives Rollen oder manuelle Käufe.
5. Essence V und VI sowie späte Empowerments bleiben manuell, bis der Dao Tree sie automatisiert. Die Automatik steigt nicht selbst auf. Zielgrenze aktuell Dao 20.

## Messwerte richtig einordnen

Isolierte Simulation von Yin & Yang ab A6, je 30 Läufe, Median der kumulierten Zeit. Der Bot spielt aktiv, kauft auch manuell und wechselt die Packs. Die Messung bildet keinen reinen AFK-Spieler ab.

| Ziel | Vor der Automatik | Mit Automatik |
|---|---:|---:|
| Dao 5 | 44,6 min | 44,6 min |
| Dao 10 | 111,8 min | 118,0 min |
| Dao 15 | 229,8 min | 185,3 min |
| Dao 20 | 424,9 min | 321,0 min |

Der einzelne Schritt 15 → 16 lag zuletzt bei 62,1 min Median, zuvor 93,6 min. Diese Werte wurden pro Lauf als Differenz gemessen. Dao 20 lag nach dem Update zwischen 3 h 34 und 7 h 47. Die extremen Primordial-Drops bleiben ein großer Einfluss. Eine Primordial Yin gibt durch zwei Faktoren zusammen ×9 Yin und ×3 Yang. Die umgekehrte Wirkung gilt für Yang. Vor dem Update lagen die 30 Läufe ohne Primordial-Produktionswirkung im isolierten Gegenversuch eng bei 12,2–13,0 h. Einfaches Entfernen würde das Spiel stark verlängern.

**Ältere Gesamtmessung** aus RUNE-BALANCING.md, vor der neuen Automatik. A5 → A6 rund 135 min, A6 → Stage 250 rund 17 min, danach bis 1.000 rund 186 min. PP für A7 nach etwa 205 min. A6 → A7 rund 240 min. Hauptspiel, Dungeon und Dao laufen parallel. Die isolierten Dao-Zeiten dürfen weder addiert noch als neue A7-Zeit ausgegeben werden.

## Prioritäten für spätere Aufträge

1. **Spielgefühl** – Prüfe, wie viel Zeit zwischen sinnvollen Entscheidungen liegt. Vergleiche aktiv, seltenes Nachsehen und nur Auto Buy. Trenne Produktion, Ausgaben für Runen, fehlende manuelle Upgrades und Glück. Besonders Dao 5–10 und 15–16 untersuchen. Weniger Pflichtklicks sind gewünscht.
2. **Gesamtbalance** – A5 → A6 etwa 2–3 h, von Stage 250 bis 1.000 nach A6 rund 3 h reiner Dungeon, A6 → A7 bislang 3,5–4 h. Dao 20 hatte früher etwa 7 h als Orientierung. Den neuen schnelleren Wert erst besprechen. A1–A5 dauert seit dem 29.12.2026 im aktiven Profil rund 5 h (Wunsch des Nutzers), Messwerte in RUNE-BALANCING.md.
3. **Dungeon** – Tempo ab Rebirth 1 neu messen, alte hochstufige Saves unter den steileren Gegner-HP prüfen, Auto Sell mit voller Tasche und geschützten Gegenständen beobachten. Zeit bis Divine Enchantment ursprünglich etwa 10–20 h angepeilt, aktuelle Erreichbarkeit neu messen.
4. **Technik** – Cloud auf zwei echten Geräten mit gleichen und abweichenden Ständen prüfen. Frühere vollständige Tests schwankten bei Offline-Gleichheit, 12-Stunden-Laufzeit und Equip Best. Erst reproduzieren, keine Toleranzen auf Verdacht lockern. Mobile Prüfung auf echten Geräten steht aus. Offene Grafikpunkte aus ROADMAP.md vor Änderungen mit dem Code vergleichen.
5. **Hauptspiel** – Bei späteren Erweiterungen während des Dungeons wieder Ziele außerhalb des Dungeons geben. Ascension 9 und 10 sind eingebaut, der Reset danach ist nur geplant (LEGACY-PLANUNG.md).

**Nur Ideen, keine beschlossenen Features** – optionale Dao Trials für aktive Beschleunigung, spezialisierte Dao-Pfade oder später Harmony als eigenes System. Harmony wurde für die aktuelle Fassung ausdrücklich zurückgestellt. Keine neuen Resets, Pflichtaufgaben, Pity-Systeme oder Nerfs allein aufgrund dieser Liste einbauen.

## Arbeitsweise und Veröffentlichung

- Deutsch und direkt kommunizieren. Der Nutzer spielt während der Entwicklung weiter. Keine fremden Änderungen überschreiben. Bei Button Studio prüfen, ob nur eine temporäre Kopie offen ist. Vor Arbeit git status, git fetch und auf dem richtigen Zweig git pull --ff-only. Vor dem Push erneut vergleichen. Keine Force-Pushes, privaten Adressen, echten Namen oder Secrets im öffentlichen Repo. GitHub-Noreply verwenden.
- Änderungen an der Spielquelle in src/. logic.js enthält Hauptspiel, ASC und YIN. dungeon.js regelt Kampf und Ausrüstung. ausbau.js enthält Rebirth, Enchantments und Meilensteine. ui.js, dungeon-ui.js, ausbau-ui.js, mine-ui.js, spaet-ui.js, uebersicht-ui.js, ancient-ui.js, rahmen.html und yin.css enthalten die Oberfläche. sync.js enthält Transfer und Cloud-Client. dev.js ist F8.
- Dunkles, ruhiges Layout, kein Galaxy-Hintergrund. Facettierte Icons, Pixel-Art und frontale Figuren erhalten. Gold für Claim und Ascension, Mint für Käufe, Lavendel für aktive Tabs, Koralle für destruktive Aktionen. Auf Mobil dynamische Höhe, Währungen ohne Überschneidung, Untertabs unter der Dungeon-Auswahl. Hoch- und Querformat testen.
- Spielquellen auf rune-rework-balancing pflegen. Bei freigegebenen Spielupdates main mit beiden aus derselben Quelle gebauten HTML-Dateien aktualisieren. Die index.html im Entwicklungszweig kann älter sein. Keine manuelle Bearbeitung der Builds. Auch die private Cloud-Spielseite aktualisieren, falls autorisierter Zugriff besteht. Sie ist eine separate Bereitstellung. GitHub-Push allein aktualisiert sie nicht. Fehlenden Zugriff ehrlich melden. Nur Dokumentation zu ändern braucht keinen neuen Spielbuild.
- Nach Veröffentlichung die tatsächlichen Pages-Dateien mit dem Build vergleichen. Immer den direkten Spiel-Link angeben, bei Bedarf mit Commit als Cache-Parameter. Auflisten, welche Browser, Tests und Simulationen wirklich liefen.

### Speicher und Gerätewechsel

index.html nutzt findling-save, neu.html nutzt button-runes-neu-save. Auf GitHub Pages liegen getrennte lokale Stände. Unter Settings → Datei laden kann man JSON, Text, Code oder Transferlink importieren. Links enthalten eine Kopie des Spielstands und gehören nicht in öffentliche Issues. Vor Übernahme Sicherung und Bestätigung erhalten. Lokal alle 10 Sekunden speichern. Die separate private Spielseite unterstützt optionalen Sync alle 30 Sekunden über /api/spielstand mit Versionsvergleich. Bei Konflikten muss der Nutzer den Stand wählen. Keine Spielstände, Kontodaten oder privaten Hosting-Zugänge committen.

### Befehle im Repo

~~~bash
python -X utf8 src/build.py
python -X utf8 test/run.py
python -X utf8 test/rundgang.py
python -X utf8 src/tempo.py yin=1 seeds=30 node=1
# Für eine Freigabe zusätzlich
python -X utf8 src/build.py freigabe
python -X utf8 test/run.py datei=index.html
~~~

Für vollständige Vergleichsläufe ein frisches Verzeichnis außerhalb des Repos nutzen. Wenn sich vor A5 etwas geändert hat, Startstände neu erzeugen.

~~~bash
SAVE_DIR=$(mktemp -d)
python -X utf8 src/tempo.py seeds=30 profile=aktiv,normal,halb,auto halt=5 dump="$SAVE_DIR"
python -X utf8 src/tempo.py seeds=30 profile=aktiv,normal,halb,auto halt=7 alles=1 von="$SAVE_DIR"
python -X utf8 src/tempo.py seeds=30 profile=aktiv,normal,halb,auto halt=7 alles=1 dgauto=0 von="$SAVE_DIR"
~~~

Mit neuen Seeds gegenprüfen. Mittelwert, Median, P10/P90, Min/Max, offene Läufe und Engpässe angeben. Für Dao 20 isoliert yin=1 nutzen, da bei älteren Kombiläufen die Zeitbasis nach A7 wechseln konnte. Beim letzten Dao-Update liefen je 14 gezielte Chromium-Prüfungen in beiden Fassungen. Das war kein vollständiger Firefox-/Edge-Durchlauf.

## Weitere Unterlagen

[KONTEXT.md](KONTEXT.md) für Details, [ROADMAP.md](ROADMAP.md) für offene Themen und [RUNE-BALANCING.md](RUNE-BALANCING.md) für ältere Vergleichsreihen. In [Archiv](Archiv/) liegen das alte Protokoll und die Berichte zu Performance und Dungeon. Deren damalige Aufträge sind historisch.
