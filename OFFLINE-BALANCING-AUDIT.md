# Balancing-Audit: Offline, Softcaps und Resonance

Stand 31.12.2026. Enthält Spoiler bis Ascension 9. Ursache und Lösung des Softcap-Fehlers stehen ausführlich in [SOFTCAP-ANALYSE.md](SOFTCAP-ANALYSE.md).

## Kurz

- **Offline rechnet nicht zu viel.** Über Stunden bringt es dasselbe wie die offene Seite, ohne messbaren Unterschied bei Prestige Points, Mining Credits, Dust, Rolls und Dungeon.
- **Der Sprung nach einer langen Pause kam vom Softcap.** Alte, kleine Button-Werte blieben stehen, während alle Boni weiterwuchsen. Das erste Prestige danach holte bis zu 20 Größenordnungen auf einmal nach. Offline kam ein zweiter, kleinerer Effekt dazu: Der erste Tick nach einem Reset war bis zu 10 s lang und brachte bei Evolution bis zu 6e4-mal mehr als bei 60 FPS.
- **Beides ist behoben.** Danach war Eternity zu schnell und Ascension 9 zu nah, beides ist neu eingestellt.
- **Eine Offline-Minderung ist aus Sicht der Messung nicht nötig**, es bleibt bei 100 %.

Der im Auftrag genannte Spielstand (Evolution 2,75e54 → 1,94e84) lag nicht vor. Der Effekt ist mit einem künstlichen Stand nachgestellt.

## Offline gegen online

30 Läufe je Seite, 10 h ohne Eingaben, alle Automationen an, gleicher Startstand. „bg“ ist die offene Seite im Hintergrund mit 1-s-Schritten. Werte sind Zehnerlogarithmen, Δ ist offline minus bg mit Standardfehler.

| Stand | Wert | alt: Δ | neu: Δ |
| --- | --- | --- | --- |
| direkt nach Ascension 8 | Prestige Points | −0,11 ± 0,18 | +0,09 ± 0,13 |
| | Mining Credits | +0,00 ± 0,04 | +0,03 ± 0,03 |
| | Rune Dust | −0,10 ± 0,13 | +0,05 ± 0,09 |
| | Rolls | −0,03 ± 0,05 | +0,03 ± 0,04 |
| | Coins | +0,17 ± 0,73 | −0,58 ± 0,76 |
| Eternity 50 | Prestige Points | −0,01 ± 0,03 | +0,02 ± 0,07 |
| | Evolution | **+1,32 ± 0,11** | +0,21 ± 0,40 |
| | Eternity | beide 100 | 69,9 und 69,5 |
| Button-Werte aus Ascension 7 | Prestige Points | nicht gemessen | +0,20 ± 0,13 |

Vor der Korrektur war also nur der Teil messbar zu stark, der an Resets hängt: Evolution und Super Rebirth lagen offline um den Faktor 21 höher. Alles andere war gleich.

Gegen 60 FPS (neu, je 30 Läufe, 1 h, nach Ascension 8): Prestige Points −0,002 ± 0,07, Credits +0,001 ± 0,01, Dust −0,005 ± 0,06, Rolls −0,001 ± 0,01.

**Einzelläufe über alle Startstände** (je ein Seed, 10 FPS, Hintergrund, offline; Prestige Points nach 10 h):

| Stand | alt | neu |
| --- | --- | --- |
| Start, Ascension 1, 3, 5 | kein Gewinn ohne Eingaben, überall gleich | gleich |
| Ascension 6 | 66,26 / 66,25 / 66,28 | 66,27 / 66,26 / 66,26 |
| Ascension 7 | 103,59 / 103,57 / 103,58 | 103,61 / 103,58 / 103,59 |
| Ascension 8 | 145,74 / 145,73 / 145,38 | 145,79 / 145,79 / 145,75 |
| Eternity 10 | 157,70 / 157,86 / 157,25 | 157,70 / 157,87 / 157,88 |
| Eternity 25 | 158,28 / 158,66 / 158,63 | 158,28 / 158,66 / 158,50 |
| Eternity 100 | 165,79 / 165,78 / 165,76 | 165,79 / 165,78 / 165,75 |
| Rebirth 20 | 144,82 / 143,82 / 144,75 | 144,87 / 143,84 / 143,05 |
| Rebirth 30 | 167,18 / 166,98 / 167,16 | 167,18 / 166,98 / 167,15 |
| Rebirth 40 | 167,47 / 167,47 / 167,44 | 167,47 / 167,47 / 167,45 |
| kurz vor Ascension 9 | 171,59 / 171,57 / 171,56 | 171,59 / 171,57 / 171,59 |
| direkt nach Ascension 9 | 173,84 / 173,83 / 173,80 | 173,84 / 173,83 / 173,81 |

