# Button Runes: gemeinsamer Kontext für Claude und ChatGPT

Stand 29.12.2026 auf `rune-rework-balancing`. Ascension 1 bis 7, SV 6. Offene Punkte stehen in `ROADMAP.md`.

Die Arbeitsfassung entsteht aus `src/`. `neu.html` nur lokal bauen. `main`, `index.html` und Pages bleiben unverändert.



## 1. Was es ist
2D-Incremental im Browser, nur GUI, zum Nebenbei-Spielen, für den Nutzer selbst und vielleicht Freunde. Eine einzige HTML-Datei, die offline läuft: reines JavaScript ohne Abhängigkeiten, Bilder und Schrift eingebettet. Gespielt wird in Firefox und auf einem iPad. Mit dem Nutzer Deutsch und per Du.

## 2. Entscheidungen des Nutzers (nicht zurückdrehen)
- **Buttons:** Jeder gibt genau x2 vom Button davor. Werte nicht runden, bis zu 2 Kommastellen genau zeigen. Preise glatt (1, 5, 20, 100 ...), Softcaps ab einem Punkt.
- **Halten:** Zahlentaste oder Linksklick halten drückt 5-mal pro Sekunde.
- **Runes-Menü:** Runen rollen nur dort. Cash und alle freigeschalteten Autos laufen dabei weiter (früher standen sie, geändert auf Wunsch des Nutzers).
- **Runen:** linear je Kopie mit Cap, volle Buffs glatt (x2, x3, x5, x10), nicht zu schnell voll. Kein Opfern, einzige Ausnahme ist Condense (Wunsch des Nutzers). Jedes Pack hat ein stimmiges Theme, keine Seltenheitsnamen wie Legendary.
- **Prestige:** richtet sich nach dem aktuellen Cash.
- **Wenig Text:** keine Erklärsätze, keine Max-Anzeigen (Ausnahme seit dem Runen-Umbau, Wunsch des Nutzers: MAX je Bonus im Runen-Detail), kein Bonus pro Kopie. Buffs erst zeigen, wenn man die Rune hat. Man soll Dinge selbst entdecken.
- **Namen:** Standard-Begriffe (Cash, Multiplier, Rebirth, Prestige, Achievements). Kein Pay-to-Win.
- **Look:** dunkel und ruhig, Richtung Roblox-Simulator und Rune-GUI, nicht grell.
- **Umfang:** nicht alle Features auf einmal, lieber wenige gute und später ausbauen.
- **Tempo** im aktiven Profil ab Ascension 5 ungefähr 2–3 h bis Ascension 6 und danach 3,5–4 h bis Ascension 7. Der Dungeon soll nach dem Reset rund 205 Minuten dauern. Wände möglichst unter 20–30 Minuten halten.
- **Automation:** fast alles, immer erst freizuschalten: im Hauptspiel bis Ascension 3, dazu über Milestones für Mine und Equipment. Nie automatisch: Fusion, Condense, Dungeon Rebirth, Challenges, Events, Achievements, Prestige auslösen.
- **Im Chat mit dem Nutzer nicht ungefragt spoilern** (spätere Runen, zweites Pack, tiefe Mine, geheime Rune). In dieser Datei sind Spoiler erlaubt.

## 3. Spielmechanik
Alle Zahlen stehen oben in `src/logic.js` und `src/dungeon.js` in Tabellen und werden hier nicht doppelt gepflegt.
- **Werte:** Cash, Multiplier, Rebirth, Super Rebirth, ab Ascension 1 Evolution. Ein Button kostet den Wert davor und setzt alles darunter auf 0.
- **Runen:** Forest, Abyss, Volcanic (Asc 1), Celestial (Asc 2), Void (Asc 3), dazu geheim `secret`. Mehrere Boni je Rune, jeder linear mit eigenem Cap (`POOLS`, geladen über `runeBau()`, abgefragt mit `runeBoni()`). Kopien über dem höchsten Cap werden zu Rune Dust für die Rune Upgrades. Öffnen kostet je Pack eine eigene Währung (`preis`, `kaufRunen()`), ohne Guthaben wartet nur dieses Pack. Alles dazu mit Messwerten: `RUNE-BALANCING.md`.
- **Prestige** ab 1M Cash, tausendmal Cash = zehnmal Points. **Mine** mit Mining Credits.
- **Ascension 1 bis 3** setzt fast alles zurück und braucht Prestige Points und Minentiefe: 6e7 / Tiefe 18, 2e29 / Tiefe 58, 2e37 / Tiefe 108.
- **Ab Ascension 2:** Transcendence und Challenges. **Ab Ascension 3:** Rune Fusion (Singularity) und Rune Retention.

- **Ascension 4 und 5** (`weich:true` in `ASC`) setzen nichts zurück, nur den Zähler `ascPP`/`ascT` für die nächste. Es gibt keine eigenen „Ascension Trees“, nur den Prestige Tree, und der bleibt. Voraussetzung: 4e50 PP / Tiefe 136 und 2,5e51 PP / Tiefe 170.

### Ore Index (ab Mine, nicht erst ab Ascension 4)
- `s.index`: Zähler je Erz (`'s'` = Stein, sonst Index in `ORES`), gilt für immer. Tabelle `INDEX`: 7 Meilensteine ×1,02 bis ×1,8, seltene Erze brauchen weniger. Jedes Erz stärkt einen eigenen Wert, nie All Stats.
- Alte Stände starten mit den Erzen seit ihrer letzten Ascension (mehr wissen sie nicht).
- Mine hat drei Reiter: Mine, Upgrades, Ore Index. Frühere Tiefen sind frei wählbar.

### Overkill Mining
- Jedes abgebaute Feld zählt für die Tiefe 1 + log10(Mining Damage / volles Leben des Feldes) mal, nie unter 1. Tabelle `OVERKILL` in `logic.js`: `an` (Schalter), `je` (Faktor vor dem log10).
- Grundlage ist immer `E.dmg`, auch beim Auto Drill, in Ketten und offline. Restleben, Schrittlänge und Critical Mine ändern nichts. Eternium: 50 mal Overkill.
- Nur Tiefe: Credits, Erze, Ore Index, Achievements, Geoden und Kristalle bleiben gleich. `m.q` hat jetzt Bruchteile, der Rest geht in die nächste Tiefe, `tiefeMax` bleibt die Grenze.
- Tempo im Bot (Mittel aus vier Spielweisen, je ein Lauf, in Stunden, Schwankung zwischen Läufen einige Zehntel):

