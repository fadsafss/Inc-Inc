# Runen-Umbau und Balancing

Stand 28.12.2026, Zweig `rune-rework-balancing`. Enthält Spoiler. Die Tabellen sind aus dem Code und den Messläufen erzeugt. `index.html` (live) ist unverändert.

## Kurz
- Fast jede Rune ab der zweiten eines Packs hat mehrere Boni, seltene mehr als häufige. Jeder Bonus hat einen eigenen Cap. Kein Hauptbonus ist schwächer als vorher (geprüft je Rune: gleicher Wert, mindestens so viel je Kopie, gleicher Cap).
- Ausgeglichen wird nur über Preise, Ziele und die Chancen der späten Runen in Celestial und Void. Keine Boni gekürzt, keine Wartezeiten, kein versteckter Teiler.
- Öffnen kostet in den fünf normalen Packs jetzt Währung. Dungeon, Relic, Yin und Yang kosten wie vorher.

## Regeln
- **Boni:** Faktor = 1 + (voller Bonus − 1) × Kopien / Cap, danach wie bisher Rune Power, Rune Effect und Fusion auf den Teil über ×1. Capacity hebt jeden Cap einzeln.
- **Voll** ist eine Rune erst, wenn alle Boni voll sind. Erst Kopien darüber geben Rune Dust. Der höchste Einzel-Cap ist der alte Cap.
- **All Stats** haben nur Primordial und Eternity, wie vorher, ohne Rune Power, Effect, Capacity und Fusion.
- **Kosten:** Jedes aktive Pack zahlt je Roll aus der eigenen Währung. Reicht sie nicht für alle Rolls, rollt es so viele wie möglich. Bei 0 wartet nur dieses Pack und läuft von selbst weiter. Runen aus Geodes und Erzen sind gratis. Das Dungeon-Pack hält ohne Gems an wie bisher, Relic wartet.
- **Transcendence** zählt für ihre Boni die insgesamt verdiente Menge (`transTot`), Öffnen kostet also keinen Bonus.
- **Rückkopplung:** Rune Luck, Speed, Bulk, Dust und Rune Effect sind als Nebenbonus klein (meist höchstens ×1,5, Rune Dust bei den Yin Runes bis ×5), Rune Effect steht nur auf Abyssal und Origin.
- **Alte Stände (SV 5):** Kopien, Fusionen, Tree und Challenges bleiben. Wer das alte Ziel der nächsten Ascension oder des nächsten Dao schon erreicht hatte, behält das. Condense-Punkte bleiben, der nächste geht direkt weiter.

## Runen und Boni
Jede Zeile: Bonus bei vollem Cap (Kopien bis voll). Der erste ist der Hauptbonus. Jeder wächst linear und hat seinen eigenen Cap.

### Forest Rune (5 Cash je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Moss Rune | 3 | Cash ×3 (200), Multiplier ×1,5 (200) |
| Root Rune | 10 | Multiplier ×3 (200), Cash ×2 (100) |
| Leaf Rune | 50 | Cash ×10 (80), Multiplier ×2 (40) |
| Bloom Rune | 300 | Multiplier ×10 (80), Cash ×3 (40), Rebirth ×1,5 (80) |
| Vine Rune | 2500 | Rebirth ×10 (40), Cash ×5 (10), Multiplier ×3 (20) |
| Elder Rune | 100.000 | Rune Speed ×2 (20), Cash ×10 (5), Multiplier ×5 (10), Rebirth ×3 (20) |
| Spirit Rune | 5e7 | Rune Luck ×5 (20), Cash ×25 (2), Multiplier ×10 (5), Rebirth ×5 (10), Super Rebirth ×3 (10) |
| Primordial Rune | 1e12 | All Stats ×2 (10), Cash ×50 (1), Multiplier ×25 (2), Rebirth ×10 (4), Super Rebirth ×5 (10), Prestige Points ×2 (5) |

