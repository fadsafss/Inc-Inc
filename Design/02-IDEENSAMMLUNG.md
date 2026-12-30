# 02 · Ideensammlung

156 Ideen, davon 38 für Quality of Life (Tabelle in [06](06-QUALITY-OF-LIFE.md)). **42 verworfen (27 %)**, 114 bleiben. 108 der 156 Ideen (69 %) erweitern oder verbinden im Kern bestehende Systeme (9 oder 10 Punkte im Kriterium „Erweitert“).

Alle Texte, Noten und Punkte sind **eigene Einschätzung**, keine Messung. Freischaltungen und Preise sind grobe Designannahmen, solange nicht auf [09](09-SIMULATIONEN.md) verwiesen wird. Spoiler: ja.

**Lesehilfe.** *Note* = erster Eindruck von 1 bis 10. *Punkte* = zweiter, kritischer Durchgang mit gewichteten Kriterien von 0 bis 100. Unter 72 Punkten gilt eine Idee als verworfen (✗). *Aufwand*: klein = Tabelle und wenig Code, mittel = neue Regel samt Anzeige und Tests, groß = eigenes Modul oder Eingriff in die Simulation.

## Die besten 25

| Platz | Idee | System | Punkte | Note |
|---|---|---|---|---|
| 1 | **H1 Eternity Milestones** | Hauptspiel, Buttons, Eternity | 92 | 10 |
| 2 | **P1 Spätzweig im Prestige Tree** | Prestige Tree und Challenges | 88 | 10 |
| 3 | **M1 Reforge: Erz einschmelzen** | Mining | 88 | 9 |
| 4 | **D4 Bestiary: Fährte** | Dungeon, Arena, Bestiary | 88 | 9 |
| 5 | **D1 Rebirth 20 öffnet die Reforge** | Dungeon, Arena, Bestiary | 86 | 9 |
| 6 | **Y3 Strömung wählen** | Yin & Yang, Dao, Harmony River | 86 | 9 |
| 7 | **S12 Milestones quer durchs Spiel** | Verbindungen zwischen Systemen | 86 | 9 |
| 8 | **D3 Auto Arena** | Dungeon, Arena, Bestiary | 86 | 10 |
| 9 | **H4 Button-Meisterschaft** | Hauptspiel, Buttons, Eternity | 86 | 9 |
| 10 | **R4 Pack-Meisterschaft** | Runen | 84 | 9 |
| 11 | **U4 Vermächtnis schreiben** | Ungewöhnliche Ideen | 84 | 9 |
| 12 | **R1 Rune Memory für seltene Runen** | Runen | 84 | 9 |
| 13 | **D5 Bestiary: Zonen vollständig** | Dungeon, Arena, Bestiary | 84 | 8 |
| 14 | **D6 Rebirth 21 bis 41 mit Meilensteinen** | Dungeon, Arena, Bestiary | 84 | 9 |
| 15 | **S1 Rebirth öffnet Reforge-Bausteine** | Verbindungen zwischen Systemen | 84 | 8 |
| 16 | **S8 Arena-Hinweis im Runes-Menü** | Verbindungen zwischen Systemen | 84 | 9 |
| 17 | **P5 Challenge: Zwanzig Drücke** | Prestige Tree und Challenges | 83 | 9 |
| 18 | **M3 Ore Bulk** | Mining | 82 | 9 |
| 19 | **H2 Auto Eternity** | Hauptspiel, Buttons, Eternity | 82 | 9 |
| 20 | **Y1 Dao-Pfade statt weiterer Ränge** | Yin & Yang, Dao, Harmony River | 82 | 9 |
| 21 | **M2 Gesteinsschichten** | Mining | 82 | 9 |
| 22 | **E1 Enchant-Verschmelzung** | Equipment und Enchantments | 82 | 9 |
| 23 | **E4 Loadout-Rollen** | Equipment und Enchantments | 82 | 8 |
| 24 | **Y6 Runen-Paare** | Yin & Yang, Dao, Harmony River | 82 | 8 |
| 25 | **P7 Challenge-Belohnungen als Regeln** | Prestige Tree und Challenges | 82 | 8 |

Quality of Life hat eine eigene Rangliste in [06](06-QUALITY-OF-LIFE.md).

## Mining

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **M1 Reforge: Erz einschmelzen** | Reset der Mine gegen Mining Credits. Jeder Reforge entfernt die zwei wertlosesten Erze für immer aus der Wand, ihr Ore Index gilt als voll. Dafür rücken neue Erze nach. | Kupfer und Eisen liegen in Tiefe 2.500 zwar kaum noch, die Mine hat aber seit Tiefe 2.500 kein Ziel mehr | Die Wand sieht nach jedem Reset sichtbar anders aus | RB 20 | Klick je Reforge → Auto Reforge ab Reforge 5 | Erztabelle muss pro Stufe stimmen | mittel | 9 | 88 |
| **M2 Gesteinsschichten** | Unter Tiefe 2.500 folgen Schichten mit fester Härte (Glutfels, Sternenkruste, Leerengestein). Eine Schicht öffnet sich, sobald der Auto Drill stark genug ist, nicht nach Zeit. | Mining Damage ist ab Ascension 8 um mehr als 20 Zehnerpotenzen zu hoch | Plötzlich zählt Damage wieder, jede Schicht hat eine eigene Farbe | Reforge 1 | keine, läuft nebenbei → ist schon automatisch | Falsche Härte ergibt Wand oder Selbstläufer | mittel | 9 | 82 |
| **M3 Ore Bulk** | Ein Feld gibt mehrere Erze: 1 + Overkill × 0,1. Zählt für Index, Milestones und Credits. | Überschüssiger Damage bringt nur noch Tiefe, und die ist voll | Mehr Damage heißt sofort sichtbar mehr Erze | Reforge 3 | keine → ist automatisch | Ore Milestones laufen schneller durch | klein | 9 | 82 |
| **M4 Adern** | Ab Reforge 2 wählt man eine von drei Adern: Dust, Prestige oder Dungeon Coins. Die Ader färbt 10 % der Felder. Wechsel jederzeit frei. | Mining stützt nur wenige Systeme, ohne Entscheidung | Eine echte Wahl, die man an den Engpass anpasst | Reforge 2 | gering, umschalten wenn sich der Engpass ändert → Auto Ader „hilf dem Engpass“ ab Reforge 7 | Eine Ader kann klar die beste sein | mittel | 8 | 79 |
| **M5 Ore Index, Stufen 8 bis 10** | Drei weitere Meilensteine je Erz mit denselben glatten Boni, erst ab Reforge sichtbar. | 126 bis 133 von 133 Stufen sind bei Ascension 8 schon fertig | Bekannte Sammlung geht weiter | Reforge 4 | keine → Auto Index gibt es schon | Wirkt nach zehn neuen Stufen wie mehr vom Gleichen | klein | 7 | 76 |
| **M6 Erzvarianten** | Seltene geaderte, glänzende und perfekte Erze mit eigener Sammelspalte im Index. Chance rund 1 zu 1.000 bis 1 zu 1 Mio., mit Ore Luck. | Erze sind zahlreich und beliebig | Seltene Funde beim Zusehen, Sammelziel | Reforge 2 | keine → Fund wird automatisch gezählt | Meldungen müssen filterbar sein | mittel | 8 | 80 |
| **M7 Mining Credits als Gießereipreis** | Mine Upgrades bekommen ab Reforge höhere Caps, bezahlt mit Beträgen in der Größe echter Guthaben (ab 1e45). | Credits liegen bei Ascension 8 über 20 Zehnerpotenzen über dem teuersten Upgrade | Auto Mine hat wieder etwas zu tun | Reforge 1 | keine → Auto Mine kauft mit | Preise altern schnell, wenn Credits weiter explodieren | klein | 8 | 76 |
| **M8 Geoden mit Inhalt** | Geoden geben ab Reforge 6 je einen von vier Inhalten: Dust, Enchant Stones, Gems, Credits. Verhältnis steht am Feld. | Gratisrolls aus Geoden sind bei vollen Runen nur noch Dust | Geoden sind wieder ein Grund hinzusehen | Reforge 6 | keine → automatisch | Stones aus der Mine umgehen den Dungeon, Menge klein halten | mittel | 7 | 76 |
| **M9 Alte Stollen** ✗ | Bereits durchquerte Tiefen fördern passiv einen festen Anteil ihrer Erze weiter, bis zu drei Stollen. | Nur eine Tiefe zählt, der Rest ist tot | Man richtet sich eine Förderung ein | Reforge 4 | einmal einrichten → von selbst | Mehr Rechenlast offline, Nutzen nur neben Index-Zielen spürbar | mittel | 6 | 68 |
| **M10 Tiefenbohrung** ✗ | Einmaliger Klick: Der Drill arbeitet eine Stunde an einem einzelnen Riesenfeld und legt eine Kammer mit garantiertem neuem Erz frei. Kein Verfall, keine tägliche Grenze. | Der Drill hat kein Ziel, auf das man hinarbeitet | Vorfreude auf ein festes Ergebnis | Reforge 5 | ein Klick je Stunde → Warteschlange ab Reforge 8 | Ist im Kern eine Wartezeit | mittel | 5 | 62 |
| **M11 Resonanzfelder** | Berühren sich drei gleiche Erze, brechen alle gleichen Felder der Wand mit. Gilt für Drill und Hand. | Die Anordnung der Wand ist völlig egal | Von Hand kann man Ketten vorbereiten, der Drill löst sie zufällig aus | Reforge 3 | freiwillig → passiv mit Zufallsketten | Muss in der Mengenrechnung für offline angenähert werden | groß | 7 | 73 |
| **M12 Sprengladung** ✗ | Jedes tausendste Feld ist eine Ladung und räumt die Wand. | Reiner Effekt | Sieht gut aus | Reforge 3 | keine → automatisch | Aetherium füllt die Wand schon sofort nach, praktisch dasselbe | klein | 4 | 60 |
| **M13 Schacht-Karte** | Kleine Karte der Tiefen mit Bestmarken, Erzen und Index-Lücken statt der Zahl allein. | Bei 2.500 Tiefen fehlt der Überblick | Man sieht, was unter einem liegt | sofort | keine → – | Platz auf dem Handy | klein | 7 | 75 |
| **M14 Erzwette** ✗ | Vor dem Reforge ein Erz tippen. Taucht es zuerst auf, gibt es mehr Bonus. | – | Kurzer Nervenkitzel | Reforge 1 | Klick je Reforge → nein | Zufall ohne Einfluss, belohnt Neuladen des Spielstands | klein | 3 | 46 |
| **M15 Kristallgarten** ✗ | Kristalle werden nicht abgebaut, sondern gezüchtet und nach Größe geerntet. | Kristalle geben nur Credits, von denen es zu viele gibt | Ruhiges Aufbauen | Reforge 4 | regelmäßig ernten → Auto Ernte | Belohnt Vorbeischauen zu festen Zeiten, wirkt wie ein Energiesystem | mittel | 4 | 51 |
| **M16 Gegenläufiger Stollen** | Nach Reforge 7 kann man die Mine umdrehen: Sie beginnt in der Tiefe und gräbt nach oben. Alte Tiefen haben andere Erztabellen. | Alte Tiefen sind nach Minuten durchquert und bedeutungslos | Bekannte Strecke, neue Regeln | Reforge 7 | Klick → Auto Reforge kann es wählen | Doppelte Erztabelle zu pflegen | mittel | 7 | 72 |
| **M17 Reforge-Prägung** ✗ | Beim Reforge bekommt die Spitzhacke eine Prägung aus dem häufigsten Erz des Laufs. Fünf Prägungen, eine aktiv. | Jeder Reforge läuft gleich ab | Welches Erz man zuletzt farmt, hat Folgen | Reforge 3 | gering → Auto Reforge nimmt die gewählte Prägung | Fast dieselbe Entscheidung wie Adern | mittel | 6 | 66 |
| **M18 Eternium-Spur** | Der jeweils tiefste Rekord hinterlässt eine Spur: Bis dorthin zählt jedes Feld nach einem Reforge zehnfach. | Rückkehr zur Bestmarke wäre reine Wiederholung | Man rauscht sichtbar an alten Rekorden vorbei | Reforge 1 | keine → automatisch | keiner von Gewicht | klein | 8 | 80 |

