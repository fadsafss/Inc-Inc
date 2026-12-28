# Roadmap Button Runes

Stand 28.12.2026. **Enthält Spoiler.** Wie alles funktioniert, steht in `KONTEXT.md`, die Zahlen in den Tabellen in `src/`.
Alles hier Genannte liegt in `neu.html`. `index.html` folgt erst, wenn der Nutzer es freigibt.

## Fertig
- **Technik:** Cash und Autos laufen im Runes-Menü weiter, automatische Backups, Schutz vor kaputten und neueren Ständen, Performance Mode, Stat Breakdown für Hauptspiel und Dungeon
- **Milestones:** 9 für Dungeon Kills, 5 für abgebaute Erze, rückwirkend
- **Mine:** Tiefe eintippen, beste Tiefe je Erz, Erz farmen, automatisch zum nächsten Ore-Index-Ziel
- **Equipment:** Auto Equip mit sechs Prioritäten, drei Loadouts, Wechsel für die Arena, Auto Sell-Filter
- **Condensed Rune Dust** ab Ascension 3 mit acht Boni
- **Bestiary** mit 48 Gegnern und 5 Varianten
- **Ascension 6:** Stage 1.000 und 1e32 Prestige Points
- **Dungeon Rebirth** bis 41 und **Enchantments** mit Enchant Stones, Auto Enchant, Storage und Transfer
- **Relic Rune**, zweites Dungeon-Pack ab Rebirth 1
- **Chests:** Alle öffnen, Auto Open, Verteilung
- **Stabilität:** alle Punkte aus dem Audit, Status je Punkt in `DUNGEON-UPDATE-REPORT.md`
- **Bedienung:** Meldungen einstellbar, Fortschritt bei langer Abwesenheit, kompaktere Handy-Ansicht

## Zum Ausprobieren
- **Overkill Mining** in `overkill.html`: Überschüssiger Mining Damage bringt mehr Tiefe. Formel und Messwerte in `KONTEXT.md`, Abschnitt 3. Entscheidet der Nutzer, ob es in `neu.html` kommt (`OVERKILL.an` in `logic.js`)

- **Verkauf von Equipment** im Zweig `equipment-economy`: Alle Funde zusammen bringen 25 bis 50 % der Gegner-Coins dazu. Formel und Messwerte in `KONTEXT.md`, Abschnitt 3. Der Nutzer entscheidet, ob es übernommen wird. Stellschrauben: `SELL` in `dungeon.js`

## Abweichungen vom Auftrag
| Punkt | Auftrag | jetzt | Grund |
|---|---|---|---|
| Stones je Chest | 1–2 bis 40–100 | 5 %, 10 %, 25 %, 50 % auf einen Token, Divine Chest 1–3 | Nach Ascension 6 fallen rund 4.500 Chests je Stunde. Mit den Vorschlägen gäbe es grob alle 5 Minuten ein Divine Enchantment, schon mit einem Viertel davon war das Storage nach zwei Rebirths voll |
| Bestiary | Rune Dust, Mining Credits möglich | nur über Bosse | bleibt klein und übersichtlich |
| Zweihänder | Ausgleich für den Schild | Cash und Mining Credits, dazu etwas mehr Damage | genau der Bonus, der sonst fehlt |
| Boni ab Legendary | ×1,10 / ×1,25 / ×1,50 | bei Rune Speed, Rune Bulk und Singularity ×1,05 / ×1,12 / ×1,25 | diese Werte wirken stärker |

## Leistung
Alte Fassung gegen neue (28.12.2026, unsichtbares Edge): in Mine und Arena überall 60 Bilder je Sekunde ohne Aussetzer, beim schnellen Ziehen alle 28 Felder getroffen, 12 h Offline in 3,2 s. Kein messbarer Unterschied.

## Offen
- **Ascension 4 bis 5 mit Overkill** dauert im Bot nur rund 0,1 h, dort bremst keine Voraussetzung mehr richtig
- **Tempo Ascension 3 bis 5:** real gut 4 h statt 8 h bis Ascension 5, der Bot hatte vorher falsch gemessen. Entscheidet der Nutzer
- **Balancing nach dem ersten Rebirth:** Ein Lauf dauert im Bot nur 1,4 bis 2,4 h (der erste gut 20 h), weil Multi-Stage, Dungeon Runes und Chest-Funde bleiben. Stellschrauben: `RB.plus`, `RB.lohn`
- **Hauptspiel nach Ascension 6** nur grob gemessen: Die Boni der Enchantments sind im Bot nicht eingerechnet
- **Rainbow und andere Varianten** beginnen in alten Ständen im Bestiary bei 0, weil sie früher nicht gezählt wurden
- **Grafik:** Icons `ench`, `dtok` und die der Relic Runes in `dungeonArt()` sind Platzhalter, endgültige Bilder macht ChatGPT
- **Nicht geprüft:** echtes iPad und Handy, echtes Durchspielen

## Ideen für später
- Keine geplant. Ascension 7 und endlose Rebirths hat der Nutzer ausgeschlossen