Rund um Rebirth 20 streuen einzelne Läufe um über eine Größenordnung, dort entscheidet der Zufall früher Drops. Gemessen sind Zeitpunkte von 1 min bis 12 h; für 3 und 12 h ist das Bild dasselbe. 60 und 30 FPS liefen nur in Stichproben über 1, 3 und 10 h, weil ein Lauf mehrere Minuten braucht. Performance Mode ändert nur die Anzeige und wurde nicht eigens gemessen.

**Geprüft und in Ordnung** (3 h offline je Schritt kontrolliert, 24 Stände von Start bis kurz vor Ascension 9, dazu Tests): keine negativen Bestände, kein NaN, keine Credits oder Dust ohne Quelle, höchstens ein Rebirth je Schritt, kein Rebirth ohne Schalter, keine Ascension, kein Prestige, keine Challenge, keine Dao Challenge, kein Reforge und kein Reinforcement von selbst, Condense und Fusion ohne Schleife, abgeschaltete Automationen bleiben aus, neue Eternity wirkt erst ab dem Kauf, mehrfaches Neuladen zählt nichts doppelt.

## Neue Preise

| Wert | vorher | jetzt | Grund |
| --- | --- | --- | --- |
| Eternity, Singularity je Einheit (bis 10 / bis 60 / danach) | ×2 / 2,1 / 1,98 | ×2,6 / 2,13 / 2,09 | Eternity 100 kam nach 1,2 h fast von selbst, weil jede Einheit den Gewinn verdoppelt |
| Ascension 9, Prestige Points | 5e170 | 1,5e171 | mit korrigierter Rechnung im Median 11,9 h statt 13,1 h |
| Reforge 5, Mining Credits | 3e56 | 1e56 | 7,2 h, Ziel 4 bis 6 h |
| Reforge 10, Mining Credits | 2e60 | 1,5e62 | rund 21 h, Ziel 25 bis 40 h |

Vorhandene Eternities und Stufen bleiben. Bei alten Ständen ist die nächste Eternity teurer als bisher.

**Verworfen:** Zuerst stand der Singularity-Preis bei ×2,6 / 2,16 / 2,14. Eternity 100 kam damit nach 5,4 h, ohne die Unique Rune „Eternity“ aber erst nach 26 bis 33 h, und noch etwas höhere Preise brachten auch mit ihr 11 bis 27 h. Dort steht eine Wand. Die gewählten Preise halten Abstand: 3,9 h, ohne die Rune 8,0 und 8,9 h.

## Tempo

Startstände erspielt bis Ascension 8. 30 neue Seeds, aktiver Bot, Stunden ab Ascension 8:

| Punkt | Ziel | Mittel | Median | P10 | P90 | Min | Max | Std | offen |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Ascension 9** | 12–18 | 13,7 | **13,6** | 10,4 | 16,7 | 9,2 | 18,2 | 2,5 | 0 |
| Eternity 10 | 0,5–1 | – | 0,49 | 0,30 | 0,85 | – | – | – | 0 |
| Eternity 50 | – | – | 1,9 | 1,0 | 2,6 | – | – | – | 0 |
| Eternity 100 | 4–7 | 3,9 | **3,7** | 2,4 | 5,3 | 2,3 | 7,2 | 1,2 | 0 |
| Rebirth 40 | – | 4,0 | 4,1 | 3,6 | 4,4 | 2,9 | 4,5 | 0,3 | 0 |
| Reforge 5 | 4–6 | 5,2 | 4,9 | 4,1 | 6,8 | 3,7 | 8,7 | 1,2 | 0 |
| Reforge 7 | 8–12 | 10,1 | 9,4 | 7,7 | 14,0 | 6,2 | 15,5 | 2,4 | 1 |
| Reforge 10 (8 Läufe) | 25–40 | 28,2 | 28,4 | 15,7 | 38,5 | 15,7 | 38,5 | – | 0 |
| erste Unique Rune | – | 0,47 | 0,43 | 0,14 | 0,95 | 0,06 | 1,2 | 0,3 | 0 |

