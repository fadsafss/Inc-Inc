# Ancient Awakening

Bericht zum Content-Update vom 30.12.2026, Zweig `rune-rework-balancing`. **Enthält Spoiler.** Auftrag des Nutzers mit drei Systemen: Ancient Equipment und Scrap, Eternity Milestones mit größerem Prestige Tree, Rune Overcap mit neuem Condense.

Herkunft der Zahlen: **Messung** = Lauf der echten Spiellogik durch einen Bot, **Modell** = Rechnung oder Zufallsversuch mit den Tabellen des Spiels, **Einschätzung** = Urteil ohne Messung.

## 1. Kurzfassung
- Rund **1 Ancient Item je Stunde** ab Dungeon Rebirth 20 (Messung). Ein ganzes Set mit guten Slots bleibt Langzeit-Ziel.
- **Rebirth 20 bis 41 wird durch Ancient nicht schneller.** Mit Ancient ist man nach dem Rebirth um viele Größenordnungen stärker, das Tempo begrenzen dort aber Multi-Stage (höchstens 10) und die Pause bis zum nächsten Gegner. Beides sollte unverändert bleiben. Offene Entscheidung, siehe Abschnitt 13.
- **Eternity 100** kommt deutlich früher als bisher, vor allem durch das neue Condense (Abschnitt 9).
- Bis Ascension 5 ändert das neue Condense das Tempo nicht, solange man für offene Fusionen das Pack wechselt.
- **SV 7.** Ältere Builds lehnen neue Stände ab, statt Teile zu verlieren.

## 2. Alle Änderungen
**Technik:** `btnGain` rechnet mit dem Softcap vor dem Multiplier, das Zwischenergebnis läuft nicht mehr über 1e308. Die Formel ist dieselbe. Dieselbe Fehlerklasse wurde bei Cash, Multiplier bis Evolution, PP, Transcendence, Singularity, Eternity, Rune Effect, Overcap, Condense und Equipment geprüft. Gefunden: Die Aufschlüsselung für Cash zeigte im Extremfall Infinity, auch behoben.

**Neu im Dungeon:** Ancient Equipment, Scrap, Aufteilung für Auto Sell, eigener Reiter „Ancient“ im Equipment-Bereich.
**Neu im Hauptspiel:** Eternity bis 100 mit neun Milestones, 16 Tree-Knoten, vier und fünf Packs gleichzeitig, Rune Overcap, Condense-Vorschau.
**Automationen:** Auto Fill, Auto Eternity, Auto Fuse All, Auto Condense, Auto Arena, Auto Enchant All, Reserven, Schwerpunkt für Auto Upgrade. Alle standardmäßig aus und einzeln abschaltbar, sie laufen in jedem Menü und offline.
**Übersichten:** „Nächstes Ziel“ nach Ascension 8, acht neue Statistiken. Alte Stände beginnen dort bei 0.
**F8:** Kategorie „Ancient“ (Art, Slots, Level, Reroll, Scrap, Rebirth 20), Eternity Milestones, Overcap und Condense, erweiterter Tree.

## 3. Ancient Drops
- Ab Dungeon Rebirth 20, **1 zu 40.000 je Loot-Versuch**, zusätzlich zum normalen Loot.
- Loot-Versuche = besiegter Gegner × Multi-Kill × Variante (Corrupted 5, Rainbow 25). Gear Drop Rate und Stage ändern nichts. Multi-Hit wirkt nur darüber, wie schnell Gegner fallen. Übersprungene Stages geben keinen Versuch.
- Ein Boss zählt wie jeder Gegner. Mit doppelter Chance wäre eine leichte Boss-Stage zum besten Farmplatz geworden, im Test 2,2 statt 1,05 Items je Stunde.
- Keine Pity, keine Garantie, keine Anpassung an die Spielzeit.
- Slots beim Drop: 3 (50 %), 4 (30 %), 5 (15 %), 6 (5 %). Danach für immer fest.
- Arten mit den Gewichten der normalen Drops: Ringe, Amulette und Rüstung je 11,5 %, Einhand und Schild je 10,8 %, Zweihand 9,2 %.

| Ort (Messung, ein Stand) | Versuche/h | Ancient/h |
|---|---:|---:|
| Fortschritt, erste Stunde | 41.850 | 1,05 |
| Stage 1 farmen | 44.700 | 1,12 |

Niedrige Stages lohnen sich also nicht nennenswert mehr, geben aber kaum Scrap.