### Abyss Rune (1 Rebirth je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Bubble | 10 | Cash ×10 (450), Rebirth ×2 (450) |
| Coral | 120 | Rebirth ×5 (200), Cash ×3 (100) |
| Pearl | 2000 | Multiplier ×10 (90), Rebirth ×3 (45), Prestige Points ×1,2 (90) |
| Shark | 80.000 | Prestige Points ×3 (40), Rebirth ×5 (20), Cash ×10 (10) |
| Anglerfish | 5e6 | Super Rebirth ×5 (20), Rebirth ×5 (10), Multiplier ×5 (5), Rune Luck ×1,2 (20) |
| Kraken | 5e9 | Rune Bulk ×3 (20), Super Rebirth ×5 (10), Rebirth ×10 (5), Prestige Points ×2 (10), Cash ×50 (2) |
| Leviathan | 1e12 | Rune Luck ×5 (8), Super Rebirth ×5 (4), Rebirth ×20 (2), Multiplier ×25 (1), Prestige Points ×2 (8) |
| Atlantis | 1e14 | Prestige Points ×5 (4), Super Rebirth ×10 (2), Rebirth ×25 (1), Cash ×100 (1), Multiplier ×10 (2), Rune Luck ×1,25 (4) |

### Volcanic Rune (1 Super Rebirth je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Ember | 50 | Cash ×3 (200), Mining Damage ×2 (200) |
| Ash | 3000 | Multiplier ×3 (100), Mining Damage ×2 (50), Mining Credits ×1,25 (100) |
| Basalt | 500.000 | Mining Credits ×2 (50), Mining Damage ×3 (25), Super Rebirth ×3 (50) |
| Magma | 1e8 | Super Rebirth ×3 (40), Multiplier ×5 (10), Mining Damage ×3 (10), Evolution ×2 (20) |
| Salamander | 3e10 | Evolution ×2 (20), Cash ×25 (4), Super Rebirth ×5 (5), Mining Credits ×1,5 (10), Rune Speed ×1,1 (20) |
| Geyser | 1e13 | Rune Speed ×1,5 (10), Super Rebirth ×5 (2), Evolution ×3 (5), Mining Damage ×5 (5), Mining Credits ×1,5 (10) |
| Phoenix | 1e15 | Prestige Points ×3 (8), Cash ×100 (1), Super Rebirth ×10 (2), Evolution ×5 (4), Mining Damage ×3 (4), Mining Credits ×1,5 (8) |
| Caldera | 1e18 | Rune Luck ×3 (4), Super Rebirth ×20 (1), Evolution ×5 (2), Mining Damage ×5 (2), Mining Credits ×2 (4), Auto Drill ×2 (4), Rune Speed ×1,2 (4) |

### Celestial Rune (0,1 Evolution je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Stardust | 10.000 | Cash ×5 (200), Transcendence ×1,25 (200) |
| Comet | 3e6 | Rebirth ×3 (100), Cash ×10 (25), Transcendence ×1,5 (100) |
| Nebula | 1e9 | Rune Dust ×2 (50), Multiplier ×10 (10), Super Rebirth ×5 (25), Transcendence ×2 (50) |
| Eclipse | 1e13 (vorher 1e12) | Transcendence ×2 (20), Cash ×50 (5), Evolution ×3 (10), Prestige Points ×2 (20), Rune Luck ×1,1 (20) |
| Pulsar | 1e16 (vorher 3e14) | Rune Speed ×1,5 (10), Rebirth ×25 (2), Prestige Points ×2 (5), Transcendence ×2 (10), Rune Dust ×1,25 (10) |
| Quasar | 1e19 (vorher 1e17) | Rune Bulk ×2 (10), Super Rebirth ×20 (2), Evolution ×5 (3), Transcendence ×3 (10), Rune Luck ×1,2 (5), Dust seltener Runen ×1,25 (10) |
| Zodiac | 1e21 (vorher 1e19) | Prestige Points ×3 (8), Cash ×500 (1), Evolution ×5 (2), Transcendence ×3 (4), Rune Dust ×1,5 (8), Rune Luck ×1,2 (8) |
| Supernova | 1e23 (vorher 1e21) | Rune Luck ×3 (4), Rebirth ×100 (1), Super Rebirth ×50 (1), Prestige Points ×5 (4), Transcendence ×5 (4), Rune Bulk ×1,2 (2), Rune Speed ×1,2 (4) |

