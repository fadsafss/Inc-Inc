# Roadmap Button Runes

Stand 30.12.2026 auf `rune-rework-balancing`. Enthält Spoiler. Funktionsweise in `KONTEXT.md`, Messwerte in `RUNE-BALANCING.md`.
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

- **Dungeon Rebirth 1 bis 20** mit Belohnungen je Stufe und Auto Rebirth ab 10
- **18 neue seltene Runen** ab Ascension 7, **Dao Tree** ab Dao 15, **Harmony River** ab Dao 20
- **Ascension 8 mit Eternity**, 24 neue Milestones, Reserve für Auto Sell. Alles in `LATE-GAME-BALANCING.md`

- **Optimierungs-Update 30.12.2026:** schnelleres Offline, Performance Mode automatisch, Übersichten für Automation, Zeiten und Offline-Bericht, Eternity und Rebirth geglättet. Alles in `OPTIMIERUNG-BERICHT.md`
- **Rune-ETA-Update 30.12.2026:** Dropzeit, Kosten, Roll-Statistik, Dao-Restzeit, Eternal Flow in Dao 19. Alles in `DAO19-UND-ETA.md`
- **Enchantments 30.12.2026:** Celestial und Eternal ab Dungeon Rebirth 5, Auto Enchant 10.000 Rolls je Sekunde
- **Ancient Awakening 30.12.2026:** Ancient Equipment und Scrap, Eternity Milestones mit Cap 100, 16 neue Tree-Knoten, Rune Overcap, neues Condense, Auto Arena und Auto Enchant All. Alles in `ANCIENT-AWAKENING.md`

- **Resonance 30.12.2026:** Mine Reforge, Erzvarianten, besondere Geoden, Companions, Unique Runes, Reinforcement, Rückkehr, Dao Challenges, Ascension 9. Alles in `RESONANCE-UPDATE.md`, was danach kommt in `RESONANCE-ROADMAP.md`
- **Zenith 31.12.2026:** Siegel, Eternity bis 200, Ascension 10. Alles in `ZENITH-CONTENT.md`, der nächste große Reset als Plan in `LEGACY-PLANUNG.md`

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
- **Einfluss der Arena auf die Runen** steht nur im Arena-Menü, ohne Arena dauern die 18 neuen Runen rund 2,5-mal so lange. Hinweis im Runes-Menü prüfen.
- **Dao 19 ohne Primordial-Rune** dauert noch rund 73 min.
- **Pixel-Art für Ancient Equipment:** bisher die Divine-Grafiken mit eigenem Rahmen und Farbton, Code-Stellen in `ANCIENT-AWAKENING.md`
- Private Spielseite auf SV 9 bringen, inklusive ihrer eigenen Prüfung der Spielstände (`ZENITH-CONTENT.md`, Abschnitt Spielstand).
- **Pixel-Art für Companions, Eggs und Unique Runes** ist funktional vorbereitet, endgültige Bilder macht ChatGPT.
- Endgültige Icons für neue Runen, Eternity, Dao Tree und Harmony River (`src/spaet-ui.js`).
- Cloud-Konflikte auf zwei echten Geräten und Gesamtzeiten A5–A7 nach Auto Buy prüfen.
- **Tempo bis Ascension 5** ist auf rund 5 h gestreckt. Spielgefühl und einzelne Pausen von bis zu 30 Minuten zwischen großen Fortschritten mit echtem Spielen prüfen
- Spielgefühl nach dem Laden älterer hochstufiger Stände beobachten. Ab Stage 1.000 haben Gegner rund 89-mal so viele HP wie im Zwischenstand.
- **Rainbow und andere Varianten** beginnen in alten Ständen im Bestiary bei 0, weil sie früher nicht gezählt wurden
- **Grafik:** Icons `ench`, `dtok` und die der Relic Runes in `dungeonArt()` sind Platzhalter, endgültige Bilder macht ChatGPT
- **Nicht geprüft:** echtes iPad und Handy, echtes Durchspielen

## Ideen für später
- Dungeon Rebirth bleibt auf 41 begrenzt.

## Geplant, noch NICHT implementiert
Nur Planung des Nutzers vom 30.12.2026. Ohne eigenen Auftrag nichts davon einbauen, auch keine Platzhalter, Boni oder Währungen.
1. **Mining Reforged:** Erzschmelze für überschüssige Mining Credits, neue Schichten und Erze, größerer Ore Index, Ore Bulk, Erzvarianten mit Sammelboni (Normal bis Perfect), seltene Geoden mit Runen aus Ascension 7.
2. **Anomalies:** Unique Runes (je eine Kopie, eigene Slots, unabhängig von Rune Luck), Reinforced Enchantments aus doppelten Celestial und Eternal, Dao 20 bis 25 als kleine Aufgaben, Strömungen im Harmony River.
3. **Ascension 9, Begleiter:** Eggs von Gegnern, ausgebrütet durch Kills, Begleiter-XP. Spätere Boni auf Multi-Kill, Multi-Hit, Multi-Stage, Ancient Drops und Scrap müssen dann möglich sein.
4. **Ascension 10, sieben Siegel:** vier davon Pflicht, danach ein neuer Reset-Layer.

**Verworfen:** Pack-Meisterschaft, Rune Memory, Erzadern, Begleiter über das Bestiary, endlose Rebirths, Rarity über Eternal, Equipment-Sets, garantierte Ancient Drops, Weapon Pity, Rune Pity, künstliche Zeitbegrenzungen, neunter Button.
