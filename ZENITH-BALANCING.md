# Zenith: Messwerte und Entscheidungen

Stand 31.12.2026, SV 9. **Enthält Spoiler.** Inhalte und Code-Stellen in [ZENITH-CONTENT.md](ZENITH-CONTENT.md).

Alle Zeiten sind Spielstunden der Bots mit den echten Funktionen des Spiels, ohne geschenkte Ressourcen und ohne veränderte Chancen. Ein Bot ist kein Mensch: Er kauft schneller, als jemand klickt, und kennt die Regeln. „Aktiv“, „normal“, „halb“ und „auto“ unterscheiden, wie oft er nachsieht.

## Kurz

- **Ascension 9 bis 10 dauert aktiv im Median 18,2 h** (40 Läufe, 10,1 bis 25,0 h). Ziel war 15 bis 22 h. Alle 110 Läufe wurden fertig.
- **Offline bringt so viel wie online**, gemessen bis 12 h mit mehreren Seeds und bis 24 h mit einem.
- **Abweichung vom Konzept:** Wer selten nachsieht, ist kaum langsamer als ein aktiver Spieler (18,9 statt der gewünschten 25 bis 40 h). Der Fortschritt hängt am Rollen, und das läuft von selbst.
- **Conquest und Equilibrium Seal** gehören in fast jedem Lauf zu den ersten vier, das **Constellation Seal** in einem von 110.

## Ausgangslage nach Ascension 9

Gemessen mit der alten Fassung, 20 h Weiterspielen nach Ascension 9 (zwei Seeds):

| | Befund |
|---|---|
| Sofort voll | Eternity 100, Dungeon Rebirth 41, Stage 5.000, Dao 25, 14 von 14 Becken, Dao Tree, Prestige Tree, alle Challenges, Ancient Level 100 auf allen acht Items |
| Läuft weiter | Mine Reforge 7 → 8 (0,5 h) → 9 (3 h) → 10 (15 bis 20 h), Companions 23 → 26, ihre Level zusammen 72 → 124, Reinforcements 42 → 65, Fusion-Stufen 1.920 → 2.054, Unique Runes 6 → 10 |
| Ohne Verwendung | Scrap (1e10 → 4,5e10), Yin und Yang (4e43), Dungeon Coins (1e186), Kills |
| Prestige Points | 1e171 → 5e172 (1 h) → 6e173 (3 h) → 3e174 (5 h) → 2e175 (10 h) → 1e176 (15 h) → 3e176 (20 h) |
| Stärkste Werte | Runen selbst, dann Arena und Yin & Yang. Mine Reforge 10 (Rune Effect ×1,1) wirkt wie ein Exponent auf alle Runen |
| Ignorierbar | Bestiary, Loadouts, Arena-Runden: laufen nebenbei oder sind fertig |
| Aktiv gegen passiv | nach Ascension 9 kaum ein Unterschied, weil es nichts mehr zu entscheiden gab |
| Zahlen | Cash an der Grenze 1e300, Multiplier und Rebirth bis Eternity 200 höchstens rund 1e250, also ohne Überlauf |

Nur das Cap anzuheben, ohne neue Inhalte, wäre eine reine Wartezeit gewesen: Eternity 110 nach 3,5 h, 120 nach 7 bis 9 h, 123 bis 130 nach 10 h.

## Der Weg zu den Werten

