# 05 · Hauptspiel, Eternity, Prestige Tree, Challenges, Yin & Yang

Ideen H, P und Y aus [02](02-IDEENSAMMLUNG.md) im Zusammenhang. Messwerte aus [09](09-SIMULATIONEN.md). Spoiler: ja.

# Teil 1 · Buttons

## Zustand

| Wert | Rolle ab Ascension 8 | Problem |
|---|---|---|
| Cash | Quelle für PP, Eternity-Preis | Deckel ab Eternity ~25 |
| Multiplier | Eternity-Preis | ab etwa Eternity 130 Rechenfehler, siehe [11](11-TECHNISCHE-GRENZEN.md) |
| Rebirth, Super, Evolution | Eternity-Preis | selten Engpass, füllen sich in Sekunden |
| Transcendence | Eternity-Preis | Schwellen längst durch |
| **Singularity** | **einziger Engpass** | hängt nur an Fuse All |

Eternity ist also mathematisch ein Preis aus sieben Werten, gespielt aber ein Preis aus einem.

## Wege, das Button-System auszubauen

| Idee | Was sich ändert | Wann | Urteil |
|---|---|---|---|
| **H1 Eternity Milestones** | sieben Regeln statt Faktoren | sofort möglich | **beste Idee der Sammlung** |
| **H4 Button-Meisterschaft** | Buttons zählen Drücke und verändern sich | Ascension 8 | sehr gut |
| **H2 Auto Eternity** | als Milestone 25 | Eternity 25 | sehr gut |
| H3 Ewige Werte | überholte Preise nehmen nur noch die Wurzel weg | Eternity 50 | gut |
| H10 Transcendence-Schwellen | sechs weitere Stufen | Ascension 8 | gut, klein |
| H9 Eternity-Zuteilung | Punkte auf Preis, Bulk, Start | nach Ascension 9 | gut, erst mit neuer Zahlenrechnung |
| H12 Letzter Druck | Inszenierung vor einer Ascension | Ascension 9 | gut, klein |
| H5 Goldener Button | Überraschung beim Drücken | Ascension 8 | nett |
| P7 Challenge-Regeln | Challenges verändern Buttons | Ascension 8 | gut |
| P4 Rückwärts | Buttons in umgekehrter Richtung | Ascension 8 | sehr gut |
| U3 Runen als Buttons | volle Rune wird Button | nach Ascension 10 | Zukunft |
| H6, H7, H8, H11, H13 | – | – | verworfen |

**Button-Meisterschaft am Beispiel Rebirth**

| Drücke, mit Autos | Der Button kann |
|---|---|
| 1.000 | kauft bis zu drei Stufen auf einmal |
| 100.000 | behält 1 % vom Multiplier |
| 10 Mio. | drückt den Multiplier davor von selbst |

Alte Stände kennen nur die Gesamtzahl der eigenen Drücke. Die Zähler beginnen also bei 0, laufen mit Autos aber in Stunden hoch. **Zu prüfen:** wie viele Drücke Autos je Stunde wirklich machen.

# Teil 2 · Eternity

Gemessen, Stunden nach Ascension 8 (Median, je sechs Läufe):

| Einheit | 10 | 25 | 50 | 75 | 100 | 125 | 150 | 175 |
|---|---|---|---|---|---|---|---|---|
| aktiv | 0,8 | 2,4 | 4,4 | 5,6 | 7,6 | 9,3 | 10,7 | 14,5 |
| normal | 1,0 | 3,3 | 5,4 | 7,4 | 8,7 | 9,8 | 11,5 | 14,3 |
| halb | 1,3 | 3,3 | 6,3 | 8,8 | 11,6 | 14,2 | 19,0 | 26,8 |
| auto | 1,5 | 4,6 | 8,0 | 11,6 | 14,0 | 18,1 | 28,3 | 36,5 |

Bei auto erreichten Einheit 150 fünf und 175 nur drei von sechs Läufen in der erlaubten Rechenzeit.

