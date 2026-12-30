# 03 · Mine Reforge

Bezug: Ideen M1 bis M18 in [02](02-IDEENSAMMLUNG.md), Messungen in [09](09-SIMULATIONEN.md). Zahlen für Preise sind Vorschläge aus einer **vereinfachten mathematischen Simulation**, keine fertigen Werte.

## Kurzfassung

- **Beste Variante: „Erzschmelze“.** Man zahlt Mining Credits, beginnt wieder oben, und die Wand selbst verändert sich.
- Reforge bezahlt mit **Credits, nie mit Tiefe**. Die alte Tiefe ist nach neun Minuten zurück, und zwar von selbst. Als Bedingung taugt sie nicht.
- **Mine Upgrades bleiben erhalten.** Ob sie zurückgesetzt werden, ändert in der Messung nichts, kostet aber jedes Mal zwanzig Käufe.
- Jeder der zehn Reforges bringt **eine neue Regel** statt eines größeren Faktors.

## Was die Mine heute verrät

| Messung am Stand von Ascension 8 | Ergebnis | Folge |
|---|---|---|
| Tiefe 1 bis 2.500 mit behaltenen Upgrades | 9,2 min | kurz genug für einen Reset |
| dasselbe mit zurückgesetzten Upgrades | 9,2 min, alle Upgrades nach 0,3 min zurück | Upgrade-Reset ist sinnlose Arbeit |
| nur alle 15 min nachsehen und kaufen | 24,9 min | Gelegenheitsspieler werden nur leicht gebremst |
| Start bei Tiefe 250 / 500 / 1.000 / 2.000 | 8,5 / 5,6 / 1,4 / 0,3 min | Starttiefe ist eine gute kleine Belohnung |
| Tiefe 2.500 bis 5.000 bei heutiger Härte | 1,2 min | mehr Tiefe allein ist kein Inhalt |
| Härte ×1,015 je Tiefe ab 2.500 | 1,6 min | kein Widerstand |
| Härte ×1,02 | 4.500 nach 1,3 min, 5.000 nach 3 h nicht erreicht | Mauer |
| Härte ×1,03 | Ende bei 4.184 | Mauer |

**Exponentielle Härte ist entweder nicht zu spüren oder unüberwindbar.** Dazwischen liegt fast nichts, weil der Damage um Zehnerpotenzen springt. Deshalb schlage ich Schichten mit fester Härte vor: Eine Schicht ist offen oder zu, und man sieht, wie viel fehlt.

## Sechs Varianten im Vergleich

| | V1 Klassisch | **V2 Erzschmelze** | V3 Schichtbruch | V4 Aderwahl | V5 Index-Reforge | V6 Schmelze ohne Reset |
|---|---|---|---|---|---|---|
| Kern | Reset gibt Damage und Credits | zwei wertlose Erze verschwinden, neue rücken nach | jeder Reset öffnet eine Schicht | jeder Reset wählt eine Richtung | Index zurücksetzen, Stufen werden stärker | Erze werden eingeschmolzen, die Mine läuft weiter |
| Preis | Tiefe | Mining Credits | Drill-Stärke | Mining Credits | voller Index | Erzmengen |
| Unterschied je Reset | nur Zahlen | sichtbar in der Wand | neue Umgebung | Spielweise | Sammlung von vorn | keiner in der Wand |
| Entscheidung | keine | gering, mit Adern gut | keine | **ja** | welche Erze zuerst | was man schmilzt |
| Risiko | langweilig ab dem dritten Mal | Erztabellen je Stufe pflegen | Mauer | eine Ader ist die beste | nimmt Fortschritt weg, fühlt sich wie Strafe an | kein Gefühl eines Resets |
| Offline | gut | gut | gut | gut | mittel | sehr gut |
| Aufwand | klein | mittel | mittel | mittel | klein | klein |
| Note | 4 | **9** | 8 | 8 | 5 | 6 |

V2 ist das Grundgerüst, V3 und V4 kommen als einzelne Stufen hinein. V6 bleibt als Rückfall, falls dir ein weiterer Reset zu viel ist.

## Die besten drei im Detail

