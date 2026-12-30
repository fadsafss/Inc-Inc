# 11 · Technische und mathematische Grenzen

Gerechnet mit den echten Formeln und mit Ständen aus eigenen Simulationen, siehe [09](09-SIMULATIONEN.md). Im Spiel wurde nichts geändert.

## Kurzfassung

- **Die Grenze ist schon erreicht, nicht erst in Ascension 10.** Cash steht vor Eternity 25 am Deckel von 1e300. Zwischen 125 und 150 springt auch der Multiplier dorthin, aber durch einen **Rechenfehler**, siehe unten.
- **Folge, die bisher nirgends steht: Prestige Points sättigen bei rund 1e160.** Points folgen aus der Kubikwurzel von Cash. Bei Cash 1e300 sind höchstens 1e98 mal PP-Bonus möglich. Eine PP-Anforderung oberhalb davon ist unerreichbar.
- **Empfehlung:** Umstellung als eigenes Update, **nach** Reforge und QoL, **vor** den neuen Hauptspiel-Multiplikatoren von Ascension 9. Nur fünf Button-Werte, ihre Boni und PP als Logarithmus speichern, mit rund 1 KB eigenem Code. Keine Bibliothek.

## Welche Werte wann an die Grenze stoßen

JavaScript-Zahlen enden bei 1,8e308. Das Spiel deckelt mit `ZMAX` bei 1e300 (`src/logic.js`), Eternity-Preise bei 1e290.

| Wert | bei Ascension 8 | Eternity 50 | Eternity 150 | Grenze | Zeitpunkt |
|---|---|---|---|---|---|
| **Cash** | 1e262 | 1e300 | 1e300 | 1e300 | zwischen Eternity 10 und 25 |
| **Multiplier** | 1e146 | 1e189 | 1e300 (richtig: 1e222) | 1e300 | Sprung zwischen 125 und 150, Rechenfehler |
| **Rebirth** | 1e97 | 1e135 | 1e204 | 1e300 | bei 12 von 24 Läufen am Ende, derselbe Rechenfehler |
| Super Rebirth | 1e88 | 1e128 | 1e183 | 1e300 | Eternity ~330 |
| Evolution | 1e79 | 1e119 | 1e175 | 1e300 | Eternity ~330 |
| **Prestige Points** | 1e137 | 1e158 | 1e160 | **~1e160**, durch Cash | ab Eternity ~50 |
| Dungeon Coins | bis 1e118 | bis 1e130 | 1e182 | 1e300 | erst über Stage 7.500 |
| Rune Dust | 1e89 | 1e100 | 1e104 | 1e300 | nicht absehbar |
| Mining Credits | 1e45 | 1e49 | 1e50 | 1e300 | nicht absehbar |
| Transcendence, Singularity | 1e71, 1e21 | 1e96, 1e39 | 1e128, 1e69 | 1e300 | Kauf endet bei Einheit 334 |

Höchstwerte der Buttons als Median über 24 Läufe, der Rest aus einem aktiven Lauf, gerundet. Der Cash-Preis von Eternity bleibt ab Einheit 28 bei 1e290 stehen.

### Gefundener Rechenfehler: der Softcap verschwindet

`btnGain` in `src/logic.js` rechnet `Math.min(ZMAX, ertrag^k * statMul * softMul)`. Ab etwa Eternity 130 übersteigt `ertrag^k * statMul` beim Multiplier 1e308 und wird zu Unendlich. Der Softcap kommt erst danach und kann Unendlich nicht mehr verkleinern. Der Deckel macht daraus 1e300.

| Stand | Multiplier in der Hand | ohne Softcap | Softcap | richtig | Spiel |
|---|---|---|---|---|---|
| Eternity 100 | 1e180 | 1e291 | 1e-87 | 1e205 | 1e205 |
| **Eternity 150** | 1e180 | **1e315** | 1e-87 | **1e228** | **1e300** |

**Gegenprobe** (Spielsimulation mit Condense, zwei Läufe, gleiche Seeds, nur diese eine Formel in einer Kopie außerhalb des Repos korrigiert):

| bei Eternity 175 | heute | korrigiert | Preis der Einheit 175 |
|---|---|---|---|
| Multiplier, Höchstwert | 1e300 | 1e229 | 1e222 |
| Rebirth, Höchstwert | 1e300 | 1e201 | 1e198 |
| Zeit seit Ascension 8 | 5,40 und 5,72 h | 5,40 und 5,72 h | – |

**Folge:** Bis Einheit 175 ändert die Korrektur am Tempo nichts, weil Singularity der Engpass ist. Der Abstand zum Preis ist aber klein. Danach würden Rebirth und Multiplier wieder echte Hürden, heute sind sie dort wirkungslos. Für Ascension 10 bei Eternity 200 ist das entscheidend.