## Untersuchung

| Frage | Ergebnis |
|---|---|
| Ab Eternity 10 | Ein Kauf alle 5 bis 10 Minuten. Immer dieselbe Folge: Fuse All, auffüllen, drücken |
| Wartezeiten ab 125 | Nicht der Preis wird steiler, sondern die Helfer sind verbraucht: Rebirth 41, Becken, Arena stehen. Aktiv bleiben Pausen unter einer halben Stunde, wer selten schaut, wartet ein bis zwei Stunden |
| Grenze ab 180 | Cash seit etwa 25 am Deckel, sein Preis steht ab Einheit 28 fest. Multiplier durch den Rechenfehler ab etwa 130 kein Hindernis mehr. Verkauft wird bis Einheit 334 |
| ×2 je Einheit | gleicht den Preisanstieg (×2,1, ab 60 ×1,98) fast genau aus. Deshalb läuft die Kurve gleichmäßig und deshalb reagiert sie so empfindlich |
| Bulk (Zehnerpotenz über Preis hoch 0,64, ab 10) | funktioniert, zeigt aber kaum jemandem, dass Warten auf zwei Einheiten keinen Nachteil hat |
| Neue Enchantments | wirken nicht direkt auf Singularity. Am stärksten ist überraschend das **Amulett**: Yin- und Yang-Produktion ×5 füllt den Harmony River früher und brachte nach drei Stunden im Mittel 33 Eternity mehr. Speed und Bulk brachten je 5, Luck 2, PP und Credits nichts. Tabelle in [09](09-SIMULATIONEN.md) |

**Eternity kann davonlaufen.** Bis Einheit 60 steigt der Singularity-Preis je Einheit um ×2,1, danach nur um ×1,98. Eine Einheit selbst verdoppelt Singularity. Ohne Condense fällt das nicht auf, weil man dem Preis hinterherläuft. Mit Condense hat man Vorsprung, und dann vergehen von Eternity 100 bis 175 aktiv nur noch rund 1,2 statt 7 Stunden. Vorschlag: Preise bis Einheit 175 unverändert lassen und erst **ab 176** mit mehr als ×2 je Einheit steigen lassen. Das ist eine höhere Anforderung an neue Einheiten und nimmt niemandem etwas weg.

**Empfindlichkeit gegen Singularity** (Spielsimulation, je drei Läufe ab Eternity 10, vier Stunden):

| Dauerhafter Faktor | Eternity nach 4 h | Mittel | Unterschied |
|---|---|---|---|
| ×1 | 54, 56, 36 | 49 | – |
| ×1,25 | 58, 59, 38 | 52 | +3 |
| ×3 | 77, 75, 50 | 67 | **+19** |

Wer irgendwo ein ×3 auf Singularity verschenkt, verschiebt Eternity um mehrere Stunden. Alle Vorschläge meiden das.

## Eternity Milestones (H1 überarbeitet)

| Einheit | Freischaltung | Warum hier |
|---|---|---|
| 10 | Auffüllen: ein Knopf bringt alle fünf Werte auf den Preis | ab hier immer dieselbe Klickfolge |
| 25 | Auto Eternity, einstellbar ab Bulk 1, 2, 5, 10 | Fuse All ist noch Handarbeit |
| 50 | Ewige Werte: überholte Preise nehmen nur die Wurzel weg | PP und Cash bremsen nicht mehr |
| 75 | Auto Fuse All | größte Erleichterung, dann erst |
| 100 | Auto Eternity und Auto Fuse All laufen auch offline | ab hier werden die Pausen zwischen Käufen lang |
| 125 | Rolls kosten nichts mehr | Kosten sind ohnehin bedeutungslos, die Anzeige wird ruhiger |
| 150 | Eternity lässt sich auch in Challenges kaufen, heute ist das gesperrt | öffnet P4 und P6 |