| Ascension | ohne | mit | PP erfüllt ohne / mit | Tiefe erfüllt ohne / mit | nur auf Mine gewartet ohne / mit | Overkill Mittel / Höchstwert |
|---|---|---|---|---|---|---|
| 1 | 0,79 | 0,71 | 0,69 / 0,65 | 0,72 / 0,68 | 6 / 3 min | ×1,16 / ×1,88 |
| 2 | 1,76 | 1,72 | 1,76 / 1,72 | 1,69 / 1,52 | 0 / 0 min | ×2,58 / ×4,31 |
| 3 | 3,02 | 2,66 | 2,76 / 2,66 | 3,02 / 2,42 | 16 / 0 min | ×3,81 / ×6,74 |
| 4 | 4,15 | 3,23 | 3,58 / 3,23 | 4,15 / 3,21 | 35 / 0 min | ×5,62 / ×8,50 |
| 5 | 4,38 | 3,34 | 4,17 / 3,34 | 4,38 / 3,25 | 13 / 0 min | ×8,36 / ×8,80 |

- Tiefe 2.500 ab einem Stand direkt nach Ascension 5 (ein Lauf): 10,6 h ohne, 1,6 h mit. Zählt Eternium nur 7- statt 50-mal, sind es 2,7 h.
- `je` 0,5 und 0,75 gemessen: Ascension 5 nach 3,5 h, ebenfalls höchstens wenige Minuten Warten auf die Mine ab Ascension 2.

### Ascension 4: Mining Expansion
- Sechs Erze mit eigener Wirkung (`x` in `ORES`): Titanium hart, Amethyst rollt Runen, Mythril nimmt 2 Felder mit, Celestium gibt Cash, Aetherium füllt die Wand, Eternium zählt 50-mal für die Tiefe. Mine bis 2.500.
- Upgrades: Ore Luck, Multi Mine, Double Ore, Critical Mine, Ore Magnet, Index Power. Multi Mine und Mythril lösen keine Ketten aus.

### Ascension 5: Dungeon (`src/dungeon.js`, Stand in `s.dg`)
- Läuft in jedem Menü mit, `dgStep()` hängt in `step()`. Sechs Reiter: Battle, Equipment, Upgrades, Chests, Runes, Arena.
- 3 bis 240 Siege je Stage (steigend, Tabelle `SIEGE`; ihre dritte Spalte sind die Loot-Rolls des Bosses, bewusst viel weniger als die Siege, sonst ist Boss-Farmen am schnellsten), jede 10. ein einzelner Boss. Wer verliert oder nach 45 s nicht fertig ist, fällt eine Stage zurück und versucht es nach 15 Siegen wieder. Nichts geht verloren. Acht Umgebungen (`zone()`), kein Ende bei 1.000: Es geht bis 5.000 weiter (`DCFG.stMax`).
- **Wachstum je Stage** steht zentral in `WEG` (`wuchs(k, stage)`): Leben ×1,121 → 1,117 (ab 100) → 1,096 (ab 250) → 1,085 (ab 350) → 1,08545 (ab 500) → 1,08 (ab 1.000). Schaden ×1,085 → 1,101 → 1,088 → 1,0768 → 1,0758. Stage Power ×1,075 → 1,099 → 1,084 → 1,0768 → 1,0758. Coins ×1,08 → 1,0765 (ab 350). Items ×1,065 je Level.
- Reduktion = Defense / (Defense + Stage Power). Attack Speed höchstens 5/s, Crit Chance 100 %. Überschuss verfällt bis Ascension 6.
- Base Damage/Health/Defense: bis Level 500 (ab Ascension 6 weiter), je Level Grundwert ×1,08 und der ganze Wert ×1,025.
- **Acht Slots:** links Helmet, Chestplate, Leggings, Boots, rechts Amulet, Main Hand, Off Hand, Ring. Leggings (`hose`) haben nur Health und Defense. Ohne Leggings zeigt die Figur ihre eigene Stoffhose.
- Items speichern nur Würfe (0 bis 1), der Wert folgt aus Level, Rarity und Art. Der Score ist ein Schätzwert; Equip Best rechnet mit echten Werten und vergleicht Zweihänder mit Einhänder plus Schild.
- Inventar voll: Das schwächste ungesperrte Item unter Legendary wird verkauft. Legendary und höher dürfen 50 Plätze über das Limit, danach fällt nichts mehr. Die normalen Auto-Sell-Filter gelten für neue Funde. Der optionale Farm-Modus verkauft nach Bestätigung auch bestehende freie Items aller Seltenheiten und behält pro Typ eine Reserve nach ausgebautem Score. Locks, Loadouts, aktive Auto-Enchant-Ziele, Getragenes und übertragbare Enchantments bleiben geschützt. Ab 500 Kills aktiviert er beim Einschalten Auto Equip mit der Priorität Fortschritt (DPS und effektive Lebenspunkte).
- Chests geben nur Gems und sehr selten permanente Upgrades (je Chest-Art einmal, Tabelle `PERM`). Multi-Kill: jeder zählt als Sieg für die Stage und gibt Belohnung.
- **Multi-Stage** (`dgSkip()`, Chance 1/2.500 je Chest): je Chest-Art einmal +2, also 0/2/4/6/8/10, **hart höchstens 10**. Greift nur, wenn die höchste Stage normal geschafft wurde und dort jeder Gegner in einem Angriff fiel (Multi-Hit zählt mit). Übersprungen wird nur, was der normale Angriff ohne Crit-Glück mit einem Schlag schafft. Nie Bosse, nie die erste Stage einer Umgebung, nicht in Farm, Arena oder durch Stage-Wechsel, nie rekursiv. Loot: genau eine Stage, gerechnet auf der letzten übersprungenen, abzüglich des schon Ausgezahlten (`paid`, `rolls`).
- Dungeon Runes haben eigene Luck, Speed und Bulk. Kopien zählen unbegrenzt, der Bonus ist linear mit Cap wie bei den normalen Runen.
- Boni der Dungeon und Relic Runes: `b:[[Wert, Bonus je Kopie, Kopien bis voll], …]`, `drBoni()`, `relik()`, `drFaktor()`.
- Rune-Packs des Dungeons stehen in `DPACK`: Dungeon Rune und Relic Rune. Ein weiteres Pack braucht dort einen Eintrag und ein Icon `drpack_<id>`.
- **Arena:** 30 s, feste Werte vom Start, der Dungeon pausiert. Schwierigkeit in Fünferschritten, entspricht den Gegnern dieser Stage, wählbar bis 50 über der höchsten eigenen.
  - Treffer (1 je Sekunde) = Gegnerschaden dieser Stage × 1,6 × Phase × (1 − Defense / (Defense + Stage Power × 1,5)), höchstens 25 % der Health. Phasen: ×0,2 / 0,5 / 1,2 / 3 / 7 / 16, alle 5 s eine neue.
  - Score = Schaden × (Zeit / 30) × Score-Faktor^((Zeit / 30)²), bei vollen 30 s × 1,25. Score-Faktor = (Gegnerschaden dieser Stage / der auf Stage 5)^0,8. Früh sterben lohnt nie, die beste Wahl ist die höchste Schwierigkeit, die man ganz übersteht.
  - Belohnungen (`ARENA.lohn`): zwölf wachsen mit jeder Zehnerpotenz, neun einmalige Meilensteine bis 1e55. Nie All Stats, nie weniger als in der alten Fassung.