## 4. Werte, Slots und Reroll
- **Grundwert** nach Art, immer vorhanden. Schwerter Damage, Helm und Hose Health, Brustplatte und Schild Defense, Stiefel Attack Speed, Ring Crit Chance, Amulett Damage %.
- Die Stärke folgt der **höchsten je erreichten Stage** (+25 Stages, so viel wie ein voll aufgewertetes Divine). Ein Ancient Item veraltet nie und wird beim Rebirth nicht schwächer.
- Jeder Wert kommt **höchstens zweimal** je Item vor. So bleiben sechs Slots sinnvoll, ohne dass sich ein Wert sechsfach stapelt.
- Reroll kostet **4 Mio. Scrap** und ändert nur den gewählten Slot. Alle möglichen Werte sind gleich wahrscheinlich, Chancen und Preis stehen vor dem Kauf da.

| Art | mögliche Werte |
|---|---|
| One-Handed Sword | Damage, Damage %, Attack Speed, Crit Chance, Crit Damage |
| Two-Handed Sword | Damage, Damage %, Crit Chance, Crit Damage |
| Shield | Defense, Defense %, Health, Health % |
| Helmet | Health, Health %, Defense, Defense %, Crit Chance |
| Chestplate, Leggings | Defense, Defense %, Health, Health % |
| Boots | Attack Speed, Attack Speed %, Health, Respawn Speed, Coins |
| Ring | Crit Chance, Crit Damage, Damage, Damage %, Coins, Respawn Speed |
| Amulet | Damage %, Health %, Defense %, Coins, Crit Damage, Respawn Speed |

## 5. Scrap
`Scrap = Rarity × (1 + Fundstage / 1000)` mit 1 / 3 / 10 / 30 / 100 / 350 / 1.000 von Common bis Divine.

- Auto Sell teilt auf: Sell All, 25, 50, 75 % Scrap, Scrap All. Es gilt nur für Items, die nach den Filtern weg dürfen. Jedes Item gibt Coins **oder** Scrap, zugeteilt per Zufall je Item, große Mengen auf einmal. Bei 1e12 Items lag der Anteil bei 25,000 %, der Ertrag je Item genau bei 4.000.
- Verkaufswerte unverändert. Scrap bleibt bei jedem Rebirth.

| Einstellung (Messung, 4 Stände, erste 3,5 h) | Scrap/h | Rebirth 25 nach |
|---|---:|---:|
| Sell All | 0 | 1,5–1,9 h |
| 25 % | 1,4e7 | 1,5–1,9 h |
| 50 % | 2,9e7 | 1,5–2,1 h |
| 75 % | 4,2e7 | 1,5–2,1 h |
| Scrap All | 5,6e7 | 1,5–1,9 h |

Verkaufte Coins fehlen in dieser Phase nicht spürbar. Wer Ancient Items hat, fährt mit Scrap All deshalb praktisch ohne Nachteil. Boss-Stages geben wie bisher rund zehnmal so viel Loot und damit auch Scrap (Stage 1.500 rund 2,4e8 je Stunde gegen 4,4e7 im Fortschritt). Das ist die alte Loot-Regel und blieb unverändert.

## 6. Level
Preis je Level `600.000 × 1,04^(Level−1)`, geglättet. Grundwert +4 % und Slots +1 % je Level.

| Level | Meilenstein | Scrap gesamt |
|---:|---|---:|
| 10 | Grundwert ×1,5 | 6,4e6 |
| 25 | Slots ×1,25 | 2,35e7 |
| 50 | Slots wachsen doppelt so schnell | 8,8e7 |
| 75 | Grundwert ×1,5 | 2,6e8 |
| 100 | Grundwert ×2, Slots ×1,5 | 7,2e8 |

Ein volles Set aus acht Items auf 100 kostet rund 5,8e9 Scrap. Auf Level 1 war ein typisches Item in der Wertung von Auto Equip 12 bis 19 % besser als das beste getragene Divine, ein ungünstiger Wurf kann schlechter sein. Wirkung eines vollen Sets mit 4 Slots gegen das beste normale Equipment derselben Stage (Messung an 4 Ständen, DPS): Level 1 ×0,5–1,8, Level 10 ×2,4–4,3, Level 25 ×8–16, Level 50 ×50–67, Level 100 ×3.000–10.000.

Verschrottete Ancient Items geben 1e7 Scrap plus die Hälfte des ausgegebenen. Nur von Hand, mit Rückfrage, nie getragene Items oder solche in Loadouts.