| Versuch | Ergebnis bis Ascension 10 (aktiv) | Folge |
|---|---|---|
| Boni ×3 bis ×5 auf Singularity, Bulk, Speed | Eternity 100 bis 200 in 25 Minuten | Boni auf ×1,25 bis ×2 gesenkt |
| zweiter Stand | 4 bis 6 h | eigene Preise ab Eternity 100 |
| dritter und vierter Stand | 11 bis 14 h | eigene Preise ab Eternity 150 |
| fünfter Stand | 14 bis 17 h, Leerlauf vor dem zweiten und dritten Siegel | drei Siegelziele vorgezogen |
| sechster Stand (`f5` 2,26) | Median 16,1 h, der Bot hob Condense bis zum Constellation Seal auf und bekam alles auf einmal | Bot condenst wie ein Spieler regelmäßig, sobald es sich vertausendfacht |
| siebter Stand (`f5` 2,26, sieben Becken, alte Preise) | Median 14,1 h | achtes Becken fürs Equilibrium Seal, Ancient Level 1.150 |
| `f5` 2,32 | Median 23,4 h, die letzten zehn Eternity dauern 7 bis 13 h | zu viel |
| `f5` 2,29 | Median 22,0 h | noch zu viel |
| `f5` 2,275 | mit sechs Seeds 18 h, mit 39 Läufen aller Spielweisen aber Median 34 h und bis 62 h | sechs Seeds waren zu wenig. Ursache der Ausreißer: das 13. tiefe Becken (ein Schritt Rune Effect, rund zwei Zehnerpotenzen PP) kam je nach Yin sehr spät |
| fünf tiefe Becken fürs Equilibrium Seal, leichtere Siegelziele | Median 19,7 h, höchstens 36,7 h | richtig, aber Ausreißer noch zu groß |
| Mine Reforge 11 und 12 billiger | Median 18,5 h, höchstens 35,2 h | bleibt |
| tiefe Becken für das 3.000-Fache, sieben Becken, `f5` 2,285 | Median 13,5 h, höchstens 17,4 h | Ausreißer weg, aber zu schnell |
| **`f5` 2,305** | 40 aktive Läufe: Median 18,2 h, höchstens 25,0 h | übernommen |

Der Preis der Singularity ab Eternity 150 ist der empfindlichste Wert im ganzen Abschnitt. Eine Änderung um ein bis zwei Prozent verschiebt Ascension 10 um Stunden, weil sie sich über 50 Einheiten multipliziert.

Die Zahlen aus kleinen Reihen (sechs Seeds) taugen nur zum Vorsortieren. Übernommen wurde erst, was mit 40 Läufen gehalten hat.

## Ascension 9 bis 10

Endwerte, 110 Läufe ab echten Ständen bei Ascension 9. „Aktiv“ enthält zehn Seeds (901 bis 910), die erst nach dem Einstellen dazukamen: allein Median 18,0 h, 10,2 bis 22,4 h.

| Spielweise | Läufe | Mittel | Median | P10 | P90 | Min | Max | Std | offen | gescheitert | Ziel |
|---|---|---|---|---|---|---|---|---|---|---|---|
| aktiv | 40 | 17,6 | **18,2** | 12,9 | 22,3 | 10,1 | 25,0 | 3,5 | 0 | 0 | 15 bis 22 |
| normal | 30 | 17,9 | **17,4** | 14,3 | 22,9 | 10,4 | 26,2 | 3,8 | 0 | 0 | 18 bis 28 |
| halb | 20 | 18,9 | **18,9** | 14,9 | 23,5 | 11,3 | 24,0 | 3,5 | 0 | 0 | 25 bis 40 |
| auto | 20 | 19,5 | **18,6** | 15,6 | 24,5 | 12,0 | 25,2 | 3,6 | 0 | 0 | länger |

„Halb“ und „auto“ liegen unter dem Ziel. Um sie zu bremsen, müsste entweder die Automation schlechter werden oder das Offline-Tempo sinken, beides ist ausgeschlossen. Echte Zusatzarbeit für aktive Spieler wäre der saubere Weg, siehe [ROADMAP.md](ROADMAP.md).

Zusätzlich acht Läufe, in denen nur alle vier Stunden zwei Minuten gespielt wird: Nach 60 h war **keiner** fertig (Eternity 173 bis 185, alle sieben Siegel da). Das ist kein Stillstand, aber deutlich zäher als „auto“.

### Siegel

Median der Zeit bis zum n-ten Siegel, in Stunden:

| | 1. | 2. | 3. | 4. | 5. | 6. | 7. |
|---|---|---|---|---|---|---|---|
| Ziel | 0,5 bis 1,5 | 3 bis 5 | 7 bis 11 | 12 bis 18 | | | 25 bis 45 |
| aktiv | 0,6 | 2,5 | 8,5 | 9,6 | 11,9 | 14,1 | 13,6 (34 von 40) |
| normal | 0,6 | 3,3 | 7,9 | 9,2 | 11,7 | 13,2 | 14,4 (24 von 30) |
| halb | 0,6 | 1,7 | 8,1 | 9,3 | 11,5 | 14,5 | 17,1 (10 von 20) |
| auto | 0,7 | 2,3 | 8,5 | 9,5 | 12,9 | 15,0 (19 von 20) | nie vor Ascension 10 |