### Void Rune (100 Transcendence je Roll)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Shade | 1e10 (vorher 1e9) | Cash ×5 (200), Singularity ×1,1 (200) |
| Rift | 1e13 (vorher 1e12) | Multiplier ×3 (100), Cash ×20 (50), Singularity ×1,25 (100) |
| Echo | 1e16 (vorher 1e14) | Mining Credits ×3 (50), Mining Damage ×5 (25), Evolution ×3 (25), Rune Dust ×1,25 (50) |
| Eventide | 1e18 (vorher 1e16) | Rune Dust ×2 (20), Multiplier ×25 (5), Super Rebirth ×10 (5), Singularity ×1,5 (20), Dust seltener Runen ×1,25 (20) |
| Null | 1e21 (vorher 1e18) | Evolution ×2 (10), Rebirth ×50 (2), Transcendence ×2 (10), Singularity ×1,5 (10), Rune Dust ×1,25 (5) |
| Oblivion | 1e23 (vorher 1e20) | Rune Bulk ×2 (10), Cash ×500 (1), Evolution ×5 (2), Singularity ×1,5 (5), Dust seltener Runen ×1,5 (10), Rune Speed ×1,2 (10) |
| Entropy | 1e25 (vorher 1e22) | Singularity ×2 (4), Multiplier ×100 (1), Evolution ×10 (1), Transcendence ×5 (2), Prestige Points ×3 (4), Rune Dust ×1,5 (4), Rune Luck ×1,25 (4) |
| Eternity | 1e28 (vorher 1e24) | All Stats ×2 (4), Cash ×1000 (1), Multiplier ×250 (1), Super Rebirth ×50 (1), Evolution ×20 (2), Prestige Points ×5 (4), Singularity ×2 (4) |

**Glitched** (geheim, 1 / 400.000, Luck wirkt nicht, kostet nichts extra): Rune Luck ×2 (4), Cash ×20 (1), Multiplier ×5 (2), Mining Credits ×1,5 (4), Rune Speed ×1,1 (2), Rune Bulk ×1,1 (4)

### Dungeon Rune (1 Gem je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Soldier | 1 | Damage ×2 (100) |
| Guardian | 4 | Health ×2 (100), Defense ×1,25 (50) |
| Steel | 8 | Defense ×2 (100), Health ×1,25 (50) |
| Swift | 20 | Attack Speed ×1,2 (100), Damage ×1,25 (50) |
| Hunter | 50 | Dungeon Coins ×2 (50), Gear Drop Rate ×1,2 (40), Damage ×1,25 (25) |
| Assassin | 120 | Crit Chance +10 % (50), Crit Damage +50 % (50), Damage ×1,25 (25) |
| Berserker | 300 | Crit Damage +100 % (50), Damage ×1,5 (50), Health ×1,25 (25) |
| Treasure | 800 | Chest Drop Rate ×1,5 (25), Dungeon Coins ×2 (25), Gems ×1,5 (25), Gear Drop Rate ×1,2 (10) |
| Monarch | 3000 | Damage ×2 (20), Health ×2 (20), Defense ×2 (20), Dungeon Coins ×2 (10) |
| Immortal | 10.000 | Defense ×2 (10), Health ×2 (10), Damage ×1,5 (5), Gear Drop Rate ×1,25 (5) |
| Executioner | 40.000 | Damage ×2 (10), Crit Damage +100 % (10), Crit Chance +10 % (10), Attack Speed ×1,1 (5), Dungeon Coins ×2 (5) |
| Overlord | 200.000 | Damage ×3 (10), Health ×3 (10), Dungeon Coins ×3 (10), Defense ×3 (10), Gems ×1,5 (5), Chest Drop Rate ×1,5 (5) |