## 7. Gemessene Zeiten für Ancient
**Messung**, 32 Läufe (acht Stände je Spielweise), Auto Sell auf 50 % Scrap, 11 bis 16 h, Stunden seit Rebirth 20. „offen“ = im Lauf nicht erreicht, zählt in keinem Wert mit. Bei vielen offenen Läufen zeigen die Zahlen deshalb nur die schnellen.

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| erster Drop | 1,2 | 0,7 | 0,2 | 2,7 | 0,2 | 5,0 | 0 |
| vier verschiedene Slots | 5,7 | 5,2 | 2,9 | 9,0 | 1,1 | 11,1 | 0 |
| alle Slots | 10,4 | 10,4 | 6,1 | 14,6 | 6,1 | 14,6 | 30 |
| erstes Item Level 10 | 1,2 | 0,8 | 0,3 | 2,7 | 0,2 | 5,0 | 0 |
| erstes Item Level 25 | 1,7 | 1,2 | 0,8 | 3,2 | 0,8 | 5,0 | 0 |
| erstes Item Level 50 | 7,3 | 8,5 | 3,2 | 10,7 | 3,1 | 11,1 | 2 |
| erstes Item Level 75 | 11,5 | 11,6 | 10,1 | 14,2 | 8,2 | 14,2 | 26 |
| erstes Item Level 100 | 13,4 | 13,4 | 13,4 | 13,4 | 13,4 | 13,4 | 31 |
| fünf Items Level 10 | 7,7 | 7,5 | 4,4 | 10,4 | 2,4 | 14,8 | 6 |
| fünf Items Level 25 | 8,2 | 8,2 | 5,5 | 10,4 | 4,6 | 14,8 | 6 |
| fünf Items Level 50 | 10,7 | 10,3 | 9,3 | 11,1 | 9,2 | 15,2 | 13 |

Drops je Stunde, dieselben Läufe:

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| gesamter Lauf | 1,0 | 0,9 | 0,6 | 1,4 | 0,5 | 1,5 | 0 |
| erste Stunde, erwartet aus Versuchen | 1,1 | 1,1 | 1,1 | 1,1 | 1,0 | 1,2 | 0 |
| danach, erwartet | 1,0 | 1,0 | 1,0 | 1,0 | 0,9 | 1,0 | 0 |

Zusammen 360 Drops in 382 h. Slots 3 / 4 / 5 / 6: 180 / 105 / 55 / 20. Das passt zu 50 / 30 / 15 / 5 %.

**Langläufe** (nur zwei Stände, 40 h, Auto Sell auf 100 % Scrap): fünf getragene Items auf Level 100 nach 16,9 und 18,3 h, am Ende trugen beide Läufe nur Ancient auf Level 100. Von jeder Item-Art mindestens eins nach 20,1 und 38,8 h. Die Streuung ist groß, zwei Läufe sind nur ein Anhaltspunkt.

Zufallsversuch bei genau einem Item je Stunde, 4.000 Durchgänge (**Modell**, Stunden):

| Ziel | Mittel | Median | P10 | P90 | Min | Max |
|---|---:|---:|---:|---:|---:|---:|
| vier verschiedene Slots | 5,0 | 4,6 | 2,2 | 8,2 | 0,1 | 18,2 |
| alle acht Slots | 21,7 | 19,8 | 10,7 | 35,5 | 2,7 | 106 |
| alle Slots mit mindestens 4 Stat Slots | 43,5 | 39,4 | 21,7 | 69,8 | 6,9 | 193 |
| alle Slots mit mindestens 5 Stat Slots | 109 | 100 | 52,9 | 178 | 12,8 | 504 |

## 8. Einfluss auf Dungeon Rebirths
**Messung**, dieselben Läufe, Stunden nach Rebirth 20:

**Neu**

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| Rebirth 21 | 0,3 | 0,3 | 0,3 | 0,5 | 0,3 | 0,5 | 0 |
| Rebirth 25 | 1,7 | 1,6 | 1,5 | 2,0 | 1,4 | 2,3 | 0 |
| Rebirth 30 | 3,8 | 3,6 | 3,3 | 4,5 | 3,2 | 4,8 | 0 |
| Rebirth 35 | 6,1 | 5,9 | 5,3 | 7,2 | 5,2 | 7,3 | 0 |
| Rebirth 41 | 9,0 | 8,8 | 8,2 | 10,2 | 8,1 | 10,5 | 0 |

**Alt**

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| Rebirth 21 | 0,4 | 0,3 | 0,3 | 0,5 | 0,3 | 0,6 | 0 |
| Rebirth 25 | 1,7 | 1,6 | 1,5 | 2,0 | 1,5 | 2,4 | 0 |
| Rebirth 30 | 3,8 | 3,7 | 3,2 | 4,5 | 3,2 | 4,9 | 0 |
| Rebirth 35 | 6,1 | 6,1 | 5,2 | 7,0 | 5,2 | 7,4 | 0 |
| Rebirth 41 | 8,9 | 9,0 | 7,9 | 10,0 | 7,9 | 10,4 | 0 |