- Nur der Arena-Highscore wirkt auf das restliche Spiel (`dgBoni`), umgekehrt wirkt nichts auf den Dungeon.

### Verkauf von Equipment (nur Zweig `equipment-economy`)
- Tabelle `SELL`, Rechnung `sellWert()` in `src/dungeon.js`. **Alle Funde zusammen** bringen im Schnitt 25 bis 50 % der Coins, die Gegner geben:
  Basis = Coins je Loot-Roll × Anteil / Items je Loot-Roll. Wert = Basis × Rarity-Gewicht / mittleres Gewicht im Loot der Stage.
  Anteil = 25 % + 25 % × (1 − e^(−(Gear Drop Rate − 1) / 0,8)), also ×1: 25 %, ×1,5: 37 %, ×2: 43 %, ×3: 48 %, nie über 50 %.
  Gewichte: 0,5 / 0,75 / 1 / 1,25 / 1,5 / 2 / 3. Kein Roll-Quality-Faktor: Damit wäre ein guter Common mehr wert als ein schlechter Uncommon.
- Coins und Funde hängen beide an den Loot-Rolls. Bosse, Multi-Kill, Corrupted und Rainbow heben sich dadurch heraus, Golden und Empowered stehen als Durchschnitt drin (`VARP`).
- Der Wert entsteht beim Drop und steht im Item (`v`). Stage-Wechsel, Loadout, Item-Upgrades und spätere Drop Rate ändern ihn nicht. Kein Deckel je Minute.
- Alte Items ohne `v` bekommen ihn beim Laden (`sellNachtrag()`): Drop-Stage, dauerhafte Boni, ohne Ausrüstung, nie weniger als nach der alten Formel.
- Jeder Verkauf läuft durch `verkaufe()`: von Hand, Alle verkaufen, Auto Sell, volles Inventar, offline. In der Arena lässt sich kein Item mit übertragbarem Enchantment verkaufen, vorher ging das Enchantment dabei verloren.
- Farm-Statistik (`farmSumme()`): Coins von Gegnern und aus Verkäufen getrennt, 60 s Fenster. Von Hand Verkauftes zählt nur, wenn es aus dem Fenster stammt. Die Beute von Multi-Stage zählt jetzt mit.

Gemessen mit dem Bot (`sim.py dungeon=1 verkauf=1 auto=1`), Median aus 18 Läufen, je 200 gewürfelte Minuten, alles verkauft:

| Stage | Coins von Gegnern / min | Items / min | Ø je Item | Verkauf / min | Bonus | alt | Einkommen gegen vorher |
|---|---|---|---|---|---|---|---|
| 1 | 25 | 0,7 | 9,5 | 6,3 | +25 % | +7 % | ×1,17 |
| 9 | 30 | 0,4 | 17 | 7,2 | +25 % | +8 % | ×1,16 |
| 25 | 119 | 0,5 | 62 | 30 | +25 % | +10 % | ×1,13 |
| 49 | 705 | 0,4 | 492 | 199 | +27 % | +10 % | ×1,15 |
| 99 | 72K | 0,6 | 49K | 25K | +34 % | +7 % | ×1,26 |
| 249 | 1,1e11 | 2,2 | 2,4e10 | 4,7e10 | +44 % | +2,5 % | ×1,40 |
| 499 | 4,1e20 | 17 | 1,1e19 | 2,0e20 | +47 % | +1,8 % | ×1,45 |
| 749 | 1,6e29 | 45 | 1,7e27 | 7,4e28 | +48 % | +2,8 % | ×1,44 |
| 999 | 2,5e37 | 75 | 1,7e35 | 1,2e37 | +48 % | +7 % | ×1,39 |

Rebirths und hohe Stages, je ein Lauf, neuer Bonus und in Klammern der alte:

| Stage | Rebirth 0 | 1 | 5 | 10 | 20 | 41 |
|---|---|---|---|---|---|---|
| 249 | siehe oben | 49 % (0,7 %) | 48 % (0,2 %) | 49 % (0,05 %) | 47 % (0,01 %) | 48 % (0 %) |
| 999 | 48 % (7 %) | 48 % (4 %) | 49 % (1 %) | 49 % (0,3 %) | 49 % (0,05 %) | 48 % (0 %) |
| 2.499 | 48 % (**727 %**) | 50 % (**237 %**) | 49 % (**67 %**) | 49 % (18 %) | 48 % (3 %) | 49 % (0,1 %) |
| 4.999 | – | – | – | 49 % (**41.905 %**) | 49 % (**7.575 %**) | 49 % (**159 %**) |

- **Die alte Formel wuchs schneller als die Coins der Gegner.** Weit oben war Verkaufen fast das ganze Einkommen. Ohne Rebirth senkt die neue Formel es ab etwa Stage 1.750, mit mehr Rebirths später.
- Tatsächlich verkauft (Auto Equip und Auto Sell behalten Nützliches): bis Stage 25 rund 7 %, Stage 50 bis 100 17 %, Stage 150 bis 200 28 %, Stage 250 bis 750 36 bis 40 %, Stage 1.000 30 % der Gegner-Coins. Früh weniger, weil Funde gebraucht werden und Auto Sell erst ab 100 Kills da ist.
- **Historischer Verkaufsvergleich:** Bis Stage 100, 500 und 1.000 kein sicher messbarer Unterschied (je 18 Läufe, Mittel alt / neu): 2,8 / 2,9 h, 15,7 / 14,8 h, 20,5 / 19,2 h, Unsicherheit 0,2 / 1,4 / 1,6 h. Mehr Coins bringen wenig, weil jedes Upgrade-Level ×1,22 kostet. Stage 1.000 bis 2.500 ohne Rebirth: 10,5 / 11,5 h (je 6 Läufe). Fünf Rebirths ab Stage 1.000: 11,6 / 12,2 h (je 3 Läufe), nicht unterscheidbar.

### Ascension 6: Limit Break (`LIMIT` in `src/dungeon.js`)
- Stage 250 und 6e61 PP seit Ascension 5. Der aktive Aufstieg setzt nur den Dungeon-Lauf gemäß `DG_LAUF` zurück. Die aktuelle Stage, Coins, Ausrüstung und Coin-Upgrades gehen verloren. Rekord, Chests, Gems, Runen, Bestiary, permanente Funde und Statistiken bleiben. Beim Laden alter Stände wird kein Aufstieg ausgelöst.
- Dauerhaft Damage und Health ×1,10 und Dungeon Coins ×1,15. Auto Upgrade kauft das jeweils günstigste erlaubte Upgrade. Auto Level investiert 10, 25, 50 oder 100 % neuer Coins in getragene Items bis 25 Stages Rückstand. Beides läuft auch außerhalb des Dungeon-Tabs und offline. Alle Coin-Upgrades erhalten ×1,25 bei Level 10 und 20. Der Coin Multiplier erhält den Faktor einmal alle zehn Level.
- **Ascension 7** erfordert Stage 1.000, Dao 15 und 4e87 PP seit Ascension 6. Kein Laufreset und keine weiteren Boni. Rebirth ist über `rbFrei` auch mit einem früheren Rebirth zugänglich.
- Überschuss wird 1:1 zu Damage: Damage × (Attack Speed / 5) × (1 + Crit Chance über 100 %). Attack Speed und Crit Chance bleiben dafür kaufbar.
- Upgrades mit `frei:1` gehen über Level 500 hinaus. Ohne das endet der Dungeon um Stage 1.520, egal wie lange man spielt.
- Rune Effect ×1,1 stärkt nur den Teil über ×1 und nicht All-Stats-Runen, wie Rune Power.
- Bewusst nicht drin: Sets, Pets, Crafting, Item-Fusion, Dungeon Rune Dust, Gear Luck, weitere Währungen.