### Relic Rune (1000 Gems je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Fragment | 2 | Damage ×2 (20.000) |
| Ancient | 10 | Health ×2 (20.000), Defense ×2 (10.000) |
| Sacred | 100 | Dungeon Coins ×3 (20.000), Health ×2 (10.000) |
| Relic | 1000 | Gems ×2 (5000), Dungeon Coins ×3 (5000), Defense ×2 (2500) |
| Ethereal | 10.000 | Enchant Stones ×1,5 (2000), Damage ×2 (1000), Gems ×1,25 (1000) |
| Phantom | 100.000 | Gear Drop Rate ×2 (500), Chest Drop Rate ×1,5 (250), Damage ×2 (250), Dungeon Coins ×3 (500) |
| Celestial | 1e6 | Rune Dust ×3 (100), Prestige Points ×5 (100), Health ×3 (50), Defense ×3 (50) |
| Seraph | 1e7 | Rune Luck ×2 (50), Mining Credits ×5 (50), Damage ×3 (25), Health ×3 (25), Enchant Stones ×1,25 (25) |
| Eternal | 1e8 | Singularity ×3 (20), Transcendence ×3 (20), Dungeon Coins ×5 (20), Damage ×3 (10), Gems ×1,5 (20) |
| Forgotten | 1e9 | Enchantment Luck ×2 (10), Enchant Stones ×1,5 (10), Defense ×5 (10), Health ×5 (10), Prestige Points ×5 (10) |
| Origin | 1e11 | Rune Effect ×1,25 (5), Damage ×5 (5), Health ×5 (5), Dungeon Coins ×5 (5), Gems ×1,5 (5), Transcendence ×5 (5) |

### Yin Rune (4e11 Yin je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Shadow | 2 | Yin ×2 (500) |
| Mist | 10 | Rune Dust ×1,5 (300), Yin ×1,5 (150) |
| Eclipse | 50 | Rune Luck ×1,4 (150), Prestige Points ×2 (100), Yin ×1,5 (75) |
| Silence | 250 | Prestige Points ×3 (60), Rune Dust ×1,5 (40), Yin ×2 (30) |
| Phantom | 1000 | Transcendence ×2 (30), Prestige Points ×3 (20), Singularity ×1,5 (20), Yin ×2 (15) |
| Lunar | 10.000 | Singularity ×2 (10), Transcendence ×2 (10), Rune Dust ×2 (5), Rune Luck ×1,25 (5), Yin ×2 (5) |
| Abyssal | 100.000 | Rune Effect ×1,15 (4), Prestige Points ×5 (4), Transcendence ×3 (4), Singularity ×2 (2), Yin ×3 (2) |
| Eternal Night | 1e6 | Yang ×2 (2), Yin ×3 (2), Rune Dust ×3 (2), Singularity ×3 (2), Prestige Points ×5 (1), Rune Luck ×1,5 (1) |
| Primordial Yin | 1e7 | Yin und Yang ×3 (1), Yin ×3 (1), Prestige Points ×10 (1), Transcendence ×5 (1), Singularity ×3 (1), Rune Dust ×5 (1), Rune Bulk ×1,25 (1) |

### Yang Rune (4e11 Yang je Roll, unverändert)
| Rune | Chance 1 / | Boni |
|---|---|---|
| Light | 2 | Yang ×2 (500) |
| Spark | 10 | Cash ×10 (300), Yang ×1,5 (150) |
| Radiance | 50 | Multiplier ×10 (150), Cash ×50 (100), Yang ×1,5 (75) |
| Solar | 250 | Rebirth ×10 (60), Multiplier ×10 (40), Yang ×2 (30) |
| Flame | 1000 | Super Rebirth ×10 (30), Rebirth ×10 (20), Mining Damage ×2 (20), Yang ×2 (15) |
| Dawn | 10.000 | Evolution ×5 (10), Super Rebirth ×10 (10), Mining Damage ×3 (5), Mining Credits ×2 (5), Yang ×2 (5) |
| Celestial Sun | 100.000 | Mining Damage ×5 (4), Mining Credits ×5 (4), Cash ×1000 (4), Evolution ×5 (2), Yang ×3 (2) |
| Eternal Day | 1e6 | Yin ×2 (2), Yang ×3 (2), Multiplier ×100 (2), Super Rebirth ×25 (2), Evolution ×10 (1), Mining Damage ×5 (1) |
| Primordial Yang | 1e7 | Yin und Yang ×3 (1), Yang ×3 (1), Cash ×1e6 (1), Multiplier ×1000 (1), Rebirth ×100 (1), Super Rebirth ×50 (1), Evolution ×10 (1) |