**Kleine Lösung:** `ertrag^k * (statMul * softMul)` statt der heutigen Reihenfolge. Die eigentliche Lösung ist der Logarithmus. **Nicht behoben**, dieser Auftrag erlaubt keine Spieländerung.

**Zwischenergebnisse sind schon jetzt unendlich.** Bei Eternity 150 ergibt `statMul` für Cash `Infinity`. `Math.min(ZMAX, …)` fängt das ab. Gefährlich wird es dort, wo Unendlich durch Unendlich geteilt oder mit 0 multipliziert wird, dann entsteht `NaN`. Neue Formeln mit Verhältnissen von Button-Werten sind deshalb heikel.

**Dungeon.** `wuchsRoh` deckelt bei e^600, also 1e260. Gegner werden ab ungefähr Stage 7.500 nicht mehr stärker. Ein Ausbau bis Stage 7.500 geht ohne Umstellung.

## Wo Genauigkeit verloren geht

Eine Zahl hat rund 16 Stellen. Was mehr als 16 Zehnerpotenzen kleiner ist, verschwindet beim Addieren.

| Stelle | Verhältnis im Stand bei Eternity 150 | Bedeutung |
|---|---|---|
| Rollkosten gegen Guthaben | 93 bis 266 Zehnerpotenzen | Rolls sind praktisch gratis, der Abzug hat keine Wirkung mehr |
| Rune-Kopien | bis 1e41 | einzelne Kopien zählen nicht mehr, unkritisch, weil der Cap klein ist |
| Yin-Kosten gegen Yin | im Code schon mit einem Milliardstel abgefangen | gelöst |
| `sample()` | Poisson und Normalverteilung | weiter korrekt, Rolls und Luck sind mit 1e34 weit von der Grenze entfernt |
| Zähler über 9e15 | Ore Index 1e9, Siege 1e5 | noch weit entfernt, Ore Bulk (M3) im Blick behalten |

## Gefährliche Multiplikatoren und Ideen

| Was | Warum | Folge |
|---|---|---|
| Alles auf Cash | Deckel | wirkungslos, der Spieler sieht keinen Unterschied |
| Neuer Button über Eternity (H7) | hebt sieben Werte noch schneller | Überlauf bei Multiplier und Rebirth Stunden früher |
| Faktoren auf Singularity | Eternity-Preis wächst kaum schneller als der eigene Bonus | Kurve kippt, siehe [02](02-IDEENSAMMLUNG.md) |
| Rune Effect | wirkt auf jeden Bonus einzeln | ×1,1 hebt Cash ×12 und Singularity ×2 |
| Weitere Stages ab 7.500 | Deckel in `wuchsRoh` | Gegner bleiben gleich, Ausrüstung wächst weiter |

## Sind Ascension 9 und 10 im heutigen System möglich?

| | technisch | spielerisch |
|---|---|---|
| Ascension 9 bei Eternity 100, Reforge, Rebirth | ja | ja, solange die Belohnungen Regeln und neue Inhalte sind |
| Ascension 9 mit neuen Cash-, Multiplier- oder PP-Boni | ja | **nein**, die Wirkung ist nicht zu sehen |
| PP-Ziel über 1e160 | **nein** | |
| Ascension 10 um Eternity 200 | Preise bleiben unter 1e290 | **nein**, Cash steht am Deckel, Multiplier und Rebirth rechnen falsch |

## Vergleich der Möglichkeiten

Messung: eigener kleiner Test in Node, 2 Mio. Rechnungen je Fall, Median aus fünf Wiederholungen. Nebenher liefen Simulationen, deshalb nur die Größenordnung verwenden. Bibliotheken nur im Arbeitsordner außerhalb des Repos getestet.

| | Number mit Verbesserungen | **Logarithmus (Empfehlung)** | Mantisse und Exponent, eigen | break_infinity.js 2.2.0 | break_eternity.js 2.2.2 |
|---|---|---|---|---|---|
| Multiplizieren | 4 ns | **1 ns** | 8 ns | 19 ns | 550 ns |
| Addieren | 1 ns | 87 ns | 66 ns | 54 ns | 407 ns |
| Vergleichen | 4 ns | 2 ns | 3 ns | 6 ns | 6 ns |
| Größte Zahl | 1e308 | 10^(1e308) | 10^(9e15) | 10^(9e15) | Potenztürme |
| Zusätzliche Größe | 0 | ~1 KB | ~2 KB | 17 KB (4 KB gepackt) | 48 KB (13 KB gepackt) |
| Anteil an 4,3 MB HTML | – | verschwindend | verschwindend | 0,4 % | 1,1 % |
| Genauigkeit | 16 Stellen | 13 Stellen bei 1e300, 11 bei 1e3000 | 16 Stellen | 16 Stellen | 16 Stellen, darüber weniger |
| Speicherformat | Zahl | `{l: 412.7}` | `{m, e}` | Text oder `{m, e}` | Text |
| Alte Stände | unverändert | Zahl beim Laden zu `{l}` | ebenso | ebenso | ebenso |
| F8-Testmodus | unverändert | Eingabe wie `1e500` neu lesen | ebenso | ebenso | ebenso |
| Lizenz | – | – | – | MIT | MIT |
| Lesbarkeit im Code | gut | mittel, `+` heißt mal | mittel | mittel, `a.mul(b)` | mittel |
| Reicht für den Reset-Layer | nein | ja | ja | ja | ja, weit über Bedarf |