Alt und neu liegen gleichauf. Gegenprobe mit demselben Stand, 1,6 h Spielzeit: ohne Ancient 92,0 min bis Rebirth 25, mit vollem Set Level 1 81,3 min, mit perfektem Set (6 Slots, Level 100) 94,2 min. Der Unterschied ist Zufall, mehr Kraft bringt kein Tempo. Ein Rebirth dauert rund 16 bis 21 min, weil Multi-Stage höchstens 10 Stages je Gegner überspringt.

Was Ancient bringt: Direkt nach einem Rebirth hat man die Kraft der höchsten Stage. Bei Rekord 2.900 waren es 1e93 statt 1e11 DPS auf Stage 500, und die Arena geht sofort auf dem alten Niveau. Dazu kommt mehr Arena-Score, der die Runen beschleunigt.

## 9. Eternity
Maximum **100** (`ETERNITY.cap`). Alte Stände darüber behalten Einheiten und Boni und kaufen nur nichts dazu. Käufe enden genau am Cap, bezahlt wird nur Gekauftes.

| Eternity | Milestone |
|---:|---|
| 5 | Button-Automation +33 % |
| 10 | Auto Fill (Bulk wie bisher) |
| 20 | Erweiterter Prestige Tree |
| 25 | Auto Eternity ab 1 / 2 / 5 / 10 Bulk |
| 35 | Rune Overcap |
| 50 | Auto Fuse All |
| 75 | Auto Condense |
| 85 | Rune Overcap ×1,25 |
| 100 | Global Rune Bulk ×1,1 und MAX-Anzeige |

**Messung**, Stunden nach Ascension 8, 32 Läufe je Fassung mit denselben Startständen.

**Neu**

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| Eternity 10 | 0,5 | 0,4 | 0,2 | 0,8 | 0,0 | 1,3 | 0 |
| Eternity 20 | 1,0 | 0,9 | 0,5 | 1,3 | 0,3 | 3,0 | 0 |
| Eternity 25 | 1,3 | 1,2 | 0,7 | 1,8 | 0,6 | 3,3 | 0 |
| Eternity 35 | 1,8 | 1,7 | 1,0 | 2,6 | 0,8 | 4,3 | 0 |
| Eternity 50 | 2,7 | 2,6 | 1,3 | 4,1 | 1,1 | 5,3 | 0 |
| Eternity 75 | 3,5 | 3,6 | 2,2 | 4,7 | 1,6 | 6,0 | 0 |
| Eternity 85 | 3,6 | 3,7 | 2,4 | 4,7 | 1,7 | 6,1 | 0 |
| Eternity 100 | 3,7 | 3,8 | 2,5 | 4,8 | 1,8 | 6,1 | 0 |

**Alt**

| | Mittel | Median | P10 | P90 | Min | Max | offen |
|---|---:|---:|---:|---:|---:|---:|---:|
| Eternity 10 | 1,1 | 1,0 | 0,6 | 1,8 | 0,4 | 2,2 | 0 |
| Eternity 20 | 2,4 | 2,1 | 1,4 | 3,5 | 0,8 | 4,5 | 0 |
| Eternity 25 | 3,0 | 3,0 | 1,8 | 4,1 | 1,1 | 4,7 | 0 |
| Eternity 35 | 4,2 | 4,4 | 3,1 | 5,5 | 2,6 | 5,8 | 0 |
| Eternity 50 | 5,6 | 5,8 | 4,2 | 6,8 | 3,7 | 7,7 | 0 |
| Eternity 75 | 7,6 | 7,5 | 5,6 | 9,5 | 4,8 | 11,7 | 0 |
| Eternity 85 | 8,1 | 8,3 | 6,4 | 10,0 | 5,7 | 10,5 | 2 |
| Eternity 100 | 8,8 | 8,3 | 6,9 | 10,5 | 6,0 | 11,0 | 7 |

Median je Spielweise, neu gegen alt:

| | Eternity 50 | Eternity 100 | Rebirth 41 (nach Rebirth 20) |
|---|---|---|---|
| aktiv | 2,0 / 5,9 | 3,6 / 8,3 | 8,3 / 8,1 |
| normal | 2,2 / 4,4 | 3,8 / 7,3 | 8,3 / 8,0 |
| halb AFK | 2,9 / 5,9 | 3,6 / 10,5 | 9,3 / 9,3 |
| nur Automatik | 3,1 / 6,5 | 3,9 / 10,8 | 10,2 / 10,0 |

**Ursachen (Messung, je ein Stand pro Spielweise):** ganz ohne weitere Condenses, aber mit allem anderen, kam Eternity 100 nach 3,1 bis 5,5 h. Ohne Overcap nach 2,1 bis 4,3 h, ein Lauf blieb bei 7 h Messdauer offen. Ohne die neuen Automationen nach 1,8 bis 6,0 h. Die drei Effekte überlagern sich, einen einzelnen Schuldigen gibt es nicht. In einem Stand ganz ohne neue Knoten, Overcap und Automationen sank die Zeit allein durch das neue Condense von 8,0 auf 4,2 h.