## Runen

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **R1 Rune Memory für seltene Runen** | Kopien der Ascension-7-Runen bleiben beim Condense erhalten. Je Rune einmal mit Condensed Dust freigeschaltet. | Condense nimmt zwischen Ascension 7 und 8 Funde mit, die Stunden gedauert haben | Kein Angstklick mehr | Ascension 7 | ein Kauf je Rune → danach von selbst | Condense verliert etwas Risiko | klein | 9 | 84 |
| **R2 Auto Condense** | Läuft, sobald es den Condensed Dust mindestens verzehnfacht. Schwelle einstellbar. | Ab Ascension 8 ist Condense nach Sekunden wieder aufgeholt, aber niemand weiß es | Ein vergessenes System arbeitet wieder | Ascension 9 oder 25-mal Condense | Schwelle einmal wählen → ist die Automation | Widerspricht der heutigen Regel „Condense nie automatisch“ | klein | 9 | 80 |
| **R3 Zweite Cap-Stufe „Ascended“** | Eine volle Rune kann mit 1.000-mal ihrem Cap in eine zweite Leiste gehen: neuer, anderer Bonus, gleiche Regeln. Alte Boni bleiben. | 51 von 51 Runen im Hauptspiel sind bei Ascension 8 voll | Jede alte Rune hat wieder eine Leiste | Ascension 9 | keine → Kopien kommen von selbst | 51 neue Boni müssen verständlich bleiben | mittel | 8 | 80 |
| **R4 Pack-Meisterschaft** | Ist ein Pack ganz voll, gibt es einen besonderen Pack-Effekt statt Zahlen: Forest startet Runs mit Multiplier, Abyss rollt ein viertes Pack mit, Volcanic behält Evolution beim Prestige und so weiter. | Ein volles Pack hat keinen Moment | Fünf klar verschiedene Belohnungen | Ascension 8 | keine → von selbst | Pack-Effekte müssen einzeln getestet werden | mittel | 9 | 84 |
| **R5 Glitched in Stufen** ✗ | Glitched bekommt je Zehnerpotenz Kopien eine Störung: Sie tauscht für zehn Minuten zwei Boni-Arten im Runes-Menü, immer zum Vorteil. | Glitched ist seit Ascension 3 voll | Passt zum Namen, kurze Überraschungen | Ascension 8 | keine → von selbst | Verwirrend in Stat Breakdown und ETA | mittel | 5 | 64 |
| **R6 Dust Upgrades, zweite Reihe** | Acht neue Upgrades ab 1e80 Dust mit Wirkung auf bisher schwache Systeme: Fusion Cost, Auto Drill, Ore Luck, Enchant Stones, Yin und Yang. | Dust liegt über 60 Zehnerpotenzen über dem teuersten Upgrade | Auto Dust kauft wieder | Ascension 9 | keine → Auto Dust gibt es | Preise altern, wenn Dust weiter so wächst | klein | 8 | 76 |
| **R7 Fusion-Partner** | Zwei Runen aus verschiedenen Packs verbinden. Der jeweils kleinere Hauptbonus wirkt auch beim Partner. Lösbar, keine Kosten. | Packs haben nichts miteinander zu tun | Tüfteln mit Dingen, die man schon hat | Ascension 9 | gering, umstellbar → bleibt bestehen | Es gibt schnell eine beste Lösung | mittel | 7 | 75 |
| **R8 Neue Runen in alten Packs, Ascension 9** | Je Hauptpack eine neue Rune, nur aus bezahlten Rolls, mit einem Effekt statt eines Faktors. | Alle Packs voll | Neue Jagd mit der bekannten ETA | Ascension 9 | wählt das Pack → rollt nebenbei | Wieder eine RNG-Bedingung, falls Pflicht | mittel | 8 | 79 |
| **R9 Runen-Echo** ✗ | Findet man eine seltene Rune ein zweites Mal vor dem ersten Cap, rollt für eine Minute das gleiche Pack mit doppeltem Bulk weiter. | Funde sind ein kurzer Moment ohne Folge | Fund löst kleine Kette aus | Ascension 7 | keine → von selbst | Rückkopplung Bulk auf Funde, begrenzen | klein | 6 | 66 |
| **R10 Dust in Kopien zurücktauschen** ✗ | Rune Dust gegen Kopien beliebiger Runen. | Dust-Überschuss | Bequem | Ascension 8 | gering → ja | Schafft RNG faktisch ab und macht Condense umsonst | klein | 2 | 50 |
| **R11 Überzählige Relic Runes einschmelzen** | Relic- und Dungeon-Runen über dem Cap geben Enchant Stones, je Kopie nach Seltenheit. | 12 von 13 Relic Runes voll, Überschuss verfällt | Rollen hat wieder Sinn nach dem Cap | Rebirth 20 | keine → von selbst | Stones werden schneller, Celestial leichter | klein | 8 | 77 |
| **R12 Runen-Sammelalbum** | Seite je Pack mit Datum, Rolls bis zum Fund, seltenster Serie. | Entdeckungen sind nirgends festgehalten | Rückblick auf eigene Glücksmomente | sofort | keine → – | Alte Funde ohne Daten | klein | 7 | 78 |
| **R13 Schwarzmarkt-Rune** ✗ | Wechselnde Rune zum Kauf, jede Stunde neu. | – | Abwechslung | Ascension 8 | stündlich nachsehen → nein | Login-Zwang, gegen die Grundsätze | mittel | 1 | 43 |
| **R14 Condense-Vorschau mit Rückkehrzeit** | Vor dem Condense steht, wie lange jede verlorene Rune im Mittel braucht und was der neue Bonus bringt. | Heute warnt das Spiel auch dann noch, wenn die Rückkehr Sekunden dauert | Klare Entscheidung statt Bauchgefühl | sofort | Blick vor dem Klick → – | keiner | klein | 9 | 81 |

## Dungeon, Arena, Bestiary

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **D1 Rebirth 20 öffnet die Reforge** | Der Platzhalter wird zur Schmiede in der Mine. Einmal je Rebirth-Zehnerschritt kommt ein weiterer Reforge-Baustein dazu. | Rebirth 20 hat keine Belohnung | Der Dungeon belohnt mit etwas völlig anderem | RB 20 | keine → – | Dungeon wird Pflicht für Mining, das ist er für Ascension 8 ohnehin | mittel | 9 | 86 |
| **D2 Boss-Mechaniken ab Stage 2.500** | Jeder zehnte Boss hat eine Regel: Panzer bricht nur durch Crits, Heilung unter 30 %, Spiegelt Attack Speed. Auto Loadout reagiert. | Kämpfe sind ab One-Hit unsichtbar | Loadouts bekommen Bedeutung | Rebirth 21 | Loadout je Regel, einmal → Auto Loadout ab Rebirth 30 | Darf Rebirth nicht um Stunden strecken | groß | 7 | 74 |
| **D3 Auto Arena** | Läuft nach jedem Rekord-Equipment und sonst höchstens alle 30 Minuten, nur wenn die Prognose den Rekord schlägt. | Ohne Arena dauern die 18 Runen 22,8 statt 9,2 h | Der größte Hebel geht nicht mehr verloren | 100 Arena-Versuche oder Rebirth 10 | Schalter → ist die Automation | Arena wird unsichtbar, deshalb Meldung bei Rekord | klein | 10 | 86 |
| **D4 Bestiary: Fährte** | Man wählt einen Gegner als Fährte. Alle Siege und Multi-Kills zählen zusätzlich für ihn, auch wenn seine Zone längst übersprungen wird. Mit Haken „nächster“ wechselt sie von selbst. | Nach 31 Stunden hat Zone 1 je Gegner 80 von 100.000 Siegen, und ab Rebirth 17 kommt nie wieder einer dazu | Das vorhandene Bestiary wird überhaupt erst fertig | Rebirth 5 | einmal wählen → Haken „nächster“ | Boni der hohen Stufen kommen früher als bisher, sind aber klein | klein | 9 | 88 |
| **D5 Bestiary: Zonen vollständig** | Haben alle sechs Gegner einer Zone Stufe 3, bekommt die Zone eine Regel: Zone 1 bis 5 je eine Variante mehr, Zone 6 startet Rebirths bei 750, Zone 7 bei 1.000. | Volle Zonen haben keine Bedeutung | Sammlung verändert den Ablauf statt Zahlen | Rebirth 17 | keine → von selbst | Erst mit D4 erreichbar | klein | 8 | 84 |
| **D6 Rebirth 21 bis 41 mit Meilensteinen** | Statt nur ×1,2 je Rebirth gibt es bei 25, 30, 35 und 41 je eine Freischaltung: Doppelte Chest-Stufen, zweite Arena-Reihe, Quality-Boden, Meisterfigur. | Rebirth 21 bis 41 gibt 21-mal dasselbe | Vier echte Ziele in der zweiten Hälfte | Rebirth 25 | keine → Auto Rebirth bis 41 ab Rebirth 30 | keiner von Gewicht | mittel | 9 | 84 |
| **D7 Endloser Turm ab Stage 5.000** ✗ | Nach Rebirth 41 ein Lauf ohne Rebirth mit Bestmarke und Belohnung je 500 Stages. | Nach Rebirth 41 bleibt nur Farmen | Reine Kraftprobe | Rebirth 41 | gering → läuft allein | Formeln stoßen an Stage-Grenze und 1e300 bei Coins | mittel | 6 | 66 |
| **D8 Chest-Fusion** | Zehn Chests einer Art werden zu einer der nächsten. | Wooden Chests sind ab Rebirth 5 wertlos | Aufräumen mit Nutzen | Rebirth 5 | Schalter → Auto Open macht es mit | Mehr Divine Chests heißt mehr Stones | klein | 7 | 74 |
| **D9 Zweite Reihe permanenter Chest-Funde** | Je Chest-Art weitere Funde mit Regeln statt Prozenten: Chests öffnen sich im Offline-Bericht, erster Kill jeder Stage gibt immer Loot. | 35 von 35 Funden sind bei Ascension 8 meist komplett | Jede Chest kann wieder etwas Besonderes enthalten | Rebirth 20 | keine → Auto Open | Seltenheit nahe 1 zu 1 Mio. nötig | mittel | 7 | 78 |
| **D10 Arena-Herausforderer** | Bosse, die man im Dungeon besiegt hat, lassen sich in der Arena wählen. Jeder gibt einen anderen der 21 Boni eine Stufe höher. | Arena wächst ab 1e60 flacher | Zielauswahl statt immer höhere Zahl | Rebirth 25 | gering → Auto Arena rotiert | Mehr Rekorde, mehr Text | mittel | 7 | 74 |
| **D11 Begleiter aus dem Bestiary** | Ein Gegner ab Stufe 3 zieht mit und gibt seinen Kategorie-Bonus doppelt. | Bestiary bleibt eine Liste | Sichtbare Belohnung für Sammeln | Rebirth 20 | selten wechseln → bleibt | Zusätzliche Grafik nötig | mittel | 7 | 78 |
| **D12 Gegner mit eigenem Loot-Pool** ✗ | Jeder Gegner droppt exklusive Teile. | – | Gezieltes Farmen | Rebirth 20 | hoch → kaum | Vom Auftrag ausgeschlossen, 48 Pflichtlisten | groß | 2 | 38 |
| **D13 Dungeon-Vertrag** | Vor einem Rebirth eine freiwillige Regel wählen, etwa nur Einhand oder ohne Multi-Stage. Erfüllt gibt es einen einmaligen Eintrag im Bestiary mit Bonus. | Rebirths 21 bis 41 laufen alle gleich | Bekannter Inhalt mit anderer Lösung | Rebirth 21 | Auswahl je Rebirth, freiwillig → Auto Rebirth lässt es aus | Wer ihn auslässt, darf nichts Nötiges verpassen | mittel | 8 | 80 |
| **D14 Tägliche Dungeon-Mission** ✗ | Drei Aufgaben je Tag. | – | Kurze Ziele | – | täglich → nein | Login-Zwang, gegen die Grundsätze | mittel | 1 | 40 |

