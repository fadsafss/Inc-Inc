# Resonance (Content Update 2)

Stand 30.12.2026, SV 8. Enthält Spoiler bis Ascension 9. Messwerte stehen in [RESONANCE-BALANCING.md](RESONANCE-BALANCING.md), Verschobenes in [RESONANCE-ROADMAP.md](RESONANCE-ROADMAP.md).

Alles hier beginnt mit Ascension 8, davor ändert sich nichts.

## Dateien

| Datei | Inhalt |
| --- | --- |
| `src/resonanz.js` | Mine Reforge, Erzvarianten, besondere Geoden, Unique Runes, Lohn der Dao Challenges, Summe aller neuen Boni, `s.res` |
| `src/companions.js` | Eggs, Hatching, Companions, Companion XP, `s.dg.comp` |
| `src/dao-challenges.js` | Ablauf und Schwierigkeit der fünf Dao Challenges |
| `src/resonanz-ui.js` | Pixel-Art als Raster, alle neuen Ansichten, Logbuchseiten |
| `src/resonanzbot.js` | Spieler für die neuen Systeme, nur für Messungen |
| `src/ausbau.js` | Reinforcement (`RF`), Milestones, Rebirth-Belohnungen |
| `src/dungeon.js` | Rückkehr (`RUECK`) |

Balancing steht nur in den Tabellen `REF`, `VARI`, `GEO`, `UNI`, `DAOCH`, `EGG`, `COMP`, `CLV`, `DCH`, `RF`, `RUECK`, `MILES`. IDs und Reihenfolgen gehören zum Spielstand.

**Boni:** Jede Quelle liefert `m` (Hauptspiel), `d` (Dungeon) und `x` (Sonderwerte). `resQuellen` ist die einzige Liste der Quellen, `resBoni` merkt sich die Summe. Nach jeder Änderung `resGeaendert(s)` aufrufen. Der Stat Breakdown liest dieselbe Liste.

## Regeln

**Mine Reforge** (Mine → Reforge): zehn Stufen, bezahlt mit Mining Credits, setzt nichts zurück. Stufe 1 schaltet Refined und Radiant Ores frei, 3 Rare und Mythic Geodes, 5 Corrupted Ores und Mining Credits aus Overkill am Grund der Mine, 6 vier Mine Upgrades mit je 20 Stufen, 7 Ancient Geodes, 8 Ancient Ores. Auto Mine gibt für diese vier Upgrades höchstens 5 % der Credits je Kauf aus, damit der nächste Reforge nicht wegläuft.

**Erzvarianten** (Ore Index): Jedes abgebaute Erz kann zusätzlich eine Variante sein. Sie bringt mehr Mining Credits und zählt mehrfach für den Index. Im Schnitt geben alle vier gleich viel dazu, seltene sind also ein Fund und keine Pflicht. Je Erz, von dem eine Variante gefunden ist, gibt es einen kleinen Bonus auf Mining Credits, Rune Dust, Prestige Points oder Rune Luck. Gerechnet wird mit höchstens vier Ziehungen je Schritt.

**Besondere Geoden:** zusätzlich zum normalen Inhalt einer Geode. Sie enthalten so viele Kopien, wie 15, 45 oder 180 Minuten bezahltes Rollen im Schnitt bringen, mit der normalen Rune Luck und ohne Geoden-Zuschlag. Rare enthält eine seltene alte Rune, Mythic zwei der zehn neuen seltenen, Ancient alle zehn. Unique Runes gibt es darin nicht. Ab Reforge 3 verschwindet die Marke „Nur bezahlte Rolls“.

**Unique Runes** (Runes → Unique): elf Runen mit fester Chance je bezahltem Roll, ohne Luck und ohne Pity. Kein Condense, keine Fusion, kein Overcap. Nur eingesetzte wirken, Wechseln ist kostenlos. Slot 2 mit zwei gefundenen, Slot 3 mit Ascension 9.