## 10. Neue Tree-Knoten
Preise aus erspielten PP. Die letzte Spalte ist die Eternity beim Kauf (Median).

| Knoten | Wirkung | ab Eternity | PP | nach | gekauft bei |
|---|---|---:|---:|---|---|
| `q1` Quadruple Runes | Vier auf einmal rollen | 20 | 3e155 | `h3` | 26 |
| `q2` Dust Reservoir | Rune Dust ×3 | 25 | 2e156 | `q1` | 35 |
| `q3` Quintuple Runes | Alle fünf auf einmal rollen | 45 | 6e158 | `q1` | 49 |
| `q4` Perfect Fusion | Fusion gibt +6 % statt +5 % je Stufe | 55 | 6e159 | `q3` | 76 |
| `q5` Deep Overcap | Rune Overcap ×1,2 | 70 | 4e160 | `q3` | 100 |
| `u1` Motherlode | Mining Credits ×5 | 20 | 6e155 | `h3` | 32 |
| `u2` Titan Pickaxe | Mining Damage ×10 | 30 | 1e157 | `u1` | 36 |
| `u3` Prospector | Ore Luck ×1,25 | 50 | 2e159 | `u2` | 60 |
| `u4` Overkill Mastery | Overkill zählt für die Tiefe 25 % mehr | 65 | 2e160 | `u3` | 100 |
| `v1` Button Strength | Multiplier bis Evolution ×2, bis Stufe 5, Preis je Stufe ×10 | 20 | 1e156 | `h4` | 34–92 |
| `v2` Transcendent Flow | Transcendence ×10 | 35 | 6e157 | `v1` | 40 |
| `v3` Eternity Bulk | Mehr Eternity je Kauf | 60 | 8e159 | `v2` | 85 |
| `w1` Auto Arena | Spielt die Arena von selbst | 20 | 2e155 | `k1` | 23 |
| `w2` Auto Enchant All | Verzaubert alles, was du trägst | 25 | 3e156 | `w1` | 36 |
| `w3` Reserves | Auto Dust, Mine und Tree lassen einen Teil stehen | 30 | 1,5e157 | `w2` | 38 |
| `w4` Smart Upgrades | Schwerpunkt für Auto Upgrade im Dungeon | 40 | 1,5e158 | `w3` | 44 |

Jedes Pack zahlt seinen echten Preis, auch bei fünf auf einmal.

## 11. Overcap und Condense
**Overcap** ab Eternity 35: `Faktor = 1 + c × log10(Kopien / Cap)` mit **c = 0,01**, ab Eternity 85 ×1,25, mit Deep Overcap ×1,2. Er wirkt nur auf den Teil eines Bonus über ×1. Ausgenommen sind All Stats, alle globalen Runen-Werte, Rune Luck, Speed, Bulk, Dust und Raffination, Singularity sowie Glitched. Yin, Yang, Dungeon und Relic haben keinen.

Warum so klein: Spät liegen Kopien bis zu 1e37-fach über dem Cap. Mit 0,01 sind das +37 % je Bonus, mit 0,05 fast das Dreifache, und das bei Dutzenden Runen, die sich multiplizieren.

| c (Messung, 4 Stände) | PP nach 6 h | Eternity 100 nach A8 |
|---|---:|---|
| 0 | 1e158–1e162 | 2,1 / 4,3 / 2,7 / offen |
| **0,01** | 1e160–1e165 | 1,8 / 2,8 / 2,6 / 5,6 h |
| 0,025 | 1e163–1e168 | 1,7 / 1,7 / 2,6 / 5,4 h |
| 0,05 | 1e165–1e171 | 1,7 / 1,9 / 2,6 / 5,4 h |

Die höheren Werte bringen kaum Zeit, blähen aber PP um 3 bis 6 Größenordnungen auf.

**Condense** (gilt ab Ascension 3) nimmt nur Dust und Kopien über dem höchsten Cap einer Rune samt Rune Capacity. Reguläre Buffs, Upgrades, Fusionen und Entdeckungen bleiben. Der Dust der verbrauchten Kopien floss schon beim Roll und wird nicht erneut ausgezahlt. Condensed Dust hängt nur an der Summe allen umgewandelten Dusts, Wiederholen ohne neuen Dust bringt nichts. Overcap-Boni verfallen dabei bis zu neuen Kopien, die Vorschau zeigt Verlust und Gewinn.

**Auto Condense:** Schwelle 5 / 10 / 25 / 50 / 100 % mehr Condensed Dust, Sicherheitsgrenze für den Verlust bei wichtigen Werten. Schwellen 5, 25 und 100 % führten in vier Ständen zur selben Zeit bis Eternity 100 und zu PP innerhalb einer halben Größenordnung. Die Zahl der Condenses lag zwischen 48 und 132, keine Schleife.