Engpass vor Ascension 9: 29-mal Prestige Points, 1-mal Reforge 7. Eternity 100 liegt etwas unter dem Ziel. Das ist gewollt, siehe Wand oben. Neun der 30 Seeds liegen unter 12 h, zwei über 18 h. Reforge 10 und der normale Bot (10 Läufe, Ascension 9 im Median nach 13,8 h) sind mit dem verworfenen Eternity-Preis gemessen.

Die Tabelle enthält bereits die kürzere Respawn-Zeit von 0,05 s, die während des Audits auf main dazukam. Die 30 Läufe davor (andere Seeds, 0,25 s) ergaben für Ascension 9 im Median 13,2 h und für Eternity 100 3,9 h. Bis Ascension 7 sind zwölf Läufe mit gleichen Seeds in beiden Fassungen auf die Sekunde gleich. Der Offline-Vergleich, die Einzelwirkungen und die Leistung sind mit 0,25 s gemessen.

**Start bis Ascension 8**, je 15 Läufe mit gleichen Seeds, Mittelwerte in Stunden:

| | Ziel | alt | neu |
| --- | --- | --- | --- |
| Start → Ascension 5 | 5 | 4,45 | 4,34 |
| Ascension 5 → 6 | 2–3 | 2,26 | 2,35 |
| Ascension 6 → 7 | 3,5–4 | 3,23 | 3,27 |

Ascension 7 → 8 dauert in zwölf Läufen im Mittel 8,1 h (6,9 bis 9,2), Ziel rund 10 h. Der Bot liegt überall etwas unter den Wunschzeiten, ein Mensch ist eher langsamer. Deshalb blieb die Phase bis Ascension 8 unverändert.

## Offline-Modelle

Nur simuliert, nichts davon ist im Spiel. 10 h offline, je 10 Läufe, Median der Prestige Points (log10):

| Stand | A: 100 % | B: 2 h voll, dann 75 % | C: 1 h voll, bis 4 h 80 %, dann 60 % | D: 75 % |
| --- | --- | --- | --- | --- |
| wirksame Zeit | 10 h | 8 h | 7 h | 7,5 h |
| Ascension 7 | 103,59 | 103,36 | 103,21 | 103,28 |
| Ascension 8 | 144,77 | 144,36 | 144,19 | 144,28 |
| Eternity 50 (alter Preisversuch) | 163,24 | 163,03 | 162,87 | 162,96 |
| Rebirth 30 | 167,14 | 166,97 | 166,86 | 166,91 |
| kurz vor Ascension 9 | 171,58 | 171,41 | 171,32 | 171,37 |
| nach Ascension 9 | 173,83 | 173,67 | 173,59 | 173,63 |

Die Modelle sind über die wirksame Zeit gerechnet. Selbst das strengste Modell kostet nur 0,2 bis 0,6 Größenordnungen, weil der Fortschritt mit der Zeit immer flacher wird. Es hätte den gemeldeten Sprung nicht verhindert.

**Vorschlag E:** bei 100 % bleiben. Soll Offline trotzdem schwächer sein, ist eine Obergrenze (heute 12 h) wirksamer und verständlicher als ein Prozentsatz.

## Resonance: stark und schwach

Wirkung eines einzelnen Bonus nach 2 h ohne Eingaben, Stand kurz vor Ascension 9, als Faktor:

| Bonus | Prestige Points | Mining Credits | Dungeon-Schaden |
| --- | --- | --- | --- |
| Unique Ascendant | ×5,5 | ×5,2 | ×26 |
| Unique Prosperity | ×5,0 | – | – |
| Unique Excavation | ×1,5 | ×7,8 | – |
| Unique Resonance | – | – | – (Rolls und Dust ×4) |
| Unique Dominion | – | – | ×10 |
| Whale / Lion / Griffin / Stag | ×3,1 / 2,5 / 2,0 / 1,7 | – | – |
| Leviathan / Kraken | ×1,4 / 1,2 | ×5,0 / 2,9 | – |
| Serpent / Guardian / Dragon / Phoenix | – | – | ×11 / 7,9 / 6,3 / 6,0 |

