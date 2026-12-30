# 04 · Runen, Dungeon, Equipment, Arena und Bestiary

Ideen R, D und E aus [02](02-IDEENSAMMLUNG.md), hier mit Ablauf und Begründung. Eigene Einschätzung, wo nichts anderes steht. Spoiler: ja.

# Teil 1 · Runen

## Condense: das wichtigste Runen-Problem

**Ist es sinnvoll, seltene Runen mit Stunden Farmzeit beim Condensen zu verlieren? Zwischen Ascension 7 und 8 nein. Danach ist es fast egal, aber niemand weiß das.**

| Zeitpunkt | Verlust | Gewinn | Urteil |
|---|---|---|---|
| A3 bis A6 | Kopien, die in Minuten zurück sind | gut spürbar | funktioniert wie gedacht |
| **A7 bis A8** | die zehn neuen Runen, alle 18 brauchten rund 9 h | mittel | **Falle.** Richtige Strategie ist, den Knopf nie zu drücken |
| ab A8 | nach rund 6 Sekunden sind im gemessenen Stand alle Kopien wieder voll | ungefähr doppeltes Eternity-Tempo | **bester Klick des Spiels**, sieht aber wie die Falle davor aus |

### Lösungen im Vergleich

| Lösung | Regel | Condense behält Bedeutung? | Schwäche | Note |
|---|---|---|---|---|
| **R1 Rune Memory** | Je seltene Rune einmal mit Condensed Dust freischalten, danach bleibt sie beim Condense. Preise 1e10 bis 1e20 | ja, sogar mehr: Condensed Dust bekommt eine Ausgabe | Condensed Dust wirkt heute durch Besitz. Deshalb „erreicht“ statt „bezahlt“ | **9** |
| **R14 Vorschau** | alte und neue Boni, dazu Rückkehrzeit je Rune aus der ETA | ja | löst das Verstehen, nicht den Verlust | **9** |
| R2 Auto Condense | läuft ab Faktor 10 | ja | erst nach R1 oder ab A9. Braucht deine Ausnahme, siehe [06](06-QUALITY-OF-LIFE.md) | 8 |
| S16 | ab Eternity 50 kein Kopienverlust | nein, nur noch ein Knopf | erst als Abschluss | 7 |
| Kopien halbieren statt löschen | – | ja | seltene Runen haben oft eine einzige Kopie, halb ist null | 4 |
| Condense ohne Verlust ab sofort | – | nein | kein Reset, keine Entscheidung | 2 |

**Empfehlung:** R14 sofort, R1 als kleines Update, R2 mit Ascension 9, S16 frühestens mit Ascension 10.

**Vorsicht beim Bau.** Wer Condense entdeckt, erreicht Eternity 100 nach 4,6 statt 7,6 h und Eternity 175 nach 5,8 statt 14,5 h (aktiv, [09](09-SIMULATIONEN.md)). Neue Anforderungen immer mit Condense messen, sonst sind sie zu klein.

## Volle Packs wieder interessant machen

| Baustein | Für | Regel | Beispiel |
|---|---|---|---|
| **R4 Pack-Meisterschaft** | volle Packs | ein Effekt je Pack, kein Faktor | siehe unten |
| **R3 Ascended Caps** | riesige Kopienmengen | zweite Leiste mit neuem Bonus, Ziel 1.000-mal Cap. Für die 40 alten Hauptrunen, nicht für die zehn neuen | Moss Rune, zweite Leiste: Auto Multiplier drückt doppelt |
| **R8 Neue Runen** | Hauptpacks bei Ascension 9 | je Pack eine, nur aus bezahlten Rolls | siehe [07](07-ASCENSION-9-10.md) |
| **R6 Dust Upgrades II** | 60 Zehnerpotenzen Dust | acht Upgrades ab 1e80 auf schwache Systeme | Fusion Cost ×0,9, Auto Drill, Ore Luck, Enchant Stones |
| **Y6 Runen-Paare** | Yin- und Yang-Pack | neun Paare | siehe [05](05-MAIN-WORLD-UND-DAO.md) |
| R7 Fusion-Partner | Fusion | zwei Runen teilen ihren kleineren Hauptbonus | zurückgestellt bis nach Ascension 9 |
| R11 Relic Runes einschmelzen | Dungeon- und Relic-Überschuss | Enchant Stones | erst sinnvoll, wenn E8 Stones braucht |
| R12 Sammelalbum | Glitched und seltene Funde | Datum und Rolls bis zum Fund | reine Anzeige |

**Pack-Meisterschaft**

| Pack | Voll bei | Effekt |
|---|---|---|
| Forest | alle 10 Runen am Cap | Nach Prestige bleiben Multiplier und Rebirth auf 1 % |
| Abyss | " | ein weiteres Pack rollt zugleich |
| Volcanic | " | Evolution bleibt beim Prestige vollständig stehen |
| Celestial | " | Transcendence-Schwellen wirken auch auf Global Rune Speed |
| Void | " | Fuse All kostet eine Fusionsstufe weniger Kopien |
| Glitched | gefunden | im Menü wechselt ein zufälliges Runensymbol, das beim Antippen eine kleine Geschichte zeigt. Bewusst ohne Nutzen |