**Frühere Ascensions**, je 30 Seeds und Spielweise, alte und neue Regeln mit demselben Bot, Stunden:

| | Fassung | Mittel | Median | P10 | P90 | Min | Max | offen | längste Pause |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| aktiv, Ascension 3 | alt | 3,14 | 3,15 | 2,75 | 3,47 | 2,58 | 3,72 | 0 |  |
| aktiv, Ascension 3 | neu | 3,14 | 3,15 | 2,75 | 3,47 | 2,58 | 3,72 | 0 |  |
| aktiv, Ascension 4 | alt | 3,77 | 3,75 | 3,42 | 4,06 | 3,34 | 4,13 | 0 |  |
| aktiv, Ascension 4 | neu | 3,73 | 3,72 | 3,42 | 4,03 | 3,40 | 4,16 | 0 |  |
| aktiv, Ascension 5 | alt | 4,54 | 4,57 | 4,29 | 4,75 | 4,06 | 4,89 | 0 | 21 min |
| aktiv, Ascension 5 | neu | 4,39 | 4,37 | 4,08 | 4,71 | 4,03 | 4,75 | 0 | 21 min |
| normal, Ascension 3 | alt | 3,76 | 3,74 | 3,46 | 4,06 | 3,25 | 4,23 | 0 |  |
| normal, Ascension 3 | neu | 3,76 | 3,74 | 3,46 | 4,06 | 3,25 | 4,23 | 0 |  |
| normal, Ascension 4 | alt | 4,38 | 4,42 | 4,04 | 4,65 | 4,00 | 4,87 | 0 |  |
| normal, Ascension 4 | neu | 4,32 | 4,28 | 4,02 | 4,61 | 3,98 | 4,66 | 0 |  |
| normal, Ascension 5 | alt | 5,11 | 5,10 | 4,86 | 5,37 | 4,76 | 5,53 | 0 | 20 min |
| normal, Ascension 5 | neu | 4,98 | 4,95 | 4,73 | 5,30 | 4,65 | 5,39 | 0 | 20 min |
| halb, Ascension 3 | alt | 5,51 | 5,50 | 5,00 | 6,04 | 4,75 | 6,29 | 0 |  |
| halb, Ascension 3 | neu | 5,51 | 5,50 | 5,00 | 6,04 | 4,75 | 6,29 | 0 |  |
| halb, Ascension 4 | alt | 6,69 | 6,55 | 6,25 | 7,25 | 6,00 | 8,00 | 0 |  |
| halb, Ascension 4 | neu | 6,68 | 6,63 | 6,25 | 7,25 | 6,00 | 8,00 | 0 |  |
| halb, Ascension 5 | alt | 7,46 | 7,50 | 7,00 | 8,00 | 6,75 | 9,00 | 0 | 30 min |
| halb, Ascension 5 | neu | 7,35 | 7,25 | 6,75 | 8,00 | 6,75 | 8,75 | 0 | 30 min |
| auto, Ascension 3 | alt | 3,50 | 3,56 | 3,10 | 3,76 | 2,72 | 4,38 | 0 |  |
| auto, Ascension 3 | neu | 3,50 | 3,56 | 3,10 | 3,76 | 2,72 | 4,38 | 0 |  |
| auto, Ascension 4 | alt | 5,33 | 5,25 | 4,75 | 5,75 | 4,50 | 6,25 | 0 |  |
| auto, Ascension 4 | neu | 5,32 | 5,25 | 4,75 | 5,75 | 4,50 | 6,00 | 0 |  |
| auto, Ascension 5 | alt | 6,16 | 6,25 | 5,50 | 6,50 | 5,25 | 7,25 | 0 | 30 min |
| auto, Ascension 5 | neu | 6,07 | 6,13 | 5,50 | 6,50 | 5,25 | 7,00 | 0 | 30 min |

Achtung: Ein Bot, der immer auf dem Pack mit der letzten seltenen Rune blieb, brauchte mit dem neuen Condense länger (aktiv 5,4 statt 4,85 h Median bis Ascension 5, längste Pause 79 min). Früher leerte Condense alle Packs, dadurch entstanden Fusionen nebenbei. Wer nie das Pack wechselt, kann das spüren.

## 12. Leistung
Unsichtbares Chromium auf dem Testrechner, der nebenbei Simulationen rechnete. Echte Geräte wurden nicht geprüft.