In Klammern: So viele Läufe hatten das Siegel vor Ascension 10. Der Median zählt nur diese, darum kann der siebte Wert kleiner sein als der sechste. **Zweites, viertes und siebtes Siegel kommen früher als geplant.** Die Spannung liegt am Ende bei Eternity 200, nicht beim vierten Siegel.

| Siegel (aktiv, 40 Läufe) | Median | vor Ascension 10 erreicht | unter den ersten vier |
|---|---|---|---|
| Conquest | 0,6 h | 40 | 40 |
| Equilibrium | 2,4 h | 40 | 40 |
| Ancient | 8,8 h | 36 | 25 |
| Forge | 9,7 h | 40 | 24 |
| River | 10,8 h | 40 | 19 |
| Companion | 11,6 h | 38 | 12 |
| Constellation | 13,4 h | 40 | 0 |

- **Alle 35 Viererkombinationen kommen vor.** Schnellste im Median: Forge, Equilibrium, Conquest und Ancient (10,1 h), langsamste rund 15,3 h (Companion mit Constellation), in keinem Lauf später als 22 h. Gezählt ist je Kombination der Zeitpunkt des letzten der vier Siegel in den Läufen, in denen alle vier da waren. Eigene Läufe mit vorgegebener Kombination gab es nicht.
- Kein Siegel ist Pflicht. Conquest und Equilibrium ergeben sich aber praktisch von selbst.
- Bei „auto“ kam das Companion Seal in keinem der 20 Läufe vor Ascension 10.

### Eternity

| Median in h | 125 | 150 | 175 | 190 | 200 |
|---|---|---|---|---|---|
| aktiv | 1,2 | 4,0 | 10,4 | 12,7 | 18,2 |
| normal | 1,2 | 4,8 | 9,8 | 12,9 | 17,4 |
| halb | 1,5 | 4,8 | 10,0 | 13,1 | 18,9 |
| auto | 2,5 | 4,8 | 10,1 | 13,1 | 18,6 |

- Das letzte Stück ist das längste: von 190 auf 200 rund 5 h.
- Letztes neues Upgrade bis Ascension 10: Median 2,5 h, P90 5,8 h. **Das ist die größte reine Wartezeit.**
- An einem Eternity-Cap wartend: zusammen im Median 5,4 h je Lauf, meist vor dem dritten Siegel.

### Cap-Staffel

| Staffel | acht Seeds, Median | gegen die Basis je Seed | Max |
|---|---|---|---|
| **125 / 150 / 175 / 200 mit 1 / 2 / 3 / 4 Siegeln** | 16,3 h | | 20,7 h |
| 150 mit 2, 200 mit 4 | 17,1 h | +1,8 h, sechsmal langsamer | 30,5 h |

Die feine Staffel bleibt: Sie gibt nach jedem Siegel sofort etwas und hat keine Ausreißer.

## Spielweisen und einzelne Boni

Je acht Läufe mit denselben Seeds wie die Basis (Median 16,3 h). Differenz: Median über die Seeds. Einzelne Läufe streuen um mehrere Stunden, **Unterschiede unter etwa 2 h sind mit acht Seeds nicht gesichert.**

| Spielweise | Median | Differenz | langsamer / schneller |
|---|---|---|---|
| viel im Dungeon | 17,3 h | +0,3 h | 5 / 3 |
| viel in der Mine | 17,1 h | +2,2 h | 5 / 3 |
| fast nur Runen | 16,9 h | +0,6 h | 5 / 3 |
| ohne Dao und Zenith Challenges | 24,2 h | +7,2 h | 7 / 1 |
| Condense, sobald es die Hälfte mehr bringt | 14,6 h | −1,1 h | 3 / 5 |
| Condense nur bei millionenfachem Gewinn | 16,6 h | −0,3 h | 3 / 5 |
| Unique Runes 20-mal seltener | 16,1 h | +0,3 h | 4 / 4 |