Unterschied zu Q6 in [06](06-QUALITY-OF-LIFE.md): Dort steht Auto Fuse All ab 25. Nach dem Blick auf den Ablauf halte ich **75** für besser, weil Fuse All bis dahin die einzige aktive Handlung ist. Braucht deine Ausnahme von der Regel „Fusion nie automatisch“.

## Weiterer Button für Ascension 9 oder 10?

**Nein.**
- Eternity ist bei keiner gemessenen Spielweise ausgeschöpft: 334 Einheiten sind möglich, erreicht wurden 175.
- Ein weiterer Button hebt alle Werte schneller an einen Deckel, der schon erreicht ist.
- Die Kaufregel wäre dieselbe. Abwechslung entsteht über Regeln, nicht über eine achte Zeile.

# Teil 3 · Prestige Tree und Challenges

## Spätzweig (P1 überarbeitet)

Zwölf Knoten im vorhandenen Baum. Preise liegen zwischen 1e140 und 1e159, also innerhalb des heute Erreichbaren.

| Ast | Knoten 1 | Knoten 2 | Knoten 3 |
|---|---|---|---|
| **Eternity** | 1e140: Eternity-Preis sichtbar für die nächsten zehn Einheiten | 1e150: Bulk ab Einheit 5 | 1e158: Bulk-Exponent 0,64 auf 0,70 |
| **Mine** | 1e142: Starttiefe 500 | 1e152: Adern 5 % breiter | 1e158: Reforge nimmt nur die halbe Kasse |
| **Runen** | 1e144: Rune Memory für zwei Runen gratis | 1e154: Fuse All prüft auch Paare | 1e159: Condense-Vorschau rechnet Eternity mit |
| **Automation** | 1e146: Reserven je Währung (Q7) | 1e155: Auto Pack (Q8) | 1e159: Auto Arena alle 10 min |

Gemessene PP: 1e136 bei Ascension 8, 1e149 bei Eternity 10, 1e156 bei 25, 1e158 bei 50, 1e159 bei 100. Die ersten neun Knoten fallen also **in den ersten drei bis fünf Stunden**, die letzten drei ziehen sich bis Eternity 100.

**Weitere PP-Verwendung.** P2 (endlose Leiste) wäre wegen der Grenze bei 1e160 nach wenigen Stufen zu Ende. Erst nach der Zahlenumstellung wieder prüfen.

## Challenges

Bestehend sind Handarbeit, Rune Silence, Inflation, Cave-in, Bare Roots, Event Horizon. Alle nehmen etwas weg und verlangen Cash. Die neuen drehen etwas um:

| Challenge | Regel | Andere Strategie | Ziel | Belohnung |
|---|---|---|---|---|
| **P5 Zwanzig Drücke** | zwanzig Drücke, Autos aus | Zeitpunkt wählen statt schnell sein | drei Eternity-Preise am Stück bezahlbar | erster Druck nach Prestige zählt zehnfach |
| **P4 Rückwärts** | jeder Button kostet den Wert darüber | man beginnt bei Evolution | Cash 1e50, 1e100, 1e150 | jeder Kauf gibt 1 % auch nach unten |
| **P3 Stille Post** | nur ein Pack rollt, nach jedem Prestige ein anderes | Reihenfolge der Packs planen | fünf Prestiges in einer Kette | Auto Pack kennt „Kette“ |
| P8 Verstreut | jede Rune zählt nur mit einer Kopie | Vielfalt statt Menge | Cash | später |
| P6 Doppelte Challenges | zwei alte Regeln zugleich | – | fünf ausgewählte Paare | Siegel für Ascension 10 |

**P7:** Jede vollständig abgeschlossene alte Challenge gibt zusätzlich eine Regel. Das gilt rückwirkend, der Spieler bekommt beim Update sechs Geschenke auf einmal. Deshalb gestaffelt ab Eternity 10, 20, 30 und so weiter freigeben.

