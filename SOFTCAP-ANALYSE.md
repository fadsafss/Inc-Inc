# Softcap, erster Tick und vergessenes Prestige

Stand 31.12.2026. Enthält Spoiler bis Ascension 9. Offline-Vergleich und Balancing stehen in [OFFLINE-BALANCING-AUDIT.md](OFFLINE-BALANCING-AUDIT.md).

## Der Fehler

Der Ertrag der Button-Automation war `Ertrag × Wurzel(Softcap / Bestand) × Schrittlänge`, sobald der Bestand über dem Softcap liegt. Nach einem Reset ist der Bestand 0. Der erste Tick rechnet also ohne Softcap, und sein Ergebnis liegt spät im Spiel um 30 bis 80 Größenordnungen über dem Softcap. Danach kommt praktisch nichts mehr dazu. Der Wert eines ganzen Laufs steht damit nach dem allerersten Tick fest. Daraus folgen zwei verschiedene Fehler.

**1. Die Schrittlänge entscheidet.** Ein Tick dauert bei 60 FPS 1/60 Sekunde, bei einem Bot 1 Sekunde, offline bis zu 10 Sekunden. Weil jeder Wert den nächsten speist, verstärkt sich der Unterschied. Derselbe Stand kurz nach Ascension 8, ein Prestige, Zehnerlogarithmus nach 60 Sekunden:

| Schritt | Rebirth | Super Rebirth | Evolution |
| --- | --- | --- | --- |
| 60 FPS | 97,9 | 88,5 | 78,6 |
| 30 FPS | 98,1 | 89,1 | 79,2 |
| 10 FPS | 98,3 | 89,9 | 79,9 |
| 1 s | 98,9 | 91,5 | 81,5 |
| 10 s (offline) | 100,4 | 93,4 | 83,4 |

Zwischen 60 FPS und offline liegt bei Evolution der Faktor 6e4. Ein Eternity-Preis steigt je Einheit um ×3,9, das sind rund acht Einheiten. Alle früheren Tempo-Messungen liefen mit 1-Sekunden-Schritten, ein echter Spieler mit 60 FPS hatte es also rund ×800 schwerer als gemessen.

**2. Wer Prestige vergisst, bleibt stehen.** Wachsen die Boni über Stunden, drückt der Softcap weiter auf den alten, kleinen Bestand. Erst ein Prestige setzt ihn auf 0, und der nächste Tick holt alles auf einmal nach. Nachgestellt mit einem Stand ab Ascension 8, dessen Buttons noch aus Ascension 7 stammen, danach 10 h ohne Eingaben:

| Evolution (log10) | vorher | jetzt |
| --- | --- | --- |
| Start | 60,3 | 60,3 |
| nach 10 h offline | **60,3** | 83,3 |
| ein Prestige und 60 s später | **80,3** | 83,3 |

Vorher sprang der Wert durch ein einziges Prestige um das 1e20-Fache. Das ist derselbe Effekt wie im gemeldeten Spielstand (Evolution 2,75e54 → 1,94e84, Faktor 7e29). Dieser Stand selbst lag mir nicht vor.

Der Effekt trifft nur Werte mit laufender Automation nach langer Zeit ohne Reset. Cash hat keinen Softcap. Ein Druck von Hand rechnet weiter mit dem Softcap auf den aktuellen Bestand.

## Verglichene Lösungen

Jede Lösung wurde in eine Kopie des Spiels eingebaut. Tempo: ein aktiver Lauf mit Seed 811, die Streuung zwischen Seeds beträgt bei Ascension 5 rund ±0,4 h. „Prestige-Sprung“: Evolution nach 10 h offline ab Eternity 10 gegen 60 s nach einem Prestige danach.

| Lösung | A5 | A6 | Evolution 60 s nach Prestige (60 FPS / 1 s / 10 s) | Prestige-Sprung | Urteil |
| --- | --- | --- | --- | --- | --- |
| Alt | 4,25 h | 6,35 h | 78,6 / 81,5 / 83,4 | ja | Fehler 1 und 2 |
| Analytisch, Softcap streng auf den entstehenden Bestand | 4,15 h | 6,69 h | 50,5 / 50,6 / 50,4 | alter Bestand bleibt unerreichbar hoch (94,7 → 58,8) | mathematisch am saubersten, aber Evolution fällt um 31 Größenordnungen. Eternity verlangt 2e83 und wäre ohne neue Preise unerreichbar |
| Feine Unterteilung wie 60 FPS | 4,42 h | 7,50 h | 78,6 / 78,6 / 78,6 | ja | gleich bei jeder Schrittlänge, aber späte Werte rund ×800 kleiner als in allen Messungen |
| Fester Sekundentakt | 3,93 h | 6,09 h | 81,5 / 81,5 / 81,5 | ja | behebt Fehler 1, nicht Fehler 2 |
| Softcap wächst mit dem Ertrag mit | 2,91 h | 4,50 h | 132,7 / 133,2 / 132,7 | nein | Werte steigen um 50 Größenordnungen, Spiel bricht zusammen |
| **Sekundentakt und Startwerte** | 4,56 h | 6,90 h | 81,5 / 82,1 / 81,5 | nein | **gewählt** |

## Die gewählte Lösung

`knopfZeit`, `knopfTakt` und `startWerte` in `src/logic.js`:

1. **Sekundentakt.** Die Automationen der Buttons rechnen immer genau eine Sekunde auf einmal, egal ob das Bild 60-mal je Sekunde kommt oder offline zehn Sekunden am Stück laufen. Cash und Passive Prestige laufen dazwischen durch. Auto Fill und Auto Eternity hängen am selben Takt. Nach Prestige, Challenge-Start, Ascension und Eternity beginnt der Takt neu.
2. **Cash aus der Mine** kommt in der ersten Sekunde nach einem Reset erst nach dem Takt dazu. Sonst hinge der erste Gewinn wieder an der Schrittlänge (gemessen: Faktor 2 bis 4).
3. **Startwerte.** Kein automatischer Wert liegt unter dem, was seine Automation in der ersten Sekunde nach einem Prestige erzeugen würde. Das ist genau der Wert, den man bisher durch ein Prestige bekam, nur ohne den Umweg. Es gibt dafür keine Prestige Points und keinen Reset, und wer regelmäßig Prestige macht, hat diesen Wert ohnehin.
4. **Anzeige.** Die Zahlen laufen zwischen zwei Takten gleichmäßig weiter, gerechnet wird mit dem echten Wert. Die Angabe „+x/s“ der Automation und die Rune-ETA berücksichtigen jetzt auch den Bonus aus Eternity 5, der dort fehlte.

Nachher, derselbe Stand: 81,5 bei 60, 30 und 10 FPS, 1 s und 10 s. In 30 Läufen je Seite über eine Stunde unterscheiden sich 60 FPS und offline bei den Prestige Points um 0,002 ± 0,07 Größenordnungen.

## Folgen für das Tempo

- Start bis Ascension 8: je 15 Läufe mit gleichen Seeds, siehe Audit. Keine messbare Änderung.
- Ein Mensch mit 60 FPS kommt ab etwa Ascension 6 schneller voran als bisher, weil seine Werte jetzt den gemessenen entsprechen.
- Eternity und Ascension 9 wurden danach neu eingestellt, siehe Audit.

Der Softcap selbst (`softExp`, `soft` je Wert) ist unverändert. Ihn streng auf den Bestand anzuwenden wäre die verständlichste Regel, hieße aber, alle Preise ab Ascension 6 neu zu setzen und bestehende Stände umzurechnen.