Ein geplanter Vergleich ohne Perfect Enchantment lief ins Leere: Die Läufe waren identisch mit der Basis, die Sperre griff also nie. Darüber gibt es keine Aussage.

| Ohne diesen Bonus | Median | Differenz | |
|---|---|---|---|
| Zenith-Knoten im Prestige Tree | nach 60 h kein Lauf fertig (Eternity 192 bis 196) | über +40 h | mit Abstand am stärksten |
| neue Eternity Milestones | 52,2 h, ein Lauf offen | +35 h | sehr stark |
| Ancient Level bis 150 und Stage 6.000 (Ascension 9) | 37,8 h | +18 h | stark |
| Boni der Siegel | 28,6 h | +10 h | stark |
| Mine Reforge 11 | 18,5 h | +3,2 h | spürbar, in allen acht langsamer |
| Rune Overcap | 18,3 h | +0,6 h | schwach, nicht gesichert |

Die Boni multiplizieren sich, die Differenzen lassen sich darum nicht zusammenzählen. Bei „Ancient Level bis 150 und Stage 6.000“ steckt auch drin, dass Conquest und Ancient Seal ohne sie nicht zu holen sind.

**RNG:** Selbst 20-mal seltenere Unique Runes ändern nichts Messbares. Die Streuung (10 bis 26 h) hängt daran, wann das dritte und vierte Siegel und Mine Reforge 12 da sind (Korrelation mit der Gesamtzeit je rund 0,7). Das vierte Siegel war in 59 von 110 Läufen Forge, das dritte am häufigsten Ancient (38) oder River (31). Wie viel davon reines Glück ist, lässt sich so nicht trennen.

## Bis Ascension 8 und bis Ascension 9

- **Bis Ascension 8**, fünf komplette Läufe von Anfang an: 16,1 / 17,0 / 19,0 / 18,6 / 17,1 h. Alte und neue Fassung ergeben mit denselben Seeds exakt dieselben Zeiten. Zenith ändert davor nichts.
- **Ascension 8 bis 9**, 15 aktive Läufe: Mittel 14,2 h, Median 14,4 h, 9,4 bis 19,4 h. Alte Fassung mit 30 Läufen: 13,9 / 13,8 h. Elf der 15 Läufe sind Seed für Seed identisch. In vier beginnt der Unterschied mit einem einzelnen anderen Erz-Fund bei gleichen Werten, die Ursache ist nicht restlos geklärt.
- **Zusammen bis Ascension 10:** aktiv rund 17,5 + 14 + 18 ≈ 50 h.

### Ascension 9: PP oder nicht

Die Prestige Points waren in allen 30 Läufen die letzte Bedingung.

| Variante | Median | P10 | P90 | unter 12 h | nur PP offen |
|---|---|---|---|---|---|
| **unverändert** | 13,3 h | 10,0 | 16,4 | 7 von 30 | 3,3 h |
| zwei Leistungen senken die nötigen PP um je 16 % | 12,4 h | 9,3 | 15,0 | 14 von 30 | 2,3 h |
| Mine Reforge 8 statt PP möglich | 12,9 h | 9,7 | 16,4 | 9 von 30 | 2,6 h |

Es bleibt, wie es war: Die erste Alternative rutscht zu oft unter 12 h, die zweite macht die Mine zum Wartepunkt.

## Offline gegen online

Vier Stände zwischen Ascension 9 und kurz nach 10, je fünf bis zehn Seeds, alle Automationen an, keine Eingaben. „Online“ heißt hier Sekundenschritte wie im Hintergrund-Tab, dazu drei Läufe über 1 h mit zehn Schritten je Sekunde. Verglichen nach 10 min, 1, 3, 6, 10 und 12 h, dazu 24 h mit einem Seed: Prestige Points, Eternity, Singularity, Rolls, Dust, Condense, Fusion, Unique Runes, Credits, Erze, Reforge, Geoden, Kills, Coins, Items, Scrap, Ancient Items, Enchant Stones, Arena, Eggs, Companions, Yin und Yang, Becken und Siegel.