Alle Ziele sind grobe Designannahmen. Vor dem Bau mit dem Bot spielen, vor allem P4, weil die Kaufregel in den Autos steckt.

# Teil 4 · Yin & Yang

## Was nach dem vollen Harmony River passiert

Nichts. Produktion und Kasse wachsen weiter (1e39 bei Ascension 8, 1e42 bei Eternity 175), Ausgaben gibt es keine. Der Fluss ist 5 bis 8 Stunden nach Ascension 8 voll.

Bis dahin ist der Fluss wichtiger, als er aussieht: Er ist in den ersten Stunden nach Ascension 8 der verdeckte Engpass von Eternity (Messung in [09](09-SIMULATIONEN.md)). Der Spieler erfährt das nirgends. Die Engpass-Anzeige (Q1) sollte deshalb auch das nächste Becken nennen.

## Drei Erweiterungen, die zusammengehören

**1. Strömung wählen (Y3), sofort nach Becken 14.** Das Seebild bleibt, das Wasser fließt in eine Richtung:

| Strömung | Wirkung |
|---|---|
| zu den Runen | ein weiteres Pack rollt mit |
| zur Mine | Adern doppelt so breit |
| zum Dungeon | Stones ×2 |

Umleiten jederzeit und kostenlos. Reißt kein anderes System mit, weil jede Richtung nur eine Regel ändert.

**2. Dao-Pfade statt Dao 21 bis 30 (Y1).** Zehn einmalige Prüfungen. Keine setzt Upgrades zurück, jede verlangt etwas anderes:

| Pfad | Aufgabe | Dauer (Annahme) | Belohnung |
|---|---|---|---|
| 21 Waage | Yin und Yang zehn Minuten auf 1 % gleich halten | 10 min | Auto Balance (Y7) |
| 22 Nur Yin | Yang steht still, Ziel nur mit Yin-Upgrades | 20 min | Empowerments gelten halb für die andere Seite |
| 23 Nur Yang | umgekehrt | 20 min | dasselbe für die Gegenrichtung |
| 24 Leere Hände | ohne lokale Upgrades | 15 min | Upgrades kosten eine Stufe weniger |
| 25 Rollender Fluss | ein Hauptpack muss laufen | nebenbei | Runen-Paare (Y6) |
| 26 Stille | keine Empowerments | 30 min | sechstes Empowerment je Seite |
| 27 Spiegel | Produktion der Seiten vertauscht | 20 min | Mirror Lake wirkt auch auf Yin & Yang |
| 28 Tiefe | drei Becken vertiefen (Y4) | mehrere Stunden, im Hintergrund | vierte Tiefe |
| 29 Kreis | alle vorigen Belohnungen aktiv, Ziel ohne Klick erreichen | im Hintergrund | Yin & Yang läuft vollständig allein |
| 30 Einheit | Yin und Yang werden für einen Moment eine Zahl | Abschluss | Bereich gilt als vollendet |

**3. Runen-Paare (Y6).** Je eine volle Yin- und Yang-Rune derselben Stufe. Neun Paare, jedes eine Regel, zum Beispiel: Auto Fill verteilt Überschuss weiter, Empowerments steigen auch offline doppelt so oft.

## Geprüft und eingeordnet

| Wunsch aus dem Auftrag | Antwort |
|---|---|
| Neue Verbindungen im Dao Tree | Y2, fünf Knoten, mit Ascension 9 |
| Zusätzliche Becken | nicht empfohlen. Mehr Becken heißt mehr Warten |
| Bestehende Becken verbessern | Y4, nur im Hintergrund und nur als Teil von Pfad 28 |
| Gemeinsame Upgrades | Y5, drei Prestige-Knoten, die Yin und Yang verlangen (siehe S10) |
| Neue permanente Dao-Boni | als Regeln, siehe Pfade |
| Weitere Ränge alter Art | verworfen (Y9) |
| Thema erhalten | Gleichgewicht, Gegensatz und Leere sind in jedem Pfad die Aufgabe selbst |
