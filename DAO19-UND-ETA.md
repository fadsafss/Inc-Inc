# Runen-ETA, Transparenz und Dao 19 · 30.12.2026

Zweig `rune-rework-balancing` · SV 6, FV 2 unverändert · **Enthält Spoiler**

Alle Zeiten stammen aus Bot-Läufen mit den echten Spielregeln. Ein Mensch braucht eher länger. Jeder Lauf startet mit einem erspielten Stand direkt nach Ascension 7, vorher und nachher mit denselben 30 Ständen und Seeds (601 bis 630).

| Profil | spielt |
|---|---|
| aktiv | laufend am Spiel |
| halb | alle 15 min für 4 min |
| auto | alle 15 min für 1 min, Rest macht die Automation |

## Das Wichtigste

- **Rune-ETA** steht bei jeder Rune und nutzt die Chancen, Preise und Einnahmen des Spiels. Gegen echt gewürfelte Drops geprüft.
- **424 Tage für Worldtree sind richtig gerechnet**, aber nur eine Momentaufnahme. Luck × Rolls wächst danach bis zum Fund im Median noch um das 35.000-Fache.
- **Dao 19 auf 20:** 33 statt 44 min, die längste Pause ohne Kauf 5,5 statt 33,7 min.
- **Fehler gefunden und behoben:** Mit Auto Fill auf 100 % rollten Yin- und Yang-Runen ab Dao 20 nicht mehr.
- **Die Arena ist der größte Hebel** für das Runen-Tempo nach Ascension 7. Das Arena-Menü zeigt die Boni, im Runes-Menü weist aber nichts darauf hin.

## 1. Rune-ETA

`src/eta.js` rechnet, `src/eta-ui.js` zeigt an. Eigene Spielregeln stehen dort nicht:

| Pack | Chance | Tempo | Preis |
|---|---|---|---|
| Hauptspiel | `rollChance()`, auch von `rollPack()` benutzt | `E.rps`, je offenes Pack voll | je Roll |
| Glitched | fest, ohne Luck | `E.rps`, einmal je Roll, egal wie viele Packs offen sind | – |
| Dungeon, Relic | `drChancen()` | `drSpeed()` Würfe je Sekunde mit `bulk` Rolls gleichzeitig | **je Bulk** |
| Yin, Yang | `yyChance()` | `yyDaten()` | je Roll |

- **Erster Drop:** 1 ÷ Chance, dass ein Wurf mindestens eine Kopie bringt, mit `log1p` und `expm1`. Bei Dungeon und Relic zählt die Bündelung.
- **Bis MAX:** fehlende Kopien bis zum höchsten Cap aller Boni der Rune. Bei gebündelten Würfen eine Näherung nach der Waldschen Gleichung, sonst genau.
- **Nicht im Mittelwert:** kommende Upgrades, und was Geoden und Erze zusätzlich bringen. Das steht bei normalen Runen dabei.
- **Kein sicherer Wert:** Gems und Transcendence kommen unregelmäßig. Dort steht nur, wie lange das Guthaben ohne neue Einnahmen reicht.

**Geprüft gegen echte Drops** (Würfe über die Funktionen des Spiels, je 400 bis 2.500 Wiederholungen): 30 Vergleiche in Hauptspiel, Glitched, Dungeon, Relic, Yin und Yang. Zwei Dungeon-Reihen lagen 2,3 und 3,5 Standardfehler daneben. Mit 48.000 weiteren Ziehungen über vier Seeds verschwand das (Verhältnis 0,97 bis 1,02). Bei Spielschritten von 1 s kommt ein Drop im Mittel bis zu einen halben Schritt später an, das betrifft nur Runen unter etwa einer Sekunde.

## 2. Kennzeichen, Kosten, Statistik

- Goldenes Kennzeichen an genau den zehn neuen Hauptspielrunen, auch unentdeckt. Dropregeln unverändert.
- **Kostenanzeige im Dungeon war falsch:** Sie rechnete den Preis je Roll, abgebucht wird er einmal je Bulk. Bei Bulk 7 stand dort das Siebenfache. Abgebucht wurde immer richtig.
- **Rolls** unter Settings, Statistik: Total, Paid, Mining, Geode, bezahlt je Pack, je Sekunde und seit Ascension 7. Neues optionales Feld `s.rz`. Alte Stände beginnen bei 0 mit dem Hinweis „seit dem Update“.
- Bei Dual und Triple Roll zählt ein Roll in Paid einmal, in jedem beteiligten Pack aber je einmal. Fehlt einem Pack das Guthaben, zählt es nicht mit.

