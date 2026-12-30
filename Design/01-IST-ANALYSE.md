# 01 · Ist-Analyse: das Spiel ab Ascension 8

Grundlage: Quellcode von `main` (Stand `aa97b14`) und eigene Läufe mit den Bots des Projekts. Alle Zeiten sind Stunden **nach** Ascension 8, wenn nichts anderes dasteht. Verfahren und Streuung stehen in [09](09-SIMULATIONEN.md). Spoiler: ja.

## Die sieben wichtigsten Befunde

| # | Befund | Beleg | Art |
|---|---|---|---|
| 1 | **Rund 8 bis 10 h nach Ascension 8 ist fast alles außer Eternity fertig.** Rebirth 41, Stage 5.000, 14 Becken, alle Tree-, Mine- und Dust-Upgrades | Spielsimulation | echtes Problem |
| 2 | **Prestige Points wachsen ab Eternity 50 kaum noch** (1e158 bis 1e160), weil Cash am Zahlendeckel steht | Formel und Simulation | echtes Problem |
| 3 | **Condense ist der stärkste ungenutzte Hebel.** Wer ihn ab Ascension 8 regelmäßig nutzt, erreicht Eternity 175 aktiv nach 5,8 statt 14,5 h. Das Spiel weist nirgends darauf hin | Spielsimulation | echtes Problem |
| 4 | **Das Bestiary ist nicht fertig, sondern unerreichbar.** Nach 31 h hat ein Gegner aus Zone 1 rund 80 Siege, die letzte Stufe verlangt 100.000. Ab Rebirth 17 startet man bei Stage 500 und sieht die Zonen 1 bis 5 nie wieder. Multi-Kills zählen nicht mit | Spielstand und Code | echtes Problem |
| 5 | **„Nächstes Ziel“ ist nach Ascension 8 leer** | Code `ziel()` | Fehler in der Führung |
| 6 | **Mine und Main-Upgrades sind schon bei Ascension 8 voll.** Das teuerste Mine Upgrade kostet 1e23, vorhanden sind 1e45 Credits | Rechnung | echtes Problem |
| 7 | **Die Arena entscheidet über das Runen-Tempo, zeigt das aber nur in der Arena** | frühere Messung: 22,8 h ohne, 9,2 h mit Arena | Transparenz |

Dazu kommt ein **Rechenfehler**: Ab etwa Eternity 130 verschwindet der Softcap des Multipliers durch einen Zahlenüberlauf. Einzelheiten in [11](11-TECHNISCHE-GRENZEN.md).

Kein Problem, obwohl es so aussieht: Forest bis Celestial Runes, frühe Erze, Common- bis Epic-Enchantments und Gems verlieren Bedeutung. Das ist gewollter Fortschritt.

## Jedes System mit zehn Fragen

*Besuch* = wie oft ein Spieler ab Eternity 25 noch hinschauen muss. Einschätzung aus dem Verhalten der Bots und den vorhandenen Automationen.