- Prestige Points nach 12 h: Unterschied höchstens 0,01 Zehnerpotenzen.
- **Zwei Auffälligkeiten geprüft, beide Zufall.** Ein Stand lag offline mit fünf Seeds bei den Rolls 15 % vorn, mit zehn Seeds ist es innerhalb der Streuung (0,014 ± 0,017 Zehnerpotenzen). In einem anderen legte Auto Equip offline öfter einen Ancient-Helm an, weil dort zufällig Helme mit mehr Slots fielen: Über 32 Läufe sind es 129 gegen 124 Ancient Items mit derselben Slot-Verteilung.
- Über 24 h gibt es nur je einen Lauf. Die Unterschiede liegen im Bereich der Streuung, bewiesen ist damit nichts.
- 3 h offline Schritt für Schritt geprüft: keine Ressource aus dem Nichts, höchstens ein Rebirth je Schritt, keine Challenge, keine Ascension und kein Prestige von selbst.

## Nach Ascension 10

Sechs Läufe bis 45 h. Nichts explodiert, nichts bleibt sofort stehen, aber ab etwa 30 h ist fast alles voll:

| Beispiel (Seed 1) | 15 h | 30 h | 45 h |
|---|---|---|---|
| Prestige Points (gesamt) | 1e186,4 | 1e187,4 | 1e187,7 |
| Fusion-Stufen | 2.306 | 2.359 | 2.373 |
| Companion Level | 425 | 451 | 460 |

Reforge, Stage, Becken, Eternity, Ancient Level und Siegel sind in allen sechs Läufen am Ende voll. Danach fehlt neuer Inhalt.

## Leistung

Gemessen ohne andere Last. Node, Stand direkt nach Ascension 9, je fünfmal abwechselnd, Median:

| | vor Zenith | mit Zenith |
|---|---|---|
| ein Bild rechnen | 0,19 ms | 0,23 ms |
| 1 h offline | 1,3 s | 1,5 s |

Bei 60 Bildern je Sekunde sind 16,7 ms Platz. Nach Ascension 10: 1 h offline 1,4 s, 12 h 12,7 s, 24 h 24,5 s.

Im Browser (Chromium ohne Fenster, `test/perf.py`, 19 Szenarien, je dreimal, Median, veröffentlichte Fassung vor Zenith gegen Zenith):

| | vor Zenith | mit Zenith |
|---|---|---|
| Bildabstand in allen 18 Bild-Szenarien (Median / P99) | 16,7 / 16,8 ms | 16,7 / 16,8 ms |
| Bilder über 33 ms | 1 | 0 |
| Skript, 32 s Mine | 41 ms je s | 55 ms je s |
| Skript, Runes-Menü | 69 ms je s | 74 ms je s |
| Eingabe mit Maus, P95 | 21 bis 22 ms | 20 bis 22 ms |
| Eingabe mit Touch, P95 | 42 bis 46 ms | 48 bis 49 ms |
| Speichern | 0,49 ms, 38,4 KB | 0,46 ms, 38,6 KB |
| 12 h offline (Teststand des Skripts) | 4,4 s | 4,4 s |

Es bleibt bei 60 Bildern je Sekunde. Gemessen in der Cloud, nicht auf einem echten Handy.

Inventar bei höchster Rate mit Auto Sell für alle Rarities und Auto Equip, 1 h auf drei Ständen: rund 111 Items je Sekunde, höchstens 79 von 100 Plätzen belegt, **kein Ancient Item verloren oder schwächer**, kein Slot leer.

## Bekannte Grenzen

- Auto Equip vergleicht ein neues Ancient Item auf Level 1. Eines, das erst nach dem Leveln besser wäre, wird nicht von selbst angelegt. Der Unterschied war im geprüften Fall winzig, das Verhalten ist älter als Zenith.
- Die Bots kennen die Regeln und klicken schneller als Menschen. Echte Spielzeiten liegen eher darüber.
- Geprüft ist nur in Chromium. Firefox und Edge standen hier nicht zur Verfügung.