## Equipment und Enchantments

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **E1 Enchant-Verschmelzung** | Zwanzig übertragbare Divine aus dem Storage werden ein Celestial, zehn Celestial ein Eternal. Ein Klick „Alle“. | Divine-Enchantments stapeln sich ohne Zweck | Pech wird zu Fortschritt, ohne Garantie | Rebirth 10 | ein Klick → Auto Verschmelzen ab Rebirth 30 | Eternal wird planbarer, Preise danach festlegen | klein | 9 | 82 |
| **E2 Item Quality schleifen** | Verkaufte Teile gleicher Rarity heben die Rolls des getragenen Teils um bis zu 1 % je Teil, bis 100 % Quality. | Fast jeder Drop wird ungesehen verkauft | Schlechte Funde helfen dem guten Teil | Rebirth 5 | keine, Teil von Auto Sell → von selbst | Weniger Spannung beim perfekten Drop | mittel | 7 | 78 |
| **E3 Level über der Fundstage** ✗ | Item-Upgrades gehen ab Rebirth 15 über das Rarity-Limit hinaus, Preis in Coins steiler. | Dungeon Coins sind in jedem Lauf am Ende übrig | Lieblingsteil bleibt länger | Rebirth 15 | keine → Auto Level | Nimmt Drops Wert | klein | 6 | 67 |
| **E4 Loadout-Rollen** | Jedes Loadout bekommt eine Rolle: Push, Farm, Arena, Stones. Das Spiel wählt passend zur Tätigkeit. | Drei Loadouts werden kaum genutzt | Man baut bewusst drei Figuren | Rebirth 10 | einmal einrichten → Wechsel von selbst | Mehrere Teile im Inventar nötig | mittel | 8 | 82 |
| **E5 Eingravierter Name** | Ein Teil als Erbstück markieren. Es bleibt über jeden Rebirth und wächst mit der höchsten Stage auf 80 % eines frischen Fundes. | Equipment hat keine Geschichte | Bindung an ein Fundstück | Rebirth 15 | einmal → bleibt | Darf nie das beste Teil sein, sonst sind Drops egal | mittel | 7 | 75 |
| **E6 Stones für Ziel-Enchant** ✗ | Für 25-mal so viele Stones wirft man nur auf Rarities ab Divine. | Bei Auto Enchant fliegen Millionen Commons vorbei | Weniger Rauschen | Rebirth 20 | keine → Auto Enchant | Rechnerisch dasselbe wie viele Rolls, bringt nichts Neues | klein | 4 | 58 |
| **E7 Astralstufe nach Eternal** ✗ | Neue Rarity über Eternal. | – | Neues Ziel | Rebirth 41 | keine → Auto Enchant | Neue Rarity nur, weil die höchste erreicht ist, ausgeschlossen | klein | 2 | 49 |
| **E8 Doppelte als Fundament** | Ein doppeltes Celestial oder Eternal wird unter ein getragenes gleiches gelegt: nur der Hauptspiel-Bonus steigt um ein Fünftel, bis fünf Lagen. | Doppelte Top-Enchantments liegen im Storage | Jeder späte Fund zählt | Rebirth 20 | ein Klick → Auto mit Auto Enchant | Starke Werte sind dabei, siehe Singularity und Bulk | klein | 8 | 78 |
| **E9 Schmiede-Auftrag** | Ein Slot wird bestellt: Bis zum nächsten Rebirth fallen für ihn doppelt so viele Teile, für einen anderen keine. | Ein schwacher Slot bremst, ohne dass man etwas tun kann | Einfluss ohne Garantie | Rebirth 5 | selten → Auto nimmt den schwächsten Slot | Nahe an Smart Loot, nur Menge nie Qualität | klein | 7 | 77 |
| **E10 Achtteilige Sets** ✗ | Setboni für passende Teile. | – | Klassiker | – | hoch → kaum | Vom Auftrag ausgeschlossen | groß | 1 | 38 |

## Yin & Yang, Dao, Harmony River

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **Y1 Dao-Pfade statt weiterer Ränge** | Dao 21 bis 30 sind zehn einmalige Prüfungen mit je eigenem Ziel: Gleichgewicht halten, nur Yin, ohne Essence, mit rollendem Pack. Kein Reset der Upgrades. | Dao war bisher zwanzigmal Kaufen und Warten | Zehn verschiedene kleine Aufgaben | Harmony River voll oder Ascension 9 | Einstellung wählen, dann läuft es → Auto Balance hilft nach der ersten Lösung | Jede Prüfung einzeln zu balancieren | groß | 9 | 82 |
| **Y2 Verbundene Zweige** | Fünf Knoten zwischen den Zweigen, freigeschaltet durch je einen vollen Nachbarzweig. Sie verändern Regeln: Empowerment gilt halb für die andere Seite. | Der Tree ist bei Ascension 8 ganz gekauft | Ein fertiger Baum bekommt Brücken | Ascension 9 | ein Kauf je Knoten → Käufe von Hand, selten | keiner von Gewicht | klein | 8 | 80 |
| **Y3 Strömung wählen** | Volle Becken lassen sich fluten: Der ganze Fluss verstärkt eine von drei Richtungen (Runen, Mine, Dungeon). Umleiten jederzeit. | Nach 14 Becken fließt Yin und Yang ins Nichts | Eine ruhige, lohnende Entscheidung | 14 Becken | umstellen bei neuem Engpass → bleibt | Eine Richtung könnte dominieren | mittel | 9 | 86 |
| **Y4 Quellen vertiefen** | Jedes volle Becken hat drei Tiefen. Preis ab 1e42, Bonus wächst um die Hälfte des alten. | Überschuss nach dem Fluss | Bekanntes Ziel, neue Größe | 14 Becken | keine → Auto Fill | Reine Mengenfortsetzung, droht wieder Warten zu sein | klein | 6 | 72 |
| **Y5 Gemeinsame Opfergabe** | Yin und Yang zahlen Knoten im Prestige Tree, die PP allein nicht öffnen. | Yin und Yang ohne Verwendung nach dem Fluss | Verbindet zwei Bäume | Ascension 9 | ein Kauf → nein, bewusst | Zwei Währungen an einem Knoten erklären | klein | 7 | 76 |
| **Y6 Runen-Paare** | Je eine volle Yin- und Yang-Rune gleicher Stufe verbinden sich. Neun Paare mit je einem Regelbonus. | 21 von 22 Yin- und Yang-Runen sind voll und ohne Zukunft | Passt genau zum Thema | Dao 20 | keine → von selbst | keiner von Gewicht | klein | 8 | 82 |
| **Y7 Auto Balance** | Verteilt Produktion und Auto Fill so, dass beide Seiten das nächste Ziel gleichzeitig erreichen. | Seitenwahl und Becken von Hand | Kein Nachrechnen | Dao 20 | Schalter → ist die Automation | nimmt Umschalten weg, das ab Dao 10 kaum noch zählt | klein | 8 | 76 |
| **Y8 Mondphasen** ✗ | Alle 30 Minuten wechselt eine Phase und verstärkt eine Seite. | – | Stimmung | Dao 20 | nach der Uhr → teils | Belohnt feste Zeiten, Komplexität ohne Entscheidung | mittel | 4 | 55 |
| **Y9 Dao 21 bis 40 als Ränge** ✗ | Zwanzig weitere Ränge nach alter Art. | Yin und Yang gehen weiter | Vertraut | Dao 20 | wie bisher → Auto Buy | Genau die Schwäche, die der Auftrag nennt | klein | 2 | 48 |
| **Y10 Leere als dritter Zustand** ✗ | Gibt man beide Seiten vollständig ab, entsteht Leere: ein einmaliger Knoten je Zehnerpotenz. | Überschuss über den Fluss hinaus | Thema, klarer Moment | 14 Becken | ein Klick → Auto ab dem fünften Mal | Neue Zahl im Kopf, obwohl keine Währung | klein | 6 | 69 |
| **Y11 Fluss speist Automationen** | Drei Becken beschleunigen Autos: Auto Buttons, Auto Drill und Auto Rolls arbeiten so viel öfter. | Autos laufen mit fester Rate | Spürbar ohne neue Zahl | 12 Becken | keine → von selbst | Autos kaufen offline sonst anders als online | klein | 7 | 76 |