### Ausbau vom 28.12.2026 (`src/ausbau.js`, Oberfläche `src/ausbau-ui.js`)
- **Milestones** (`MILES`, Reiter in Achievements): folgen nur aus `s.dg.life.kills` und `s.life.ores`, ohne eigenen Speicher, also rückwirkend. `mi(s,id)` fragt sie ab. Alte Stände mit Auto Sell behalten es über `s.dg.frei`.
- **Mine:** `besteTiefen()` rechnet Erze je Sekunde aus Drill, Leben der Felder, Respawn und Drop-Chance. `s.mineAuto` farmt ein Erz oder das nächste Ore-Index-Ziel.
- **Auto Equip** bewertet nur neue Funde (`aeProbe` in `gibItem`, vor Auto Sell) über `dgWerte()`, also mit allen Grenzen. Einhänder und Schild gegen Zweihänder als Paar.
- **Loadouts** `g.lo` (3), Items darin sind geschützt. Für die Arena merkt sich `g.vorAr` die Ausrüstung davor.
- **Auto Sell** `g.vf`: Art, Qualität, Score, Werte, „Mögliche Upgrades behalten“. Nie verkauft werden getragene, gesperrte, Loadout-Items und übertragbare Enchantments.
- **Condense** (`COND`, ab Ascension 3): `cond` hängt nur an der Summe des umgewandelten Dusts, viele kleine Resets bringen nichts extra. Boni logarithmisch ab Schwelle. Setzt Dust und Runen-Kopien zurück, Fusionen bleiben.
- **Bestiary** (`BEST`): Zähler je Gegner und Variante, kleine additive Boni. Alte Stände: Siege nach Stufen verteilt, Varianten ab 0.
- **Dungeon Rebirth** (`RB`, Ascension 7): ab Stage 1.000, danach je Rebirth 100 mehr. Belohnungen je Rebirth fest in `RB.lohn`, danach `weiter`, höchstens 41. Nötige Siege: `siegeSoll()`, nicht mehr `dgSiege()`.
- **Enchantments** (`ERAR`, `ENCH`, `TOK`): Item-Feld `e` (1 bis 7), Storage `g.sto`, Tokens `g.tok`. Ab Legendary Bonus im Hauptspiel, nur getragen. Das bessere bleibt immer, übertragbare gehen nie verloren. Anbringen aus dem Storage ist kostenlos.
- **Dungeon-Faktoren von außen** kommen alle über `dgQuellen()`. So stehen sie automatisch auch im Stat Breakdown. Im Hauptspiel ist das `jederBonus()` mit der Gruppe `gr`.
- Dazu: automatische Backups (`BACKUP`, vier Zeiten und eines vor einem Update), Performance Mode, Stat Breakdown in den Settings.

### Automation (Schalter: Settings, Reiter Automation; Liste `AUTOS`, ausgeschaltete in `s.autoAus`)
| Ascension | automatisch |
|---|---|
| 0 | Auto Multiplier, Auto Rebirth, Auto Super |
| 1 | Auto Mine (Mine Upgrades) |
| 2 | Auto Evolution, Auto Dust (Rune Upgrades), Auto Tree (`h4`) |
| 3 | Passive Prestige, die letzte |

Ein Klick statt vieler: „Alle kaufen“ (Mine, Rune Upgrades, Prestige), „Alle abholen“ (Achievements), „Fuse All“ mit Popup (Asc 3).
Von Hand: Runes-Menü öffnen, Condense, Dungeon Rebirth, Prestige, Ascension, Challenges, Events, Achievements, Fusion, Transcendence-Anteil.

### Stabilität und Dungeon vom 28.12.2026 (Einzelheiten und Zahlen: `DUNGEON-UPDATE-REPORT.md`)
- **Speicher:** `FV` (Format) und `SV` (Aufbau) in `logic.js`. Sicherungen je Anlass, ohne geprüfte Sicherung kein Reset (`gesichert()`), Datei laden und speichern.
- **Mine:** `mineStep()` rechnet jedes Ereignis zeitgenau, egal wie lang der Schritt ist. Felder behalten ihren Wurf `u` beim Tiefenwechsel und Neuladen.
- **Handarbeit-Challenge:** `autosFrei(s)` und `autoLaeuft(s,id)` halten jede Automation an.
- **Stage-Wechsel:** `dgStufe()` von Hand (setzt `g.ziel`), `dgWechsel()` für alles. Leben, Respawn und Angriffszeiten laufen weiter. Nach Niederlagen wächst die Wartezeit bis zum neuen Versuch.
- **Equipment:** `gibItem()` nimmt ganz oder gar nicht auf. `schwaecher()` überspringt die volle Rechnung, wenn ein Fund in keinem Wert besser ist.
- **Chests:** `dgOpen()` zieht Mengen gebündelt mit denselben Chancen wie einzeln. Auto Open ab 15.000 Kills.
- **Enchant Stones** hießen früher Enchant Tokens, intern weiter `tok`. Chancen in `ERARX`.
- **Relic Rune:** `DPACK[1]`, Runen in `DRELIK`, ab Rebirth 1, 1.000 Gems je Roll, bleibt über Rebirth und Condense.
- **Rebirth** endet bei 41 (`RB.max`). **Arena-Boni** ab Highscore 1e60 flacher (`ARENA.knick`, `weich`).
- **Abwesenheit:** `offline()` rechnet in Häppchen, `abw` hält den Rest, `save()` zieht ihn von `s.last` ab.
- **Meldungen:** Einstellungen `mItem`, `mRune`, `mChest`, `mEnch` in `OPT`, Gleiches sammelt `toastSammel()`.

### Historische Messungen vor dem neuen Laufreset. Aktuelle Werte stehen in RUNE-BALANCING.md.
**Aktuell gelten die Zahlen in `RUNE-BALANCING.md` (Zweig `rune-rework-balancing`).** Alles darunter wurde vor dem Runen-Umbau gemessen.

