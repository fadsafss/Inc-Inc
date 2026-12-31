# Nach Resonance

Stand 30.12.2026. Enthält Spoiler. **Nichts davon ist eingebaut**, und nichts davon wird ohne Auftrag eingebaut. Der allgemeine Plan steht in [ROADMAP.md](ROADMAP.md).

## Vorgesehen

| Thema | Idee | Ansatz im Code |
| --- | --- | --- |
| Ascension 10, Zenith (**eingebaut am 31.12.2026**, siehe `ZENITH-CONTENT.md`) | Siegel-System, vier von sieben Siegeln nach Wahl, vielleicht ein höheres Eternity-Cap | `ASC` um einen Eintrag erweitern, Bedingungen wie bei Ascension 9 als Felder |
| Größerer Reset danach | Arbeitstitel Legacy oder Vermächtnis, dauerhafte Verbesserungen, Reset-Regeln offen | nur über eine ausdrückliche Bestätigung, nie beim Laden |
| Dungeon | neue Welten, Gegner, Boss-Mechaniken, weiteres Equipment. Rebirths über 41 nur nach eigener Entscheidung | `rbStage`, `RB.max` |
| Harmony River | weitere Verwendung für volle Becken, neue Strömungen | `HARMONY` |
| Companions | Evolution, besondere Unique Companions, weitere Eggs, Spezialisierungen | `COMP` und `EGG` am Ende erweitern, Begleiter liegen nach ID im Spielstand |
| Mine | weitere Reforge-Stufen, Endgame-Erze, Verwendung für sehr viele Mining Credits | `REF` am Ende erweitern |
| Hauptspiel | neue Button-Stats, Zweige im Prestige Tree, Runen-Erweiterungen | |

## Erweiterbar gebaut

- Jede Bonusquelle liefert dieselben drei Teile und steht an einer Stelle (`resQuellen`). Eine neue Quelle ist eine Zeile und erscheint von selbst im Stat Breakdown.
- `REF`, `UNI`, `COMP`, `EGG`, `DAOCH`, `MILES` dürfen am Ende wachsen. Umsortieren oder Umbenennen macht alte Stände falsch.
- Dao Challenges bestehen aus Phasen. Eine sechste Challenge braucht nur einen Eintrag in `DAOCH` und `DCH`, eine neue Art dazu einen Eintrag in `DCP`.

## Bewusst nicht eingebaut

- Zusammenhang zwischen Companions und Bestiary, Verschmelzen von Begleitern, Handel, eigene Währung für Dao Challenges
- Pity oder garantierte Funde für Unique Runes, Companions und Ancient Items
- Automatik für Reforge, Dao Challenges und Reinforcement. Reforge und Reinforcement geben viel auf einmal aus und bleiben eine Entscheidung