## Hauptspiel, Buttons, Eternity

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **H1 Eternity Milestones** | Bei 10, 25, 50, 75, 100, 125 und 150 Einheiten je eine Freischaltung statt eines Faktors: Auto-Auffüllen, Buttons kaufen ohne Reset darunter, Runen ohne Kosten. | Zwischen Einheit 10 und 175 passiert zwölf Stunden lang immer dasselbe | Jede Zahl davor hat einen Grund | Ascension 8 | keine → Teil der Belohnung sind Automationen | Reihenfolge muss sitzen | klein | 10 | 92 |
| **H2 Auto Eternity** | Füllt die Werte von oben nach unten auf und kauft. Einstellbar: sofort oder erst ab Bulk 2, 5, 10. | Ab Einheit 10 ist jeder Kauf dieselbe Klickfolge | Man schaut zu, statt zu drücken | Eternity 25 | Schalter → ist die Automation | Entfernt aktives Spiel, deshalb erst als Milestone | mittel | 9 | 82 |
| **H3 Ewige Werte** | Erreicht ein Wert das Zehnfache der Forderung, fällt er beim Eternity-Kauf nicht mehr auf 0, sondern auf die Wurzel. | Nach jedem Kauf alles neu aufbauen | Man merkt, dass man herausgewachsen ist | Eternity 50 | keine → von selbst | keiner von Gewicht | klein | 8 | 81 |
| **H4 Button-Meisterschaft** | Jeder Button-Typ zählt Drücke. Bei 1.000, 100.000 und 10 Mio. verändert sich der Button: kauft drei Stufen auf einmal, behält 1 % darunter, drückt den unteren mit. | Buttons 1 bis 4 laufen ab Ascension 2 bis 3 allein | Der Namensgeber des Spiels entwickelt sich | Ascension 8, zählt rückwirkend | keine, Autos zählen mit → von selbst | Alte Stände kennen nur die Gesamtzahl | klein | 9 | 86 |
| **H5 Goldener Button** | Jeder tausendste Druck lässt einen Button golden stehen. Der nächste Druck darauf gilt mit Bulk 10. Kein Zeitlimit. | Drücken hat keine Überraschung | Kleiner Moment im Hauptmenü | Ascension 8 | freiwillig → Auto drückt ihn nach 10 min | Kaum Wirkung auf Fortschritt | klein | 7 | 78 |
| **H6 Rezept-Taste** ✗ | Eine Taste speichert eine Folge, etwa Evolution, Super, Rebirth, und führt sie aus. | Viele gleiche Klicks bei Eternity | Eigene Strategie als Knopf | Eternity 10 | einmal einrichten → ist halbe Automation | Wird durch Auto Eternity überflüssig | mittel | 6 | 70 |
| **H7 Neunter Button nach Eternity** ✗ | Ein weiterer Button, der Eternity verbraucht. | Eternity ist die Spitze | Neue Zahl | Ascension 9 | wie Eternity → später | Wiederholt Eternity, jede Zahlengrenze kommt schneller, siehe Technische Grenzen | mittel | 3 | 46 |
| **H8 Wechselwirkung nach unten** ✗ | Ab Ascension 9 wirkt jeder Wert zusätzlich mit der dritten Wurzel auf den übernächsten. | Rebirth, Super und Evolution verlieren einzeln ihre Rolle | Alle Zahlen gehen hoch | Ascension 9 | keine → von selbst | Cash steht schon an der Grenze, Wirkung unsichtbar | klein | 4 | 56 |
| **H9 Eternity-Zuteilung** | Jede fünfte Einheit gibt einen Punkt. Punkte gehen auf Preis, Bulk oder Startwert, jederzeit frei umverteilbar. | Eternity hat keine Entscheidung | Man baut seine Kurve selbst | Eternity 25 | gering → merkt Verteilung | Beste Verteilung spricht sich herum | mittel | 7 | 76 |
| **H10 Transcendence-Schwellen 1e30 bis 1e100** | Sechs neue Stufen in der vorhandenen Liste, jede verändert eine Regel der Void Runes. | Fünf Stufen enden bei 1e10, erreicht sind 1e71 | Alte Leiste läuft weiter | Ascension 8 | keine → von selbst | keiner von Gewicht | klein | 7 | 78 |
| **H11 Singularity-Kern** ✗ | Singularity bekommt eine zweite Quelle: Je volle Stunde ohne Fusion wächst ein Kern, der beim nächsten Fuse All einmal mitzählt. | Singularity ist der einzige Engpass von Eternity | Idle-Spieler fallen weniger zurück | Eternity 60 | keine → Fuse All | Hebt bei falschem Wert die ganze Eternity-Kurve | klein | 5 | 66 |
| **H12 Letzter Druck** | Vor einer Ascension zeigt das Hauptmenü einen großen Button, den man selbst hält. Reine Inszenierung mit Statistik. | Ascensions 6 bis 8 fühlen sich wie ein Menüklick an | Bedeutender Moment | Ascension 9 | einmal → nein | Nur Gefühl, kein Inhalt | klein | 7 | 79 |
| **H13 Zurück in die Tiefe der Zahlen** ✗ | Alte Buttonstufen einzeln ausblenden und den besten fest anheften. | Liste zeigt viele nutzlose Stufen | Ruhe im Menü | sofort | keine → – | Kein neuer Inhalt | klein | 6 | 72 |

## Prestige Tree und Challenges

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **P1 Spätzweig im Prestige Tree** | Zwölf Knoten ab 1e140 PP in vier Ästen: Eternity, Mine, Runen, Automation. Je Ast entscheidet die Reihenfolge, am Ende hat man alle. | 26 von 26 Knoten sind gekauft, der teuerste kostete 1e50, verfügbar sind 1e137 | Der Baum aus der ersten Stunde wächst weiter | Ascension 8 | ein Kauf je Knoten → Auto Tree kauft auf Wunsch mit | PP-Werte wachsen schnell, Preise eng messen | mittel | 10 | 88 |
| **P2 PP-Überlauf** | PP über dem letzten Knoten füllen eine endlose Leiste: je Zehnerpotenz ein Level, das Mining und Yin & Yang stützt. | PP ohne Verwendung | Zahl bleibt wichtig | nach P1 | keine → von selbst | Endlose Leiste ohne Höhepunkt | klein | 6 | 74 |
| **P3 Challenge: Stille Post** | Nur ein Pack rollt, und nach jedem Prestige ein anderes. Ziel: Prestige-Kette, nicht Cash. | Alle sechs Challenges verlangen Cash und sind durch | Reihenfolge der Packs wird Strategie | Ascension 8 | 30 bis 40 min → nein, bewusst | Bot-Balance schwer | mittel | 8 | 76 |
| **P4 Challenge: Rückwärts** | Buttons kosten den Wert darüber statt darunter. Man beginnt mit Evolution und arbeitet sich nach Cash. | Challenges schalten nur ab, sie drehen nichts um | Bekannte Knöpfe, neuer Kopf | Ascension 8 | 20 min → nein | Umkehr der Kaufregel in press und Autos | mittel | 9 | 80 |
| **P5 Challenge: Zwanzig Drücke** | Nur zwanzig Drücke insgesamt. Wer sie wann setzt, entscheidet. | Drücken ist sonst kostenlos | Knobelaufgabe, passt in fünf Minuten | Ascension 8 | 5 bis 10 min → nein | Idle-Spieler überspringen sie | klein | 9 | 83 |
| **P6 Doppelte Challenges** | Zwei bereits geschaffte Regeln zusammen, 15 Paare, davon fünf mit Belohnung. | 18 von 18 Stufen sind bei Ascension 8 meist fertig | Bekannte Regeln neu kombiniert | Ascension 9 | je 20 min → nein | Manche Paare unlösbar, vorher rechnen | klein | 7 | 73 |
| **P7 Challenge-Belohnungen als Regeln** | Vollständig geschafft gibt jede Challenge eine Regel: Handarbeit macht den ersten Druck nach Prestige zehnfach, Cave-in lässt eine Mine-Reihe über Reforge bestehen. | Belohnungen sind ×1,25 und fallen nicht auf | Man merkt sie jeden Tag | Ascension 8, rückwirkend | keine → von selbst | sechs Sonderregeln zu pflegen | mittel | 8 | 82 |
| **P8 Challenge: Verstreut** | Jede Rune gilt nur mit einer Kopie. Vielfalt schlägt Menge. | Alles belohnt Menge | Seltene Runen zählen anders | Ascension 9 | 30 min → nein | Nahe an Rune Silence | klein | 7 | 74 |
| **P9 Challenge: Schneckentempo** ✗ | Alles hundertmal langsamer. | – | – | Ascension 8 | lang → nein | Vom Auftrag ausgeschlossen, reine Wartezeit | klein | 1 | 38 |
| **P10 Tree neu verteilen** ✗ | Prestige Tree kostenlos zurücksetzen und anders kaufen. | – | Experimentieren | Ascension 8 | selten → nein | Man besitzt ohnehin alle Knoten, sinnlos | klein | 2 | 50 |

## Verbindungen zwischen Systemen

Welche Verbindungen sicher sind und welche nicht, steht am Ende dieses Abschnitts.

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **S1 Rebirth öffnet Reforge-Bausteine** | Rebirth 20, 25, 30, 35 und 41 geben je einen Baustein für die Mine. | Rebirths nach 20 wirken nur im Dungeon | Zwei Systeme ziehen an einem Strang | RB 20 | keine → Auto Rebirth | Mine darf ohne Rebirth 41 nicht stehen bleiben | klein | 8 | 84 |
| **S2 Ore Index stützt Challenges** ✗ | Jede volle Index-Reihe hebt das Zeitbudget oder die Druckzahl einer Challenge. | Voller Index hat keine Folge | Sammeln macht Aufgaben leichter | Ascension 8 | keine → von selbst | Zusammenhang erklären | klein | 6 | 72 |
| **S3 Eternity vertieft den Index** | Eternity 25, 75 und 125 geben je eine weitere Index-Reihe frei. | Zwei fertige Systeme ohne Berührung | Eternity ist nicht nur im Hauptmenü spürbar | Eternity 25 | keine → Auto Index | Muss mit M5 zusammen geplant werden | klein | 7 | 77 |
| **S4 Bestiary liefert Erzwissen** | Je volle Zone steigt die Chance auf eine Erzvariante. | Bestiary wirkt nur auf Dungeon-Werte | Dungeon hilft der Sammlung in der Mine | Rebirth 20 | keine → von selbst | Kleiner Effekt, aber sichtbar | klein | 7 | 78 |
| **S5 Fluss treibt Schmelze** | Ein Zehntel der überschüssigen Yin- und Yang-Produktion zählt nach 14 Becken als Mining Credits für die Reforge. | Yin und Yang ohne Ziel | Alles fließt irgendwohin | 14 Becken | Schalter → von selbst | Einbahnstraße lassen, sonst Kreislauf mit Mine | klein | 6 | 72 |
| **S6 Volle Packs heben Erze** | Ein volles Hauptpack gibt je ein bestimmtes Erz als Bulk-Erz. | Packs ohne Zukunft | Fünf Packs, fünf Erze, leicht zu merken | Reforge 3 | keine → von selbst | keiner von Gewicht | klein | 7 | 79 |
| **S7 Challenge schaltet Slot-Regel** ✗ | Event Horizon komplett erlaubt zwei Ringe, Handarbeit komplett eine Waffe im Nebenslot. | Challenges berühren den Dungeon nicht | Mehr Wege beim Equipment | Ascension 9 | einmal → Auto Equip rechnet mit | Zweiter Ring verschiebt den ganzen Dungeon | mittel | 6 | 69 |
| **S8 Arena-Hinweis im Runes-Menü** | Neben der ETA steht der Anteil der Arena am Tempo und wie alt der Rekord ist. | Arena-Einfluss ist nur in der Arena sichtbar | Man versteht, warum es klemmt | sofort | keine → – | keiner | klein | 9 | 84 |
| **S9 Dungeon Coins für die Schmelze** ✗ | Übrig gebliebene Coins beim Rebirth wandern in die Reforge-Kasse. | Coins verfallen bei jedem Rebirth | Rebirth fühlt sich nie verlustreich an | RB 20 | keine → von selbst | Coins wachsen bis 1e180, nur als Logarithmus rechnen | klein | 6 | 71 |
| **S10 Dao-Prüfung öffnet Baumknoten** | Drei Prestige-Knoten brauchen eine bestandene Dao-Prüfung statt PP. | Systeme laufen nebeneinander her | Belohnung, die man sofort im Hauptspiel sieht | Ascension 9 | keine → – | keine Rückrichtung einbauen | klein | 7 | 78 |
| **S11 Fusion speist Schmiede** ✗ | Je zehn Fusionsstufen ein weiteres Lager für doppelte Enchantments (E8). | Fusionsstufen über 10 geben nur Singularity | Zahl bekommt zweite Bedeutung | Eternity 10 | keine → Fuse All | Entfernte Verbindung, wirkt willkürlich | klein | 4 | 62 |
| **S12 Milestones quer durchs Spiel** | Neue Reihe „Gesamt“: jeder volle Bereich zählt einen Punkt, bei 5, 10, 15 und 20 kommt eine Bequemlichkeit. | Fertige Bereiche geben keinen Abschluss | Übersicht und Ziel in einem | Ascension 8 | keine → von selbst | Keine Pflicht für Ascension, sonst Checkliste | klein | 9 | 86 |
| **S13 Gems kaufen Geodenarten** | Gems schalten die Inhalte der Geoden frei. | 12 von 14 und 13 von 13 Runen voll, Gems laufen weiter | Dungeon-Währung in der Mine | Reforge 6 | keine → einmaliger Kauf | keiner von Gewicht | klein | 6 | 74 |
| **S14 Kreislauf Mine und Runen** ✗ | Mining Damage hebt Global Rune Luck, Global Rune Luck hebt Mining Damage. | – | Zahlen explodieren | – | keine → – | Exponentielle Rückkopplung in beide Richtungen, siehe Verbindungen | klein | 1 | 47 |
| **S15 Offline-Bericht nennt Engpass** | Der Bericht nach einer Pause sagt, welches System jetzt am meisten bringt. | Nach langer Pause steht man vor neun Menüs | Sofort wieder drin | Ascension 5 | keine → – | Vorschlag darf nicht falsch liegen | mittel | 8 | 82 |
| **S16 Eternity macht Condense dauerhaft** | Ab Eternity 50 verliert Condense keine Kopien mehr. | Condense ist nach Sekunden aufgeholt | Ein alter Reset wird überwunden | Eternity 50 | keine → Auto Condense | Erst nach R1 und R2 sinnvoll | klein | 7 | 80 |