**Stand 28.12.2026, Bot, vier Spielweisen: Ascension 3 nach 2,7 bis 3,3 h, Ascension 5 nach 4,0 bis 4,5 h, Stage 1.000 weitere 15,9 bis 31,5 h später (Mittel 21,4 h).**
Die Tabelle darunter ist überholt: Der Bot rechnete in 1-s-Schritten, und der alte Auto Drill verlor dabei den Großteil seiner Leistung. Mit feinen Schritten brauchte auch die alte Fassung nur 4,9 bis 5,3 h bis Ascension 5.

Alte Messung vom 27.12.2026:
| | Gesamtzeit, vier Spielweisen |
|---|---|
| Ascension 1 | 0,8 bis 1,0 h |
| Ascension 2 | 1,8 bis 2,1 h |
| Ascension 3 | 3,5 bis 3,9 h |
| Ascension 4 | 6,0 bis 6,4 h |
| Ascension 5 | 7,9 bis 8,3 h |

- Umgesetzt als Mischung: Grundwerte `CFG.basis` und `runeBase`, stärkere Boni von Ascension 1, weniger Blöcke je Tiefe (`quotaPlus`, `quotaQuad`), niedrigere Ziele in `ASC`. Erze und Upgrades ab Ascension 3 liegen früher, damit sie vor dem nächsten Ziel kommen. Längste Pause zwischen Meilensteinen 30 Minuten.
- Dungeon (`src/dgbot.js`), Zeit ab Ascension 5 bis Stage 1.000:

| Spielweise | Läufe | Dauer |
|---|---|---|
| gemischt, offensiv, ausgewogen | 8 | 14,8 bis 26,7 h, Mittel 22,1 h |
| Bosse farmen | 2 | 13,2 und 19,9 h |
| nur defensiv (vor der letzten Senkung des Boss-Loots) | 2 | 35,5 und 40,4 h |

- Nach dem Ausbau vom 28.12. (vier Spielweisen mit Condense, zwei davon mit dem ganzen Ausbau): Ascension 3 nach 3,2 bis 3,8 h, Ascension 5 nach 7,6 bis 8,25 h. Stage 1.000: 4 Läufe, 14,6 bis 28,2 h, Mittel 20,8 h (alte Fassung zur selben Zeit: 21,4 bis 27,8 h, Mittel 24,4 h). Das liegt in der Streuung, der Ausbau macht es eher etwas schneller.
- Dungeon Rebirth: je Lauf 1,4 bis 2,4 h, weil Multi-Stage, Dungeon Runes und Chest-Funde bleiben. Farmen gibt 3.500 bis 6.300 Enchant Stones je Stunde, ein Divine im Mittel alle 11 bis 20 h.
- Von Stage 1.000 bis 2.000 mit Ascension 6 (ohne Rebirth, vor dem Ausbau): 6 Läufe, 6,4 bis 9,3 h, Mittel 7,5 h.
- Nachmessung vom 28.12. mit dem langsameren Wachstum ab Stage 500: 11 Läufe bis Stage 1.000, 14,2 bis 38,2 h, Mittel 22,7 h. Es macht bis 1.000 keinen messbaren Unterschied, weil dort Siege und Funde bremsen.
- Bis Stage 100 rund 3 h, 250 rund 11 h, 500 rund 18 h. Glück bei den Funden macht viele Stunden aus, einzelne Läufe sagen wenig: immer mehrere messen. AFK ist mit den neuen Werten nicht gemessen.
- Der Bot kauft und tauscht ohne Pausen perfekt. Menschen brauchen spürbar länger. Kein Mensch hat die Fassung bisher ganz durchgespielt.

### Dungeon-Balance ohne Weapon Pity (28.12.2026)

Nur neue Ausrüstung erhält feste Hauptwerte und zufällige Nebenwerte aus dem verbleibenden Typ-Pool. Common 1+0, Uncommon 1+1, Rare/Epic 2+1, Legendary/Mythic/Divine 3+1. Bei vier möglichen Werten steht bei vier Slots die Auswahl fest, die Stärke bleibt zufällig. Alte Items, Verkaufsformel und Typgewichte bleiben erhalten. Keine Schwertgarantie und kein Smart Loot.

- Die früheren Faktoren 1,116 und 1,113 wurden am 29.12. ersetzt. Die aktuelle HP-Kurve steht oben bei WEG.
- Beim Erreichen von Stage 50 bzw. 100 gibt es den ersten Multi-Hit bzw. Multi-Kill im Wooden-Slot, falls der jeweilige Bonus noch ganz fehlt. Keine zusätzlichen Slots.
- Pro Kistenart spätestens nach 1.000 Öffnungen Multi-Hit und nach 2.000 Multi-Kill. Normale Chancen bis dahin. Bestehende Zähler und bisherige Höchststufe werden beim Laden berücksichtigt.
- Bot mit kluger Ausrüstungswahl bis Stage 1000, 36 simulierte Läufe der Variante mit Chest Pity allein: im Mittel 10,11 h, Spanne 8,52 bis 12,78 h. Vier Kontrollläufe mit den eingebauten Regeln reproduzierten die jeweiligen Zeiten.
- **Coin Multiplier (Wunsch des Nutzers):** alle 10 Level zusätzlich ×1,25 auf Dungeon Coins (`zehn` in `DUPS`, `upZehn()`), bei Level 100 also ×9,31. Kosten und Höchstlevel unverändert, gilt sofort auch für alte Stände. Verkaufswerte neuer Funde wachsen mit, gespeicherte bleiben. Andere Upgrades haben den Bonus bewusst nicht: Mit allen fiele Stage 1.000 laut ChatGPT auf rund 3 h. Je 18 Bot-Läufe ohne/mit Bonus: Stage 100 2,0/2,3 h, 250 4,1/4,0 h, 500 7,0/6,5 h, 1.000 9,8/9,2 h (Standardfehler 0,1 bis 0,3 h), keine Wand über 1 h.

### Yin & Yang – Testzweig ab Ascension 6

Balance, Dao 1–20, Empowerment und zwei eigene Packs ab Dao 5. Taste Y. Produktion ab Freischaltung im Hintergrund, ab Dao 10 wahlweise 50/50. Dao löscht beide Guthaben und lokale Upgrades, erhält Kopien und externe Fortschritte. Nur ein Yin/Yang-Pack gleichzeitig, unabhängig von normalen Runen. Preise je Roll in eigener Währung, Skill-Preise je Seite. Überschuss gibt normalen Dust. Globale Einstellung für ausgeblendete maximierte Upgrades.

**Balancing (28.12.2026):** Runen mit mehreren Boni, Ziele ab Dao 6 angehoben, gemessen mit `runYin()` in `src/yybot.js`, Zeiten in `RUNE-BALANCING.md`. In src/logic.js stehen die Tabellen in YIN (ziel pro Seite, rang, lokal, emp, empPreis, empAb, skills, odds, cap, dust, runen). Formeln in yyRate, yyDaten, yyChance, yyFaktor, yySpezial und yyTick. Condense verbucht gewichteten Dust beim Umwandeln in src/ausbau.js. GUI in src/ui.js und src/yin.css. Aktiver Test ohne optimierte Käufe erreichte alle 20 Ränge, keine Zeitgarantie. Spätere Balance gegen Main World, Dust und Offline-Ertrag prüfen. Keine Harmony. Bisherige Dungeon- und Ascension-Anforderungen und bisherige Packpreise in dieser Änderung unverändert.