## Geänderte Preise und Ziele
| | vorher | jetzt |
|---|---|---|
| Ascension 1, Prestige Points | 200.000 | 6e7 |
| Ascension 2, Prestige Points | 5e11 | 2e29 |
| Ascension 3, Prestige Points | 1e16 | 2e37 |
| Ascension 4, Prestige Points | 1e20 | 4e50 |
| Ascension 5, Prestige Points | 5e20 | 2,5e51 |
| Ascension 6, Prestige Points | 1e32 | 1e65 |
| Prestige Tree: Abyss Rune | 200 | 500 |
| Prestige Tree: More Prestige | 600 | 80.000 |
| Prestige Tree: Double Bulk | 2000 | 100.000 |
| Prestige Tree: Auto Super | 5000 | 200.000 |
| Prestige Tree: Stat Boost | 4000, Wachstum ×2,6 | 3e6, Wachstum ×6 |
| Prestige Tree: Super Lucky | 20.000 | 5e6 |
| Prestige Tree: Dual Runes | 100.000 | 2e8 |
| Prestige Tree: Rune Speed | 3000, Wachstum ×5 | 250.000, Wachstum ×60 |
| Prestige Tree: Mine Power | 500, Wachstum ×6 | 40.000, Wachstum ×200 |
| Prestige Tree: Volcanic Heat | 5e6 | 2e13 |
| Prestige Tree: Evolved Cash | 2e8 | 5e24 |
| Prestige Tree: Evolution Boost | 3e7, Wachstum ×4 | 1e15, Wachstum ×150 |
| Prestige Tree: Rich Veins | 1e6 | 5e12 |
| Prestige Tree: Auto Evolution | 1e10 | 5e25 |
| Prestige Tree: Auto Dust | 2e11 | 5e27 |
| Prestige Tree: Triple Runes | 5e12 | 5e33 |
| Prestige Tree: Passive Prestige | 3e19 | 1e50 |
| Prestige Tree: Auto Mine | 5e6 | 5e13 |
| Prestige Tree: Auto Tree | 1e14 | 1e34 |
| Challenge Handarbeit, Cash | 1e22 / 1e29 / 1e35 | 1e25 / 1e50 / 1e75 |
| Challenge Rune Silence, Cash | 1e19 / 1e23 / 1e26 | 1e17 / 1e20 / 1e24 |
| Challenge Inflation, Cash | 1e16 / 1e22 / 1e28 | 1e18 / 1e35 / 1e60 |
| Challenge Cave-in, Cash | 1e21 / 1e27 / 1e33 | 1e25 / 1e50 / 1e75 |
| Challenge Bare Roots, Cash | 1e29 / 1e32 / 1e35 | 1e75 / 1e85 / 1e95 |
| Condense ab Rune Dust | 3e22 | 1e27 |
| Dao 6, je Yin und Yang | 3,4e14 | 3,5e14 |
| Dao 7, je Yin und Yang | 2e15 | 3e15 |
| Dao 8, je Yin und Yang | 1,4e16 | 1e17 |
| Dao 9, je Yin und Yang | 1,3e19 | 2,5e20 |
| Dao 10, je Yin und Yang | 6,2e19 | 2,5e21 |
| Dao 11, je Yin und Yang | 3,6e20 | 2,8e22 |
| Dao 12, je Yin und Yang | 3,9e23 | 4,5e25 |
| Dao 13, je Yin und Yang | 2,1e24 | 7e26 |
| Dao 14, je Yin und Yang | 8,7e24 | 2,5e27 |
| Dao 15, je Yin und Yang | 3,8e25 | 1,4e28 |
| Dao 16, je Yin und Yang | 3e28 | 1e31 |
| Dao 17, je Yin und Yang | 1e29 | 4,3e31 |
| Dao 18, je Yin und Yang | 4,8e29 | 2,6e32 |
| Dao 19, je Yin und Yang | 2,6e30 | 2e33 |
| Dao 20, je Yin und Yang | 1,6e31 | 1,8e34 |