**Companions** (Dungeon → Companions): 28 Stück in sieben Rarities. Eggs fallen aus denselben Loot-Versuchen wie Ancient Equipment, also nie aus übersprungenen Stages. Ausbrüten zählt Siege samt Multi-Kill. Ein herausgenommenes Egg verliert den Fortschritt, nicht sich selbst. Duplikate werden zu Companion XP, der erste bleibt immer, der Unique ist nicht umwandelbar. Level höchstens 30. Kein Bezug zum Bestiary.

**Reinforcement** (Dungeon → Enchant): ab Ascension 8 und Dungeon Rebirth 25, für alle Enchantments, die auch einen Rebirth überstehen (Epic und höher). Fünf Stufen, fester Preis nur in Enchant Stones, kein Fehlschlag. Je Stufe wird das Enchantment um 2 bis 10 % stärker, seltene mehr (`RF.je`). Die Stufe hängt am Enchantment: Sie wandert beim Transfer, bei Auto Equip und ins Storage mit. Im Storage heißt der Schlüssel `typ:enchant` oder mit Stufe `typ:enchant:stufe`.

**Rückkehr:** Ab Rebirth 21 überspringt man unter der eigenen Bestmarke mehr Stages je Sieg. Der Sprung wird kleiner, je näher die Bestmarke ist, und ab 90 % gelten die normalen Regeln. Jeder übersprungene Gegner, auch ein Boss, muss im ersten Angriff fallen. Loot gibt es wie bisher für genau eine Stage, Kills, Eggs, Ancient-Versuche und Bestiary zählen übersprungene Stages nie. Für neue Rekorde bleibt es bei höchstens zehn Stages.

**Rebirth 21 bis 41** gibt zusätzlich Scrap, Egg Drop Rate und an sechs Stellen einen Milestone. **Auto Rebirth** endet weiterhin bei 20. Ab Rebirth 25 kann man selbst eine höhere Grenze wählen, voreingestellt bleibt 20.

**Dao Challenges** (Yin & Yang → Challenges): Rang 21 bis 25, nacheinander, ab Ascension 8 und Dao 20. Balance, Flow, Mirror, Control und Perfect Equilibrium. Boni aus dem Spiel ändern ihre Schwierigkeit nicht, ein Fehlversuch kostet nichts, das übrige Spiel läuft weiter. Bedienung mit zwei Flächen oder den Pfeiltasten. Der Versuch lebt nur im Speicher. Geschaffte kann man wiederholen, der Lohn kommt einmal.

**Ascension 9, Confluence:** Eternity 100, Dungeon Rebirth 40, Mine Reforge 7, Dao 23 und Prestige Points (Wert in `ASC`). Sie setzt nichts zurück und gibt den dritten Slot für Companions und Unique Runes. Unique Runes, Companions und Ancient Items sind keine Bedingung.

## Spielstand

SV 7 → 8. Neu sind `s.res`, `s.dg.comp`, `s.dg.rfS`, `s.dg.rbBis` und bei Items das Feld `rf`. Alles wird beim Laden mit leeren Werten ergänzt, nichts wird umgerechnet und nichts nachgeholt. Ein alter Stand auf Ascension 8 beginnt mit Reforge 0, seine Mining Credits bleiben. Neuere Stände (SV größer als 8) lehnt der Import wie bisher ab.

`s.res`: `ref`, `refT`, `erz` (Menge je Variante und Erz), `geo`, `fund`, `gfund`, `uni {hat, eq, rolls}`, `dao {n, v, b, z}`, `rueck`, `rAb`.
`s.dg.comp`: `egg`, `slot`, `auto`, `an`, `folge`, `av`, `xp`, `xpG`, `hat {id: {n, lv, f}}`, `eq`, `eN`, `hN`, `erst`, `k`.

## Testmodus (F8)

Seite „Resonance“: Reforge-Stufe setzen, Varianten je Art, Geoden öffnen, Unique Runes, Eggs, Ausbrüten, Companions und Level, Reinforcement auf getragenes Equipment, Dao-Rang setzen und Challenges starten, Rückkehr ab Rebirth 30, alle Milestones, Ascension 9 möglich, alles zurücksetzen. Arbeitet nur im Teststand.