| Frage | V2 Erzschmelze | V3 Schichtbruch | V4 Aderwahl |
|---|---|---|---|
| **Zurückgesetzt** | Tiefe, Credits, Fortschritt der Wand | Tiefe | Credits, laufende Wand |
| **Bleibt** | Upgrades, Ore Index, Milestones, Lebenszeit-Zähler, Automationen, Transcendence | alles andere | alles andere samt Tiefe |
| **Ändert sich je Reset** | Erztabelle, dazu ein Baustein | Härte, Farbe und Erze der neuen Schicht | Ader wird breiter: 10, 15, 20 % der Felder |
| **Neue Entscheidung** | jetzt schmelzen oder für Transcendence weiter sammeln | Damage-Quellen gezielt stärken | Dust, Prestige oder Dungeon Coins |
| **Gegen Wiederholung** | Starttiefe steigt, ab Reforge 5 Auto Reforge, bei Reforge 10 bleibt die Tiefe | Schicht nur einmal öffnen | Wechsel jederzeit, kein neuer Lauf |
| **Gegen Wartewand** | Preis füllt sich beim normalen Spielen, keine Ascension verlangt mehr als Reforge 3 | feste Härte, Anzeige „Drill fehlt ×40“ | nichts zu erreichen |
| **Offline** | Credits laufen, Auto Reforge zählt mit, Bericht nennt Stufen | Schicht öffnet sich offline | Ader wirkt über denselben Durchschnitt wie heute die Erze |
| **Automation** | Reforge 5 | nicht nötig | Ader „folgt dem Engpass“ ab Reforge 9 |
| **Profitiert** | Transcendence, Ore Index, Milestones | Ore Index, Geoden | Dust, PP, Dungeon Upgrades |
| **Anders als Dungeon Rebirth** | verändert den Ort, nicht die Figur, und wird bezahlt | Tor statt Stage-Ziel | Richtung statt Stärke |

**Wichtig zu Prestige als Ader.** Prestige Points stehen ab Eternity 50 nahe an ihrer Grenze ([11](11-TECHNISCHE-GRENZEN.md)). Diese Ader lohnt erst mit neuer Zahlenrechnung. Bis dahin an ihrer Stelle **Enchant Stones**.

## Progression Reforge 1 bis 10

Preis in Mining Credits, die im Lauf seit dem letzten Reforge verdient wurden. Zeiten: Median nach Ascension 8 aus dem Modell mit Preis 1e47 und Faktor 30.

| Reforge | Preis | Neuer Baustein | Was man sofort merkt | Zeit (Modell) |
|---|---|---|---|---|
| **1** | 1e47 | **Schichten** (M2): Glutfels unter Tiefe 2.500. **Eternium-Spur** (M18): bekannte Tiefen zählen zehnfach | nach einer Minute wieder unten, neue Farbe der Wand | 0,7 h |
| **2** | 3e48 | Copper und Iron verschwinden, ihr Index gilt als voll. **Adern** (M4) | erste Entscheidung in der Mine | 1,6 h |
| **3** | 9e49 | **Ore Bulk** (M3): Overkill gibt mehrere Erze. **Resonanzfelder** (M11) | Wand bricht in Gruppen | 3,0 h |
| **4** | 2,7e51 | Silver und Gold verschwinden, zwei neue Erze. **Ore Index Stufen 8 bis 10** (M5) | 1e8 liegende Erze zählen auf einen Schlag | 4,0 h |
| **5** | 8e52 | **Auto Reforge** (Q31), zweite Schicht: Sternenkruste | letzter Klick für Wiederholungen | 5,3 h |
| **6** | 2,4e54 | **Geoden mit Inhalt** (M8): Dust, Stones, Gems, Credits | Geoden sind wieder ein Fund | 7,1 h |
| **7** | 7e55 | **Gegenläufiger Stollen** (M16): von unten nach oben | alte Tiefen mit anderer Erztabelle | 9,1 h |
| **8** | 2,2e57 | **Erzvarianten** (M6): geadert, glänzend, perfekt, eigene Sammelspalte | Sammeln beginnt neu | 11,4 h |
| **9** | 6,6e58 | Zwei Adern zugleich, dritte Schicht: Leerengestein | Strategie wird Kombination | 17,8 (13/24) h |
| **10** | 2e60 | **Meistermine:** Reforge setzt die Tiefe nicht mehr zurück, Starttiefe frei wählbar | der Reset ist überwunden | 31,4 (6/24) h |

Die neuen Dinge je Stufe zusammen sollen die Credits etwa **verzehnfachen**. Ohne Zuwachs kommt man im gemessenen Zeitraum nur bis Reforge 3 oder 4. Beim Dreißigfachen sind alle zehn nach drei Stunden vorbei. Diese Abhängigkeit ist die wichtigste Stellschraube:

| | R1 | R2 | R3 | R4 | R5 | R6 | R7 | R8 | R9 | R10 |
|---|---|---|---|---|---|---|---|---|---|---|
| kein Zuwachs | 0,7 | 3,9 | 8,7 | 30,0 (6/24) | – | – | – | – | – | – |
| Credits ×3 | 0,7 | 2,8 | 5,2 | 9,0 | 18,9 (12/24) | – | – | – | – | – |
| Credits ×5 | 0,7 | 2,2 | 4,1 | 6,5 | 9,8 | 17,3 (13/24) | – | – | – | – |
| **Credits ×10** | 0,7 | 1,6 | 3,0 | 4,0 | 5,3 | 7,1 | 9,1 | 11,4 | 17,8 (13/24) | 31,4 (6/24) |
| Credits ×20 | 0,7 | 1,3 | 1,8 | 2,5 | 3,1 | 3,6 | 4,0 | 4,3 | 4,9 | 5,5 |
| Credits ×30 | 0,7 | 1,2 | 1,5 | 1,8 | 2,0 | 2,3 | 2,5 | 2,8 | 2,9 | 3,1 |

In Klammern: nur so viele von 24 Läufen kamen im gemessenen Zeitraum so weit.

### Reforge 11 bis 25 (Zukunft, grobe Designannahme)

| Bereich | Gedanke |
|---|---|
| 11 bis 15 | je ein Meistererz mit eigener Regel, zum Beispiel ein Erz, das den Auto Drill für eine Minute verdoppelt |
| 16 bis 20 | Umgekehrte Mine (U5): Erze einsetzen statt abbauen |
| 21 bis 25 | bleibt für den großen Reset, siehe [08](08-NAECHSTER-RESET.md). Vorher nicht bauen |

## Schichten

Härte als Tor gegen den Auto Drill. Gemessen am Beispiellauf: Drill 1e32 bei Eternity 10, 1e33 bei 50, 1e33,5 bei 150.

| Schicht | Tiefe | Härte je Feld | Offen, wenn | Heute erreichbar? |
|---|---|---|---|---|
| heute | 1 bis 2.500 | bis 1e8,6 | – | ja |
| Glutfels | 2.501 bis 3.000 | 1e31 | Drill 1e31 | gleich nach Ascension 8 |
| Sternenkruste | 3.001 bis 3.500 | 1e36 | Drill 1e36 | nein, braucht Damage aus Reforge 3 bis 5 |
| Leerengestein | 3.501 bis 4.000 | 1e40 | Drill 1e40 | nein, frühestens Reforge 8 |

Der Drill hängt an der **Wurzel** des Mining Damage. Fünf Zehnerpotenzen Drill brauchen also zehn Zehnerpotenzen Damage. Ob das mit den Bausteinen erreichbar ist, ist eine **noch nicht überprüfte Hypothese**.

## Fünf eigene Mining-Ideen außerhalb deiner Liste

| Idee | Kern | Ergebnis |
|---|---|---|
| M11 Resonanzfelder | drei gleiche Erze nebeneinander reißen alle gleichen mit | aufgenommen, Reforge 3 |
| M13 Schacht-Karte | Tiefe als Karte mit Bestmarken und Lücken | aufgenommen, sofort möglich |
| M16 Gegenläufiger Stollen | die Mine beginnt unten | aufgenommen, Reforge 7 |
| M18 Eternium-Spur | bekannte Tiefen zählen zehnfach | aufgenommen, Reforge 1 |
| U5 Umgekehrte Mine | Erze einsetzen statt abbauen | später, Reforge 16+ |
| M9, M10, M12, M14, M15, M17 | Stollen, Tiefenbohrung, Sprengladung, Erzwette, Kristallgarten, Prägung | verworfen, Gründe in [02](02-IDEENSAMMLUNG.md) |

## Offene Regeln, die vor dem Bau entschieden werden müssen

1. Zählt für den Preis **Verdientes** oder **Besitz**? Empfehlung: Verdientes, sonst bestraft Transcendence den Spieler.
2. Dürfen Ascension-Anforderungen Reforge verlangen? Empfehlung: höchstens Reforge 3. So bleibt dein Wunsch gewahrt, dass die Mine kein Wartepunkt ist.
3. Was passiert mit dem Index entfernter Erze? Empfehlung: gilt als voll, auch wenn Stufen fehlen. Niemand verliert etwas.
