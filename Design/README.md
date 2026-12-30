# Design: Ascension 9, Ascension 10 und der nächste Reset

Planungsmaterial für Button Runes, Stand 30.12.2026, Grundlage `main` `aa97b14`. **Hier ist nichts umgesetzt und nichts beschlossen.** Spielcode, Webseiten und Spielstände sind unverändert.

> **Spoiler:** Alle Dokumente verraten späte Inhalte, auch solche, die es noch nicht gibt.

## In zwei Minuten

1. **Das Problem.** Acht bis zehn Stunden nach Ascension 8 ist fast jedes System fertig. Danach wächst nur Eternity, ohne eine einzige Entscheidung.
2. **Vier Mängel, die nichts mit neuem Inhalt zu tun haben:** „Nächstes Ziel“ ist nach Ascension 8 leer. Condense ist der stärkste Hebel und wirkt wie eine Falle. Die hohen Bestiary-Stufen sind praktisch unerreichbar. Prestige Points stehen bei rund 1e160 still, weil Cash am Zahlendeckel hängt.
   Dazu ein Rechenfehler: Ab etwa Eternity 130 verliert der Multiplier durch einen Zahlenüberlauf seinen Softcap ([11](11-TECHNISCHE-GRENZEN.md)).
3. **Der Vorschlag.** Erst Klarheit schaffen, dann Eternity Milestones und einen Spätzweig im Prestige Tree, dann die Mine Reforge ab Dungeon Rebirth 20, dann die neue Zahlenrechnung, dann Ascension 9 und 10.
4. **Ascension 9 „Confluence“** bei Eternity 125 und Dungeon Rebirth 40, ohne Reset. **Ascension 10 „Zenith“** mit vier frei gewählten von sieben Siegeln.
5. **Kein neues Hauptmenü, keine neue Währung, kein weiterer Button.**

## Navigation

| Dokument | Frage | Lesezeit |
|---|---|---|
| [01 Ist-Analyse](01-IST-ANALYSE.md) | Was ist wann fertig, was liegt herum? | 8 min |
| [02 Ideensammlung](02-IDEENSAMMLUNG.md) | Alle 156 Ideen, bewertet und zu 27 % verworfen | Nachschlagen |
| [03 Mine Reforge](03-MINE-REFORGE.md) | Sechs Varianten, Reforge 1 bis 10 | 7 min |
| [04 Runen und Dungeon](04-RUNEN-UND-DUNGEON.md) | Condense, volle Packs, Rebirth 20 bis 41, Equipment, Arena, Bestiary | 10 min |
| [05 Hauptspiel und Dao](05-MAIN-WORLD-UND-DAO.md) | Buttons, Eternity, Tree, Challenges, Yin & Yang | 9 min |
| [06 Quality of Life](06-QUALITY-OF-LIFE.md) | 38 Ideen, ab wann, was zu viel wäre | 6 min |
| [07 Ascension 9 und 10](07-ASCENSION-9-10.md) | je drei Konzepte und eine Empfehlung | 8 min |
| [08 Nächster Reset](08-NAECHSTER-RESET.md) | sieben Konzepte, grobe Vorschau | 5 min |
| [09 Simulationen](09-SIMULATIONEN.md) | alle Messwerte mit Kennzeichnung | Nachschlagen |
| [10 Roadmap-Vergleich](10-ROADMAP-VERGLEICH.md) | drei Wege, Zeitleisten, sechs Aufträge | 6 min |
| [11 Technische Grenzen](11-TECHNISCHE-GRENZEN.md) | 1e308 und wie es weitergeht | 6 min |

Wenig Zeit? 01, 10, 07.

## Der empfohlene Weg

```mermaid
flowchart LR
 A8[Ascension 8] --> K[1 Klarheit]
 K --> E[2 Eternity und Tree]
 E --> R[3 Reforge 1-5]
 R --> Z[4 Große Zahlen]
 Z --> A9[5 Ascension 9]
 A9 --> A10[6 Ascension 10]
 A10 -.-> G[Großer Reset]
```

## Deine Entscheidungen

| Frage | Meine Empfehlung | Steht in |
|---|---|---|
| Dürfen **Fusion** und **Condense** spät automatisch laufen? Deine Regel sagt bisher nein | ja, Fuse All ab Eternity 75, Condense ab Ascension 9 | 05, 06 |
| Darf eine Ascension Reforge verlangen? | höchstens Reforge 3 | 03 |
| Sollen seltene Runen beim Condense bleiben? | ja, einzeln freizuschalten | 04 |
| Neue Zahlenrechnung als eigenes Update? | ja, vor Ascension 9 | 11 |
| Kürzere oder längere Strecke? | mittel, rund 7 bis 12 h bis Ascension 9 | 07 |

## Wie verlässlich ist das?

| Aussage | Grundlage |
|---|---|
| Zeiten bis Eternity 175, Zustände, Wirkung von Condense und Enchantments | echte Spielsimulation, 24 plus 24 Läufe |
| Reforge-Preise | vereinfachtes Modell auf gemessenen Credits |
| Alles zu Ascension 9 und 10, Dao-Pfaden, Siegeln | Konzept, nicht simuliert |
| Noten und Punkte | eigene Einschätzung |