- **Unique Eternity** wirkt nur auf dem Weg zu Eternity 100 und halbiert ihn etwa, danach bringt sie in diesem Vergleich nichts mehr.
- **Kaum messbar für den Fortschritt:** Equilibrium, Incubation, Salvage, Fortune, Reliquary und die Companions Koi, Mammoth, Salamander, Tortoise. Sie geben Drops, Eggs, Scrap und Yin/Yang, also Sammelwert. Nicht geändert, weil ihr Nutzen nicht in diesen Zahlen steht und ein Buff das Tempo verändert hätte.
- **An der Zahlengrenze wertlos:** Cash steht ab etwa Eternity 21 bei 1e300. Cash ×100 von Prosperity ändert dort nichts, ihre Prestige Points wirken voll.

**Ohne ein System**, Stunden von Ascension 8 bis 9, gleiche Seeds (mit dem verworfenen Eternity-Preis gemessen):

| Seed | alles | ohne Companions | ohne Reinforcement | ohne schnelle Rückkehr | ohne Unique Runes |
| --- | --- | --- | --- | --- | --- |
| 602 | 10,7 | 13,6 | 13,9 | 12,4 | 23,9 |
| 603 | 15,3 | 14,8 | 14,5 | 14,4 | 29,5 |
| 605 | 13,7 | 17,1 | 17,7 | 18,2 | 28,3 |
| 610 | 11,8 | 20,2 | 16,5 | 20,1 | 28,7 |
| 612 | 16,3 | 21,7 | 15,7 | 15,0 | 29,0 |
| Mittel | 13,6 | 17,5 | 15,7 | 16,0 | 27,9 |

Unique Runes sind mit Abstand das stärkste System. Nur Prosperity und Excavation wegzulassen kostet im Mittel 12 h (25,8 h). Pech ist trotzdem kein Problem: Die Eternity-Rune war in 60 Läufen spätestens nach 2,3 h da, die ersten sechs Unique Runes in allen 30 Läufen nach höchstens 6,8 h. Wer sie findet und nicht einsetzt, verliert aber viel Zeit.

## Leistung

Node, ein Kern, ohne Nebenlast, abwechselnd alt und neu, je 12 Läufe, 1 h offline (Median, ms) und Rechenzeit je Bild:

| Stand | offline alt | offline neu | Bild alt | Bild neu |
| --- | --- | --- | --- | --- |
| Ascension 8 | 1181 | 1280 | 0,131 | 0,132 |
| Eternity 50 | 2168 | 1907 | 0,137 | 0,135 |
| kurz vor Ascension 9 | 2120 | 2200 | 0,183 | 0,193 |

Offline rechnet weiter in weiten Schritten, nur die Button-Automationen laufen innerhalb davon im Sekundentakt.

## Tests

455 Tests, alle bestanden in beiden Browser-Läufen (beide sind hier Chromium), dazu der Neuladen-Test und der Rundgang in drei Größen ohne Fehler. Neu sind Tests für Softcap, Startwerte, Eternity-Preise und Offline. Geändert wurde ein Test: „Ancient: Offline mit Drops“ nutzt einen festen Seed, weil er sonst in etwa 3 % der Fälle durch reinen Zufall scheiterte. Der Zeittest über 12 h offline reißt sein Limit, wenn nebenbei Simulationen laufen, ohne Nebenlast besteht er. „Chests: gebündelt genau so viel wie einzeln“ vergleicht zwei Zufallsreihen ohne festen Seed und fiel beim Abschluss in einem von zwei Browser-Läufen durch (0,6 % Abweichung), danach achtmal in Folge nicht. Der Chest-Code ist unverändert.

## Vor Ascension 10

1. Cash hat ab Eternity 21 keine Bedeutung mehr, weil es an der Zahlengrenze steht. Neue Cash-Boni wären wirkungslos.
2. Eternity steht ab 100 still. Neue Inhalte brauchen eine andere Achse als weitere Einheiten.
3. Prestige Points wachsen kurz vor Ascension 9 nur um rund 0,16 Größenordnungen je Stunde. Schon ein Faktor 2 in einer Anforderung sind etwa zwei Stunden.
4. Unique Runes tragen zu viel vom Tempo. Neue Systeme sollten nicht darauf aufbauen.