**Wirkung auf andere Systeme**

| Prüfpunkt | Ergebnis |
|---|---|
| Rune Effect | R3 fügt Boni hinzu, die Rune Effect wieder verstärkt. Deshalb zweite Leisten nur als Regeln, nicht als weitere Faktoren |
| Rune-ETA | R4 (Abyss) ändert die Zahl der Packs, das kennt `eta.js` schon. R3 braucht „nächste Leiste“ als neues Ziel |
| Yin & Yang | unberührt, eigene Packs |
| Zukünftige Ascensions | Anforderung „alle Runen“ nur einmal nutzen, das war Ascension 8 |

# Teil 2 · Dungeon

## Was Rebirth 20 freischalten könnte

| # | Möglichkeit | erweitert Bestehendes | Dafür | Dagegen | Note |
|---|---|---|---|---|---|
| 1 | **Mine Reforge** (D1) | Mine | löst die größte Lücke, Zeitpunkt passt: Rebirth 20 fällt kurz vor Ascension 8 | Belohnung liegt außerhalb des Dungeons | **9** |
| 2 | Boss-Mechaniken (D2) | Stages | Bosse sind heute nur größer | Auto Rebirth darf nicht hängen bleiben | 7 |
| 3 | Seltene Chest-Regeln (D9) | Chests | 35 von 35 Funde sind voll | kleiner Moment | 8 |
| 4 | Begleiter (D11) | Bestiary | sichtbar und persönlich | braucht D4 | 7 |
| 5 | Zweite Arena-Reihe (D10) | Arena | Arena bleibt relevant | besser bei Rebirth 30 | 7 |
| 6 | Doppelte als Fundament (E8) | Enchantments | gibt späten Funden Sinn | erst später genug Doppelte | 8 |
| 7 | Spätzweig im Prestige Tree (P1) | Hauptspiel | stark | passt besser zu PP und Ascension 8 | 7 |
| 8 | Dungeon-Vertrag (D13) | Rebirth | freiwillige Aufgabe | wenige nutzen ihn | 7 |
| 9 | Neue Relic Runes | Relic Pack | einfach | mehr vom Gleichen | 5 |
| 10 | Erbstück (E5) | Equipment | persönlich | ab 100 Rebirth-Sekunden ohnehin neues Equipment | 6 |
| 11 | Endloser Turm (D7) | – | langes Ziel | gleichförmig | verworfen |
| 12 | Zweites Dungeon mit eigenen Regeln | – | viel Inhalt | neuer Tab, neue Währung | verworfen |

**Soll Rebirth 20 etwas außerhalb des Dungeons freischalten? Ja, hier ist es sinnvoll.**
- Ascension 8 verlangt Rebirth 20 ohnehin. Niemand wird in ein fremdes System gezwungen.
- Der Dungeon hat zu diesem Zeitpunkt genug eigenen Inhalt, die Mine keinen.
- Die Richtung ist eindeutig: Dungeon öffnet Mine. Zurück fließt nichts, was man für den nächsten Rebirth braucht.

**Bedingung:** Das Dungeon-Menü zeigt bei Rebirth 20 deutlich, wohin die Belohnung gegangen ist. Sonst sucht man sie im Dungeon.

## Rebirth 20 bis 41

Heute geben 21 Rebirths je dreimal ×1,2. Sie laufen vollautomatisch und sind in 7 bis 10 Stunden vorbei.

| Rebirth | Vorschlag | Warum |
|---|---|---|
| 20 | Mine Reforge | siehe oben |
| 25 | Chest-Regeln (D9) | Chests öffnen sich im Bericht mit den besten Funden |
| 30 | Arena-Herausforderer (D10) | Arena bekommt ein Ziel neben dem Rekord |
| 35 | Zweite Fährte im Bestiary (D4) | Sammlung beschleunigt sich |
| 41 | **Meisterfigur**: Dungeon läuft als Hintergrund, Rebirth und Loadout entfallen, alle Dungeon-Währungen fließen weiter | würdiger Abschluss, gibt Aufmerksamkeit frei |

**Was macht Rebirth 41 langfristig relevant?** Nicht noch mehr Rebirths, sondern dass er etwas **beendet**. Danach arbeitet der Dungeon für andere: Stones, Bestiary, Arena.

## Über Stage 5.000 hinaus (nur Möglichkeit)

| Frage | Antwort |
|---|---|
| Technisch | bis etwa Stage 7.500 ohne Umbau, danach werden Gegner nicht mehr stärker |
| Spielerisch | nur mit neuen Zonenregeln (D2). Rebirth 41 verlangt selbst schon Stage 5.000, danach fehlt jedes Ziel, das man noch ansteuern könnte |
| Belohnung | neue Bestiary-Zone und Erzvarianten statt besserer Items |
| Wiederverwendbar | Boss-Regeln, Loadout-Rollen, Verträge, auch nach dem großen Reset |
| Dauerhaft automatisch | Auto Equip, Sell, Open, Upgrade, Level, Rebirth |
| Für A9 oder A10 nötig? | **nein** |