## 3. Warum aus 424 Tagen wenige Stunden werden

Gemeldet waren Luck 26,73 Sp, Speed 1,12 T/s, Bulk 63,89 B. 7e55 ÷ 2,67e25 ÷ 7,16e22 Rolls je Sekunde = 3,66e7 s = 424 Tage. **Die Rechnung stimmt, und der Bot bestätigt sie:** Er hat diese Werte im Mittel 2,8 h nach Ascension 7 (2,0 bis 3,8 h), etwa bei Dao 20, und findet Worldtree im Mittel 4,4 h später.

Verlauf, Mittel aus 30 aktiven Läufen (Zehnerpotenzen, 24,7 heißt 10^24,7):

| Stunde | Luck | Speed | Bulk | Global Luck / Speed / Bulk | Rune Effect | Dao | Rebirth | Becken | neue Runen | Worldtree |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 22,1 | 10,3 | 9,2 | ×2,3 / ×1,7 / ×2,0 | ×2,3 | 15,7 | 0,0 | 0,0 | 0,0 | 5e6 Jahre |
| 1 | 23,2 | 10,9 | 9,7 | ×2,5 / ×1,9 / ×2,0 | ×2,5 | 17,3 | 2,4 | 0,0 | 0,3 | 3e4 Jahre |
| 2 | 24,7 | 11,7 | 10,4 | ×2,6 / ×1,9 / ×2,2 | ×2,9 | 18,9 | 4,3 | 0,5 | 1,0 | 31 Jahre |
| 3 | 25,4 | 12,1 | 10,8 | ×3,0 / ×2,1 / ×2,5 | ×3,1 | 19,9 | 6,5 | 2,7 | 2,7 | 1 Jahr |
| 4 | 25,8 | 12,5 | 11,0 | ×3,2 / ×2,3 / ×2,5 | ×3,1 | 20,0 | 8,9 | 4,5 | 5,0 | 38 Tage |
| 5 | 26,2 | 13,0 | 11,1 | ×3,3 / ×2,4 / ×2,5 | ×3,1 | 20,0 | 11,9 | 5,2 | 7,1 | 4 Tage |
| 6 | 26,7 | 13,4 | 11,2 | ×3,4 / ×2,4 / ×2,5 | ×3,1 | 20,0 | 14,6 | 5,6 | 9,2 | 8,6 h |
| 7 | 27,3 | 14,0 | 11,3 | ×3,7 / ×2,8 / ×2,6 | ×3,1 | 20,0 | 17,2 | 6,0 | 12,1 | 31 min |
| 8 | 27,6 | 14,2 | 11,4 | ×4,7 / ×3,0 / ×3,1 | ×3,1 | 20,0 | 19,4 | 6,3 | 15,4 | 7 min |
| 9 (21 Läufe) | 27,7 | 14,2 | 11,5 | ×5,7 / ×3,3 / ×3,4 | ×3,1 | 20,0 | 21,5 | 6,8 | 16,4 | 5 min |

„Worldtree“ ist die ETA bei den Werten zu diesem Zeitpunkt. Die anderen neuen Hauptspielrunen verlaufen parallel dazu.

### Woher das Wachstum kommt

Von 15 min nach Ascension 7 bis Worldtree, Faktor auf Luck × Speed × Bulk zusammen:

| Quelle | Faktor im Mittel |
|---|---|
| Arena | ×316 |
| Dao (Upgrades und Aufstiege) | ×29,9 |
| Hypernova | ×9,4 |
| Worldforge | ×5,22 |
| Vacuum Decay | ×4,73 |
| Relic Runes | ×2,53 |
| Supernova | ×1,93 |
| Glitched | ×1,78 |
| alles andere, vor allem alte Runen über Rune Effect | ×701 |

### In zeitlicher Reihenfolge

| Etwa | Was | Faktor auf Luck × Rolls |
|---|---|---|
| ab Beginn | Arena nach jedem Dungeon-Fortschritt | je Versuchsrunde meist ×2 bis ×13, zusammen rund ×300 |
| 1,2 h | Dao 18: Luck ×5, Speed ×3, Bulk ×3 | ×45 |
| 1,7 h | Dao 19: Rune Effect ×1,25 verstärkt alle Runenboni gleichzeitig | rund ×75 |
| 2,5–4 h | Harmony River: Lucky Pool, Swift Pool | je ×1,25 |
| 4–6 h | Worldforge, Vacuum Decay (Speed), Hypernova (Luck) | je Kopie ×1,5 bis ×2, zusammen ×200 |
| 6–9 h | letzte neue Runen, höhere Rebirths, weitere Arena-Rekorde | rund ×70 |