### Sinnvolle Richtung und gefährliche Kreise

Regel für alle Verbindungen: **Die Wirkung läuft nur in eine Richtung, oder sie ist eine Freischaltung statt eines Faktors.** Pflicht ist nie ein System, das seinerseits auf das erste wartet.

```mermaid
flowchart LR
 D[Dungeon Rebirth] -->|Bausteine| M[Mine Reforge]
 M -->|Adern: Dust, PP| H[Hauptspiel]
 H -->|Eternity-Stufen| I[Ore Index]
 Y[Harmony River] -->|eine Strömung| M
 Y -->|eine Strömung| D
 B[Bestiary] -->|Erzwissen| M
 A[Arena] -->|Rune Luck, Speed, Bulk| R[Runen]
 R -->|PP, Singularity| H
 C[Challenges] -->|Regeln| H
```

| Wert | Heutiger Zustand im Code | Gefahr | Regel für neue Inhalte |
|---|---|---|---|
| Rune Effect | verstärkt alle Runen-Buffs außer All Stats und globale Werte | wirkt auf jeden Runen-Bonus einzeln, 9 bis 28 je Wert. Gerechnet am Stand bei Eternity 50 hebt ×1,1 Rune Effect Cash ×12, Prestige Points ×5, Rune Luck ×2,9 und Singularity ×2 | höchstens ×1,05 je Ascension, nie aus Runen selbst |
| Global Rune Luck, Speed, Bulk | nicht durch Rune Effect verstärkt, wirken in allen neun Packs | Funde heben Werte, die Funde heben | nur aus Quellen, die selbst nicht an Rolls hängen |
| All Stats | wirkt auf fünf Werte zugleich | jeder Faktor zählt fünffach, Cash ist aber schon am Anschlag | keine neue Quelle. Sea of Harmony mit ×3 reicht |
| Eternity | ×2 auf sieben Werte je Einheit | **Singularity:** Preis ×2,1 bei eigenem Ertrag ×2. Jeder dauerhafte Faktor f auf Singularity bringt zwischen Einheit 10 und 60 rechnerisch rund log(f)/log(1,05) Einheiten: ×1,25 sind 5, ×3 schon 23 | Singularity nur in kleinen Schritten, stattdessen Regeln |
| Mining Credits | speisen Transcendence und Mine | kein Kreis, solange Transcendence nicht auf Credits wirkt | Credits nie aus Transcendence stützen |
| Dungeon Coins | nur im Dungeon, verfallen beim Rebirth | keine | nicht in andere Systeme umrechnen (S9 verworfen) |
| Mining Damage ↔ Global Rune Luck | nur eine Richtung vorhanden | beide Richtungen wären ein Selbstläufer (S14 verworfen) | nur Damage aus Runen |

**Softlock-Prüfung.** Reforge braucht Rebirth 20, Rebirth 20 braucht keine Mine. Adern stützen Prestige Points, die Bedingungen von Ascension 9 verlangen keine bestimmte Reforge-Stufe. Strömungen im Fluss sind jederzeit umkehrbar. Kein Kreis gefunden. Das ist Prüfung am Schreibtisch, nicht am laufenden Spiel.

## Ungewöhnliche Ideen

Zweiter Durchgang nach der eigentlichen Analyse. Keine dieser Ideen ist ein weiterer Multiplikator.

| Idee | Beschreibung | Löst | Warum es Spaß macht | Frei ab | Aufmerksamkeit → Automatik | Nachteil | Aufwand | Note | Punkte |
|---|---|---|---|---|---|---|---|---|---|
| **U1 Museum der alten Zahlen** | Die erste eigene Million Cash, der erste Rebirth, der erste Fund stehen als Exponate mit echter Uhrzeit. Exponate lassen sich berühren und spielen den Moment kurz nach. | Alte Fortschritte sind vergessen | Eigene Geschichte statt Bonus | Ascension 9 | freiwillig → – | Alte Stände haben Lücken | mittel | 7 | 80 |
| **U2 Der stille Lauf** ✗ | Wahlfreier Lauf ohne sichtbare Zahlen: nur Farben, Töne und Formen zeigen, was sich lohnt. | Alles wird über Zahlen entschieden | Bekanntes Spiel neu gelesen | Ascension 10 | 15 min → nein | Nicht barrierefrei ohne Ersatzanzeige | mittel | 6 | 66 |
| **U3 Runen als Buttons** | Nach Ascension 10 lässt sich je Run eine volle Rune als Button einsetzen: Sie tauscht ihren Bonus gegen eine Wirkung beim Drücken. | Maximierte Runen | Zwei Kernsysteme verschmelzen | Ascension 10 | Auswahl je Run → Auswahl bleibt | 51 Wirkungen, erst mit zehn beginnen | groß | 8 | 81 |
| **U4 Vermächtnis schreiben** | Vor dem großen Reset wählt man drei Sätze aus, die für den nächsten Lauf gelten, etwa „Die Mine beginnt offen, aber ohne Eisen“. | Resets machen nur schneller | Der Spieler schreibt seine Regeln | großer Reset | je Reset → merkt letzte Wahl | Kombinationen testen | mittel | 9 | 84 |
| **U5 Umgekehrte Mine** | Statt abzubauen, setzt man Erze ein. Benachbarte Erze verändern sich, die beste Wand bleibt als Muster wirksam. | Milliarden Erze ohne Nutzen | Ruhiges Puzzle, kein Zeitdruck | Reforge 8 | freiwillig, 10 min → Muster bleibt aktiv | Eine Musterlösung kursiert | groß | 7 | 72 |
| **U6 Geist des letzten Laufs** | Im Dungeon läuft ein Geist der eigenen Bestzeit mit. Überholt man ihn, erbt man seine Loadouts. | Rebirths sind Wiederholungen | Wettlauf gegen sich selbst | Rebirth 21 | keine → zeigt sich auch bei Auto Rebirth | Nur Anzeige und Bequemlichkeit | mittel | 7 | 78 |
| **U7 Verlernen** | Ein maximiertes System freiwillig vergessen, um ein anderes auf neue Art zu öffnen, zum Beispiel ohne Volcanic Pack fallen Runen aus Bossen. | Volle Systeme liegen brach | Verzicht als Strategie | Ascension 10 | einmal je Durchgang → – | Darf keinen wertvollen Besitz löschen, nur ruhen lassen | groß | 7 | 72 |
| **U8 Brief an sich selbst** | Beim Reset eine Notiz hinterlassen, die im nächsten Durchgang am passenden Punkt erscheint. | Wissen geht zwischen Durchgängen verloren | Persönlich, kostet nichts | großer Reset | einmal → – | Wirkt nur, wenn man schreibt | klein | 7 | 79 |
| **U9 Zahl, die man nicht sieht** ✗ | Ein versteckter Wert reagiert auf ungewöhnliches Spiel, etwa zehn Minuten nichts drücken. Hinweise in Runennamen. | Erfahrene Spieler kennen alles | Geheimnis mit Gespräch | Ascension 9 | freiwillig → nein | Darf nie Voraussetzung sein | klein | 6 | 70 |
| **U10 Waage der Systeme** | Eine Waage zeigt, wie ausgeglichen man spielt. Nicht der höchste, sondern der ausgewogenste Stand öffnet Türen. | Alle Anforderungen belohnen Extreme | Neue Art Ziel, passt zu Yin & Yang | Ascension 10 | Entscheidungen, wohin → Auto Balance hilft | Bestraft Fortschritt, wenn falsch gebaut. Nur Verhältnis der Fortschritte in Prozent werten | mittel | 8 | 80 |
| **U11 Regeltausch** | Für einen Run tauschen zwei Systeme ihre Währung: Runen kosten Dungeon Coins, Upgrades kosten Kopien. | Währungen haben je einen einzigen Zweck | Völlig neue Engpässe mit altem Inhalt | Ascension 10 oder großer Reset | je Run eine Wahl → – | Größenordnungen verschieden, braucht Kurse | groß | 7 | 73 |
| **U12 Das Spiel spielt mit** ✗ | Ein zweiter, simulierter Spieler beginnt bei null und holt auf. Man gibt ihm alle paar Stunden einen Rat. | Automation nimmt einem alles ab | Man wird vom Spieler zum Lehrer | nach Ascension 10 | alle Stunden ein Klick → ist Automation | Rechenlast eines zweiten Spielstands | groß | 6 | 66 |