| System | Frei ab | Stark | Verliert Gewicht | Voll | Besuch danach | Überschuss | Schnell egal | Ausbaubar? | Zu komplex? | Unangetastet? |
|---|---|---|---|---|---|---|---|---|---|---|
| Cash | Start | bis A3, dann als Quelle für PP | Eternity ~25 (Deckel) | Eternity ~25 | nie | ja, Deckel | – | erst nach neuer Zahlenrechnung | nein | vorerst ja |
| Multiplier bis Evolution | Start bis A1 | bis A3, wieder ab A8 als Eternity-Preis | A4 bis A8 | nie, ab E130 Rechenfehler | jeder Eternity-Kauf | ja | Buttons 1 bis 4 von Hand | **ja** | nein | nein |
| Prestige Points | Start | jede Ascension | Eternity 50 | ~1e160 | nie | 1e87 über dem teuersten Knoten | Starter Boost, Lucky | **ja** | nein | nein |
| Prestige Tree | erste Prestige | bis A3 | A3 | A3, 26 von 26 | nie | PP | alle Autos sind dann selbstverständlich | **ja** | nein | alte Knoten ja |
| Transcendence | A2 | A2 bis A3 | Schwellen enden bei 1e10 | Schwellen kurz nach A2 | nie | 1e71 bei A8 | alle fünf Stufen | ja, Schwellen | nein | nein |
| Singularity | A3 | **Engpass von Eternity** | nie | nie | Fuse All alle paar Minuten | nein | – | nur vorsichtig | nein | Zahl ja, Bedienung nein |
| Eternity | A8 | ab A8 | – | Einheit 334 (Preisdeckel) | alle 5 bis 30 min | – | – | **ja** | Preis aus sieben Werten schwer lesbar | Preise vorerst ja |
| Fünf Hauptpacks | Start bis A3 | bis A8 | nach Rune 10 je Pack | A8, 51 von 51 | nur für Fusion | Kopien bis 1e41 | je Pack die ersten sechs | **ja** | nein | Werte ja |
| Rune Dust | erstes volles Cap | A2 bis A7 | A6 | A6, 14 von 14 Upgrades | nie | 1e87 bei A8 | Cash Empowerment | ja | nein | nein |
| Condensed Dust | A3 | A4 bis A6, **wieder ab A8** | A7, weil Verlust droht | nie | 0, zu Unrecht | 1e8-fach liegend bei A8 | die ersten drei Boni | **ja, Vorrang** | Warnung ohne Zahlen | nein |
| Fusion | A3 | ab A8 | – | nie | oft | – | – | ja, automatisieren | nein | nein |
| Mine | Tree | A1 bis A5 | A6 | Upgrades vor A8, Tiefe 2.500 | nie | **Credits 1e22 über dem Bedarf** | Pickaxe, Drill | **ja, Vorrang** | nein | nein |
| Ore Index | A0 | A4 bis A6 | A7 | 126 von 133, offen sind nur Stein bis Silver | nie | 1e8 Erze je Sorte | Copper, Iron | ja | nein | alte Stufen ja |
| Overkill, Events, Geoden | A0 bis A5 | A5 | A7 | – | nie | Geoden | Events von Hand | Geoden ja | nein | Overkill ja |
| Challenges | A2, A3 | A2 bis A4 | A6 | 18 von 18 vor A8 | nie | – | Inflation | **ja** | nein | alte ja |
| Dungeon Stages | A5 | bis Rebirth 41 | Stage 5.000 | **7 bis 10 h** | nie | Coins 1e180 | erste 500 Stages je Lauf | ja | nahe daran | Grundregeln ja |
| Equipment | A5 | A5 bis Stage 5.000 | danach nur noch Hauptspielboni | letzter Drop bei Stage 5.000 | nur Meldungen | 3 bis 6 Mio. Drops | Common bis Epic | ja | **nahe an der Grenze** | keine neuen Slots, keine neuen Werte |
| Enchantments | A6, C/E ab RB 5 | um A8 | volles Eternal-Set | 5 bis 14 h | selten | doppelte Celestial, Divine | Common bis Legendary | ja | nein | Chancen ja |
| Rebirths | A7 | RB 1 bis 20 | RB 20 bis 41 je nur ×1,2 | **RB 41 nach 7 bis 10 h** | nie, Auto Rebirth | – | – | **ja** | nein | Maximum 41 ja |
| Dungeon, Relic Runes | A5, A7 | A6 bis A8 | 13 von 13 Relic | Relic nach 5 h, Dungeon 12 von 14 | nie | Kopien über Cap | – | ja | nein | ja |
| Arena | A5 | **A6 bis Eternity 100** | Eternity ~125 | Score ab 1e234 fast still | vergessen | – | Schwierigkeit 1 | **ja** | Einfluss versteckt | Formel ja |
| Bestiary | A5 | kaum | – | nie, siehe Befund 4 | nie | – | – | **ja** | nein | Boni ja |
| Chests, Gems | A5 | A5, A6 | A7 | 35 von 35 Funde | nie, Auto Open | Gems 1e9 bis 1e11 | – | ja | nein | nein |
| Yin & Yang, Dao | A6 | Dao 15 bis 20 | nach Dao 20 | Dao 20 kurz vor A8 | selten | 1e39 bis 1e42 je Seite | gleiche Upgrades je Rang | ja | Empowerments grenzwertig | Ränge 1 bis 20 ja |
| Dao Tree | Dao | Dao 10 bis 20 | A8 | 29 von 29 | nie | – | – | ja | nein | ja |
| Harmony River | A8, Dao 20 | erste 6 h | nach Becken 14 | **5 bis 8 h** | alle 30 min, Auto Fill | nach Becken 14 alles | Moonlit, Sunlit | **ja** | nein | Becken 1 bis 14 ja |
| Achievements | Start | – | – | 15 von 17 Reihen, offen: Buttons gedrückt, Events | selten | – | – | klein | nein | ja |
| Milestones | A5 | A6 bis A8 | – | letzter der Mine E100+ | nie | – | – | ja | nein | ja |
| Automationen, Offline, QoL | überall | – | – | – | – | – | – | siehe [06](06-QUALITY-OF-LIFE.md) | Settings lang | ja |

## Ein fortgeschrittener Stand in Zahlen

Median über alle Läufe, Zehnerpotenzen. **Tatsächliche Spielsimulation.**