Rune Silence schaltet die Runen kurz ab und wieder an. Diese Scheinsprünge sind herausgerechnet.

### Prüfungen

- **Bot:** Jede Handlung ist eine, die ein Spieler genauso auslösen kann, mit denselben Kosten. Nichts wird geschenkt.
- **Doppelte Boni:** nein. Die Summe aller Quellen ergab bei 2.982 von 3.003 Messwerten den Wert des Spiels, auf 0,06 Zehnerpotenzen genau. Die großen der übrigen 21 fielen in Rune Silence, die kleinen vermutlich auf den Moment kurz vor einer Neuberechnung.
- **Neue Runen aus der Mine:** 0 in 60 aktiven Läufen, direkt an der Funktion gezählt.
- **Schwer erkennbare Strategie:** Der Bot spielt alle 30 min dreimal Arena und rechnet die beste Schwierigkeit aus.

**Gegenprobe Arena**, Stunden bis alle 18 neuen Runen, gleiche Seeds:

| Arena | Läufe | Mittel | Vergleich mit Arena alle 30 min |
|---|---|---|---|
| alle 3 h, Schwierigkeit gleich eigene Stage | 6 | 11,3 | 8,8 |
| nach Ascension 7 gar nicht mehr | 4 | 22,8 | 9,2 |

Ohne Arena bleibt der Fortschritt nicht stehen, dauert aber rund 2,5-mal so lange.

### Abhängigkeit von einzelnen Runen

Je eine Rune ganz gesperrt, vier Läufe, verglichen mit denselben Seeds ohne Sperre. Gemessen ist die Zeit, bis die 17 anderen gefunden sind:

| Gesperrte Rune | Mittel | statt | längster Lauf |
|---|---|---|---|
| Verdant Crown (Forest Rune) | 10,4 | 9,2 | 11,6 |
| Worldtree (Forest Rune) | 10,7 | 9,2 | 13,0 |
| Charybdis (Abyss Rune) | 9,0 | 9,2 | 11,0 |
| Poseidon (Abyss Rune) | 9,5 | 9,2 | 10,9 |
| Worldforge (Volcanic Rune) | 11,9 | 9,2 | 12,8 |
| Ragnarok (Volcanic Rune) | 11,0 | 9,2 | 13,0 |
| Hypernova (Celestial Rune) | 10,9 | 9,2 | 12,1 |
| Firmament (Celestial Rune) | 9,5 | 9,2 | 10,0 |
| Vacuum Decay (Void Rune) | 11,6 | 9,2 | 13,1 |
| Nonbeing (Void Rune) | 11,7 | 9,0 | 12,9 |
| Warlord (Dungeon Rune) | 9,4 | 9,2 | 10,0 |
| Godslayer (Dungeon Rune) | 8,0 | 9,1 | 9,0 |
| Samsara (Relic Rune) | 8,7 | 9,2 | 10,3 |
| Akasha (Relic Rune) | 9,3 | 9,2 | 10,9 |
| Hollow Moon (Yin) | 9,0 | 9,2 | 11,1 |
| Tai Yin (Yin) | 8,7 | 8,9 | 10,4 |
| Zenith Crown (Yang) | 9,6 | 9,2 | 10,7 |
| Tai Yang (Yang) | 10,5 | 9,2 | 11,7 |

**Keine Rune hält alles auf.** Der größte Rückstand entsteht ohne Worldforge (Volcanic Rune) mit 11,9 h. Mit vier Läufen je Rune sind Unterschiede von ein bis zwei Stunden Zufall.

## 4. Alle 18 neuen Runen

Stunden ab Ascension 7 bis zur ersten Kopie, je 30 Läufe:

| Rune | aktiv | halb | auto |
|---|---|---|---|
| Verdant Crown (Forest Rune) | 2,5 | 3,4 | 3,5 |
| Worldtree (Forest Rune) | 7,2 | 7,8 | 10,2 |
| Charybdis (Abyss Rune) | 3,5 | 4,4 | 4,7 |
| Poseidon (Abyss Rune) | 7,3 | 8,1 | 10,4 |
| Worldforge (Volcanic Rune) | 4,2 | 5,3 | 6,2 |
| Ragnarok (Volcanic Rune) | 7,5 | 8,1 | 10,3 |
| Hypernova (Celestial Rune) | 5,2 | 5,9 | 7,9 |
| Firmament (Celestial Rune) | 7,8 | 8,0 | 10,4 |
| Vacuum Decay (Void Rune) | 5,8 | 6,6 | 8,3 |
| Nonbeing (Void Rune) | 7,8 | 8,5 | 10,7 |
| Warlord (Dungeon Rune) | 3,9 | 4,9 | 4,9 |
| Godslayer (Dungeon Rune) | 4,8 | 5,9 | 7,1 |
| Samsara (Relic Rune) | 3,5 | 4,3 | 6,4 |
| Akasha (Relic Rune) | 6,4 | 7,3 | 7,9 |
| Hollow Moon (Yin) | 5,8 | 6,0 | 6,3 |
| Tai Yin (Yin) | 7,0 | 7,5 | 8,9 |
| Zenith Crown (Yang) | 4,9 | 6,2 | 6,6 |
| Tai Yang (Yang) | 6,6 | 6,8 | 9,5 |
| **alle 18** | **9,0** | **9,3** | **11,6** |

**Bewertung:** Chancen und Dropregeln bleiben, wie sie sind. Über die drei Spielweisen gemittelt sind es 10 h, also das Ziel. Aktives Spielen liegt mit 9 h etwas darunter, die Bots spielen aber effizienter als ein Mensch. RNG bleibt ohne Pity.

## 5. Dao 18 und 19

**Meldung „rund 100 No/s bei Dao 18“:** Genau 1,01e32 entsteht mit allen neun alten Runen voll und allen Upgrades auf MAX, aber **ohne den Dao-Tree-Knoten Rune Memory** (ab Dao 18, je 6e34). Mit ihm sind es 2,57e32: rund 10 min sparen und 20 min warten statt 50 min.

**Dao 19 vorher:** Boundless Essence bringt ×23 auf die Produktion, kostet aber 2,6e36. Bis dahin gab es 33,7 min lang nichts zu kaufen. Wer den Knoten übersieht, wartete 153 min. Rune Effect verstärkt die Yin- und Yang-Produktion nicht, im Code geprüft.

Getestete Varianten, isoliert, Minuten für Dao 19 auf 20:

| Startpreis | Preis je Level | Faktor | Level | kluger Kauf | Blick alle 10 min | ohne Boundless | ohne Primordial | mit neuen Runen | längste Pause |
|---|---|---|---|---|---|---|---|---|---|
| ohne Upgrade | | | | 44,4 | 50 | 153,2 | 84,1 | 4,5 | 33,7 |
| 5e34 (Vorschlag) | ×1,5 | ×1,5 | 10 | 7,8 | 10 | 9,2 | 47,4 | 0,9 | 1,1 |
| 5e34 | ×1,6 | ×1,25 | 10 | 25,1 | 40 | 41,2 | 64,8 | 2,6 | 4,6 |
| **1e35** | **×1,5** | **×1,25** | **10** | **33,1** | **50** | **49,7** | **72,8** | **3,4** | **5,5** |
| 1e35 | ×1,5 | ×1,2 | 10 | 42,2 | 50 | 67,3 | 81,8 | 4,3 | 7,6 |
| 1e35 | ×1,45 | ×1,15 | 12 | 48,4 | 80 | 102,8 | 88,1 | 4,9 | 9,4 |
| 2e35 | ×1,4 | ×1,2 | 10 | 48,3 | 80 | 81,1 | 88 | 5 | 7,8 |
| 2e35 | ×1,35 | ×1,15 | 10 | 60,6 | 80 | 96,2 | 100,3 | 6,2 | 9,4 |

Der ursprüngliche Vorschlag (×57,7) hätte Dao 19 auf 8 min verkürzt. Käufe der gewählten Variante nach 1,8 · 3,3 · 5,2 · 7,4 · 10 · 13,2 · 17 · 21,5 · 27 · 32,4 min.

