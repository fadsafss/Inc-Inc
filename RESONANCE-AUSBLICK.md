# Von Confluence zu Zenith

Entwurf, keine Änderung an Spielregeln oder Spielständen. Stand nach dem [Offline-Audit](OFFLINE-BALANCING-AUDIT.md). Alle Ziele nach A9 sind Vorschläge.

## A8 → A9. Die letzte Stunde spielbar machen

In 30 aktiven Läufen war 29-mal PP die letzte Bedingung, einmal Reforge 7. Median 13,6 h, P10 10,4 h, P90 16,7 h. Neun Läufe waren schon unter 12 Stunden. Eternity 100 und RB40 sind im Median nach 3,7 und 4,1 Stunden erledigt, Reforge 7 nach 9,4 Stunden. Die Differenz der Mediane ist keine gemessene Wartezeit je Spieler.

Aktuell braucht Confluence 100 Eternity, RB40, Reforge 7, Dao 23 und 1,5e171 PP. Bei lokal 0,16 Zehnerpotenzen pro Stunde ergibt sich für einen Faktor f ein Zeitgewinn von log10(f)/0,16 Stunden. Das ist eine Näherung am Ende der PP-Kurve. Andere Anforderungen können den Gewinn auf null drücken.

| Variante | Schwelle | Rechnerischer Vorsprung |
|---|---:|---:|
| Unverändert | 1,5e171 | 0 min |
| Pauschal senken | 1e171 | 66 min für jeden PP-limitierten Lauf bei gleicher Steigung |
| Wahlziel, eine Leistung | 1,26e171 | 28 min |
| Wahlziel, zwei Leistungen | 1,06e171 | 57 min |

**Empfehlung zum Testen.** Sobald nur PP fehlen, zeigt die vorhandene Zielkarte bis zu zwei optionale Leistungen. Dao 24 abschließen, Reforge 8 erreichen oder RB41 schaffen. Die ersten beiden erfüllten Ziele zählen unabhängig von der Reihenfolge, auch rückwirkend. Jede Leistung multipliziert die erforderlichen PP mit 0,84. Der dritte Erfolg bleibt optional. Keine PP abbuchen, keine dauerhafte Änderung am Einkommen. Wer gerade alle drei schon erfüllt, erhält den Rabatt sofort. Das kann besonders schnelle Spieler bevorzugen.

**Versuch vor Freigabe.** Zuerst pro Seed die Zeitpunkte aller drei Leistungen erfassen. Falls bei Öffnung der Karte fast alle schon zwei haben, stattdessen zwei Aufgaben ab diesem Zeitpunkt testen, etwa eine wiederholte Dao-Prüfung oder einen vollständigen Hatch mit beliebigem Ei. Keine vorhandenen Eier löschen. Gleiche 30 A8-Stände je Profil aktiv, normal, halb und auto für alle Varianten. Zusätzlich 10 neue Seeds und 10 h offline im Vergleich zu online mit denselben Automationen. Median 12–18 h, höchstens neun aktive Läufe unter 12 h, P90 maximal 18 h. Zeit ab letzter Nicht-PP-Bedingung separat ausweisen. Variante nur übernehmen, wenn diese Wartezeit sinkt und der Anteil schneller Läufe nicht wächst. Sonst Kosten behalten.

## A9 → A10. Zenith

Die Siegel stehen im Ascension-Fenster. Ein Siegel gibt eine sichtbare Kerbe am vorhandenen Ziel, keine Währung. Vier von sieben genügen. Bereits verdiente Leistungen zählen beim Laden. Kein Verbrauch von Items oder Runen.

| Siegel | Erster Testwert | Spielweise |
|---|---|---|
| Schmiede | Reforge 10 | Mine |
| Gleichgewicht | Dao 25 | Aktive Challenges |
| Rückkehr | RB41 und danach erneut Stage 1000 | Dungeon |
| Fluss | Alle 14 Becken voll | Yin und Yang |
| Vermächtnis der Tiere | Ab A9 insgesamt 20 Eier ausbrüten, jede Seltenheit zählt | Begleiter |
| Handwerk | Vier verschiedene Ancient-Slots gleichzeitig ausgerüstet | Equipment |
| Konstellation | Drei verschiedene Unique Runes gleichzeitig einsetzen | Runen |

Eternity bleibt zunächst bei 100. Mit dem zweiten Siegel wird das Limit auf 150 erhöht, mit dem vierten auf 200. Der alte Bonus bei 100 bleibt an 100 gebunden, auch in alten Ständen. Zenith erfordert vier Siegel und 200 Eternity. Keine zusätzliche PP-Hürde. A10 selbst löscht nichts.

**Erste Messung.** Ziel 12–18 h ab A9. Prüfen, wie viele Siegel direkt bei A9 fertig sind. Bei vier Soforterfolgen Fortschritt nach A9 stärker gewichten. Alle 35 Viererkombinationen auf unmögliche Abhängigkeiten prüfen. Mindestens eine Route ohne seltene Drops und eine ohne aktive Dao-Challenge müssen im Zeitfenster liegen. Fortschritt von 100 bis 200 mit echten Formeln testen, insbesondere Softcaps und Zahlengrenzen. Kein zusätzlicher Stat über Eternity.

## Nach Zenith. Vermächtnis

Ein eigener bestätigter Reset im Ascension-Fenster. Zuerst Vorschau mit konkreten Beständen, dann lokale Sicherung und zweite Bestätigung. Bei fehlgeschlagener Sicherung abbrechen. Kein automatischer Reset beim Laden, bei Offline-Fortschritt oder durch Auto Rebirth.

| Bleibt | Beginnt neu |
|---|---|
| Einstellungen, Automationsfreischaltungen, Rekorde und Sammlung | Laufwerte, PP, Ascension, Eternity, Siegel |
| Ancient-Ausrüstung samt Rolls und Level, Enchantments im Storage | Dungeon-Lauf, RB, gewöhnliche Ausrüstung und Coins |
| Companions, XP, Eier und angefangene Hatch-Kills | Mine, Reforge und Credits |
| Unique Runes und Entdeckungen, kosmetische Freischaltungen | Normale Runenkopien, Dust, Dao, Tree und River |

Behaltene Items ruhen bis zur Freischaltung ihres Systems. Ein laufendes Egg pausiert mit identischem Fortschritt. Enchants von behaltenen Items bleiben am Item. Nur abgelöste Enchants wandern einmalig ins Storage. Bei Platzmangel wird der Reset blockiert. Alte Rekorde erfüllen keine neuen Laufziele.

**Erste Belohnung.** Eine von drei wechselbaren Spezialisierungen wählen. Als Startwerte für den Versuch gelten +1 gleichzeitiges Basic-Pack, +1 Hatch-Platz oder ×1,5 Mining Damage. Wechsel kostenlos bei jedem Ascension-Aufstieg. Ein gemeinsamer Rückkehrbonus multipliziert bis zum alten Höchststand die Gewinne aus Cash, Mining Credits und Dungeon Coins zunächst mit 3. Keine Beschleunigung der Uhr und kein direkter Singularity-Bonus. Ziel für den zweiten Lauf bis A8 sind 25–40 % der ersten Spielzeit. Erst nach diesem Vergleich weitere Resetstufen entwerfen.