| | Ascension 8 | Eternity 25 | 50 | 100 | 150 |
|---|---|---|---|---|---|
| Mining Credits | 45 | 48 | 49 | 50 | 50 |
| Rune Dust | 87 | 97 | 100 | 103 | 104 |
| Condensed Dust, möglich / vorhanden | 27 / 20 | 32 / 20 | 33 / 20 | 34 / 20 | 35 / 20 |
| Prestige Points | 136 | 156 | 158 | 159 | 160 |
| Singularity | 20 | 31 | 39 | 54 | 69 |
| Dungeon Rebirth | 21 | 30 | 35 | 41 | 41 |
| Volle Becken | 7 | 11 | 13 | 14 | 14 |
| Seltenste gezogene Rune, Rune Luck | 28 | 32 | 33 | 34 | 34 |
| Rolls je Sekunde | 26 | 30 | 32 | 33 | 33 |

**Was die Kurve zeigt.** Zwischen Eternity 50 und 150 steigt fast nur noch Singularity. Alles andere bewegt sich um ein bis zwei Zehnerpotenzen, bei Zahlen dieser Größe also nicht spürbar.

## Ressourcenüberfluss

| Ressource | Vorhanden bei A8 | Letzte Ausgabe | Überschuss | Urteil |
|---|---|---|---|---|
| **Mining Credits** | 1e45 | 1e23,5 (Index Power 25) | 21 Zehnerpotenzen | **Problem.** Fließt nur noch in Transcendence, die nicht Engpass ist. Reforge |
| **Ore Drops** | 1e8,5 gesamt, 1e7,4 je Stunde | Index 1e6 | Faktor 10 bis 300 je Sorte | **Problem**, weil Sammeln Ziele braucht. M5, M6 |
| **Rune Copies** | bis 1e40 | Fusion | klein bei hohen Stufen, riesig bei alten Runen | gewollt, solange Fusion Kopien frisst |
| **Rune Dust** | 1e87 | 1e27 (Singular Dust 15) | 60 Zehnerpotenzen | **Problem**, Condense wäre die Verwendung |
| **Condensed Dust** | 1e20 | keine, wirkt durch Besitz | – | **Problem der Regel, nicht der Menge** |
| **Prestige Points** | 1e136 | 1e50 (Passive Prestige) | 86 Zehnerpotenzen | **Problem.** P1 |
| Dungeon Coins | 1e76, später 1e180 | Upgrades, nach oben offen | wächst nach Stage 5.000 sinnlos | gewollt, weil sie beim Rebirth verfallen |
| Gems | 1e9 | Runen, Chests | ab Relic voll alles | klein. S13 möglich, nicht nötig |
| **Enchant Stones** | 1e6,4 verdient | bis volles Eternal-Set | danach alles | erst nach Eternity ~125 ein Problem. E8 |
| Chest-Funde | 35 von 35 | – | Chests geben nur noch Items | mittel. D9 |
| **Yin und Yang** | 1e39 | Becken 1,2e41 | nach Becken 14 alles | **Problem** ab Stunde 6. Y3 |
| Equipment-Drops | 1 Mio. bei E100 | – | verkauft | gewollt. Verkaufen gibt Coins, das reicht |

## Was vorerst unangetastet bleiben sollte

- **Eternity-Preise, Rune-Chancen, Dao 1 bis 20, die alten 26 Tree-Knoten.** Mehrfach gemessen und eingestellt.
- **Zahl der Equipment-Slots, Werte je Item, Rarities.** Equipment ist das komplexeste System des Spiels.
- **Hauptmenüs.** Heute neun. Alle Empfehlungen in diesen Dokumenten kommen ohne zehntes aus.
- **Rebirth-Maximum 41** und die Regel, dass die neuen Runen nur aus bezahlten Rolls kommen.

## Tote Knoten im Prestige Tree

Beitrag im Verhältnis zum Endwert bei Ascension 8. Kein Knoten ist falsch, sie sind nur vorbei.

| Knoten | Wirkung | Heute |
|---|---|---|
| Starter Boost | Cash und Multiplier ×3 | 0,5 von 261 Zehnerpotenzen |
| Evolved Cash | Cash ×2 | unsichtbar |
| Lucky, Super Lucky | zusammen ×6 | 0,8 von 28 |
| Rich Veins | Credits ×1,5 | Credits ohne Ausgabe |
| Passive Prestige | 1 % je Sekunde | wichtig, ersetzt Prestige vollständig |
| Autos, Dual und Triple Runes | Regeln | **bleiben immer wertvoll** |

**Lehre für neue Knoten:** Regeln altern nicht, Faktoren schon.