## Verworfen und warum

| Idee | Punkte | Grund |
|---|---|---|
| Q37 Alles automatisch ab Ascension 6 | 36 | Nimmt das Spiel weg. Automationen kommen einzeln und nach Leistung. |
| E10 Achtteilige Sets | 38 | Vom Auftrag ausgeschlossen, dauerhafte Inventararbeit. |
| P9 Challenge: Schneckentempo | 38 | Dieselbe Aufgabe mit mehr Wartezeit. |
| D12 Gegner mit eigenem Loot-Pool | 38 | 48 Pflichtlisten, vom Auftrag ausgeschlossen. |
| D14 Tägliche Dungeon-Mission | 40 | Login-Zwang. |
| R13 Schwarzmarkt-Rune | 43 | Login-Zwang im Stundentakt. |
| M14 Erzwette | 46 | Zufall ohne Einfluss, belohnt Neuladen. |
| H7 Neunter Button nach Eternity | 46 | Wiederholt Eternity und bringt die Zahlengrenze näher. Ascension 9 und 10 brauchen keinen neuen Button. |
| Q36 Sprachausgabe der Meldungen | 46 | Hoher Aufwand für eine Funktion, die Bildschirmleser schon bieten. |
| S14 Kreislauf Mine und Runen | 47 | Rückkopplung in beide Richtungen, wächst ohne Grenze. |
| Y9 Dao 21 bis 40 als Ränge | 48 | Genau die Schwäche von Dao, die behoben werden soll. |
| Q38 Stein für Stein erklären | 48 | Widerspricht der Entscheidung „wenig Text, keine Erklärsätze“. |
| E7 Astralstufe nach Eternal | 49 | Neue Rarity nur, weil die höchste erreicht ist. |
| R10 Dust in Kopien zurücktauschen | 50 | Hebt RNG auf und macht Condense umsonst. |
| P10 Tree neu verteilen | 50 | Nach Ascension 8 besitzt man ohnehin alle Knoten. |
| M15 Kristallgarten | 51 | Ernten nach der Uhr ist ein verstecktes Energiesystem. |
| Y8 Mondphasen | 55 | Belohnt feste Uhrzeiten, keine Entscheidung. |
| H8 Wechselwirkung nach unten | 56 | Cash steht an der Zahlengrenze, die Wirkung wäre unsichtbar. |
| E6 Stones für Ziel-Enchant | 58 | Rechnerisch dasselbe wie viele Rolls. |
| Q34 Suche in Settings und Upgrades | 59 | Listen sind dafür zu kurz, Q22 und H13 lösen das Problem direkter. |
| M12 Sprengladung | 60 | Aetherium füllt die Wand schon heute sofort nach. |
| S11 Fusion speist Schmiede | 62 | Verbindung wirkt willkürlich. |
| M10 Tiefenbohrung | 62 | Im Kern eine Wartezeit von einer Stunde. |
| R5 Glitched in Stufen | 64 | Bricht Stat Breakdown und ETA. |
| Q27 Spielstandsprofile | 64 | Nutzen klein, da es Sicherungen und Dateiexport gibt. Eingriff in den Speicher mit hohem Risiko. |
| D7 Endloser Turm ab Stage 5.000 | 66 | Ein endloser Lauf mit Bestmarke ist nach einer Stunde gleichförmig. Späterer Ausbau über Stage 5.000 siehe 04. |
| H11 Singularity-Kern | 66 | Jeder Fehler beim Wert hebt die Eternity-Kurve aus (Nachweis in 09). |
| M17 Reforge-Prägung | 66 | Fast dieselbe Entscheidung wie Adern (M4). |
| U12 Das Spiel spielt mit | 66 | Verdoppelt die Rechenlast, Handys schaffen das nicht. |
| R9 Runen-Echo | 66 | Rückkopplung von Funden auf Bulk auf Funde. |
| Q19 Wischen zwischen Reitern | 66 | Wischen kollidiert mit dem Verschieben der Bäume. |
| U2 Der stille Lauf | 66 | Schließt Spieler aus und trägt nur eine Viertelstunde. |
| E3 Level über der Fundstage | 67 | Entwertet Drops, der Kern des Dungeons. |
| M9 Alte Stollen | 68 | Mehr Rechenlast offline, Nutzen nur neben Index-Zielen. |
| Y10 Leere als dritter Zustand | 69 | Nach Y3 bleibt kein Überschuss mehr, für den man die Leere bräuchte. |
| S7 Challenge schaltet Slot-Regel | 69 | Zweiter Ring verschiebt das ganze Dungeon-Balancing. |
| U9 Zahl, die man nicht sieht | 70 | Nett, aber ohne Folgen. Eine geheime Rune gibt es schon. |
| H6 Rezept-Taste | 70 | Wird durch Auto Eternity (H2) überflüssig. |
| S9 Dungeon Coins für die Schmelze | 71 | Coins reichen bis 1e180, jeder Umrechnungskurs ist Willkür. |
| H13 Zurück in die Tiefe der Zahlen | 72 | Buttons werden schon heute sinnvoll angezeigt, der Gewinn ist klein. |
| S2 Ore Index stützt Challenges | 72 | Zusammenhang schwer zu erklären, P7 ist die bessere Belohnung. |
| Q35 Hintergrundmodus | 72 | Das Spiel zeichnet bei verdecktem Fenster schon heute nichts. |

## Acht kritische Fragen

| Frage | Betroffene Ideen | Folge |
|---|---|---|
| Nach einer Stunde langweilig? | D7 Endloser Turm, H5 Goldener Button, U2 Stiller Lauf | D7 und U2 verworfen, H5 nur als kleine Zutat |
| Unnötig komplex? | R5 Glitched in Stufen, R7 Fusion-Partner, S7 Slot-Regeln | R5 und S7 verworfen, R7 zurückgestellt |
| Nur neue Wartezeit? | M10 Tiefenbohrung, Y4 Quellen vertiefen, Y9 weitere Ränge | M10 und Y9 verworfen, Y4 nur als Zusatz unter Y3 |
| Macht Altes wertlos? | E3 Level über der Fundstage, R10 Dust-Tausch | beide verworfen |
| Gefährliche Multiplikatoren? | S14, H8, H11, E8 | drei verworfen, E8 nur ohne Singularity und Bulk |
| Nur mit Dauerspiel? | U5 Umgekehrte Mine, M11 Resonanzfelder | beide freiwillig, der Drill darf nichts verpassen |
| Softlock möglich? | P6 Doppelte Challenges, D13 Dungeon-Vertrag | Abbrechen immer erlaubt, nie Pflicht für eine Ascension |
| Kaum Wiederspielwert? | H12 Letzter Druck, U1 Museum | bleiben, weil Aufwand klein und Moment stark |

## Überarbeitung der besten Ideen

- **H1 Eternity Milestones** waren zuerst Faktoren. Der Nachweis in [09](09-SIMULATIONEN.md) zeigt, dass Faktoren auf Singularity die Kurve aushebeln. Jetzt sind alle sieben Stufen Regeln oder Automationen.
- **M1 Reforge** verlangte zuerst eine neue Tiefe. Mit dem Damage ab Ascension 8 dauert das keine zehn Minuten oder nie. Jetzt zahlt man Credits, Tiefe ist nur Ort.
- **M2 Schichten** hatten zuerst exponentielle Härte. Gemessen ergibt das entweder keinen Widerstand oder eine Mauer. Jetzt hat jede Schicht eine feste Härte als Tor.
- **P1 Spätzweig** hatte zuerst vier Äste zur Auswahl. Wer falsch wählt, hinkt hinterher. Jetzt bekommt man alles, nur die Reihenfolge ist frei.
- **D3 Auto Arena** lief zuerst alle fünf Minuten. Der Kampf pausiert den Dungeon 30 Sekunden, das wären 10 % Verlust. Jetzt nach neuem Equipment, sonst höchstens alle 30 Minuten.
- **R2 Auto Condense** galt zuerst ab Ascension 7. Dort kostet Condense Funde von Stunden. Jetzt erst nach R1 oder ab Ascension 9.
- **Y3 Strömung** gab zuerst Faktoren auf alles. Jetzt eine Richtung, damit eine Entscheidung bleibt.
- **R4 Pack-Meisterschaft** gab zuerst ×2 je Pack. Jetzt je Pack eine eigene Regel.

## Anhang: Einzelwertung

Gewichte: Spaß 20, Nutzen 15, Erweitert Bestehendes 15, Abwechslung 10, Aktiv und passiv 10, Balancierbarkeit 10, Verständlichkeit 5, wenig Wiederholung 5, Technik 5, Leistung und Handy 5.

<details><summary>Alle Einzelwerte</summary>