## 4. Offen
- Nach dem Laden älterer Stände kann Zurückgehen im Dungeon nötig sein. Oberhalb von Stage 1.000 wächst das HP-Verhältnis zum Zwischenstand nicht mehr weiter. Messungen in `RUNE-BALANCING.md`.
- Zweig `rune-rework-balancing` ist nicht freigegeben, `index.html` und `main` sind unverändert.
- Verkauf von Equipment: Weit oben (ohne Rebirth ab etwa Stage 1.750) gibt es weniger Coins als vor dem Umbau, siehe Abschnitt 3.
- **Entscheidung des Nutzers:** Ascension 5 kommt nach gut 4 h statt nach 8 h, Ascension 4 bis 5 dauert nur rund 0,2 h. Stellschrauben: Ziele in `ASC`, `quotaPlus`, `quotaQuad`. Nichts geändert.
- Icons der Relic Runes sind Platzhalter.
- Kopfzeile bei Ascension 3 auf Desktop angepasst. Mobil horizontal scrollbar. Auf echten Geräten noch prüfen.
- Nur aufgefallen, nicht geändert: Haken an gekauften Tree-Knoten unsichtbar (Grün auf Grün); unentdeckte Rune ist im Detailfeld ein schwarzer Kreis.
- Tempo mit echtem Spielen vergleichen. Alle Zahlen ab Ascension 4 sind erste Schätzungen.
- In 3 von 8 normalen Dungeon-Läufen gab es eine Wand über 1 h (meist gut 1 h, einmal 2,9 h, um Stage 170 bis 190). Stellschraube: `WEG.hp` ab Stage 100.
- Für Ascension 6 waren auch höhere Rune-Caps und spätere Softcaps bei den Buttons im Gespräch. Nicht gebaut: Doppelte Rune-Caps machten den Dungeon in der Simulation viel zu schnell.
- In der Arena liegen offensiv, ausgewogen und defensiv im Score eng beieinander (offensiv leicht vorn, defensiv schafft höhere Schwierigkeiten).
- Sehr hohe Highscores (ab etwa 1e40) geben große Boni: Im Bot wachsen Prestige Points dort um rund eine Zehnerpotenz je Stunde. Nach Ascension 6 ist das Hauptspiel nur grob gemessen.
- GUI für Dungeon, Ore Index und Mine-Reiter ist funktional, das Design macht der Nutzer. Figuren: `pixelHero()`, `pixelRoom()`, Icons: `dungeonArt()` in `src/dungeon-ui.js`, CSS am Ende von `rahmen.html`.
- Handy-Ansicht nur per Screenshot geprüft (390 und 500 px), nicht auf einem echten Gerät.

- Schnelles Klicken und Ziehen in der Mine bringt seit dem Leistungsumbau mehr Credits, weil jeder Treffer zählt (Zahlen in `OPTIMIERUNG.md`). Mit echtem Spielen prüfen, ob die frühe Mine dadurch zu schnell geht.

## 5. Dateien
| Pfad | Inhalt |
|---|---|
| `index.html` | **die einzige Spielfassung, live, spielt der Freund.** Wird mit `build.py freigabe` gebaut, nur wenn der Nutzer freigibt |
| `neu.html` | Testfassung aus `build.py`, nur lokal, steht in `.gitignore` |
| `src/logic.js` | Regeln und Balancing-Tabellen, ohne Oberfläche |
| `src/dungeon.js`, `src/dungeon-ui.js` | Dungeon: Regeln und Tabellen, Oberfläche |
| `src/ausbau.js`, `src/ausbau-ui.js` | Milestones, Auto Equip, Loadouts, Auto Sell, Condense, Bestiary, Rebirth, Enchantments: Regeln, Oberfläche |
| `src/mine-ui.js` | Mine: Ansicht, Felder, Eingabe mit Maus und Touch |
| `src/ui.js`, `src/dev.js` | übrige Oberfläche, Spielschleife, Speichern; Testmodus (F8) |
| `src/rahmen.html` | HTML, CSS, Bilder und Schrift, mit Platzhaltern für die JS-Dateien |
| `src/build.py`, `src/bot.js`, `src/dgbot.js`, `src/yybot.js`, `src/sim.py` | bauen, Tempo messen |
| `src/tempo.py` | Tempo bis Ascension 5 mit festen Seeds und vier Spielweisen, mit Mittel, Median, Perzentilen |
| `RUNE-BALANCING.md` | alle Runen-Boni, Kosten, geänderte Ziele, Zeiten vorher und nachher |
| `test/run.py`, `test/tests.js` | Tests in Firefox und Edge, Screenshots |
| `test/rundgang.py` | geht in vier Größen offline durch alle Ansichten und drückt jeden Knopf |
| `src/browser.py` | findet Firefox und Edge oder Chrome, eigene Pfade über `FIREFOX` und `EDGE` |
| `test/staende.json` | alte Spielstände für die Tests |
| `DUNGEON-UPDATE-REPORT.md` | Bericht zum Stand vom 28.12.2026 mit Status je Fehler |
| `test/perf.py` | misst Trefferquote, Bildzeiten und Last mit echten Eingaben, auch zwei Fassungen im Vergleich |
| `ROADMAP.md` | was fertig ist, was offen ist, Entscheidungen zum Balancing |
| `OPTIMIERUNG.md` | Auftrag, Umsetzung und Messwerte des Leistungsumbaus |
| `KONTEXT.md`, `CLAUDE.md`, `AGENTS.md` | dieser Kontext, Regeln für Claude, Regeln für ChatGPT/Codex und andere |