**Warum der Logarithmus.** `compute()` multipliziert im gemessenen Stand 554 Boni, addiert aber nur wenige Male je Schritt. Genau da ist er am schnellsten. `Math.pow` für Kopplung, Softcap und Prestige wird zu einer einfachen Multiplikation. Der Preis: Null braucht eine Sonderbehandlung, weil ihr Logarithmus minus unendlich ist und JSON daraus `null` macht.

**Warum keine Bibliothek.** break_infinity.js wäre schnell genug und gut geprüft. Sie muss aber an denselben Stellen eingebaut werden und bringt nur den Vorteil fertiger Funktionen, von denen hier etwa acht gebraucht werden. Bleibt die zweite Wahl, falls der eigene Code unübersichtlich wird. break_eternity.js ist rund 30-mal langsamer als break_infinity beim Multiplizieren und löst ein Problem, das dieses Spiel nicht hat.

**Weitere Möglichkeit: Einheiten verschieben.** Cash in Einheiten von 1e200 zählen. Billig, aber alte Anzeigen, Preise und jeder neue Reset bräuchten Sonderfälle. Verworfen.

## Migrationsplan

| Schritt | Inhalt | Prüfung | Aufwand |
|---|---|---|---|
| 0 | Festhalten: Zufallsfeste Läufe des heutigen Spiels bis Eternity 20 als Vergleich | liegt mit `tempo.py` vor | klein |
| 1 | Acht Funktionen: `gMal`, `gPlus`, `gMinus`, `gHoch`, `gVgl`, `gZahl`, `gText`, `gLies` mit eigenen Tests | 1 Mio. Zufallsrechnungen gegen Number unter 1e300 | klein |
| 2 | `s.st`, `s.max`, `statMul`, `btnGain`, `btnCost`, `tierMax`, `softMul`, `press`, `cashRate` | gleiche Läufe wie Schritt 0, Abweichung unter 0,1 % | mittel |
| 3 | Boni für Cash bis Evolution und PP in `compute()` als Summe von Logarithmen, `frostGain`, `gibPP`, Tree-Preise, Ascension-Ziele | Stat Breakdown gegen `compute` | mittel |
| 4 | `ewPreis`, `ewSumme`, `ewGrenze`: Deckel bei 1e290 entfällt | Eternity 1 bis 100 gleich, danach neu messen | mittel |
| 5 | Challenges, Achievements, `kaufRunen`, Steine und Celestium-Erz, F8, Offline-Bericht, `kurz()` | Testlauf aller 353 Tests je Fassung | mittel |
| 6 | Laden: SV 7, alte Zahlen umrechnen, FV erhöhen, damit ältere Fassungen den Stand ablehnen statt ihn zu beschädigen | alle erspielten Stände von A5 bis A8, Export und Import, Sicherung vor Update | klein |

**Zahl bleiben:** Rune Luck, Speed, Bulk, Kopien, Dust, Credits, Transcendence, Singularity, Yin, Yang, Dungeon. Damit ändern sich Wahrscheinlichkeiten, `sample()` und ETA **nicht**.

**Auswirkungen**

| Bereich | Erwartung | Sicherheit |
|---|---|---|
| Offline | wenige zusätzliche Additionen je Schritt, `compute` eher schneller | Hypothese, messen |
| Simulatoren | Bot liest `s.st` direkt, Anpassung an rund zehn Stellen | aus dem Code |
| Eternity | Der Cash-Preis kann wieder wachsen. Preise ab Einheit 28 müssen neu gemessen werden | sicher |
| Alte Stände am Deckel | behalten 1e300 und wachsen von dort weiter, niemand verliert etwas | sicher |

## Wann?

| Zeitpunkt | Für | Gegen |
|---|---|---|
| sofort | Cash als Preis ab Einheit 28 wird wieder echt | blockiert neue Inhalte |
| **zwischen Reforge-Update und Ascension 9** | Reforge, QoL und Milestones brauchen sie nicht. Ascension 9 kann danach echte Multiplikatoren geben | ein Update ohne sichtbaren Inhalt |
| mit Ascension 10 | | Ascension 9 müsste ohne spürbare Hauptspiel-Boni auskommen |
| mit dem großen Reset | ein Umbruch für alles | zwei große Risiken im selben Update |

**Klare Empfehlung: zwischen Reforge und Ascension 9.** Bis dahin Belohnungen als Regeln und Freischaltungen bauen.