## Tempo vorher und nachher
Gesamtzeit in Stunden, vorher und nachher je 30 Läufe mit denselben Seeds 1 bis 30. Die Gegenprobe sind 30 weitere Läufe der neuen Fassung mit den Seeds 101 bis 130, auf die nicht abgestimmt wurde.

| Spielweise | Ascension | vorher | nachher | Abweichung | Gegenprobe | Median | P10 bis P90 | schnellster bis langsamster | Streuung |
|---|---|---|---|---|---|---|---|---|---|
| aktiv | 1 | 0,62 | 0,68 | +9 % | 0,70 | 0,66 | 0,60 bis 0,75 | 0,57 bis 0,75 | 0,06 |
| aktiv | 2 | 1,56 | 1,58 | +1 % | 1,60 | 1,61 | 1,38 bis 1,77 | 1,30 bis 1,88 | 0,17 |
| aktiv | 3 | 2,49 | 2,45 | −2 % | 2,41 | 2,47 | 2,12 bis 2,62 | 2,08 bis 2,75 | 0,19 |
| aktiv | 4 | 3,06 | 3,10 | +1 % | 3,08 | 3,14 | 2,82 bis 3,24 | 2,73 bis 3,72 | 0,21 |
| aktiv | 5 | 3,12 | 3,14 | +0 % | 3,12 | 3,16 | 2,82 bis 3,28 | 2,78 bis 3,75 | 0,21 |
| normal | 1 | 1,01 | 1,07 | +6 % | 1,04 | 1,08 | 1,02 bis 1,09 | 0,98 bis 1,09 | 0,03 |
| normal | 2 | 2,01 | 2,09 | +4 % | 2,03 | 2,11 | 1,90 bis 2,26 | 1,89 bis 2,28 | 0,13 |
| normal | 3 | 3,03 | 2,97 | −2 % | 2,95 | 3,04 | 2,61 bis 3,27 | 2,59 bis 3,33 | 0,26 |
| normal | 4 | 3,83 | 3,63 | −5 % | 3,56 | 3,70 | 3,30 bis 3,84 | 3,21 bis 3,86 | 0,21 |
| normal | 5 | 3,88 | 3,67 | −5 % | 3,60 | 3,73 | 3,35 bis 3,87 | 3,25 bis 3,88 | 0,21 |
| halb-AFK | 1 | 1,66 | 1,84 | +11 % | 1,83 | 1,81 | 1,80 bis 2,00 | 1,75 bis 2,00 | 0,08 |
| halb-AFK | 2 | 3,26 | 3,46 | +6 % | 3,47 | 3,50 | 3,25 bis 3,50 | 3,25 bis 3,52 | 0,10 |
| halb-AFK | 3 | 4,81 | 4,87 | +1 % | 4,91 | 5,00 | 4,55 bis 5,00 | 4,50 bis 5,25 | 0,20 |
| halb-AFK | 4 | 5,96 | 5,94 | −0 % | 5,95 | 6,00 | 5,75 bis 6,00 | 5,75 bis 6,25 | 0,13 |
| halb-AFK | 5 | 6,12 | 5,97 | −2 % | 5,99 | 6,02 | 5,78 bis 6,03 | 5,77 bis 6,27 | 0,12 |
| spät stark automatisiert | 1 | 0,89 | 0,90 | +1 % | 0,90 | 0,91 | 0,89 bis 0,92 | 0,83 bis 0,92 | 0,02 |
| spät stark automatisiert | 2 | 1,90 | 1,88 | −1 % | 1,86 | 1,90 | 1,72 bis 1,97 | 1,72 bis 2,05 | 0,10 |
| spät stark automatisiert | 3 | 2,79 | 2,77 | −1 % | 2,72 | 2,75 | 2,44 bis 3,08 | 2,42 bis 3,14 | 0,24 |
| spät stark automatisiert | 4 | 4,39 | 4,42 | +1 % | 4,44 | 4,25 | 4,00 bis 4,75 | 4,00 bis 5,00 | 0,31 |
| spät stark automatisiert | 5 | 4,54 | 4,63 | +2 % | 4,60 | 4,63 | 4,25 bis 5,00 | 4,25 bis 5,25 | 0,30 |