# Teil 3 · Equipment und Enchantments

**Wie lange bleibt Equipment relevant?**

| Phase | Rolle |
|---|---|
| bis Rebirth 20 | trägt jeden Rebirth |
| Rebirth 20 bis 41 | wird bei jedem Lauf ersetzt, Enchantments wandern mit |
| nach Rebirth 41 und Stage 5.000 | nur noch die Hauptspielboni der Enchantments zählen |

Damage von Items ist danach bedeutungslos, **der Enchant-Effekt im Hauptspiel** nicht. Dort sollte jede Erweiterung ansetzen.

| Problem | Lösung | Ablauf |
|---|---|---|
| Überschüssige Stones | läuft über E8 und E1 | Auto Enchant verbraucht sie, solange etwas offen ist |
| Überschüssige Divine | **E1 Verschmelzen**: drei Divine werden ein Celestial | ein Klick „Alle“, ab Rebirth 10. **Kurs prüfen:** Divine fällt rund 14-mal so oft wie Celestial, 3 zu 1 wäre die Hauptquelle. Besser **20 zu 1** |
| Doppelte Celestial | 10 zu 1 Eternal, entspricht genau dem Verhältnis der Chancen | gleicher Klick |
| Doppelte Eternal | **E8 Fundament**: Hauptspielbonus +20 % je Lage, höchstens fünf | automatisch mit Auto Enchant |
| Schlechte Drops | E2 Schleifen: verkaufte Teile gleicher Rarity heben die Quality des getragenen | keine Klicks |
| Quality | E2, bis 100 % | endet, kein endloser Balken |
| Equipment-Level | nichts Neues | E3 verworfen, entwertet Drops |
| Langfristiges Ziel | volles Eternal-Set mit Fundament | bei gemessenen Stones deutlich über Eternity 175 hinaus |
| Loadouts | **E4 Rollen**: Push, Farm, Arena, Stones | Wechsel von selbst, passend zur Tätigkeit |

**Korrektur an der eigenen Idee E1.** Der erste Entwurf nannte 3 zu 1. Chancen laut `ERARX`: Divine 1 zu 70.000, Celestial 1 zu 1 Mio., Eternal 1 zu 10 Mio. Drei Divine wären rund fünfmal so billig wie ein gerolltes Celestial und würden das RNG ersetzen. Mit 20 zu 1 kämen rechnerisch rund 40 % aller Celestials aus der Verschmelzung, beim Eternal mit 10 zu 1 die Hälfte. Das hilft spürbar, ersetzt den Fund aber nicht.

# Teil 4 · Arena

Fragen zu Sichtbarkeit und Auto Arena sind in [06](06-QUALITY-OF-LIFE.md) beantwortet. Für das Late Game:

- Der Rekord steigt bis Eternity 100 stark (Zehnerpotenz 159 auf 234), danach steht er praktisch still.
- **D10 Herausforderer** gibt ab Rebirth 30 je besiegtem Zonen-Boss einen der vorhandenen Boni eine Stufe höher. Kein steigender Score, sondern acht einzelne Siege.
- Nach Rebirth 41 übernimmt Auto Arena vollständig.

# Teil 5 · Bestiary

**Das vorhandene Bestiary reicht für viele Stunden, man kommt nur nicht heran.** Siege nach 31 h in einem Lauf (aktiv, Eternity 150):

| Zone | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Siege je Gegner | ~80 | ~115 | ~255 | ~520 | ~820 | ~2.100 | ~2.900 | ~17.400 |
| Stufe von 5 | 1 | 2 | 2 | 2 | 2 | 3 | 3 | 4 |

| Erweiterung | Regel | Aufwand |
|---|---|---|
| **D4 Fährte** | ein gewählter Gegner bekommt alle Siege und Multi-Kills zusätzlich. Im Lauf wären das rund 30.000 je Stunde: Stufe 4 in 20 Minuten, Stufe 5 in gut 3 Stunden | klein |
| **D5 Zonen vollständig** | alle sechs Gegner auf Stufe 3 geben eine Regel | klein |
| D11 Begleiter | ein Gegner ab Stufe 3 läuft mit und verdoppelt seinen Bonus | mittel |
| S4 Erzwissen | je volle Zone mehr Erzvarianten in der Mine | klein |
| Varianten-Album | Fundort und Datum je Farbe, keine Boni | klein |

Alle 40 normalen Gegner auf Stufe 4 brauchen damit überschlagen 10 bis 15 Stunden im Hintergrund, auf Stufe 5 weit über 100. Das ist eine **Hochrechnung**. Stufe 5 darf deshalb nie Bedingung für irgendetwas sein. Keine Idee verlangt Loot-Pools je Gegner.