| | vorher | jetzt |
|---|---|---|
| Buttons, Runes, Battle, Equipment, Mine | 60 Bilder/s | 60 Bilder/s |
| Speichern | 0,95 ms | 0,72 ms |
| 12 h Offline, Teststand | 3,7 s | 3,7 s |
| 12 h Offline, Rebirth 20 | 6,2 bis 6,4 s | 7,0 bis 7,4 s |
| 2 h Offline, Rebirth 41 | 5,2 s | 6,4 s |
| 12 h Offline, Rebirth 41, alle neuen Automationen an | 37,2 s | 38,9 s |

Bei Rebirth 41 fast nur Beute-Verteilung, die neuen Automationen selbst kosten etwa 2 bis 3 %. Vor der letzten Optimierung waren es 61,5 s: `nuetzlich` baute die getragene Ausrüstung für jeden Fund neu auf. Jetzt merkt sie sich das, bei gleichen Zufallszahlen kam in drei nachverglichenen Ständen derselbe Spielstand heraus (bis auf einen reinen Zeitmesser). Gerechnet wird in kurzen Schritten, der längste dauerte 80 ms. Einzelmessungen, nur Größenordnung.

Fünf Packs mit allen Automationen: Desktop p95 21 ms, 390×844 mit einem Viertel der Rechenleistung p95 30 ms je Bild. Große Funde laufen gebündelt, 1e15 Items kosten unter 1 ms.

## 13. Offen und bekannt
1. **Tempo der Rebirths:** Soll Ancient die Rückkehr wirklich beschleunigen, muss Multi-Stage unterhalb des eigenen Rekords mehr als 10 überspringen oder die Pause zwischen Gegnern sinken. Das ist eine Entscheidung des Nutzers, die 10 hat er selbst festgelegt.
2. **Eternity 100** ist nach wenigen Stunden erreicht, danach fehlt dem Hauptspiel bis zum nächsten Update ein Ziel. Eternity 75, 85 und 100 liegen dicht beieinander.
3. **Zahlengrenze:** Alles endet bei 1e300. Cash kommt mit über 100 Eternity dort an. Vor einem höheren Cap zuerst größere Zahlen einbauen.
4. Endgültige Pixel-Art für Ancient fehlt.
5. Alle Läufe spielt ein Bot. Spielgefühl und echte Geräte sind ungeprüft. „Firefox“ und „Edge“ der Testreihe liefen hier beide in Chromium.

## 14. Tests
Stand der Veröffentlichung, unsichtbares Chromium:

- `test/run.py`: 391 von 391 Tests bestanden, in beiden Durchgängen („Firefox“ und „Edge“, beide Chromium), dazu der Test zum Neuladen. Geprüft für `neu.html` und `index.html`.
- `test/rundgang.py`: Ascension 6, Ascension 8 und Ancient in 320×640, 390×844, 412×915, 768×1024, 1280×720, 1600×900 und 1920×1080, 0 Fehler.
- Nicht geprüft: echtes Firefox, echtes Edge, echte Handys, private Cloud-Fassung.

## 15. Save-Schema (SV 6 → SV 7)
`FV` bleibt 2, `SV` steigt auf 7. Vor dem ersten Speichern legt das Spiel eine Sicherung „vor Update“ an. Es wird kein Reset nachgeholt. Fehlende Felder bekommen den Startwert.

| Feld | Typ und erlaubte Werte | Start |
|---|---|---|
| `komfort.fill`, `.ewig`, `.fuse`, `.cond` | 0 oder 1 | 0 |
| `komfort.min` | 1, 2, 5, 10 | 1 |
| `komfort.cmin` | 5, 10, 25, 50, 100 | 25 |
| `komfort.csafe` | 0, 10, 25, 50 | 25 |
| `komfort.res.h2`, `.k2`, `.h4` | 0, 25, 50, 90 | 0 |
| `tree` | neue IDs `q1`–`q5`, `u1`–`u4`, `v1`–`v3`, `w1`–`w4`, je 1, `v1` bis 5 | – |
| `pools` | bis zu 5 verschiedene Packs, 0 bis 4 | [0] |
| `ewig` | ganze Zahl ≥ 0, **nicht auf 100 kürzen** | 0 |
| `dg.anc` | Liste von Ancient Items, siehe unten | [] |
| `dg.scrap` | 0 bis 1e300 | 0 |
| `dg.sq` | 0, 25, 50, 75, 100 | 0 |
| `dg.ancS` | `n`, `slot`, `lv`, `re`, `scrap`, `aus`, `weg`, `v` als Zahl ≥ 0, `je` = Anzahl je Art | 0 |
| `dg.aa` | `an` 0/1, `takt` 10/30/60, `besser` 0/1, `t`, `kraft` ≥ 0 | aus, 30 |
| `dg.eaa` | `an` 0/1, `ziel` 2–9, `lim` 0/1e4/1e5/1e6, `res` 0/100/1e3/1e4/1e5, `n` ≥ 0 | aus |
| `dg.au.schwer` | '', 'off', 'def', 'farm' | '' |