Nicht fertig geworden: 0 von 240 Läufen. Längste Pause ohne größeren Fortschritt nachher: aktiv 25 min, normal 20 min, halb-AFK 30 min, spät stark automatisiert 30 min (halb-AFK schaut nur alle 15 min herein).

Anteil der Rollzeit, in der ein Pack auf seine Währung wartet:

| Spielweise | Forest Rune | Abyss Rune | Volcanic Rune | Celestial Rune | Void Rune |
|---|---|---|---|---|---|
| aktiv | 0 % | 0 % | 0 % | 0 % | 0 % |
| normal | 0 % | 0 % | 3 % | 0 % | 0 % |
| halb-AFK | 0 % | 7 % | 21 % | 0 % | 0 % |
| spät stark automatisiert | 0 % | 13 % | 7 % | 12 % | 0 % |

### Dungeon (Stunden ab Ascension 5)
| Stage | vorher | nachher | P10 bis P90 nachher | schnellster bis langsamster | Läufe |
|---|---|---|---|---|---|
| 50 | 1,1 | 0,9 | 0,7 bis 1,2 | 0,6 bis 1,3 | 30 / 30 |
| 100 | 2,1 | 1,7 | 1,3 bis 2,1 | 1,1 bis 2,4 | 30 / 30 |
| 250 | 3,8 | 2,6 | 2,2 bis 3,1 | 2,1 bis 3,8 | 30 / 30 |
| 500 | 6,3 | 3,8 | 3,3 bis 4,3 | 3,1 bis 5,1 | 30 / 30 |
| 1000 | 9,0 | 5,3 | 4,8 bis 6,0 | 4,7 bis 6,7 | 30 / 30 |

Wände über 1 h nachher: 0 von 30 Läufen, vorher 0 von 30. Läufe, die Stage 1.000 nicht erreichten: vorher 0, nachher 0.

### Yin & Yang (Minuten ab Ascension 6, je 30 Läufe)
| Dao | Vorgabe | vorher, aktiv | nachher, aktiv | Gegenprobe, Seeds 201 bis 230 | nachher, Blick alle 60 s |
|---|---|---|---|---|---|
| 1 | 4 | 4 | 4 | 4 | 8 |
| 3 | 20 | 16 | 16 | 16 | 34 |
| 5 | 49 | 45 | 45 | 45 | 73 |
| 10 | 114 | 115 | 113 | 115 | 178 |
| 15 | 220 | 224 | 230 | 224 | 330 |
| 20 | 420 | 428 | 458 | 404 | 574 |

## Zufall und Engpässe
- Die Streuung bis Ascension 5 ist klein, weil keine einzelne Rune nötig ist. Kein neuer Pity: Die Messung zeigt keinen Bedarf.
- Größter Glücksfaktor bleibt der Dungeon (Funde aus Chests). Die Garantien für Multi-Hit und Multi-Kill sind unverändert.
- Engpass im Hauptspiel sind die Prestige Points für das nächste Ziel. Kurz davor wachsen sie schnell, weil dann mehrere Käufe im Tree und seltene Runen zusammenkommen.

