# Vermächtnis (Legacy): Planung für den nächsten großen Reset

Stand 31.12.2026. Enthält Spoiler. **Nichts davon ist eingebaut.** Es gibt keine Reset-Funktion, keine Währung, keine Upgrades und keinen Platzhalter im Spiel. Grundlage sind die Messwerte aus [ZENITH-BALANCING.md](ZENITH-BALANCING.md) und der Entwurf von ChatGPT in [RESONANCE-AUSBLICK.md](RESONANCE-AUSBLICK.md).

## Warum ein Reset nach Ascension 10

- Danach gibt es kaum noch offene Ziele: Eternity steht an der Obergrenze, alle Tree-Knoten sind gekauft, der Dungeon steht am Ende der Stages. Offen bleiben nur Sammlungen.
- Weiteres Strecken derselben Zahlen lohnt nicht. Cash liegt seit Eternity 21 an der Zahlengrenze 1e300, Multiplier und Rebirth erreichen bei Eternity 200 rund 1e240 bis 1e250. Eternity weit über 200 bräuchte entweder neue Preisregeln oder Logarithmen als Speicherform.
- Der erste Durchgang dauert im aktiven Bot grob 34 bis 40 Stunden bis Ascension 10. Ein zweiter Durchgang muss sehr viel kürzer sein, sonst ist er eine Wiederholung.

## Was ein Reset mit den Feldern machen sollte

Jedes Feld des Spielstands gehört in eine von drei Gruppen. Die neuen Felder aus Zenith sind so angelegt, dass sie sich ohne Umbau einordnen lassen.

| Gruppe | Felder | Vorschlag |
|---|---|---|
| **Sammlung** | `res.uni` (Unique Runes), `dg.comp` samt Eggs und laufenden Hatches, `dg.anc` (Ancient Items mit Rolls, Level, Reinforcement), `dg.sto`, `disc`, Bestiary, `res.erz`, `res.geo`, `ach` | bleibt immer |
| **Einstellung** | `komfort`, `autoAus`, Loadouts, Filter, `mineAuto`, freigeschaltete Milestones (`dg.frei`) | bleibt immer |
| **Laufwert** | `st`, `frost`, `tree`, `runes`, `fusion`, `dust`, `cond`, `credits`, `mine`, `index`, `trans`, `sing`, `ewig`, `asc`, `ascPP`, `res.ref`, `yy` samt `fluss.b`, `fluss.d` und `fluss.t`, `dg.rb`, `dg.max`, `dg.up`, gewöhnliches Equipment, Coins, Scrap, Stones | beginnt neu |
| **Entscheidung nötig** | `zen.sig` (Siegel), `res.dao` (geschaffte Challenges) | Empfehlung unten |

**Siegel:** Ein Siegel ist als Erinnerung gespeichert (Spielzeit beim Erreichen), sein Bonus und das Eternity-Cap hängen aber daran. Empfehlung: Beim Reset die Siegel als Trophäe in eine eigene Sammlung übernehmen und die Laufwerte leeren. Sonst startet der zweite Durchgang mit den stärksten Boni des ersten und das Cap ist sofort offen.

**Dao Challenges:** geschafft bleibt geschafft, der Bonus gilt aber erst wieder ab Ascension 8. Niemand soll zehn Geschicklichkeitsaufgaben zweimal machen müssen.

## Empfohlene Regeln

1. **Nur auf ausdrücklichen Wunsch.** Eigener Bereich im Ascension-Fenster, Vorschau mit konkreten Beständen, lokale Sicherung, zweite Bestätigung. Schlägt die Sicherung fehl, wird abgebrochen. Nie beim Laden, nie offline, nie automatisch.
2. **Behaltenes ruht, bis sein System wieder offen ist.** Ancient Items wirken erst wieder ab Dungeon Rebirth 20, Companions und Unique Runes erst ab Ascension 8. Sonst überspringen sie den frühen Dungeon komplett: Ein Ancient-Set auf Level 150 schafft Stage 5.000, der zweite Durchgang beginnt aber bei Stage 1.
3. **Rückkehr beschleunigen, nicht überspringen.** Vorschlag für den ersten Versuch: Cash, Mining Credits und Dungeon Coins ×3 bis zum alten Höchststand, Automationen von Anfang an frei. Ziel für Spielstart bis Ascension 8 sind 25 bis 40 % der ersten Zeit. Kein Bonus auf Singularity.
4. **Eine Spezialisierung wählen, frei wechselbar.** Drei bis vier Richtungen (Runen, Mine, Dungeon, Yin und Yang), die Regeln ändern statt nur Zahlen zu erhöhen, zum Beispiel ein Unique-Slot schon vor Ascension 8.
5. **Kein Zwang.** Wer bei Ascension 10 weiterspielen will, verliert nichts und wird nicht gebremst.

## Was die Messungen dafür nahelegen

- **Singularity ist der einzige echte Taktgeber der Eternity.** Jeder Bonus auf Singularity, Rune Bulk, Rune Speed oder Overcap verkürzt den Endteil überproportional. In den ersten Versuchen für Zenith lief Eternity 100 bis 200 mit Boni von ×3 bis ×5 in 25 Minuten durch. Dauerhafte Legacy-Boni dürfen diese vier Werte deshalb höchstens in kleinen Stufen (×1,1 bis ×1,25) erhöhen.
- **Rune Effect und Overcap wirken wie ein Exponent**, weil sie alle Runen zugleich treffen. Rune Effect ×1,1 allein hebt Rune Luck, Speed und Prestige Points um ein bis drei Zehnerpotenzen.
- **Bevor Legacy kommt, sollte der zweite Durchgang als eigene Bot-Reihe laufen** (mindestens 10 Seeds je Spielweise), mit behaltener Sammlung und ruhenden Items.

## Offene Fragen an den Nutzer

- Sollen Ancient Items ihr Level behalten oder auf Level 1 beginnen und nur ihre Rolls behalten?
- Bleiben Achievements mit ihren Boni bestehen?
- Soll Eternity im zweiten Durchgang über 200 hinausgehen? Das ist die teuerste technische Frage, siehe oben.