**Eternal Flow gilt nur in Dao 19.** Das weicht vom Wortlaut „ab Dao 19“ ab. In einem ersten Vergleich galt es auch in Dao 20: Dort waren bis Ascension 8 im Mittel 12,4 statt 7,0 Becken im Harmony River voll, das ganze Feature war praktisch durchgespielt. Dao 20 produziert auch ohne das Upgrade mindestens so viel wie Dao 19 mit vollem Upgrade (Test vorhanden). Umstellen: letzter Wert in `YIN.lokal[9]`.

**Ohne Primordial-Rune** dauert Dao 19 weiterhin 73 min. Das liegt über dem Ziel, vorher waren es 84.

## 6. Auto Fill 100 % stoppte die Runen

Auto Fill nahm „Produktion minus Rollkosten“. Bei 1e35 je Sekunde gehen Kosten von etwa 1e17 in der Rundung verloren. Das Guthaben blieb genau 0, kein Roll wurde bezahlt. Jetzt bleibt mindestens ein Milliardstel der Produktion übrig. Ein Lauf im Profil „halb“ hing deshalb über 30 h an zwei Yang-Runen mit einer ETA von 12 und 40 min. Erst die ETA hat das sichtbar gemacht.

## 7. Ascension 7 bis 8, vorher und nachher

Stunden ab Ascension 7, Dao 19 → 20 in Minuten.

**aktiv**

| Ziel | Fassung | Mittel | Median | P10 | P90 | Min | Max |
|---|---|---|---|---|---|---|---|
| Dao 19 | vorher | 1,72 | 1,70 | 1,02 | 2,42 | 0,36 | 2,86 |
| Dao 19 | jetzt | 1,72 | 1,70 | 1,02 | 2,42 | 0,36 | 2,86 |
| Dao 20 | vorher | 2,45 | 2,44 | 1,77 | 3,16 | 1,10 | 3,59 |
| Dao 20 | jetzt | 2,26 | 2,25 | 1,57 | 2,97 | 0,92 | 3,41 |
| Dao 19 → 20 (min) | vorher | 43,7 | 44,5 | 44,0 | 44,5 | 34,5 | 44,5 |
| Dao 19 → 20 (min) | jetzt | 32,6 | 33,0 | 33,0 | 33,5 | 25,5 | 33,5 |
| alle 18 Runen | vorher | 9,11 | 8,92 | 7,71 | 10,64 | 6,13 | 12,35 |
| alle 18 Runen | jetzt | 8,95 | 8,79 | 7,97 | 10,23 | 7,73 | 10,77 |
| Rebirth 20 | vorher | 8,18 | 8,19 | 6,91 | 9,34 | 6,55 | 11,73 |
| Rebirth 20 | jetzt | 8,15 | 7,90 | 7,21 | 9,38 | 6,95 | 10,48 |
| Ascension 8 | vorher | 9,54 | 9,43 | 8,10 | 11,11 | 6,55 | 13,42 |
| Ascension 8 | jetzt | 9,54 | 9,45 | 8,55 | 10,40 | 8,12 | 12,01 |

**halb**

| Ziel | Fassung | Mittel | Median | P10 | P90 | Min | Max |
|---|---|---|---|---|---|---|---|
| Dao 19 | vorher | 2,69 | 2,61 | 1,98 | 3,49 | 1,50 | 3,99 |
| Dao 19 | jetzt | 2,69 | 2,61 | 1,98 | 3,49 | 1,50 | 3,99 |
| Dao 20 | vorher | 3,44 | 3,36 | 2,73 | 4,24 | 2,25 | 4,74 |
| Dao 20 | jetzt | 3,24 | 3,16 | 2,53 | 4,04 | 2,05 | 4,54 |
| Dao 19 → 20 (min) | vorher | 45,0 | 45,0 | 45,0 | 45,0 | 45,0 | 45,0 |
| Dao 19 → 20 (min) | jetzt | 33,0 | 33,0 | 33,0 | 33,0 | 33,0 | 33,0 |
| alle 18 Runen | vorher | 14,54 | 14,23 | 11,15 | 17,61 | 9,95 | 21,22 |
| alle 18 Runen | jetzt | 9,32 | 9,17 | 8,19 | 10,43 | 7,85 | 10,74 |
| Rebirth 20 | vorher | 8,95 | 8,78 | 8,03 | 9,87 | 7,78 | 12,31 |
| Rebirth 20 | jetzt | 8,69 | 8,79 | 7,80 | 9,44 | 7,48 | 9,82 |
| Ascension 8 | vorher | 14,60 | 14,37 | 11,21 | 17,62 | 9,97 | 21,24 |
| Ascension 8 | jetzt | 9,80 | 9,88 | 8,96 | 10,52 | 8,75 | 10,99 |