## Abweichungen vom Auftrag, nichts still geändert
- **Ascension 6** hängt im Code an Stage 1.000 und setzt den Dungeon nicht zurück. Der Auftrag nennt Stage 250, danach Neustart bei Stage 1 und Ascension 7 bei Stage 1.000. Das wäre ein neuer Spielablauf und ist nicht eingebaut. Das Prestige-Ziel von Ascension 6 kommt laut Messung rund 3,3 h nach Ascension 5, bremst also nicht.
- **Dungeon** ist durch die stärkeren Runen schneller geworden. Stage 250 liegt damit bei den gewünschten 2 bis 3 h. Gegner sind unverändert.
- Der im Auftrag erwähnte Screenshot lag nicht bei.

## Leistung und Tests
- Gleich schnell wie vorher: Runes-Menü 28,6 statt 27,8 ms Skript je Sekunde, keine Bilder über 33 ms, 12 Stunden offline in 3,2 statt 3,7 s (Edge auf einem PC, `test/perf.py`).
- 269 Tests je in Firefox und Edge, dazu Neuladen und der Rundgang in vier Größen ohne Fehler. Nicht auf einem echten Handy geprüft.
- Einige alte Tests sind angepasst, weil sie das alte Format prüften: ein Bonus je Relic Rune, kostenloses Rollen, feste Condense-Schwelle, Zufall ohne feste Zahlen. Geprüft wird weiterhin dasselbe.

## Grenzen
- Alle Zeiten stammen von Bots, kein Mensch hat die Fassung durchgespielt. Menschen brauchen länger.
- Halb-AFK braucht bis Ascension 1 rund 11 % länger als vorher, alle anderen Gesamtzeiten bis Ascension 5 liegen unter 10 %.
- Phasen von wenigen Minuten (Ascension 4 bis 5) schwanken einzeln stärker als 10 %, die Gesamtzeiten nicht.
- Nach Ascension 6 ist das Hauptspiel nur grob gemessen.
- Zahlen bleiben normale Gleitkommazahlen bis 1e300 (`ZMAX`). Im Bot wird Cash bis Ascension 5 rund 1e135 und kurz nach Ascension 6 rund 1e150. Eine Bibliothek für größere Zahlen ist noch nicht nötig.

## Werte von Hand ändern
| Was | Wo |
|---|---|
| Runen, Chancen, Boni, Caps, Öffnungskosten | `POOLS`, `SECRET` in `src/logic.js` |
| Dungeon und Relic Runes | `DRUNE`, `DRELIK`, `DPACK` in `src/dungeon.js` |
| Yin und Yang Runes, Dao-Ziele | `YIN.runen`, `YIN.ziel` in `src/logic.js` |
| Prestige Tree, Ascension, Challenges | `TREE`, `ASC`, `CHAL` in `src/logic.js` |
| Condense | `COND` in `src/ausbau.js` |

Ein Bonus im Hauptspiel ist `[Wert, voller Faktor, Kopien bis voll]`, im Dungeon `[Wert, Bonus je Kopie, Kopien bis voll]`. Danach immer messen.

## Empfehlung
1. Selbst bis Ascension 2 spielen und das Gefühl der neuen Preise prüfen.
2. Dann entscheiden, ob Ascension 6 schon ab Stage 250 kommen soll.

## Messungen wiederholen
```
python -X utf8 src/tempo.py seeds=30 ab=1       Hauptspiel, vier Spielweisen, Seeds 1 bis 30
python -X utf8 src/tempo.py seeds=30 ab=101     Gegenprobe
python -X utf8 src/sim.py dungeon=1 std=250 ms=30000 auto=1 bis=1000 arten=klug,klug,klug
```
- Für „vorher“ lief dieselbe Messung auf `src/` aus Commit a0d73be (`dir=Ordner`).
- Spielweisen in `PROFILE` (`src/bot.js`): aktiv, normal, halb (schaut alle 15 min), auto.
- Yin & Yang: `runYin({seed, schau, std})` in `src/yybot.js`, Seeds 1 bis 30, Blick alle 5 oder 60 s. Der Dungeon-Bot hat keine festen Seeds, dort sind es 30 unabhängige Läufe je Fassung.
