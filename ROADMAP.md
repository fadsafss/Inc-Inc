# Roadmap Button Runes

Stand 29.12.2026 auf `rune-rework-balancing`. Enthält Spoiler. Funktionsweise in `KONTEXT.md`, Messwerte in `RUNE-BALANCING.md`.
[Session-Übergabe](CLAUDE-UEBERGABE.md) · Beide Pages-Fassungen enthalten Ascension 7 und die Dao-Automatik.

## Fertig
- **Technik:** Cash und Autos laufen im Runes-Menü weiter, automatische Backups, Schutz vor kaputten und neueren Ständen, Performance Mode, Stat Breakdown für Hauptspiel und Dungeon
- **Milestones:** 9 für Dungeon Kills, 5 für abgebaute Erze, rückwirkend
- **Mine:** Tiefe eintippen, beste Tiefe je Erz, Erz farmen, automatisch zum nächsten Ore-Index-Ziel
- **Equipment:** Auto Equip mit sechs Prioritäten, drei Loadouts, Wechsel für die Arena, Auto Sell-Filter
- **Condensed Rune Dust** ab Ascension 3 mit acht Boni
- **Bestiary** mit 48 Gegnern und 5 Varianten
- **Ascension 6** bei Stage 250 und 6e61 PP mit Neustart des Dungeon-Laufs, Auto Upgrade, Auto Level und Yin & Yang
- **Ascension 7** bei Stage 1.000, Dao 15 und 4e87 PP ohne erneuten Laufreset. Schaltet Dungeon Rebirth frei
- **Dungeon Rebirth** bis 41 und **Enchantments** mit Enchant Stones, Auto Enchant, Storage und Transfer
- **Relic Rune**, zweites Dungeon-Pack ab Rebirth 1
- **Chests:** Alle öffnen, Auto Open, Verteilung
- **Stabilität:** alle Punkte aus dem Audit, Status je Punkt in `Archiv/DUNGEON-UPDATE-REPORT.md`
- **Bedienung:** Meldungen einstellbar, Fortschritt bei langer Abwesenheit, kompaktere Handy-Ansicht

## Zuletzt übernommen
- **Overkill Mining:** Überschüssiger Mining Damage bringt mehr Tiefe. Schalter `OVERKILL.an` in `logic.js`

- **Verkauf von Equipment:** Alle Funde zusammen bringen 25 bis 50 % der Gegner-Coins dazu. Stellschrauben: `SELL` in `dungeon.js`
- **Coin Multiplier:** alle 10 Level zusätzlich ×1,25. Stellschraube: `zehn` in `DUPS`
- **Gestaffelte Ausrüstung und Garantien** für Multi-Hit und Multi-Kill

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
- Yin & Yang nach Dao 10 spielerisch interessanter machen. Dao 15 → 16 und den Einfluss der Primordial-Runen separat prüfen. Noch kein neues System beschlossen.
- Cloud-Konflikte auf zwei echten Geräten und Gesamtzeiten A5–A7 nach Auto Buy prüfen.
- **Ascension 4 bis 5 mit Overkill** dauert im Bot nur rund 0,1 h, dort bremst keine Voraussetzung mehr richtig
- **Tempo Ascension 3 bis 5:** real gut 4 h statt 8 h bis Ascension 5, der Bot hatte vorher falsch gemessen. Entscheidet der Nutzer
- Tempo nach dem ersten Rebirth mit der neuen HP-Kurve und den Coin-Meilensteinen erneut messen. Die bisherigen Zeiten sind überholt.
- Spielgefühl nach dem Laden älterer hochstufiger Stände beobachten. Ab Stage 1.000 haben Gegner rund 89-mal so viele HP wie im Zwischenstand.
- **Rainbow und andere Varianten** beginnen in alten Ständen im Bestiary bei 0, weil sie früher nicht gezählt wurden
- **Grafik:** Icons `ench`, `dtok` und die der Relic Runes in `dungeonArt()` sind Platzhalter, endgültige Bilder macht ChatGPT
- **Nicht geprüft:** echtes iPad und Handy, echtes Durchspielen

## Ideen für später
- Dungeon Rebirth bleibt auf 41 begrenzt. Weitere Ascensions sind offen.