| Idee | Spaß | Nutzen | Erweitert | Abwechsl. | Aktiv/Passiv | Balance | Verständl. | Wenig Rep. | Technik | Leistung | Punkte |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M1 Reforge: Erz einschmelzen | 9 | 9 | 10 | 8 | 9 | 8 | 8 | 8 | 8 | 9 | 88.0 |
| M2 Gesteinsschichten | 8 | 8 | 9 | 8 | 9 | 6 | 9 | 8 | 8 | 9 | 81.5 |
| M3 Ore Bulk | 8 | 8 | 10 | 5 | 9 | 8 | 9 | 8 | 9 | 9 | 82.5 |
| M4 Adern | 8 | 8 | 9 | 8 | 8 | 6 | 8 | 8 | 7 | 8 | 79.0 |
| M5 Ore Index, Stufen 8 bis 10 | 6 | 7 | 10 | 4 | 9 | 8 | 9 | 7 | 9 | 9 | 75.5 |
| M6 Erzvarianten | 8 | 7 | 9 | 7 | 9 | 8 | 8 | 8 | 7 | 8 | 79.5 |
| M7 Mining Credits als Gießereipreis | 6 | 8 | 10 | 3 | 9 | 7 | 9 | 8 | 9 | 9 | 75.5 |
| M8 Geoden mit Inhalt | 7 | 7 | 9 | 7 | 9 | 6 | 8 | 8 | 7 | 8 | 75.5 |
| M9 Alte Stollen | 6 | 6 | 8 | 6 | 9 | 6 | 7 | 8 | 6 | 6 | 67.5 |
| M10 Tiefenbohrung | 6 | 5 | 7 | 6 | 6 | 6 | 8 | 4 | 7 | 9 | 62.0 |
| M11 Resonanzfelder | 8 | 6 | 9 | 9 | 8 | 5 | 8 | 8 | 3 | 6 | 73.0 |
| M12 Sprengladung | 5 | 3 | 7 | 3 | 9 | 7 | 9 | 7 | 8 | 8 | 60.0 |
| M13 Schacht-Karte | 6 | 6 | 9 | 5 | 9 | 10 | 9 | 9 | 8 | 7 | 75.0 |
| M14 Erzwette | 4 | 2 | 5 | 5 | 4 | 5 | 7 | 3 | 7 | 9 | 45.5 |
| M15 Kristallgarten | 5 | 4 | 5 | 6 | 3 | 6 | 7 | 3 | 7 | 8 | 51.0 |
| M16 Gegenläufiger Stollen | 7 | 6 | 8 | 8 | 8 | 7 | 7 | 7 | 6 | 9 | 72.5 |
| M17 Reforge-Prägung | 6 | 6 | 8 | 6 | 7 | 6 | 6 | 6 | 7 | 9 | 66.0 |
| M18 Eternium-Spur | 7 | 7 | 9 | 5 | 10 | 9 | 9 | 10 | 9 | 9 | 80.5 |
| R1 Rune Memory für seltene Runen | 7 | 9 | 10 | 4 | 10 | 9 | 9 | 9 | 9 | 10 | 84.0 |
| R2 Auto Condense | 6 | 9 | 10 | 4 | 10 | 8 | 8 | 10 | 9 | 9 | 80.5 |
| R3 Zweite Cap-Stufe „Ascended“ | 8 | 9 | 10 | 6 | 9 | 6 | 7 | 8 | 7 | 8 | 80.5 |
| R4 Pack-Meisterschaft | 8 | 8 | 10 | 8 | 9 | 8 | 8 | 9 | 7 | 9 | 84.5 |
| R5 Glitched in Stufen | 7 | 5 | 8 | 8 | 8 | 4 | 3 | 7 | 4 | 8 | 64.5 |
| R6 Dust Upgrades, zweite Reihe | 6 | 8 | 10 | 4 | 9 | 7 | 9 | 8 | 9 | 9 | 76.5 |
| R7 Fusion-Partner | 8 | 7 | 9 | 8 | 7 | 5 | 7 | 8 | 6 | 9 | 75.0 |
| R8 Neue Runen in alten Packs, Ascension 9 | 9 | 7 | 9 | 7 | 8 | 6 | 9 | 6 | 8 | 9 | 79.0 |
| R9 Runen-Echo | 7 | 5 | 8 | 6 | 7 | 5 | 7 | 8 | 7 | 8 | 66.5 |
| R10 Dust in Kopien zurücktauschen | 3 | 4 | 6 | 2 | 8 | 2 | 8 | 8 | 8 | 9 | 49.5 |
| R11 Überzählige Relic Runes einschmelzen | 6 | 8 | 10 | 4 | 9 | 7 | 9 | 9 | 9 | 9 | 77.0 |
| R12 Runen-Sammelalbum | 7 | 6 | 8 | 6 | 9 | 10 | 10 | 9 | 8 | 8 | 77.5 |
| R13 Schwarzmarkt-Rune | 4 | 3 | 5 | 6 | 1 | 4 | 7 | 2 | 7 | 8 | 43.0 |
| R14 Condense-Vorschau mit Rückkehrzeit | 6 | 8 | 10 | 4 | 9 | 10 | 10 | 9 | 9 | 10 | 81.0 |
| D1 Rebirth 20 öffnet die Reforge | 8 | 9 | 10 | 8 | 9 | 8 | 8 | 8 | 8 | 9 | 86.0 |
| D2 Boss-Mechaniken ab Stage 2.500 | 8 | 7 | 9 | 9 | 7 | 5 | 6 | 7 | 4 | 8 | 73.5 |
| D3 Auto Arena | 7 | 10 | 10 | 4 | 10 | 9 | 9 | 10 | 9 | 9 | 85.5 |
| D4 Bestiary: Fährte | 7 | 10 | 10 | 6 | 10 | 9 | 9 | 8 | 10 | 10 | 87.5 |
| D5 Bestiary: Zonen vollständig | 7 | 7 | 10 | 7 | 10 | 9 | 9 | 10 | 9 | 9 | 84.0 |
| D6 Rebirth 21 bis 41 mit Meilensteinen | 8 | 8 | 10 | 7 | 9 | 8 | 9 | 8 | 8 | 9 | 84.0 |
| D7 Endloser Turm ab Stage 5.000 | 6 | 6 | 8 | 5 | 9 | 5 | 8 | 6 | 5 | 8 | 65.5 |
| D8 Chest-Fusion | 6 | 6 | 9 | 4 | 10 | 8 | 10 | 8 | 9 | 9 | 74.5 |
| D9 Zweite Reihe permanenter Chest-Funde | 7 | 7 | 10 | 6 | 9 | 7 | 8 | 8 | 7 | 9 | 77.5 |
| D10 Arena-Herausforderer | 7 | 7 | 9 | 7 | 7 | 7 | 7 | 7 | 7 | 8 | 73.5 |
| D11 Begleiter aus dem Bestiary | 8 | 6 | 9 | 7 | 9 | 8 | 9 | 8 | 6 | 7 | 77.5 |
| D12 Gegner mit eigenem Loot-Pool | 4 | 3 | 6 | 5 | 2 | 3 | 3 | 2 | 3 | 6 | 38.5 |
| D13 Dungeon-Vertrag | 8 | 7 | 9 | 9 | 8 | 7 | 8 | 7 | 7 | 9 | 79.5 |
| D14 Tägliche Dungeon-Mission | 3 | 3 | 4 | 4 | 1 | 6 | 8 | 1 | 7 | 8 | 39.5 |
| E1 Enchant-Verschmelzung | 8 | 8 | 10 | 5 | 9 | 7 | 9 | 8 | 9 | 9 | 81.5 |
| E2 Item Quality schleifen | 7 | 8 | 10 | 5 | 10 | 6 | 8 | 9 | 7 | 9 | 78.5 |
| E3 Level über der Fundstage | 5 | 6 | 9 | 3 | 9 | 6 | 9 | 7 | 8 | 9 | 67.0 |
| E4 Loadout-Rollen | 7 | 8 | 10 | 6 | 10 | 8 | 8 | 9 | 7 | 9 | 81.5 |
| E5 Eingravierter Name | 8 | 6 | 8 | 7 | 9 | 6 | 8 | 8 | 7 | 9 | 75.0 |
| E6 Stones für Ziel-Enchant | 3 | 4 | 8 | 2 | 9 | 8 | 6 | 6 | 9 | 9 | 58.0 |
| E7 Astralstufe nach Eternal | 4 | 3 | 6 | 1 | 8 | 4 | 8 | 3 | 9 | 9 | 49.0 |
| E8 Doppelte als Fundament | 7 | 8 | 10 | 5 | 9 | 6 | 8 | 8 | 9 | 9 | 78.0 |
| E9 Schmiede-Auftrag | 7 | 7 | 9 | 6 | 9 | 7 | 9 | 8 | 8 | 9 | 77.0 |
| E10 Achtteilige Sets | 4 | 3 | 5 | 5 | 2 | 3 | 3 | 1 | 4 | 7 | 37.5 |
| Y1 Dao-Pfade statt weiterer Ränge | 9 | 8 | 9 | 9 | 8 | 7 | 7 | 8 | 5 | 9 | 82.0 |
| Y2 Verbundene Zweige | 7 | 7 | 10 | 6 | 9 | 8 | 8 | 9 | 9 | 8 | 79.5 |
| Y3 Strömung wählen | 8 | 9 | 10 | 8 | 9 | 7 | 9 | 9 | 8 | 9 | 86.0 |
| Y4 Quellen vertiefen | 5 | 7 | 10 | 3 | 10 | 7 | 9 | 6 | 9 | 9 | 72.0 |
| Y5 Gemeinsame Opfergabe | 6 | 7 | 9 | 6 | 9 | 8 | 7 | 9 | 8 | 9 | 75.5 |
| Y6 Runen-Paare | 7 | 7 | 10 | 6 | 10 | 8 | 9 | 9 | 9 | 9 | 81.5 |
| Y7 Auto Balance | 5 | 7 | 10 | 4 | 10 | 9 | 9 | 10 | 8 | 9 | 76.5 |
| Y8 Mondphasen | 5 | 4 | 7 | 6 | 4 | 6 | 6 | 4 | 7 | 8 | 55.0 |
| Y9 Dao 21 bis 40 als Ränge | 2 | 4 | 7 | 1 | 7 | 6 | 8 | 1 | 8 | 9 | 47.5 |
| Y10 Leere als dritter Zustand | 6 | 6 | 8 | 6 | 8 | 7 | 6 | 7 | 8 | 9 | 69.0 |
| Y11 Fluss speist Automationen | 6 | 7 | 10 | 5 | 10 | 7 | 8 | 9 | 7 | 8 | 75.5 |
| H1 Eternity Milestones | 9 | 10 | 10 | 7 | 9 | 9 | 10 | 9 | 9 | 10 | 92.0 |
| H2 Auto Eternity | 7 | 9 | 10 | 3 | 10 | 9 | 9 | 10 | 8 | 9 | 82.5 |
| H3 Ewige Werte | 7 | 8 | 10 | 5 | 9 | 8 | 7 | 10 | 9 | 10 | 81.0 |
| H4 Button-Meisterschaft | 8 | 8 | 10 | 7 | 9 | 8 | 9 | 9 | 9 | 10 | 85.5 |
| H5 Goldener Button | 8 | 5 | 9 | 7 | 9 | 8 | 9 | 8 | 9 | 9 | 78.5 |
| H6 Rezept-Taste | 6 | 5 | 9 | 5 | 8 | 9 | 7 | 8 | 7 | 8 | 70.0 |
| H7 Neunter Button nach Eternity | 4 | 4 | 6 | 2 | 6 | 3 | 8 | 3 | 4 | 8 | 45.5 |
| H8 Wechselwirkung nach unten | 4 | 4 | 9 | 2 | 9 | 3 | 5 | 8 | 6 | 9 | 55.5 |
| H9 Eternity-Zuteilung | 7 | 7 | 9 | 7 | 8 | 6 | 8 | 8 | 8 | 9 | 75.5 |
| H10 Transcendence-Schwellen 1e30 bis 1e100 | 6 | 7 | 10 | 4 | 9 | 8 | 9 | 9 | 10 | 10 | 77.5 |
| H11 Singularity-Kern | 5 | 7 | 9 | 4 | 9 | 3 | 6 | 8 | 8 | 9 | 65.5 |
| H12 Letzter Druck | 8 | 5 | 8 | 7 | 9 | 10 | 10 | 9 | 8 | 8 | 79.0 |
| H13 Zurück in die Tiefe der Zahlen | 5 | 6 | 9 | 3 | 9 | 10 | 9 | 8 | 8 | 9 | 71.5 |
| P1 Spätzweig im Prestige Tree | 9 | 10 | 10 | 7 | 9 | 7 | 9 | 9 | 8 | 9 | 88.5 |
| P2 PP-Überlauf | 5 | 7 | 10 | 3 | 10 | 7 | 9 | 8 | 9 | 10 | 73.5 |
| P3 Challenge: Stille Post | 8 | 7 | 9 | 9 | 6 | 6 | 7 | 8 | 7 | 9 | 76.5 |
| P4 Challenge: Rückwärts | 9 | 7 | 9 | 10 | 6 | 7 | 7 | 8 | 6 | 9 | 80.0 |
| P5 Challenge: Zwanzig Drücke | 9 | 6 | 9 | 10 | 6 | 8 | 10 | 8 | 9 | 10 | 83.0 |
| P6 Doppelte Challenges | 7 | 7 | 10 | 7 | 5 | 6 | 8 | 6 | 8 | 9 | 73.0 |
| P7 Challenge-Belohnungen als Regeln | 7 | 8 | 10 | 7 | 9 | 8 | 8 | 9 | 7 | 9 | 81.5 |
| P8 Challenge: Verstreut | 7 | 6 | 9 | 8 | 6 | 7 | 8 | 7 | 9 | 10 | 74.5 |
| P9 Challenge: Schneckentempo | 1 | 2 | 6 | 1 | 3 | 6 | 9 | 1 | 9 | 9 | 38.0 |
| P10 Tree neu verteilen | 2 | 2 | 7 | 2 | 7 | 8 | 8 | 5 | 9 | 9 | 50.0 |
| S1 Rebirth öffnet Reforge-Bausteine | 7 | 9 | 10 | 7 | 9 | 8 | 8 | 8 | 9 | 10 | 84.0 |
| S2 Ore Index stützt Challenges | 6 | 6 | 9 | 6 | 8 | 7 | 6 | 8 | 8 | 10 | 71.5 |
| S3 Eternity vertieft den Index | 6 | 7 | 10 | 5 | 9 | 8 | 8 | 8 | 9 | 10 | 77.0 |
| S4 Bestiary liefert Erzwissen | 6 | 7 | 10 | 6 | 9 | 8 | 8 | 9 | 9 | 10 | 78.5 |
| S5 Fluss treibt Schmelze | 6 | 7 | 9 | 5 | 10 | 5 | 6 | 9 | 8 | 9 | 72.0 |
| S6 Volle Packs heben Erze | 6 | 7 | 10 | 5 | 10 | 8 | 9 | 9 | 9 | 10 | 79.0 |
| S7 Challenge schaltet Slot-Regel | 7 | 6 | 9 | 7 | 8 | 3 | 7 | 8 | 5 | 9 | 69.0 |
| S8 Arena-Hinweis im Runes-Menü | 6 | 9 | 10 | 4 | 10 | 10 | 10 | 9 | 10 | 10 | 84.0 |
| S9 Dungeon Coins für die Schmelze | 6 | 6 | 9 | 5 | 10 | 5 | 7 | 9 | 7 | 10 | 71.0 |
| S10 Dao-Prüfung öffnet Baumknoten | 7 | 7 | 9 | 7 | 8 | 8 | 8 | 8 | 9 | 10 | 78.5 |
| S11 Fusion speist Schmiede | 4 | 5 | 8 | 4 | 9 | 6 | 4 | 8 | 8 | 10 | 61.5 |
| S12 Milestones quer durchs Spiel | 7 | 9 | 10 | 6 | 10 | 9 | 9 | 9 | 9 | 10 | 86.0 |
| S13 Gems kaufen Geodenarten | 6 | 6 | 9 | 5 | 9 | 8 | 7 | 9 | 9 | 10 | 74.0 |
| S14 Kreislauf Mine und Runen | 3 | 2 | 8 | 2 | 8 | 0 | 6 | 8 | 8 | 10 | 47.0 |
| S15 Offline-Bericht nennt Engpass | 6 | 9 | 10 | 5 | 10 | 9 | 9 | 10 | 6 | 9 | 81.5 |
| S16 Eternity macht Condense dauerhaft | 6 | 7 | 10 | 4 | 10 | 9 | 9 | 10 | 9 | 10 | 79.5 |
| Q1 Engpass-Anzeige | 7 | 10 | 10 | 4 | 10 | 10 | 10 | 10 | 8 | 9 | 86.5 |
| Q2 Nächstes Ziel nach Ascension 8 | 6 | 9 | 10 | 4 | 10 | 10 | 10 | 10 | 9 | 10 | 84.0 |
| Q3 Vergessen-Hinweis | 7 | 10 | 10 | 5 | 10 | 9 | 9 | 10 | 8 | 9 | 86.0 |
| Q4 Condense-Vorschau | 6 | 8 | 10 | 4 | 9 | 10 | 10 | 9 | 9 | 10 | 81.0 |
| Q5 Auto Arena einstellen | 6 | 9 | 10 | 4 | 10 | 9 | 9 | 10 | 8 | 9 | 81.5 |
| Q6 Auto Fuse All | 6 | 9 | 10 | 3 | 10 | 8 | 10 | 10 | 10 | 10 | 81.5 |
| Q7 Reserven je Währung | 5 | 8 | 10 | 3 | 10 | 9 | 8 | 9 | 8 | 10 | 76.5 |
| Q8 Auto Pack | 5 | 8 | 10 | 4 | 10 | 8 | 9 | 10 | 8 | 10 | 77.5 |
| Q9 Prioritäten für Auto Upgrade | 5 | 7 | 10 | 4 | 9 | 8 | 8 | 9 | 8 | 10 | 74.0 |
| Q10 Auto Enchant auf alle Slots | 6 | 9 | 10 | 3 | 10 | 9 | 10 | 10 | 9 | 10 | 82.0 |
| Q11 Stones-ETA | 6 | 7 | 10 | 4 | 10 | 10 | 9 | 9 | 10 | 10 | 80.5 |
| Q12 ETA für Eternity, Becken und Rebirth | 6 | 8 | 10 | 4 | 10 | 8 | 10 | 9 | 8 | 9 | 79.0 |
| Q13 Was wäre wenn | 7 | 8 | 10 | 5 | 9 | 9 | 8 | 8 | 6 | 8 | 79.0 |
| Q14 Fehlende Multiplikatoren | 7 | 9 | 10 | 4 | 10 | 9 | 9 | 9 | 7 | 9 | 82.5 |
| Q15 Verlauf je Wert | 6 | 7 | 8 | 6 | 10 | 10 | 9 | 9 | 6 | 6 | 75.5 |
| Q16 Reset-Vorschau überall gleich | 5 | 9 | 10 | 4 | 9 | 10 | 10 | 9 | 8 | 10 | 80.0 |
| Q17 Leiste mit Favoriten | 7 | 8 | 9 | 5 | 9 | 10 | 9 | 10 | 7 | 8 | 80.5 |
| Q18 Untere Leiste auf dem Handy | 6 | 8 | 8 | 4 | 9 | 10 | 9 | 9 | 6 | 8 | 75.0 |
| Q19 Wischen zwischen Reitern | 5 | 6 | 8 | 4 | 8 | 9 | 8 | 8 | 6 | 7 | 66.5 |
| Q20 Taste für Eternity und Fuse All | 6 | 7 | 10 | 3 | 8 | 10 | 9 | 9 | 10 | 10 | 77.5 |
| Q21 Halten kauft überall | 6 | 8 | 10 | 3 | 9 | 10 | 10 | 9 | 8 | 9 | 79.0 |
| Q22 Lager-Filter | 4 | 7 | 10 | 3 | 9 | 10 | 9 | 9 | 9 | 10 | 74.0 |
| Q23 Alles einlösen | 5 | 7 | 9 | 3 | 9 | 8 | 10 | 10 | 10 | 10 | 74.0 |
| Q24 Gesamtübersicht | 7 | 9 | 9 | 5 | 10 | 10 | 9 | 9 | 7 | 9 | 83.0 |
| Q25 Seltene Funde als Liste | 7 | 7 | 10 | 5 | 10 | 10 | 10 | 9 | 8 | 9 | 82.5 |
| Q26 Bericht nach langer Pause kürzen | 6 | 8 | 10 | 4 | 10 | 10 | 10 | 9 | 9 | 9 | 81.5 |
| Q27 Spielstandsprofile | 5 | 6 | 6 | 4 | 9 | 9 | 8 | 8 | 4 | 9 | 64.5 |
| Q28 Zeitstrahl des Durchgangs | 7 | 6 | 8 | 6 | 10 | 10 | 9 | 9 | 8 | 8 | 78.0 |
| Q29 Zahl antippen, volle Form | 5 | 6 | 8 | 4 | 9 | 10 | 9 | 9 | 9 | 9 | 72.0 |
| Q30 Größenvergleich | 5 | 7 | 9 | 4 | 10 | 10 | 8 | 9 | 9 | 10 | 76.0 |
| Q31 Auto Reforge und Starttiefe | 6 | 8 | 9 | 3 | 10 | 8 | 9 | 10 | 8 | 9 | 76.5 |
| Q32 Sperre für teure Klicks | 4 | 7 | 9 | 3 | 9 | 10 | 9 | 8 | 9 | 10 | 72.0 |
| Q33 Meldungen nach Gewicht | 5 | 7 | 10 | 3 | 10 | 10 | 8 | 9 | 8 | 10 | 76.0 |
| Q34 Suche in Settings und Upgrades | 3 | 5 | 6 | 3 | 8 | 10 | 8 | 7 | 7 | 9 | 59.0 |
| Q35 Hintergrundmodus | 4 | 7 | 8 | 3 | 10 | 10 | 9 | 9 | 8 | 10 | 71.5 |
| Q36 Sprachausgabe der Meldungen | 3 | 2 | 3 | 4 | 8 | 9 | 7 | 5 | 4 | 6 | 45.5 |
| Q37 Alles automatisch ab Ascension 6 | 1 | 3 | 6 | 1 | 4 | 2 | 8 | 9 | 3 | 7 | 36.0 |
| Q38 Stein für Stein erklären | 2 | 4 | 5 | 2 | 8 | 10 | 5 | 3 | 6 | 8 | 48.5 |
| U1 Museum der alten Zahlen | 8 | 6 | 7 | 9 | 9 | 10 | 9 | 9 | 7 | 7 | 79.5 |
| U2 Der stille Lauf | 7 | 4 | 7 | 10 | 5 | 8 | 5 | 7 | 6 | 8 | 66.5 |
| U3 Runen als Buttons | 9 | 8 | 9 | 10 | 8 | 5 | 7 | 8 | 5 | 9 | 81.0 |
| U4 Vermächtnis schreiben | 9 | 9 | 8 | 10 | 9 | 6 | 8 | 9 | 6 | 9 | 84.5 |
| U5 Umgekehrte Mine | 8 | 7 | 8 | 10 | 7 | 5 | 6 | 7 | 4 | 7 | 72.5 |
| U6 Geist des letzten Laufs | 8 | 5 | 9 | 8 | 9 | 9 | 8 | 8 | 7 | 7 | 78.0 |
| U7 Verlernen | 8 | 7 | 8 | 10 | 7 | 4 | 6 | 7 | 4 | 9 | 72.5 |
| U8 Brief an sich selbst | 7 | 5 | 7 | 9 | 9 | 10 | 10 | 9 | 9 | 10 | 79.0 |
| U9 Zahl, die man nicht sieht | 8 | 3 | 6 | 10 | 6 | 9 | 4 | 8 | 8 | 10 | 69.5 |
| U10 Waage der Systeme | 8 | 8 | 9 | 9 | 9 | 5 | 7 | 9 | 7 | 9 | 80.5 |
| U11 Regeltausch | 9 | 7 | 8 | 10 | 7 | 3 | 6 | 7 | 3 | 9 | 73.0 |
| U12 Das Spiel spielt mit | 8 | 6 | 5 | 10 | 9 | 5 | 6 | 8 | 2 | 3 | 66.0 |

</details>