## 6. Technische Regeln
- `render()` baut die Menüs alle 120 ms per DOM-Abgleich, `live()` bewegt Leisten und Zahlen pro Bild. Klicks laufen über `data-a` und `ACT`.
- **Spielstände müssen gültig bleiben:** Schlüssel und IDs nicht umbenennen, neue Felder in `newState()`, Prüfung in `mergeState()`. Firefox speichert je Dateipfad.
- Eine einzige HTML-Datei, keine Abhängigkeiten.
- **Zwei Speicher:** In `src/` stehen die Schlüssel `findling-save`, `-opt`, `-dev`, sie gelten in `index.html`. `build.py` macht daraus für `neu.html` `button-runes-neu-…`. Die gelöschte `overkill.html` nutzte `button-runes-overkill-…`, ihre Stände liegen noch im Browser der Spieler. Settings, „Frühere Fassungen“ lädt sie und die aus `neu.html` (`alteStaende()` in `ui.js`), mit Vorschau und Sicherung. Die alten Einträge werden nur gelesen.
- **Freigabe** (nur auf ausdrücklichen Wunsch des Nutzers): `python -X utf8 src/build.py freigabe` schreibt `index.html` mit den alten Schlüsseln, bestehende Stände laufen weiter.
- Testmodus: F8 oder Settings, Knopf „Testmodus öffnen“ (auch für Geräte ohne Tastatur).
- Nach jeder Änderung an `s.dg` außerhalb von `dungeon.js` `dgNeu()` rufen, sonst gelten alte Werte.
- `dungeon-ui.js`, `ausbau-ui.js` und `mine-ui.js` stehen vor `ui.js` und dürfen beim Laden nichts daraus benutzen.
- Ein Bild läuft so: `tick()` rechnet, `haltTick()` wiederholt gehaltene Buttons, `renderBald()`-Wünsche werden einmal gebaut, `minenBild()` zeigt geschlagene Felder, `live()` bewegt Leisten und Zahlen. Eingaben rechnen sofort, zeigen aber erst im Bild; darin nie direkt `render()` aufrufen.
- Wer `data-num` oder `data-bar` am DOM vorbei an `put()` einfügt, ruft danach `domNeu()` auf. Laufende Zahlen nur mit `schreibText()` setzen: `textContent` lässt den Browser alle `:has()`-Regeln neu rechnen.
- Mit `data-eigen="name"` lässt `put()` den Inhalt eines Elements in Ruhe. So gehören die Felder der Mine allein `wandBild()`.
- Mine-Eingabe: Druck und neu berührtes Feld schlagen sofort, dasselbe Feld frühestens nach `HALTEN` ms wieder (außer bei neuem Druck). Keine Sperre über verschiedene Felder legen.
- `runeDef()`, `tileChancen()` und `runenEffekt()` nutzen feste Tabellen, weil sich `POOLS` und `ASC` im Lauf nie ändern.
- Neue Automation: Tree-Eintrag, ID in `AUTOS`, Aufruf in `step()`, Platz in `ORT` (`ui.js`).
```
python -X utf8 src/build.py                       neu.html zum Testen bauen, mit freigabe dahinter index.html
python -X utf8 test/run.py                        alle Tests an neu.html, nur=Regex für eine Auswahl, datei=index.html für die Spielfassung
python -X utf8 test/rundgang.py                   alle Ansichten und Knöpfe in vier Größen
python -X utf8 test/run.py bilder                 Screenshots nach test/bilder/
python -X utf8 src/tempo.py seeds=10               Tempo bis Ascension 5 mit festen Seeds, nach jeder Balancing-Änderung
python -X utf8 src/sim.py std=17 halt=3 ms=45000  Tempo bis Ascension 3, ältere Messung
python -X utf8 src/sim.py dungeon=1 std=250 ms=40000 bis=1000 arten=klug  Tempo im Dungeon, verkauf=1 misst den Anteil der Verkäufe, auto=1 spielt mit Auto Equip und Auto Sell (klug, off, def, bal, afk, boss; klug3 = mit 3 permanenten Funden je Art)
python -X utf8 src/sim.py builds=1 arten=x        Builds in der Arena vergleichen
```
`overkill=1` rechnet mit Overkill Mining (Zahl = Faktor), die Zeile ENGPASS zeigt je Ascension, welche Voraussetzung zuletzt fertig war. `patch=datei.js` probiert Werte aus, ohne `logic.js` zu ändern; `snap` und `ev` zeigen Verlauf und Ereignisse.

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
| 27.12.2026 | Claude | Balancing nach Vorgabe: Ascension 3 nach 4 h, Ascension 5 nach 8 h, Stage 1.000 nach 30 h (Variante C und 3). Boss-Loot von den Siegen je Stage getrennt | ja, 107 Tests je in Firefox und Edge, Neuladen, Tempo per Bot |
| 28.12.2026 | ChatGPT | Pixel-Art für alle 63 Ausrüstungsicons und austauschbare Rüstungsteile, Zweihänder mit kürzerer Klinge und beiden Händen am Griff. Atlas in src/rahmen.html, Darstellung in src/dungeon-ui.js. Spielregeln und index.html unverändert. | Chromium, 108 Tests zweimal bestanden, Ansichten bei 1600×900, 1280×720, 1180×820 und 390×844 geprüft. Kein echtes Mobilgerät. |
| 28.12.2026 | ChatGPT | Zweihandpose mit angewinkelten Armen und versetzten Panzerhandschuhen am Griff. Nur Darstellung. | 108 Tests bestanden, sieben Seltenheiten in Chromium geprüft. |
| 28.12.2026 | Claude | Gegner wachsen ab Stage 500 langsamer, Ascension 6 (Limit Break) ab Stage 1.000. **Vom Nutzer freigegeben:** `index.html` ist jetzt dieselbe Fassung wie `neu.html`. Die alte Live-Fassung liegt in Commit 1995023 | ja, 112 Tests je in Firefox und Edge, Neuladen, Tempo per Bot, Spielstände der alten `index.html` aus Ascension 0, 1, 3, 4 und 5 in der neuen geladen. Nicht auf echtem iPad |
| 28.12.2026 | Claude | Ausbau in `neu.html`: Automation läuft im Runes-Menü weiter, Backups, Performance Mode, Stat Breakdown, Milestones, Auto Equip, Loadouts, Auto Sell-Filter, Mining-Automation, Condense, Bestiary, neue Voraussetzung für Ascension 6, Dungeon Rebirth, Enchantments mit Storage. `index.html` unverändert | ja, 162 Tests je in Firefox und Edge, Neuladen, Tempo per Bot, Screenshots 1600x900, 1280x720 und 390x844. Nicht auf echtem Gerät, von keinem Menschen durchgespielt |
| 28.12.2026 | Claude | Großes Update nach Auftrag des Nutzers in `neu.html`: Speicher, Mine, Dungeon-Fehler, Equipment, Chests, Enchant Stones, Relic Rune, Rebirth-Ende, Arena, Leistung, Meldungen, Handy-Ansicht. Bericht in `DUNGEON-UPDATE-REPORT.md`. `index.html` unverändert | ja, 215 Tests je in Firefox und Edge, Neuladen, Rundgang in vier Größen, Tempo per Bot. Nicht auf echtem Gerät, von keinem Menschen durchgespielt |
| 28.12.2026 | Claude | Overkill Mining nach Auftrag des Nutzers als eigene Kopie `overkill.html`. `neu.html` und `index.html` unverändert, der Zweig `gui-refined-classic` ist nicht eingebaut | ja, 229 Tests je in Firefox und Edge, Neuladen, Rundgang in vier Größen, Leistung und Tempo gegen `neu.html`. Nicht auf echtem Gerät, von keinem Menschen durchgespielt |
| 28.12.2026 | ChatGPT | Separate GUI-Kopie auf gui-refined-classic. Dunkle Kaufbuttons, Währung einmal je Reihe, einheitliche Karten und Navigation. Spielregeln und Speicherformat unverändert. | Chromium, 215 Tests erfolgreich. Ansichten in vier Größen geprüft, F8 geöffnet. |
| 28.12.2026 | ChatGPT | Claim und Ascension prüfen mit heller Goldschrift auf dunklem Grund. Allgemeine Kleinbutton-Regel nimmt Claim aus. | Chromium, 215 Tests, beide Aktionen bei 1600×900 und 390×844 geprüft. |
| 28.12.2026 | ChatGPT | GUI-Branch mit Overkill zusammengeführt. Beide Entwicklungsfassungen mit einheitlichen Aktionsfarben und Hover-Rahmen. | Chromium einzeln ohne Fehler, Kontraststichprobe je 40 Ansichten bei 1600×900 und 390×844. Keine echten Mobilgeräte. |
| 28.12.2026 | Claude | Zweig `equipment-economy`: Verkaufswert aus den Coins der Gegner, fester Wert je Item, Übernahme alter Items, Sell Value im Detail, Vorschau bei Alle verkaufen, Farm-Statistik mit Verkäufen. `main`, `gui-refined-classic`, `index.html` und GitHub Pages unverändert | ja, 242 Tests je in Firefox und Edge für `overkill.html`, dieselbe Reihe ohne Overkill-Tests für `neu.html`, Neuladen, Rundgang in vier Größen, Leistung gegen den GUI-Zweig, Wirtschaft und Tempo per Bot. Nicht auf echtem Gerät, von keinem Menschen durchgespielt |
| 28.12.2026 | Codex | Dungeon-Balance auf `equipment-economy` mit gestaffelten Stats, Stage- und Kistengarantien, ohne Weapon Pity. Verkaufsvergleich über fünf Startwerte mit unveränderter Toleranz. | Chromium, beide Builds ohne Fehler, Kistenansicht bei 1600×900 und 390×844, vier Bot-Läufe bis 1000. Kein echtes Smartphone. |
| 28.12.2026 | Claude | Coin Multiplier gibt alle 10 Level zusätzlich ×1,25, auch im Stat Breakdown. Auf dem Stand von ChatGPT ohne Weapon Pity | ja, 251 Tests für `overkill.html` und 220 für `neu.html` je in Firefox und Edge, Neuladen, Rundgang in vier Größen, 36 Bot-Läufe. Nicht auf echtem Gerät |
| 28.12.2026 | Claude | **Vom Nutzer bestimmt:** Die Fassung mit allem Neuen ist die einzige und jetzt `index.html`. `neu.html` und `overkill.html` aus dem Repo entfernt, alle Zweige außer `main` zusammengeführt und gelöscht. Alte Fassungen bleiben in der Historie, die vorige Live-Fassung in Commit 93798b3 | ja, `index.html` mit 251 Tests in Firefox und Edge, Neuladen, Rundgang in vier Größen, Stand aus der vorigen Live-Fassung geladen. Nicht auf echtem Gerät |
| 28.12.2026 | Claude | Auf Wunsch des Nutzers: Stände aus den gelöschten `neu.html` und `overkill.html` in den Settings übernehmen, live in `index.html` | ja, 252 Tests in Firefox und Edge, Rundgang in vier Größen, Stände aus beiden alten Dateien geladen. Nicht auf echtem Gerät |
| 28.12.2026 | Codex | Testzweig Yin & Yang für Ascension 6, vier Ansichten, erste Zahlen und globaler Max-Filter. Live-Fassung unberührt. | Chromium 255 OK-Einträge ohne Fehler, F8, 1600×900, 1280×720 und 390×844, Klicktests und Dao 20 per Simulation. Kein echtes Smartphone. |
| 28.12.2026 | Claude | Zweig `rune-rework-balancing` auf `yin-yang-ascension-6`: alle Runen mit mehreren Boni und eigenen Caps, Öffnungskosten je Pack, neue Detailansicht, höhere Preise und Ziele, SV 5, Mess-Bot mit Seeds. `main` und `index.html` unverändert | ja, 269 Tests je in Firefox und Edge, Neuladen, Rundgang in vier Größen, Leistung, 240 Läufe im Hauptspiel, 60 im Dungeon (halb alt, halb neu), Yin & Yang mit 30 Seeds je Fassung und Gegenprobe. Nicht auf echtem Gerät, von keinem Menschen durchgespielt |
| 28.12.2026 bis 29.12.2026 | Claude | **Zwischenstand** auf `rune-rework-balancing`: Ascension 6 ab Stage 250 mit Dungeon-Reset, Ascension 7, Auto Upgrade, Auto Level, Meilensteine der Coin-Upgrades, neue Gegner-HP, SV 6, Bot für den ganzen Ablauf. Balancing und Doku offen, Abschnitte oben beschreiben noch den Stand davor | nein, je Browser 256 Tests OK und 13 Fehler, nicht einzeln untersucht |
| 29.12.2026 | Codex | Ascension 5–7 auf rune-rework-balancing. HP, PP, Dao-Ziele, Transferpreise, Messbot und Stufenübersicht angepasst. Tests und Messreihen in RUNE-BALANCING.md. |
| 29.12.2026 | Claude | Fassung von ChatGPT (1fbddd3) übernommen. Auf Wunsch des Nutzers liegt der Bau davon als `neu.html` auf `main` neben `index.html`, zum Testen am Handy über GitHub Pages, eigener Speicher. `index.html` unverändert. Nach der Freigabe wieder löschen | ja, 275 Tests je in Firefox und Edge, Rundgang in vier Größen, Leistung. Tempo und alte hohe Stände nicht nachgemessen |
| 29.12.2026 | Codex | Farm-Modus ab 100 Kills, Fortschritt ab 500, kostenloser Transfer. Erste Yin-/Yang-Kopie gibt bei mehrstufigen Produktionsboni 25 % des jeweiligen Bonus, danach linear bis zum bisherigen Cap. Frühere Dao-Zeiten sind überholt. |

## 29.12.2026 – Gerätewechsel
Auf Wunsch beide Pages-Fassungen und die private Spielseite gemeinsam aktualisieren. index.html und neu.html behalten getrennte lokale Schlüssel. In Settings gibt es einen komprimierten Transferlink mit Vorschau und Sicherung vor Übernahme. Privat halten, der Link enthält den Stand. Auf der privaten Spielseite zusätzlich freiwilliger Konto-Sync über /api/spielstand mit Versionsvergleich alle 30 s. Bei Konflikten bleibt der lokale Stand erhalten. F8 ist ausgeschlossen. SV 6 bleibt unverändert.

## Dao-Automatik
Ab Dao 5 startet 50/50, einseitiger Fokus bleibt bis Dao 9 möglich. Ab Dao 10 produzieren beide Seiten gleichzeitig zu je 100 %. Auto Buy kauft jede Sekunde Upgrades mit Freischaltung vor Dao 10. Die drei Schalter bleiben beim Aufstieg erhalten. Ab 95 % des Ziels pausieren automatische Käufe für die betreffende Seite. Runenrollen und Dao-Aufstieg bleiben separate Aktionen.