**auto**

| Ziel | Fassung | Mittel | Median | P10 | P90 | Min | Max |
|---|---|---|---|---|---|---|---|
| Dao 19 | vorher | 2,74 | 2,62 | 2,00 | 3,49 | 1,50 | 3,99 |
| Dao 19 | jetzt | 2,74 | 2,62 | 2,00 | 3,49 | 1,50 | 3,99 |
| Dao 20 | vorher | 3,74 | 3,62 | 3,00 | 4,49 | 2,50 | 4,99 |
| Dao 20 | jetzt | 3,51 | 3,38 | 2,77 | 4,25 | 2,27 | 4,75 |
| Dao 19 → 20 (min) | vorher | 60,0 | 60,0 | 60,0 | 60,0 | 60,0 | 60,0 |
| Dao 19 → 20 (min) | jetzt | 45,7 | 45,5 | 45,5 | 46,0 | 45,5 | 46,0 |
| alle 18 Runen | vorher | 15,61 | 15,12 | 11,14 | 19,35 | 9,82 | 32,03 |
| alle 18 Runen | jetzt | 11,65 | 11,61 | 9,58 | 13,44 | 8,38 | 14,36 |
| Rebirth 20 | vorher | 10,65 | 11,14 | 8,20 | 12,52 | 7,66 | 13,50 |
| Rebirth 20 | jetzt | 10,85 | 11,24 | 8,32 | 13,00 | 7,69 | 13,04 |
| Ascension 8 | vorher | 15,80 | 15,24 | 11,47 | 19,51 | 10,00 | 32,25 |
| Ascension 8 | jetzt | 12,27 | 12,37 | 10,64 | 13,99 | 9,00 | 14,49 |

| Anteil der Läufe | aktiv vorher | aktiv jetzt | halb vorher | halb jetzt | auto vorher | auto jetzt |
|---|---|---|---|---|---|---|
| alle 18 über 12 h | 2 / 30 | 0 / 30 | 25 / 30 | 0 / 30 | 23 / 30 | 13 / 30 |
| alle 18 über 15 h | 0 / 30 | 0 / 30 | 13 / 30 | 0 / 30 | 16 / 30 | 0 / 30 |
| Dao 19 → 20 über 46 min | 0 / 30 | 0 / 30 | 0 / 30 | 0 / 30 | 30 / 30 | 0 / 30 |

Bis Dao 19 sind beide Fassungen gleich, danach würfeln sie anders. Unterschiede bei Runen, Rebirth 20 und Ascension 8 im Profil „aktiv“ liegen im Zufallsbereich. Der Gewinn bei „halb“ und „auto“ kommt vor allem aus der Korrektur von Auto Fill.

## 8. Tests

- **347 Tests** (vorher 323), je Fassung zweimal, dazu Neuladen, ohne Fehler. Beide Durchgänge liefen in Chromium.
- **Rundgang** durch alle Ansichten und Knöpfe in den sechs verlangten Größen, mit Ständen aus Ascension 6 und 8: 0 Fehler. Zusammen 8.757 Knopfdrücke.
- F8 ohne Fehler, alte Stände (Ascension 3, 6 und 8 mit Rebirth 40) laden in beiden Fassungen unverändert.
- **Angepasst:** „Relic: Menü zeigt Kosten“ erwartet „je Bulk“ statt „je Roll“, weil der alte Text falsch war. „Enchant: 600 zufällige Aktionen“ spielt weiter, bis genug hohe Enchantments dabei waren. Der Test scheiterte einmal, weil Reste früherer Tests den Ablauf ändern. Seine Grenze ist unverändert.
- **Nicht geprüft:** Firefox, Edge, echte Handys, echtes Durchspielen.

## 9. Offen

- **Arena:** Sie steht mit ihren Boni im Arena-Menü. Dass sich regelmäßige neue Rekorde für die Runen so stark lohnen, sieht man im Runes-Menü nicht. Ein Hinweis dort wäre sinnvoll.
- **Boundless Essence und Rune Memory** sind leicht zu übersehen.
- **Dao 19 ohne Primordial** bleibt über 60 min.
- **ETA mit Mine:** normale Runen haben keine Angabe für Geoden und Erze, nur den Hinweis.
- Private Spielseite: kein Zugriff, nicht aktualisiert.