**Ancient Item:** `{id, t, r:7, l0, u:0, lock:0, al, inv, s, e?}`. `id` eindeutig über `dg.inv` **und** `dg.anc`, `t` eine der neun Arten, `al` 1 bis 100, `inv` ausgegebenes Scrap, `e` 1 bis 9 oder nicht vorhanden, `s` Liste mit höchstens 6 Paaren `[Wert, Wurf 0..1]`, je Wert höchstens zweimal und nur aus der Tabelle in Abschnitt 4. `dg.eq` und Loadouts dürfen auf IDs aus beiden Listen zeigen.

**Für die private Cloud-Version (ChatGPT):**
1. SV 7 zulassen. Alte Clients mit SV 6 dürfen einen Stand mit SV 7 nicht überschreiben.
2. Die Felder oben in die Prüfung aufnehmen. Eine strenge Liste erlaubter Felder würde sonst `komfort` und `dg.anc` verwerfen, also Items löschen.
3. Rarity 7 nur in `dg.anc` erlauben, in `dg.inv` weiter 0 bis 6.
4. Eternity über 100 nicht als ungültig werten.
5. Größe: Ein Ancient Item braucht rund 200 Byte.
Am einfachsten die Funktionen `mergeState`, `dgMerge`, `ancMerge`, `komfortLesen` und `dgKomfortLesen` unverändert mitbenutzen. An der Cloud wurde hier nichts geändert.

## 16. Code-Stellen
| Was | Wo |
|---|---|
| Alle Zahlen zu Ancient und Scrap | `ANC`, `APOOL`, `SCRAP` in `src/ancient.js` |
| Milestones | `EWM` in `src/komfort.js`, neue Stufe = neue Zeile |
| Cap | `ETERNITY.cap` in `src/eternity.js` |
| Overcap | `OVERCAP` in `src/logic.js` |
| Tree-Knoten | `TREE` in `src/logic.js` (`ew` = nötige Eternity), Position `ORT` und Bild `BAUMBILD` in `src/ui.js` |
| Condense | `condRunen`, `condense` in `src/ausbau.js`, `condVorschau`, `condAuto` in `src/komfort.js` |

**Nächste Updates (geplant, nicht implementiert, siehe `ROADMAP.md`):** Alle Ancient-Versuche laufen durch `ancVersuche`, dort lassen sich spätere Boni ansetzen. Multi-Kill, Multi-Hit und Multi-Stage kommen aus `dgWerte`. Scrap hat mit `gibScrap` genau eine Stelle für Einnahmen. Enchantments hängen über `e` am Item und lassen sich ohne neues Schema je Rang erweitern.

## 17. Hinweise für die GUI und Pixel-Art (ChatGPT)
- Ancient nutzt bisher die Divine-Zeile des Equipment-Atlas, dunkler und mit türkisem Schein. Für eigene Bilder: neue Atlas-Zeile anlegen, deren Nummer in `ANCZEILE` (`src/ancient-ui.js`) eintragen und den Filter `.gearPixel.anc` in `src/yin.css` entfernen. Benutzt wird es in `gearRow` und Umgebung in `src/dungeon-ui.js`.
- Ansichten: `dgAncient` und `ancDetail` (Reiter), `vScrapTeil`, `vAutoArena`, `vEnchAlle`, `vEwMeil`, `vCondAuto` in `src/ancient-ui.js`.
- Richtung: dunkles Metall, Gold oder Bronze, helle Kristalle, wenig Türkis. Figur und Armhaltung nicht verändern. Keine Platzhalter für spätere Updates einbauen.
- Handy: Die Reiter stehen dort im Inhalt statt im Kopf. `test/rundgang.py` prüft sie seit diesem Update mit.

## 18. Abweichungen vom Auftrag
| Punkt | Auftrag | jetzt | Grund |
|---|---|---|---|
| Overcap | 0,05 als Startwert | 0,01 | Tabelle in Abschnitt 11 |
| Overcap | Ausnahmen All Stats und globale Werte | zusätzlich Rune Luck, Speed, Bulk, Dust, Raffination, Singularity | verstärken sich sonst selbst |
| Boss | Bosse berücksichtigen | zählen wie jeder Gegner | sonst beste Farmstelle |
| Rückkehr nach Rebirth | deutlich schneller | gleich schnell, aber mit voller Kraft | Multi-Stage-Regel sollte bleiben |
| Seeds | 30 je Szenario | 32 Läufe je Fassung ab Rebirth 20 (8 je Spielweise), 30 je Spielweise bis Ascension 5, Varianten nur 4, Langläufe 2 | Rechenzeit |
