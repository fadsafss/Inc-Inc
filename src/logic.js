
'use strict';
/* ==========================================================================
   SPIELLOGIK ohne Oberfläche. Alle Balancing-Werte stehen in den Tabellen
   hier oben: STATS, CFG, POOLS, SECRET, DUST, DUSTUP, TREE, ORES, FORGE, WEATHER,
   INDEX (Ore Index), ASC (Ascension), RETENTION, TRANS, FUSION, CHAL (Challenges), ACH (Achievements).
   Der Dungeon (Ascension 5) steht mit eigenen Tabellen in dungeon.js.
   IDs nie umbenennen oder neu vergeben, sie stehen in den Spielständen.
   asc:n an einem Eintrag heißt: erst ab Ascension n vorhanden.
   ========================================================================== */

/* Testmodus (F8). aktiv:false schaltet ihn komplett ab: kein Menü, keine Taste. */
const DEV_CFG={aktiv:true,taste:'F8',key:'findling-dev'};

/* Werte von unten nach oben. Ein Button kostet den Wert davor und setzt alles darunter auf 0.
   key: Name in den Boni, kosten: Grundpreis, soft: ab hier sinkt der Ertrag,
   auto: Upgrade, das automatisch kauft, braucht: Upgrade, das den Wert freischaltet */
const STATS=[
 {n:'Cash',key:'cash'},
 {n:'Multiplier',key:'mult',kosten:10,soft:1e7,auto:'f2'},
 {n:'Rebirth',key:'rebirth',kosten:50,soft:1e4,auto:'f7'},
 {n:'Super Rebirth',key:'super',kosten:100,soft:100,auto:'f12',braucht:'f4'},
 {n:'Evolution',key:'evo',kosten:1000,soft:50,auto:'h1',braucht:'f4',asc:1}
];
const CFG={
  ertrag:2,                       // jeder Button gibt genau x2 vom Button davor ...
  preise:[1,5,20],preisSprung:100, // ... und kostet 1, 5, 20, 100, 500, 2K ... mal den Grundpreis
  kopplung:1/3,                   // Rebirth verstärkt Multiplier usw. mit (1 + Wert)^kopplung
  softExp:.5,                     // Softcap: Ertrag mal (Softcap / Wert)^softExp
  autoRate:.3,                    // Autos: Anteil des besten bezahlbaren Buttons pro Sekunde
  basis:{cash:5,frost:2,credit:3,dmg:3,dust:3}, // Grundwerte, die alles von Anfang an vervielfachen
  runeBase:4,                     // Runen pro Sekunde ohne Boni; sie rollen nur im Runes-Menü
  runeAt:5,winterAt:1e6,winterExp:1/3, // Runes ab Rebirth, Prestige ab Cash; tausendmal so viel Cash gibt zehnmal so viele Points
  autoPP:.01,                     // Passive Prestige: Anteil der möglichen Prestige Points pro Sekunde
  weatherFirst:300,weatherMin:420,weatherMax:720,weatherDur:100, // Events: erstes, Pause von/bis, Dauer (Sekunden)
  offlineMax:12*3600,
  // Mine
  felder:28,                      // Felder je Wand
  quota:20,quotaPlus:11,quotaQuad:0.17,quotaMax:1e5, // Blöcke bis zur nächsten Tiefe: Start, mehr je Tiefe, Zuschlag im Quadrat der Tiefe, Obergrenze
  tiefeMax:[50,100,250,1000,2500], // tiefste Ebene je Ascension (0 bis 4), der letzte Wert gilt auch danach
  krit:5,                         // Critical Mine: so viel Schaden macht ein Treffer
  blockHP:3,blockBreite:5,blockExp:3, // Leben = blockHP x (1 + (Tiefe-1)/blockBreite)^blockExp; zählt für Drill, Geoden, Kristalle
  geode:.025,geodeMax:.15,geodeMehr:.5,kristall:.01,kristallAb:5, // Anteile an der Wand. Was über geodeMax hinausgeht, hoch geodeMehr, erhöht die Runen je Geode
  stein:.35,steinBis:10,          // Stein nimmt bis zu dieser Tiefe gleichmäßig auf 0 ab
  geodeHP:3,kristallHP:6,steinHP:.6, // Leben im Vergleich zum Erz
  steinCash:1,geodeRolls:45,geodeLuck:4, // Stein: Sekunden Cash. Geode: Sekunden Runen mit so viel Luck
  kristallWert:25,                // Kristall: so viele durchschnittliche Erze dieser Tiefe
  neu:5,neuFaktor:.92,neuMin:.2,  // Sekunden bis ein Feld nachwächst, Faktor je Upgrade-Level, Untergrenze
  drill:.35,drillWachstum:1.28
};
/* Overkill Mining: Ein Feld zählt für die Tiefe 1 + je x log10(Mining Damage / volles Leben des Feldes) mal, nie unter 1.
   an: false schaltet es ab. Aus heißt: alles rechnet wie vor dem Overkill. */
const OVERKILL={an:true,je:1,baum:1.25};
/* Obergrenze für alle Werte. Unendlich würde als null gespeichert und wäre nach dem Laden 0. */
const ZMAX=1e300;
const plus=(a,b)=>{const x=a+b;return x<ZMAX?x:ZMAX;};
/* Nur vom Testmodus gesetzt: Zusatzfaktoren, erzwungene Drops, Eventdauer, Autos aus */
const TEST={mul:null,drop:[],dauer:0,autosAus:false,pools:false};

/* Rune: [Name, 1/x, [[Wirkung, voller Faktor, Kopien bis voll], ...], Extras]
   Jeder Bonus wächst linear mit den Kopien und hat seinen eigenen Cap. Die Rune ist voll, wenn alle ihre Boni voll sind, erst danach gibt es Dust.
   Der erste Bonus ist der Hauptbonus und braucht immer die meisten Kopien, die anderen sind früher voll. Volle Faktoren glatt halten.
   All Stats nur bei Primordial und Eternity, Rune Effect bei keiner Rune hier: Beides verstärkt zu viel auf einmal.
   Extras (freiwillig): dust = fester Dust je Kopie, h = true/false erzwingt oder verbietet Rune Retention,
   weg = Text statt Chance für Runen, die man nicht würfelt.
   Am Pool: halten = ab dieser Seltenheit bleiben seine Runen durch Rune Retention erhalten,
   preis = [Währung, Betrag je Roll], Währung = Index in STATS oder 'trans'. Nur das Rollen im Runes-Menü kostet, Geoden und Erze rollen gratis. */
/* Neue seltene Runen ab Ascension 7, zwei je Pack, auch im Dungeon und bei Yin & Yang (dort eigene Tabellen). asc sperrt sie bis dahin ganz.
   Rune Luck wirkt normal, es gibt keine Garantie und keine Hilfe bei Pech. Eine Entdeckung zählt für immer, siehe neuGefunden(). */
const NEUAB=7,NEU={asc:NEUAB};
const POOLS=[
 {name:'Forest Rune',halten:1e6,preis:[0,5],runes:[
  ['Moss Rune',3,[['cash',3,200],['mult',1.5,200]]],
  ['Root Rune',10,[['mult',3,200],['cash',2,100]]],
  ['Leaf Rune',50,[['cash',10,80],['mult',2,40]]],
  ['Bloom Rune',300,[['mult',10,80],['cash',3,40],['rebirth',1.5,80]]],
  ['Vine Rune',2500,[['rebirth',10,40],['cash',5,10],['mult',3,20]]],
  ['Elder Rune',1e5,[['speed',2,20],['cash',10,5],['mult',5,10],['rebirth',3,20]]],
  ['Spirit Rune',5e7,[['luck',5,20],['cash',25,2],['mult',10,5],['rebirth',5,10],['super',3,10]]],
  ['Primordial Rune',1e12,[['all',2,10],['cash',50,1],['mult',25,2],['rebirth',10,4],['super',5,10],['frost',2,5]]],
  ['Verdant Crown',1e51,[['cash',10,5],['mult',3,5],['rebirth',2,4],['frost',2,3],['dust',2,3]],NEU],
  ['Worldtree',7e55,[['frost',5,3],['mult',5,3],['cash',50,2],['gluck',1.25,3],['dust',3,2]],NEU]]},
 {name:'Abyss Rune',braucht:'f8',halten:1e7,preis:[2,1],runes:[
  ['Bubble',10,[['cash',10,450],['rebirth',2,450]]],
  ['Coral',120,[['rebirth',5,200],['cash',3,100]]],
  ['Pearl',2000,[['mult',10,90],['rebirth',3,45],['frost',1.2,90]]],
  ['Shark',8e4,[['frost',3,40],['rebirth',5,20],['cash',10,10]]],
  ['Anglerfish',5e6,[['super',5,20],['rebirth',5,10],['mult',5,5],['luck',1.2,20]]],
  ['Kraken',5e9,[['bulk',3,20],['super',5,10],['rebirth',10,5],['frost',2,10],['cash',50,2]]],
  ['Leviathan',1e12,[['luck',5,8],['super',5,4],['rebirth',20,2],['mult',25,1],['frost',2,8]]],
  ['Atlantis',1e14,[['frost',5,4],['super',10,2],['rebirth',25,1],['cash',100,1],['mult',10,2],['luck',1.25,4]]],
  ['Charybdis',1e52,[['credit',10,5],['super',3,5],['frost',3,4],['dust',3,3]],NEU],
  ['Poseidon',1e56,[['gbulk',1.25,3],['dust',5,3],['frost',5,3],['super',5,2],['rebirth',5,2]],NEU]]},
 {name:'Volcanic Rune',asc:1,halten:1e13,preis:[3,1],runes:[
  ['Ember',50,[['cash',3,200],['dmg',2,200]]],
  ['Ash',3000,[['mult',3,100],['dmg',2,50],['credit',1.25,100]]],
  ['Basalt',5e5,[['credit',2,50],['dmg',3,25],['super',3,50]]],
  ['Magma',1e8,[['super',3,40],['mult',5,10],['dmg',3,10],['evo',2,20]]],
  ['Salamander',3e10,[['evo',2,20],['cash',25,4],['super',5,5],['credit',1.5,10],['speed',1.1,20]]],
  ['Geyser',1e13,[['speed',1.5,10],['super',5,2],['evo',3,5],['dmg',5,5],['credit',1.5,10]]],
  ['Phoenix',1e15,[['frost',3,8],['cash',100,1],['super',10,2],['evo',5,4],['dmg',3,4],['credit',1.5,8]]],
  ['Caldera',1e18,[['luck',3,4],['super',20,1],['evo',5,2],['dmg',5,2],['credit',2,4],['auto',2,4],['speed',1.2,4]]],
  ['Worldforge',3e52,[['dmg',10,5],['credit',5,5],['evo',2,4],['speed',1.5,3]],NEU],
  ['Ragnarok',1.5e56,[['gspeed',1.25,3],['dmg',25,3],['evo',3,3],['frost',5,2],['cash',20,2]],NEU]]},
 {name:'Celestial Rune',asc:2,halten:1e19,preis:[4,.1],runes:[
  ['Stardust',1e4,[['cash',5,200],['trans',1.25,200]]],
  ['Comet',3e6,[['rebirth',3,100],['cash',10,25],['trans',1.5,100]]],
  ['Nebula',1e9,[['dust',2,50],['mult',10,10],['super',5,25],['trans',2,50]]],
  ['Eclipse',1e13,[['trans',2,20],['cash',50,5],['evo',3,10],['frost',2,20],['luck',1.1,20]]],
  ['Pulsar',1e16,[['speed',1.5,10],['rebirth',25,2],['frost',2,5],['trans',2,10],['dust',1.25,10]]],
  ['Quasar',1e19,[['bulk',2,10],['super',20,2],['evo',5,3],['trans',3,10],['luck',1.2,5],['raff',1.25,10]]],
  ['Zodiac',1e21,[['frost',3,8],['cash',500,1],['evo',5,2],['trans',3,4],['dust',1.5,8],['luck',1.2,8]]],
  ['Supernova',1e23,[['luck',3,4],['rebirth',100,1],['super',50,1],['frost',5,4],['trans',5,4],['bulk',1.2,2],['speed',1.2,4]]],
  ['Hypernova',3e53,[['trans',5,5],['luck',2,5],['evo',2,4],['dust',3,3]],NEU],
  ['Firmament',2e56,[['gluck',1.25,3],['trans',10,3],['frost',5,3],['super',5,2],['dust',5,2]],NEU]]},
 {name:'Void Rune',asc:3,halten:1e21,preis:['trans',100],runes:[
  ['Shade',1e10,[['cash',5,200],['sing',1.1,200]]],
  ['Rift',1e13,[['mult',3,100],['cash',20,50],['sing',1.25,100]]],
  ['Echo',1e16,[['credit',3,50],['dmg',5,25],['evo',3,25],['dust',1.25,50]]],
  ['Eventide',1e18,[['dust',2,20],['mult',25,5],['super',10,5],['sing',1.5,20],['raff',1.25,20]]],
  ['Null',1e21,[['evo',2,10],['rebirth',50,2],['trans',2,10],['sing',1.5,10],['dust',1.25,5]]],
  ['Oblivion',1e23,[['bulk',2,10],['cash',500,1],['evo',5,2],['sing',1.5,5],['raff',1.5,10],['speed',1.2,10]]],
  ['Entropy',1e25,[['sing',2,4],['mult',100,1],['evo',10,1],['trans',5,2],['frost',3,4],['dust',1.5,4],['luck',1.25,4]]],
  ['Eternity',1e28,[['all',2,4],['cash',1000,1],['mult',250,1],['super',50,1],['evo',20,2],['frost',5,4],['sing',2,4]]],
  ['Vacuum Decay',1e54,[['sing',2,5],['evo',2,5],['speed',1.5,4],['dust',3,3]],NEU],
  ['Nonbeing',2.5e56,[['sing',3,3],['cond',1.5,3],['trans',10,3],['frost',10,2],['gbulk',1.25,2]],NEU]]}
];
const SECRET=['Glitched',4e5,[['luck',2,4],['cash',20,1],['mult',5,2],['credit',1.5,4],['speed',1.1,2],['bulk',1.1,4]],{h:true}];
/* Alle Boni-Schlüssel mit Anzeigenamen; die Werte aus STATS kommen automatisch dazu.
   all wirkt nur auf die Werte aus STATS, nie auf Runen, Mine, Dust oder Prestige Points. */
const KEYTXT={...Object.fromEntries(STATS.map(x=>[x.key,x.n])),all:'All Stats',speed:'Rune Speed',luck:'Rune Luck',bulk:'Rune Bulk',frost:'Prestige Points',
 dmg:'Mining Damage',credit:'Mining Credits',auto:'Auto Drill',geo:'Geoden',dust:'Rune Dust',raff:'Dust seltener Runen',trans:'Transcendence',sing:'Singularity',
 resp:'Ore Respawn',oreluck:'Ore Luck',runeeff:'Rune Effect',
 gluck:'Global Rune Luck',gspeed:'Global Rune Speed',gbulk:'Global Rune Bulk',geff:'Global Rune Effect',cond:'Condensed Dust',dao:'Yin & Yang Production'};
/* Globale Runen-Stats wirken in allen Packs: Hauptspiel, Dungeon, Relic, Yin und Yang. compute() rechnet sie in Luck, Speed und Bulk des Hauptspiels ein,
   die anderen Packs lesen sie über globalRunen(). Kein Rune Effect verstärkt sie, sonst würden sie sich gegenseitig hochschaukeln. */
const GLOBALE=['gluck','gspeed','gbulk','geff'],EINS={luck:1,speed:1,bulk:1};
const globalRunen=()=>E?{luck:E.gluck,speed:E.gspeed,bulk:E.gbulk}:EINS;

/* Rune Dust je Kopie über dem Cap: (1/x-Wert / bezug)^exp, mindestens 1.
   Glitched ignoriert Rune Luck. Deshalb zählt dort x mal aktuelles Luck, sonst wäre sie später viel zu billig.
   selten: ab dieser Seltenheit wirkt die Rare Rune Refinery. */
const DUST={bezug:3,exp:.5,selten:1e4};
/* Upgrades für Rune Dust. ab: insgesamt verdienter Dust, ab dem es erscheint. lv: Faktor je Level, p: Zuschlag je Level (addiert) */
const DUSTUP=[
 {id:'luck',n:'Rune Luck',d:'Rune Luck ×1,1',ab:0,c:100,g:2.6,max:40,lv:{luck:1.1}},
 {id:'cash',n:'Cash Empowerment',d:'Cash ×1,2',ab:0,c:200,g:2.5,max:35,lv:{cash:1.2}},
 {id:'speed',n:'Rune Speed',d:'Rune Speed ×1,05',ab:50,c:500,g:3,max:25,lv:{speed:1.05}},
 {id:'dust',n:'Dust Multiplier',d:'Rune Dust ×1,1',ab:150,c:1000,g:3,max:35,lv:{dust:1.1}},
 {id:'bulk',n:'Rune Bulk',d:'Rune Bulk ×1,1',ab:300,c:3000,g:3.6,max:25,lv:{bulk:1.1}},
 {id:'mine',n:'Mining Empowerment',d:'Mining Damage ×1,15 und Mining Credits ×1,05',ab:500,c:5000,g:3,max:30,lv:{dmg:1.15,credit:1.05}},
 {id:'pp',n:'Prestige Empowerment',d:'Prestige Points ×1,1',ab:700,c:10000,g:3.2,max:25,lv:{frost:1.1}},
 {id:'power',n:'Rune Power',d:'Runen-Buffs +1 %, nicht bei All Stats',ab:1500,c:20000,g:3.2,max:30,p:.01},
 {id:'cap',n:'Rune Capacity',d:'Rune Caps +2 %, nicht bei All Stats',ab:2500,c:40000,g:3.2,max:30,p:.02},
 {id:'raff',n:'Rare Rune Refinery',d:'Dust seltener Runen ×1,15',ab:4000,c:1e5,g:3.2,max:25,lv:{raff:1.15}},
 {id:'mult',n:'Multiplier Empowerment',d:'Multiplier ×1,1',asc:1,ab:2e4,c:1e7,g:3.5,max:25,lv:{mult:1.1}},
 {id:'evo',n:'Evolution Empowerment',d:'Evolution ×1,1',asc:1,ab:1e5,c:1e9,g:4.5,max:20,lv:{evo:1.1}},
 {id:'trans',n:'Transcendent Dust',d:'Transcendence ×1,1',asc:2,ab:1e6,c:1e13,g:5,max:15,lv:{trans:1.1}},
 {id:'sing',n:'Singular Dust',d:'Singularity ×1,1',asc:3,ab:1e7,c:1e17,g:5,max:15,lv:{sing:1.1}}
];

const TREE=[
 {id:'f1',n:'Starter Boost',d:'Cash und Multiplier ×3',c:1,m:{cash:3,mult:3}},
 {id:'f2',n:'Auto Multiplier',d:'',c:2,r:'f1'},
 {id:'f3',n:'Fast Runes',d:'Rune Speed ×1,5',c:3,r:'f1',m:{speed:1.5}},
 {id:'f4',n:'Super Rebirth',d:'Neuer Wert',c:6,r:'f2'},
 {id:'f5',n:'Lucky',d:'Rune Luck ×2',c:8,r:'f3',m:{luck:2}},
 {id:'f6',n:'Mine',d:'Neues Menü',c:15,r:'f4'},
 {id:'f7',n:'Auto Rebirth',d:'',c:60,r:'f4'},
 {id:'f8',n:'Abyss Rune',d:'Neue Runen',c:500,r:'f5'},
 {id:'f10',n:'More Prestige',d:'Prestige Points ×2',c:8e4,r:'f6',m:{frost:2}},
 {id:'f9',n:'Double Bulk',d:'Rune Bulk ×2',c:1e5,r:'f8',m:{bulk:2}},
 {id:'f12',n:'Auto Super',d:'',c:2e5,r:'f7'},
 {id:'f13',n:'Stat Boost',d:'All Stats ×1,05',c:3e6,g:6,max:40,r:'f10',lv:{all:1.05}},
 {id:'f14',n:'Super Lucky',d:'Rune Luck ×3',c:5e6,r:'f9',m:{luck:3}},
 {id:'f15',n:'Dual Runes',d:'Zwei auf einmal rollen',c:2e8,r:'f14'},
 {id:'f11',n:'Rune Speed',d:'Rune Speed ×1,1',c:2.5e5,g:60,max:15,r:'f8',lv:{speed:1.1}},
 {id:'f16',n:'Mine Power',d:'Mining Damage ×1,5',c:4e4,g:200,max:15,r:'f6',lv:{dmg:1.5}},
 {id:'g1',n:'Volcanic Heat',d:'Rune Speed ×1,25',asc:1,c:2e13,r:'f15',m:{speed:1.25}},
 {id:'g2',n:'Evolved Cash',d:'Cash ×2',asc:1,c:5e24,r:'g1',m:{cash:2}},
 {id:'g3',n:'Evolution Boost',d:'Evolution ×1,12',asc:1,c:1e15,g:150,max:15,r:'g1',lv:{evo:1.12}},
 {id:'g4',n:'Rich Veins',d:'Mining Credits ×1,5',asc:1,c:5e12,r:'f16',m:{credit:1.5}},
 {id:'h1',n:'Auto Evolution',d:'',asc:2,c:5e25,r:'g3'},
 {id:'h2',n:'Auto Dust',d:'Kauft Rune Upgrades von selbst',asc:2,c:5e27,r:'g2'},
 {id:'h3',n:'Triple Runes',d:'Drei auf einmal rollen',asc:2,c:5e33,r:'g2'},
 {id:'k1',n:'Passive Prestige',d:'1 % der Prestige Points pro Sekunde, ohne Reset',asc:3,c:1e50,r:'h1'},
 {id:'k2',n:'Auto Mine',d:'Kauft Mine Upgrades von selbst',asc:1,c:5e13,r:'g4'},
 {id:'h4',n:'Auto Tree',d:'Kauft den Prestige Tree von selbst',asc:2,c:1e34,r:'h2'},
 /* Erweiterung ab Eternity 20. ew: nötige Eternity, sonst gelten dieselben Regeln wie darüber. Preise aus erspielten Ständen, siehe ANCIENT-AWAKENING.md */
 {id:'q1',n:'Quadruple Runes',d:'Vier auf einmal rollen',asc:8,ew:20,c:3e155,r:'h3'},
 {id:'q2',n:'Dust Reservoir',d:'Rune Dust ×3',asc:8,ew:25,c:2e156,r:'q1',m:{dust:3}},
 {id:'q3',n:'Quintuple Runes',d:'Alle fünf auf einmal rollen',asc:8,ew:45,c:6e158,r:'q1'},
 {id:'q4',n:'Perfect Fusion',d:'Fusion gibt +6 % statt +5 % je Stufe',asc:8,ew:55,c:6e159,r:'q3'},
 {id:'q5',n:'Deep Overcap',d:'Rune Overcap ×1,1',asc:8,ew:70,c:4e160,r:'q3'},
 {id:'u1',n:'Motherlode',d:'Mining Credits ×5',asc:8,ew:20,c:6e155,r:'h3',m:{credit:5}},
 {id:'u2',n:'Titan Pickaxe',d:'Mining Damage ×10',asc:8,ew:30,c:1e157,r:'u1',m:{dmg:10}},
 {id:'u3',n:'Prospector',d:'Ore Luck ×1,25',asc:8,ew:50,c:2e159,r:'u2',m:{oreluck:1.25}},
 {id:'u4',n:'Overkill Mastery',d:'Overkill zählt für die Tiefe 25 % mehr',asc:8,ew:65,c:2e160,r:'u3'},
 {id:'v1',n:'Button Strength',d:'Multiplier bis Evolution ×2',asc:8,ew:20,c:1e156,g:10,max:5,r:'h4',lv:{mult:2,rebirth:2,super:2,evo:2}},
 {id:'v2',n:'Transcendent Flow',d:'Transcendence ×10',asc:8,ew:35,c:6e157,r:'v1',m:{trans:10}},
 {id:'v3',n:'Eternity Bulk',d:'Mehr Eternity je Kauf',asc:8,ew:60,c:8e159,r:'v2'},
 {id:'w1',n:'Auto Arena',d:'Spielt die Arena von selbst',asc:8,ew:20,c:2e155,r:'k1'},
 {id:'w2',n:'Auto Enchant All',d:'Verzaubert alles, was du trägst',asc:8,ew:25,c:3e156,r:'w1'},
 {id:'w3',n:'Reserves',d:'Auto Dust, Mine und Tree lassen einen Teil stehen',asc:8,ew:30,c:1.5e157,r:'w2'},
 {id:'w4',n:'Smart Upgrades',d:'Schwerpunkt für Auto Upgrade im Dungeon',asc:8,ew:40,c:1.5e158,r:'w3'},
 /* Zenith ab Ascension 9. x und d: Sonderwerte und Dungeon wie in resonanz.js. Preise aus erspielten Ständen, siehe ZENITH-BALANCING.md */
 {id:'n1',n:'Rising Bulk',d:'Rune Bulk ×2',asc:9,c:5e171,r:'q5',m:{bulk:2}},
 {id:'n2',n:'Prestige Zenith',d:'Prestige Points ×3',asc:9,c:1.5e172,r:'v3',m:{frost:3}},
 {id:'n3',n:'Golden Veins',d:'Mining Credits ×3',asc:9,c:3e172,r:'u4',m:{credit:3}},
 {id:'n4',n:'War Economy',d:'Dungeon Damage und Health ×10',asc:9,c:8e172,r:'w4',dg:{dmg:10,hp:10}},
 {id:'n5',n:'Dense Singularity',d:'Singularity ×2',asc:9,ew:105,c:4e173,r:'n1',m:{sing:2}},
 {id:'n6',n:'Deep Current',d:'Yin und Yang Production ×2',asc:9,ew:110,c:1.5e174,r:'n2',x:{yin:2,yang:2}},
 {id:'n7',n:'Brood Care',d:'Hatching und Companion XP ×1,5',asc:9,ew:110,c:3e174,r:'n4',x:{hatch:1.5,cxp:1.5}},
 {id:'n8',n:'Careful Condense',d:'Condense lässt den halben Overcap stehen',asc:9,ew:120,c:1e175,r:'n5'},
 {id:'n9',n:'Hidden Geodes',d:'Besondere Geoden ×3',asc:9,ew:115,c:6e174,r:'n3',x:{geode:3}},
 {id:'n10',n:'Swift Hands',d:'Rune Speed ×2',asc:9,ew:130,c:1.5e176,r:'n8',m:{speed:2}},
 {id:'n11',n:'Transcendent Zenith',d:'Transcendence ×100',asc:9,ew:130,c:5e175,r:'n6',m:{trans:100}},
 {id:'n12',n:'Scrap Smelter',d:'Scrap und Enchant Stones ×2',asc:9,ew:130,c:3e175,r:'n7',x:{scrap:2,tok:2}},
 {id:'n13',n:'Rich Variants',d:'Erzvarianten ×2',asc:9,ew:140,c:8e176,r:'n9',x:{vari:2}},
 {id:'n14',n:'Endless Overcap',d:'Rune Overcap ×1,1',asc:9,ew:155,c:5e177,r:'n10',x:{oc:1.1}},
 {id:'n15',n:'Eternal Buttons',d:'Multiplier bis Evolution ×100',asc:9,ew:155,c:2e177,r:'n11',m:{mult:100,rebirth:100,super:100,evo:100}},
 {id:'n16',n:'Final Fusion',d:'Singularity ×2',asc:9,ew:175,c:1e179,r:'n14',m:{sing:2}}
];
/* Alles, was von selbst läuft, in der Reihenfolge der Settings. Schlüssel = Tree-Upgrade.
   Abgeschaltete stehen in s.autoAus. Challenges, Events und Achievements bleiben absichtlich Handarbeit. Eternity, Fusion und Condense: komfort.js. */
const AUTOS=['f2','f7','f12','h1','k2','h2','h4','k1'];
/* Erze. wert: Mining Credits, ab: erste Tiefe, spitze: Tiefe mit dem höchsten Gewicht, danach wird es seltener,
   gew: Gewicht beim Auswürfeln, f: Farbe. Die echten Chancen je Tiefe rechnet tileChancen() aus.
   x: Besonderheit beim Abbauen, d: ihr Text. hp = härter für den Drill, rollen = Sekunden Runen, kette = baut so viele andere
   Felder mit ab, cash = Sekunden Cash, frisch = alle Felder wachsen sofort nach, tiefe = zählt so oft für die nächste Tiefe. */
const ORES=[
 {n:'Copper',wert:1,ab:1,spitze:4,gew:100,f:'#d08a5e'},
 {n:'Iron',wert:3,ab:3,spitze:10,gew:70,f:'#b9bec6'},
 {n:'Silver',wert:8,ab:6,spitze:18,gew:45,f:'#e4e9ef'},
 {n:'Gold',wert:20,ab:10,spitze:30,gew:28,f:'#f2c94f'},
 {n:'Diamond',wert:50,ab:15,spitze:50,gew:16,f:'#7fdcee'},
 {n:'Emerald',wert:125,ab:21,spitze:80,gew:9,f:'#62cf8b'},
 {n:'Ruby',wert:300,ab:30,spitze:120,gew:6,asc:1,f:'#f0566a'},
 {n:'Obsidian',wert:750,ab:45,spitze:160,gew:4,asc:1,f:'#6d5a8c'},
 {n:'Starstone',wert:2000,ab:70,spitze:220,gew:3,asc:2,f:'#ffe9a8'},
 {n:'Meteorite',wert:5000,ab:110,spitze:300,gew:2,asc:2,f:'#c9774a'},
 {n:'Voidstone',wert:12500,ab:125,spitze:400,gew:1.3,asc:3,f:'#8f6bff'},
 {n:'Singularite',wert:30000,ab:250,spitze:600,gew:.8,asc:3,f:'#f3f0ff'},
 {n:'Titanium',wert:75000,ab:140,spitze:450,gew:.8,asc:4,f:'#9fb4c8',x:{hp:4},d:'Besonders hart'},
 {n:'Amethyst',wert:1.2e5,ab:150,spitze:550,gew:.6,asc:4,f:'#c77dff',x:{rollen:10},d:'Rollt Runen'},
 {n:'Mythril',wert:2.5e5,ab:162,spitze:700,gew:.45,asc:4,f:'#4fd8c4',x:{kette:2},d:'Baut 2 Felder mit ab'},
 {n:'Celestium',wert:6e5,ab:225,spitze:900,gew:.3,asc:4,f:'#8fb8ff',x:{cash:60},d:'Gibt Cash'},
 {n:'Aetherium',wert:1.5e6,ab:260,spitze:1300,gew:.2,asc:4,f:'#ff9ecf',x:{frisch:1},d:'Füllt die Wand'},
 {n:'Eternium',wert:4e6,ab:310,spitze:2000,gew:.12,asc:4,f:'#ffd98a',x:{tiefe:50},d:'Zählt 50-mal für die Tiefe'}
];
/* Ore Index: Jedes abgebaute Erz zählt für immer in s.index (Schlüssel = Index in ORES, 's' = Stein).
   boni: Faktor je Meilenstein. ziele: Mengen je Klasse, seltene Erze brauchen weniger.
   rar: Rarity zur Anzeige (Index in DRAR).
   erz: [Boni-Schlüssel, Klasse]; jeder Schlüssel kommt nur einmal vor, All Stats gibt es hier nie. */
const INDEX={
 boni:[1.02,1.05,1.1,1.2,1.35,1.55,1.8],
 ziele:[[1,10,100,1e3,1e4,1e5,1e6],[1,10,50,500,5e3,5e4,5e5],[1,5,25,200,2e3,2e4,2e5],[1,3,15,100,1e3,1e4,1e5],[1,3,10,50,250,2500,25e3]],
 rar:{s:0,0:0,1:0,2:1,3:1,4:2,5:2,6:3,7:3,8:4,9:4,10:5,11:5,12:4,13:4,14:5,15:5,16:6,17:6},
 erz:{s:['cash',2],0:['mult',0],1:['dmg',0],2:['rebirth',0],3:['frost',0],4:['luck',1],5:['speed',1],6:['credit',1],7:['bulk',2],8:['super',2],9:['auto',2],10:['sing',3],11:['geo',3],
  12:['resp',3],13:['dust',3],14:['evo',3],15:['trans',4],16:['raff',4],17:['oreluck',4]}
};
/* Mine Upgrades, bezahlt mit Mining Credits. ab: nötige Tiefe, lv: Faktor je Level, p: Zuschlag je Level (addiert, wirkt über minePlus) */
const FORGE=[
 {id:'pick',n:'Pickaxe',d:'Mining Damage ×1,25',ab:1,c:10,g:1.6,max:60,lv:{dmg:1.25}},
 {id:'drill',n:'Auto Drill',d:'Baut von selbst ab',ab:1,c:25,g:1.75,max:40},
 {id:'resp',n:'Faster Respawn',d:'Felder wachsen 8 % schneller nach',ab:1,c:40,g:1.9,max:40},
 {id:'wire',n:'Cash Boost',d:'Cash ×1,2',ab:1,c:60,g:2.2,max:40,lv:{cash:1.2}},
 {id:'value',n:'Ore Value',d:'Mining Credits ×1,1',ab:2,c:80,g:2.2,max:40,lv:{credit:1.1}},
 {id:'can',n:'Stat Boost',d:'Multiplier und Rebirth ×1,1',ab:3,c:150,g:2.4,max:35,lv:{mult:1.1,rebirth:1.1}},
 {id:'thread',n:'Rune Luck',d:'Rune Luck ×1,1',ab:6,c:500,g:2.8,max:30,lv:{luck:1.1}},
 {id:'clock',n:'Rune Speed',d:'Rune Speed ×1,05',ab:10,c:2000,g:3.5,max:20,lv:{speed:1.05}},
 {id:'lens',n:'Prestige Boost',d:'Prestige Points ×1,1',ab:15,c:4000,g:3,max:30,lv:{frost:1.1}},
 {id:'anvil',n:'All Stats',d:'All Stats ×1,05',ab:21,c:30000,g:6,max:5,lv:{all:1.05}},
 {id:'sift',n:'Dust Sifter',d:'Rune Dust ×1,1',asc:1,ab:30,c:1e6,g:3,max:25,lv:{dust:1.1}},
 {id:'star',n:'Star Drill',d:'Auto Drill ×1,25',asc:2,ab:50,c:1e8,g:2.4,max:35,lv:{auto:1.25}},
 {id:'finder',n:'Geode Finder',d:'Geoden ×1,1. Ab 15 % Chance: Runen je Geode ×1,05',asc:2,ab:70,c:3e8,g:3,max:20,lv:{geo:1.1}},
 {id:'grav',n:'Gravity Pick',d:'Mining Credits ×1,1',asc:3,ab:100,c:1e11,g:3,max:25,lv:{credit:1.1}},
 {id:'oluck',n:'Ore Luck',d:'Seltene Erze ×1,05',asc:4,ab:1,c:2e11,g:2.4,max:30,lv:{oreluck:1.05}},
 {id:'multi',n:'Multi Mine',d:'+2 % Chance auf ein zweites Feld',asc:4,ab:1,c:5e11,g:2.4,max:25,p:.02},
 {id:'dbl',n:'Double Ore',d:'+2 % Chance, doppelt für den Ore Index zu zählen',asc:4,ab:1,c:1e12,g:2.4,max:25,p:.02},
 {id:'krit',n:'Critical Mine',d:'+2 % Chance auf ×5 Mining Damage',asc:4,ab:1,c:2e12,g:2.4,max:25,p:.02},
 {id:'magnet',n:'Ore Magnet',d:'Mining Credits ×1,1',asc:4,ab:145,c:3e12,g:2.8,max:25,lv:{credit:1.1}},
 {id:'index',n:'Index Power',d:'Ore Index +2 %',asc:4,ab:155,c:6e12,g:2.8,max:25,p:.02},
 {id:'r_var',n:'Variant Finder',d:'Erzvarianten +5 %',asc:8,ref:6,ab:1,c:1e52,g:2.2,max:20,p:.05},
 {id:'r_geo',n:'Geode Scanner',d:'Besondere Geoden +5 %',asc:8,ref:6,ab:1,c:3e52,g:2.2,max:20,p:.05},
 {id:'r_pp',n:'Deep Prestige',d:'Prestige Points ×1,2',asc:8,ref:6,ab:1,c:1e53,g:2.4,max:30,lv:{frost:1.2}},
 {id:'r_dust',n:'Rich Vein',d:'Mining Credits und Rune Dust ×1,15',asc:8,ref:6,ab:1,c:1e54,g:1.9,max:30,lv:{credit:1.15,dust:1.15}}
];
const WEATHER=[
 {id:'rain',n:'Stat Event',d:'Multiplier und Rebirth',m:{mult:3,rebirth:3},h:{mult:5,rebirth:5},u:()=>true},
 {id:'stars',n:'Luck Event',d:'Rune Luck',m:{luck:3},h:{luck:5},u:s=>U.runes(s)},
 {id:'quake',n:'Mining Event',d:'Mining Damage',m:{dmg:3},h:{dmg:5},u:s=>U.mine(s)},
 {id:'cold',n:'Prestige Event',d:'Prestige Points',m:{frost:2},h:{frost:3},u:s=>s.winters>2}
];
/* Ascension. Index = bisherige Ascension. pp: in dieser Ascension verdiente Prestige Points, tiefe: Mine.
   boni gelten dauerhaft und werden immer aus s.asc berechnet, nie gespeichert.
   weich: Diese Ascension setzt im Hauptspiel nichts zurück außer dem Zähler der verdienten Prestige Points für die nächste.
   stage, dao: Stage im Dungeon und Dao-Rang statt der Tiefe. dg: dauerhafte Faktoren im Dungeon. dgReset: der Dungeon-Lauf beginnt neu (dgAscReset).
   runeeff stärkt nur den Teil eines Runen-Buffs über ×1. Eine weitere Zeile genügt für die nächste Ascension. */
const ZENZIEL=4; // so viele der sieben Siegel verlangt Ascension 10
const ASC=[
 {n:'Evolution',pp:2e10,tiefe:18,boni:{cash:5,mult:3,rebirth:2,frost:2,luck:3,speed:1.25,bulk:1.5,dmg:3,credit:1.5},
  neu:['Neuer Wert: Evolution','Volcanic Runes','Neue Erze und Mine bis Tiefe 100','Neue Prestige-Upgrades und Auto Mine','Neue Rune Upgrades']},
 {n:'Transcendence',pp:1e30,tiefe:80,boni:{cash:3,rebirth:2,super:1.5,frost:2,luck:1.5,speed:1.25,bulk:1.5,dmg:3,credit:1.5,dust:1.5},
  neu:['Transcendence','Celestial Runes','Challenges','Auto Evolution, Auto Dust, Auto Tree, Triple Runes','Neue Erze und Mine bis Tiefe 250']},
 {n:'Singularity',pp:2e39,tiefe:180,boni:{cash:5,super:2,evo:1.5,frost:2,luck:1.5,speed:1.25,bulk:1.5,dmg:8,credit:3,dust:1.5},
  neu:['Singularity durch Rune Fusion','Void Runes','Neue Challenges','Passive Prestige','Neue Erze und Mine bis Tiefe 1.000','Rune Retention für spätere Ascensions']},
 {n:'Mining Expansion',weich:true,pp:5e51,tiefe:290,boni:{dmg:2,credit:2,resp:1.5,oreluck:1.5,dust:1.25},
  neu:['Sechs neue Erze','Mine bis Tiefe 2.500','Ore Luck, Multi Mine, Double Ore, Critical Mine, Ore Magnet, Index Power','Stats, Runen, Mine und Upgrades bleiben']},
 {n:'Dungeon',weich:true,pp:1e58,tiefe:750,boni:{luck:2,speed:1.5,bulk:1.5,dust:2,runeeff:1.1},
  neu:['Dungeon mit Bossen','Equipment und Chests','Dungeon Runes','Arena','Stats, Runen, Mine und Upgrades bleiben']},
 {n:'Limit Break',weich:true,dgReset:true,stage:250,pp:6e61,boni:{frost:1.5,dust:1.5,credit:1.5},dg:{dmg:1.1,hp:1.1,coin:1.15}, // Wirkung im Dungeon außerdem: LIMIT in dungeon.js
  neu:['Yin & Yang','Enchantments, Enchant Stones und Storage','Auto Upgrade und Auto Level im Dungeon','Attack Speed über 5/s wird zu Damage','Crit Chance über 100 % wird zu Damage','Base Damage, Health und Defense ohne Level-Grenze','Stats, Runen, Mine und Upgrades bleiben']},
 {n:'Dungeon Rebirth',weich:true,stage:1000,dao:15,pp:4e87,boni:{},
  neu:['Dungeon Rebirth','Relic Runes ab dem ersten Dungeon Rebirth','Zwei neue seltene Runen in jedem Pack','Der Dungeon läuft weiter, nichts wird zurückgesetzt']},
 {n:'Eternity',weich:true,rb:20,dao:20,runen:true,pp:1e135,boni:{},
  neu:['Neuer Wert: Eternity','Rune Fusion geht über Stufe 10 hinaus','Mine Reforge und Erzvarianten','Companions','Unique Runes','Dao Challenges','Nichts wird zurückgesetzt']},
 {n:'Confluence',weich:true,ewig:100,rb:40,ref:7,dao:23,pp:1.5e171,boni:{frost:3,luck:2,credit:3,dust:2},dg:{dmg:3,hp:3},x:{oc:1.25,anc:1.5,vari:1.5,hatch:1.25,alv:50,clv:10,stage:1000},
  neu:['Dritter Slot für Companions','Weiterer Slot für Unique Runes','Rune Overcap ×1,25','Ancient Drops, Erzvarianten ×1,5 und Hatching ×1,25','Zenith Seals und Eternity über 100 hinaus','Neue Prestige-Upgrades','Nichts wird zurückgesetzt']},
 {n:'Zenith',weich:true,ewig:200,siegel:ZENZIEL,boni:{frost:10,luck:3,bulk:2,credit:5,sing:3},dg:{dmg:10,hp:10},x:{oc:1.25,anc:1.5,vari:1.5,hatch:1.5},
  neu:['Rune Overcap ×1,25','Ancient Drops, Erzvarianten und Hatching ×1,5','Nichts wird zurückgesetzt']}
];
/* Ab dieser Ascension behält ein Ascension-Reset seltene Runen. Welche: POOLS[].halten oder h:true/false an der Rune */
const RETENTION={ab:3};
/* Transcendence: Ein einstellbarer Teil der neuen Mining Credits wird umgewandelt.
   wirkung: Zuschlag je Zehnerpotenz, stufen: Meilensteine */
const TRANS={ab:2,kurs:.001,anteile:[0,.25,.5,.75],wirkung:{evo:.1,luck:.1,cash:.15},
 stufen:[{bei:100,m:{speed:1.25}},{bei:1e4,m:{bulk:1.25}},{bei:1e6,m:{frost:1.5}},{bei:1e8,m:{dust:1.5}},{bei:1e10,m:{luck:1.5}}]};
/* Die Boni folgen allem, was in dieser Ascension verdient wurde. Void Runes auszugeben kostet also keinen Bonus. */
const transSumme=s=>Math.max(s.transTot,s.trans);
/* Rune Fusion: verbraucht nur Kopien über dem Cap, stärkt den Buff der Rune um per je Stufe und gibt Singularity.
   Kosten = Grund-Cap x start x wachstum^Stufe. All-Stats-Runen lassen sich nicht fusionieren. */
const FUSION={ab:3,max:10,frei:8,start:2,wachstum:10,per:.05,per2:.06,wirkung:{cash:.3,super:.2,dust:.2}};
/* Challenges: regel schaltet etwas ab (autos, runen, mine, baum) oder schwächt Werte (m). Ziel ist Cash. lohn gilt je Stufe dauerhaft. */
const CHAL=[
 {id:'c1',n:'Handarbeit',d:'Alle Autos stehen still',asc:2,regel:{autos:1},ziel:[1e25,1e50,1e75],lohn:{mult:1.25}},
 {id:'c2',n:'Rune Silence',d:'Runen geben keine Buffs',asc:2,regel:{runen:1},ziel:[1e17,1e20,1e24],lohn:{luck:1.25}},
 {id:'c3',n:'Inflation',d:'Cash nur ein Millionstel',asc:2,regel:{m:{cash:1e-6}},ziel:[1e18,1e35,1e60],lohn:{cash:1.5}},
 {id:'c4',n:'Cave-in',d:'Mine Upgrades wirken nicht',asc:2,regel:{mine:1},ziel:[1e25,1e50,1e75],lohn:{credit:1.25}},
 {id:'c5',n:'Bare Roots',d:'Boni aus dem Prestige Tree wirken nicht',asc:3,regel:{baum:1},ziel:[1e75,1e85,1e95],lohn:{dust:1.25}},
 {id:'c6',n:'Event Horizon',d:'Keine Autos, keine Runen-Buffs',asc:3,regel:{autos:1,runen:1},ziel:[1e25,1e27,1e29],lohn:{evo:1.25}}
];
/* Achievements: je Reihe ist nur der nächste Meilenstein sichtbar und wird von Hand abgeholt.
   feld: Pfad im Spielstand (oder wert: Funktion). Jeder Meilenstein gibt +b auf key, innerhalb einer Reihe addiert. {z} = Ziel */
const ACH=[
 {id:'presses',n:'Total Buttons Pressed',t:'Drücke {z} Buttons',feld:'presses',ziele:[100,1e3,1e4,1e5,1e6,1e7,1e8],key:'mult',b:.03},
 {id:'rolls',n:'Total Rune Rolls',t:'Rolle {z} Runen',feld:'rolls',ziele:[1e3,1e5,1e7,1e9,1e11,1e13,1e15],key:'speed',b:.02,u:s=>U.runes(s)},
 {id:'copies',n:'Total Rune Copies',t:'Sammle {z} Kopien',feld:'life.copies',ziele:[1e3,1e5,1e7,1e9,1e11,1e13,1e15],key:'dust',b:.05,u:s=>U.runes(s)},
 {id:'unique',n:'Unique Runes Discovered',t:'Entdecke {z} verschiedene Runen',wert:s=>Object.keys(s.disc).length,ziele:[5,10,15,20,25,30,35,41],key:'luck',b:.05,u:s=>U.runes(s)},
 {id:'maxed',n:'Maxed Runes',t:'Hab {z} Runen gleichzeitig voll',feld:'life.maxed',ziele:[3,8,14,20,26,32],key:'bulk',b:.03,u:s=>U.runes(s)},
 {id:'dust',n:'Total Rune Dust Earned',t:'Verdiene {z} Rune Dust',feld:'life.dust',ziele:[100,1e4,1e6,1e8,1e10,1e12,1e14],key:'dust',b:.05,u:s=>s.life.dust>0},
 {id:'depth',n:'Highest Mining Depth',t:'Erreiche Tiefe {z}',feld:'life.depth',ziele:[5,10,25,50,100,250,500,1000],key:'credit',b:.05,u:s=>U.mineJe(s)},
 {id:'ores',n:'Total Ores Mined',t:'Bau {z} Erze ab',feld:'life.ores',ziele:[100,1e3,1e4,1e5,1e6,1e7,1e8],key:'credit',b:.03,u:s=>U.mineJe(s)},
 {id:'geo',n:'Total Geodes Opened',t:'Öffne {z} Geoden',feld:'life.geo',ziele:[5,50,500,3000,15000,60000],key:'dmg',b:.05,u:s=>U.mineJe(s)},
 {id:'credits',n:'Total Mining Credits Earned',t:'Verdiene {z} Mining Credits',feld:'life.credits',ziele:[1e3,1e5,1e7,1e9,1e11,1e13],key:'credit',b:.03,u:s=>U.mineJe(s)},
 {id:'cash',n:'Highest Cash',t:'Besitze {z} Cash',feld:'max.0',ziele:[1e6,1e9,1e12,1e15,1e18,1e21,1e24,1e27,1e30,1e45,1e60,1e80,1e100],key:'cash',b:.1},
 {id:'mult',n:'Highest Multiplier',t:'Besitze {z} Multiplier',feld:'max.1',ziele:[1e3,1e6,1e9,1e12,1e15,1e18],key:'mult',b:.05,u:s=>s.max[1]>0},
 {id:'rebirth',n:'Highest Rebirth',t:'Besitze {z} Rebirth',feld:'max.2',ziele:[100,1e4,1e6,1e8,1e10,1e12],key:'rebirth',b:.05,u:s=>s.max[2]>0},
 {id:'super',n:'Highest Super Rebirth',t:'Besitze {z} Super Rebirth',feld:'max.3',ziele:[10,1e3,1e5,1e7,1e9],key:'super',b:.05,u:s=>s.max[3]>0},
 {id:'events',n:'Events Caught',t:'Aktiviere {z} Events',feld:'wcaught',ziele:[10,50,200,500],key:'frost',b:.03,u:s=>s.wcaught>0||!!s.wth},
 {id:'asc',n:'Ascensions',t:'Erreiche Ascension {z}',wert:s=>s.asc,ziele:ASC.map((_,i)=>i+1),key:'frost',b:.1,u:s=>U.asc(s)},
 {id:'chal',n:'Challenges Completed',t:'Schaffe {z} Challenge-Stufen',wert:s=>chalZahl(s),ziele:[1,3,6,10,14,18],key:'evo',b:.05,u:s=>s.asc>=2}
];
const autoAn=(s,id)=>!!s.tree[id]&&!s.autoAus[id];
/* Challenges mit regel.autos halten jede Automation an: Buttons, Prestige, Dust, Mine, Tree, Auto Drill, Mine-Ziele, Auto Equip, Auto Sell, Auto Enchant, Auto Open.
   Die Schalter selbst bleiben unberührt, danach läuft also alles wie vorher. */
const autosFrei=s=>!TEST.autosAus&&!regel(s).autos,autoLaeuft=(s,id)=>autoAn(s,id)&&autosFrei(s);
/* Was ist frei? */
const U={
 runes:s=>s.max[2]>=CFG.runeAt||s.winters>0||s.asc>0, winter:s=>s.max[0]>=CFG.winterAt||s.winters>0||s.asc>0,
 mine:s=>!!s.tree.f6, mineJe:s=>!!s.tree.f6||s.asc>0,
 asc:s=>s.asc>0||!!s.ascFrei||!!s.tree.f10,dungeon:s=>s.asc>=DCFG.ab,
 stat:(s,i)=>(STATS[i].asc||0)<=s.asc&&(!STATS[i].braucht||!!s.tree[STATS[i].braucht]),
 pool:(s,p)=>TEST.pools||(POOLS[p].asc||0)<=s.asc&&(!POOLS[p].braucht||!!s.tree[POOLS[p].braucht]),
 auto:(s,i)=>!!STATS[i].auto&&autoLaeuft(s,STATS[i].auto),
 hands:s=>s.tree.q3?5:s.tree.q1?4:s.tree.h3?3:s.tree.f15?2:1
};
/* sv: Fassung des Spielstands. Ohne sv stammt er aus der Zeit vor Mining Credits, Rune Dust und Ascension.
   max, presses, rolls, winters, frostTot, wcaught, life, index, dg, disc, ach und chalDone gelten für immer, alles andere setzt eine Ascension zurück. */
/* FV: Format von Spielstand, Code und Datei. SV: innerer Aufbau. Beide steigen, sobald eine ältere Fassung den Stand nicht mehr vollständig versteht:
   Fassungen bis SV 3 lehnen v 2 beim Import ab, statt neue Teile still wegzuwerfen. */
const FV=2,SV=9;
/* Ziele vor SV 5: Prestige Points je Ascension und Yin/Yang je Dao. Wer sie schon erreicht hatte, behält das beim Laden, auch wenn das Ziel jetzt höher liegt. */
const ZIEL4={pp:[2e5,5e11,1e16,1e20,5e20,1e32],dao:[2500,1.6e6,8.4e9,8.1e10,4e11,3.4e14,2e15,1.4e16,1.3e19,6.2e19,3.6e20,3.9e23,2.1e24,8.7e24,3.8e25,3e28,1e29,4.8e29,2.6e30,1.6e31]};
function ziele4(n){const a=ASC[n.asc],y=n.yy;if(a&&n.ascPP>=ZIEL4.pp[n.asc])n.ascPP=Math.max(n.ascPP,a.pp);
 if(n.cond>0)n.condDust=Math.max(n.condDust,COND.start*Math.pow(n.cond,1/COND.exp)); // Condense beginnt seit SV 5 später, alte Punkte bleiben und es geht direkt danach weiter
 if(y.rang<YIN.ziel.length&&Math.min(...y.geld)>=ZIEL4.dao[y.rang])y.geld=y.geld.map(v=>Math.max(v,YIN.ziel[y.rang]));}
/* Ziele von Ascension 1 bis 5 bis zum 29.12.2026 [Prestige Points, Tiefe]. Wer sie beim ersten Laden danach schon erfüllt hatte, darf diese eine Ascension
   noch zu den alten Zielen auslösen (zielAlt = Nummer der Ascension, für die sie gelten, 0 = keine). zielV fehlt in Ständen von davor.
   ZIEL7 galt wenige Stunden (zielV 1). Dort war bei Ascension 1 und 4 die Tiefe die letzte Hürde, das soll sie nie sein: Die Mine läuft nebenbei, gewartet wird auf Prestige Points. */
const ZIEL6=[[6e7,18],[2e29,58],[2e37,108],[4e50,136],[2.5e51,170]],ZIEL7=[[3e9,25],[1e30,100],[2e39,240],[5e50,440],[1e58,1200]],ZIELV=2;
const ascZiel=s=>{const a=ASC[s.asc],z=s.zielAlt===s.asc+1&&ZIEL6[s.asc];return z?{...a,pp:z[0],tiefe:z[1]}:a;};
/* Yin & Yang – vorläufige Balance. Preise pro Seite, Reihenfolge ist Teil des Saves. */
const YIN={
 ab:6, packs:5, balance:5, voll:10, ziel5:4e11, // Grundpreis je Roll
 ziel:[2500,1.6e6,8.4e9,8.1e10,4e11,3.5e14,3e15,1e17,2.5e20,2.5e21,2.8e22,4.5e25,7e26,2.5e27,1.15e28,2.3e31,4.1e32,2.4e34,3e35,1.2e37],
 // Produktion, permanente Boni, Freischaltung
 rang:[
 [3,{cash:3,mult:2}],[3,{rebirth:2,super:2}],[4,{frost:2,credit:2},'Empowerment'],
 [3,{luck:2,speed:1.5,dust:2}],[5,{evo:2,frost:2},'Yin & Yang Runes · 50 / 50'],
 [3,{yl:2,bulk:1.5,cash:5}],[4,{dmg:2,credit:3,resp:1.25}],[3,{trans:2,evo:3,super:3}],
 [4,{dust:3,luck:2,runeeff:1.15}],[5,{ys:2,frost:3},'Je 100 % Produktion · Auto Buy'],
 [3,{sing:2,trans:2,evo:5}],[4,{yb:2,luck:3,speed:2}],[3,{dmg:5,credit:5,resp:1.25}],
 [4,{cash:10,mult:5,rebirth:5,super:5}],[5,{cond:2,runeeff:1.2},'Erweiterte Upgrades'],
 [3,{yl:3,ys:2,dust:5}],[4,{frost:5,trans:3,sing:2}],[4,{bulk:3,luck:5,speed:3}],
 [5,{cond:2,dust:5,runeeff:1.25},'Eternal Flow'],[10,{yl:5,yb:3,ys:3,frost:10,sing:5}]],
 // Name, Preis, Wachstum, Cap, ab Dao, Faktor, letzter Dao (ohne Angabe für immer)
 lokal:[
 ['Essence I',10,2.5,10,0,2],['Essence II',2765,1.65,15,2,1.5],
 ['Essence III',4.84e8,1.34,25,5,1.25],['Essence IV',4.61e12,1.19,40,8,1.15],
 ['Essence V',7.42e16,1.095,75,11,1.08],['Essence VI',5.72e21,1.048,125,15,1.04],
 ['Pure Essence',50,4,10,0,'+1 Basis'],['Resonance',1e6,2,20,3,'+5 % Gegenseite'],['Dao Affinity',1e11,1.8,25,6,'+2 % Produktion'],
 ['Eternal Flow',1e35,1.5,10,19,1.25,19]], // hält Dao 19 in Bewegung. In Dao 20 würde es den Harmony River von rund 20 auf 2 h kürzen, siehe DAO19-UND-ETA.md
 emp:[
 [['frost',1.15,20],['dust',1.15,25],['luck',1.08,20],['trans',1.1,15],['sing',1.08,15],['cond',1.05,10]],
 [['cash',1.25,25],['mult',1.15,20],['rebirth',1.12,20],['super',1.1,15],['evo',1.1,15],['credit',1.2,20]]],
 empPreis:[1e7,2e8,5e10,4e13,1e16,1e23],empAb:[3,3,4,5,6,15],empF:4,
 // Gemeinsamer Preis in beiden Währungen, in Vielfachen eines Rolls
 skills:[['Luck',4,20,'×1,15'],['Speed',3,20,'×1,10'],['Bulk',10,10,'+1'],['Efficiency',2,20,'−1 % Preis']],skillF:5,
 neu:9, // ab diesem Platz neue seltene Runen, erst ab Ascension 7
 odds:[2,10,50,250,1e3,1e4,1e5,1e6,1e7,7e11,2.4e12],cap:[500,300,150,60,30,10,4,2,1,5,3],dust:[1,2,5,15,50,200,1000,5000,20000,5e6,1e7],
 /* Boni [Wert, Faktor bei voller Rune, Kopien bis voll], linear, jeder mit eigenem Cap, der erste ist der Hauptbonus. cap oben = Kopien, bis die ganze Rune voll ist */
 runen:[[
 ['Shadow',[['yin',2,500]]],
 ['Mist',[['dust',1.5,300],['yin',1.5,150]]],
 ['Eclipse',[['luck',1.4,150],['frost',2,100],['yin',1.5,75]]],
 ['Silence',[['frost',3,60],['dust',1.5,40],['yin',2,30]]],
 ['Phantom',[['trans',2,30],['frost',3,20],['sing',1.5,20],['yin',2,15]]],
 ['Lunar',[['sing',2,10],['trans',2,10],['dust',2,5],['luck',1.25,5],['yin',2,5]]],
 ['Abyssal',[['runeeff',1.15,4],['frost',5,4],['trans',3,4],['sing',2,2],['yin',3,2]]],
 ['Eternal Night',[['yang',2,2],['yin',3,2],['dust',3,2],['sing',3,2],['frost',5,1],['luck',1.5,1],['gluck',2,2],['gspeed',1.5,2]]],
 ['Primordial Yin',[['beide',3,1],['yin',3,1],['frost',10,1],['trans',5,1],['sing',3,1],['dust',5,1],['bulk',1.25,1]]],
 ['Hollow Moon',[['yin',2,5],['trans',5,5],['frost',5,4],['yl',1.5,4],['cond',1.5,3]]],
 ['Tai Yin',[['beide',2,3],['gluck',1.25,3],['sing',3,3],['frost',10,2],['dust',5,2]]]],[
 ['Light',[['yang',2,500]]],
 ['Spark',[['cash',10,300],['yang',1.5,150]]],
 ['Radiance',[['mult',10,150],['cash',50,100],['yang',1.5,75]]],
 ['Solar',[['rebirth',10,60],['mult',10,40],['yang',2,30]]],
 ['Flame',[['super',10,30],['rebirth',10,20],['dmg',2,20],['yang',2,15]]],
 ['Dawn',[['evo',5,10],['super',10,10],['dmg',3,5],['credit',2,5],['yang',2,5]]],
 ['Celestial Sun',[['dmg',5,4],['credit',5,4],['cash',1000,4],['evo',5,2],['yang',3,2]]],
 ['Eternal Day',[['yin',2,2],['yang',3,2],['mult',100,2],['super',25,2],['evo',10,1],['dmg',5,1],['gbulk',2,2],['geff',1.5,2]]],
 ['Primordial Yang',[['beide',3,1],['yang',3,1],['cash',1e6,1],['mult',1e3,1],['rebirth',100,1],['super',50,1],['evo',10,1]]],
 ['Zenith Crown',[['yang',2,5],['cash',100,5],['evo',5,4],['credit',5,4],['ys',1.5,3]]],
 ['Tai Yang',[['beide',2,3],['gspeed',1.25,3],['rebirth',50,3],['dmg',10,2],['evo',10,2]]]]]
};
const yyNeu=()=>({rang:0,seite:0,auto:[true,true,true],autoZeit:0,geld:[0,0],up:[[],[]],emp:[[],[]],skill:[],kopien:[[],[]],roll:-1,rest:0,tree:{},fluss:flussNeu(),wechsel:0,wZeit:0});
function yyLesen(o){
 const y=yyNeu();if(!o||typeof o!=='object')o={};
 const z=(v,max=ZMAX)=>Number.isFinite(v)?Math.min(max,Math.max(0,v)):0;
 y.rang=Math.floor(z(o.rang,YIN.ziel.length));y.seite=y.rang>=YIN.voll||y.rang>=YIN.balance&&!Array.isArray(o.auto)?2:Math.floor(z(o.seite,y.rang>=YIN.balance?2:1));
 y.auto=y.auto.map((_,i)=>o.auto?.[i]!==false);y.autoZeit=z(o.autoZeit,1);spaetLesen(y,o);
 for(const j of [0,1]){
  y.geld[j]=z(o.geld?.[j]);
  y.up[j]=YIN.lokal.map((a,i)=>yyOffen(y,i)?Math.floor(z(o.up?.[j]?.[i],yyCap(y,i))):0);
  y.emp[j]=YIN.emp[j].map((a,i)=>y.rang>=YIN.empAb[i]?Math.floor(z(o.emp?.[j]?.[i],a[2])):0);
  y.kopien[j]=YIN.cap.map((_,i)=>y.rang>=YIN.packs?Math.floor(z(o.kopien?.[j]?.[i])):0);
 }
 if(y.rang>=YIN.packs){
  y.skill=YIN.skills.map((a,i)=>Math.floor(z(o.skill?.[i],a[2])));
  if([0,1].includes(o.roll))y.roll=o.roll;y.rest=z(o.rest,1);
 }
 return y;
}
const yyOffen=(y,i)=>{const u=YIN.lokal[i];return y.rang>=u[4]&&!(y.rang>u[6]);};
/* Level-Cap eines lokalen Upgrades. Essence I bis VI steigen durch den Dao Tree */
const yyCap=(y,i)=>YIN.lokal[i][3]+(i<6?dtBoni(y).lv:0);
/* yyFaktor: Bonus b der Rune i auf Seite j, 0 = Hauptbonus. yyProd: alle Runen zusammen auf die Produktion einer Seite */
const yyFaktor=(y,j,i,b=0)=>{const[k,f,c]=YIN.runen[j][i][1][b],n=Math.min(c,y.kopien[j][i]||0);
 // Nur lokale Produktion vorziehen. Ab der zweiten Kopie bis zum bisherigen Maximum weiter steigern.
 if(n>0&&c>1&&(k==='yin'||k==='yang'||k==='beide'))return 1+(f-1)*(.25+.75*(n-1)/(c-1));
 return 1+(f-1)*n/c;};
const YYPROD=[0,1].map(z=>YIN.runen.flatMap((l,j)=>l.flatMap((r,i)=>r[1].flatMap(([k],b)=>k==='beide'||k===(z?'yang':'yin')?[[j,i,b]]:[]))));
const yyProd=(y,z)=>{const x=1+dtBoni(y).runp;return YYPROD[z].reduce((p,[j,i,b])=>y.kopien[j][i]?p*(1+(yyFaktor(y,j,i,b)-1)*x):p,1);};
const yyPermanent=[{beide:1}];
for(const [f,m] of YIN.rang){
 const b={...yyPermanent.at(-1)};b.beide*=f;
 for(const k in m)b[k]=(b[k]||1)*m[k];yyPermanent.push(b);
}
/* Global Rune Effect: Eternal Day und Harmony River. Direkt aus dem Spielstand gerechnet, hängt also von keinem anderen Bonus ab. */
const globalEffekt=s=>s.asc<YIN.ab||!s.yy?1:yyFaktor(s.yy,1,7,7)*flussBoni(s.yy).geff;
const effY=y=>yyFaktor(y,1,7,7)*flussBoni(y).geff;
/* Bonus außerhalb von Yin & Yang, samt Global Rune Effect. Die Produktion von Yin und Yang bleibt davon frei, sonst hinge jedes Dao an diesen Funden. */
const yyBonus=(y,j,i,b)=>{const k=YIN.runen[j][i][1][b][0],f=yyFaktor(y,j,i,b);return KEYTXT[k]&&!GLOBALE.includes(k)?1+(f-1)*effY(y):f;};
const yyPlus=(y,k)=>[0,1].reduce((p,j)=>p*yyFaktorVon(y,j,k),1),yyFaktorVon=(y,j,k)=>YIN.runen[j].reduce((p,[,l],i)=>y.kopien[j][i]?l.reduce((q,x,b)=>x[0]===k?q*yyFaktor(y,j,i,b):q,p):p,1);
function yyBoni(y,fn){
 const b=yyPermanent[y.rang];
 for(const k in b)if(KEYTXT[k]&&k!=='cond')fn(k,b[k],'Dao');
 for(const j of [0,1]){
  for(let i=0;i<YIN.emp[j].length;i++)if(y.emp[j][i]){
   const [k,f]=YIN.emp[j][i];if(KEYTXT[k]&&k!=='cond')fn(k,f**y.emp[j][i],j?'Yang':'Yin');
  }
  YIN.runen[j].forEach(([n,l],i)=>{if(y.kopien[j][i])l.forEach(([k],b)=>{if(KEYTXT[k])fn(k,yyBonus(y,j,i,b),n);});});
 }
}
function yySpezial(s,key){
 if(s.asc<YIN.ab||!s.yy)return 1;
 const y=s.yy;
 return key==='cond'?(yyPermanent[y.rang].cond||1)*YIN.emp[0][5][1]**(y.emp[0][5]||0)*RX.cond:
 (yyPermanent[y.rang].runeeff||1)*yyFaktor(y,0,6);
}
/* Diese Upgrades multiplizieren die Produktion mit ihrem Faktor: Essence I bis VI und Eternal Flow */
const yyMalUp=i=>i<6||i===9;
/* Alle Quellen der Produktion einer Seite: fn(Herkunft, Faktor). yyRate() multipliziert sie, das Stat Breakdown zeigt sie. */
function yyQuellen(y,j,fn){
 const a=y.up[j],t=dtBoni(y),h=flussBoni(y);let u=(1+(1+t.pure)*(a[6]||0))*(1+(.05+t.reso)*(y.up[1-j][7]||0))*(1+(.02+t.aff)*(a[8]||0));
 for(let i=0;i<YIN.lokal.length;i++)if(a[i]&&yyMalUp(i))u*=YIN.lokal[i][5]**a[i];
 fn('Dao',yyPermanent[y.rang].beide);fn('Upgrades',u);fn('Yin- und Yang-Runen',yyProd(y,j));fn('Dao Tree',(1+t.rang*y.rang)*t.beide*(j?t.yang:t.yin));fn(HARMONY.name+'s',h.beide*(j?h.yang:h.yin));fn('Hauptspiel',E?E.dao:1);fn('Resonance',j?RX.yang:RX.yin);
}
const yyRate=(y,j)=>mal1(yyQuellen,y,j);
function yyDaten(y){
 const p=yyPermanent[y.rang],a=y.skill;
 const t=dtBoni(y),G=globalRunen();
 return {luck:1.15**(a[0]||0)*(p.yl||1)*t.yl*yyPlus(y,'yl')*G.luck*RX.yl,speed:1.1**(a[1]||0)*(p.ys||1)*t.ys*yyPlus(y,'ys')*G.speed*RX.ys,bulk:(1+(a[2]||0))*(p.yb||1)*t.yb*G.bulk,preis:Math.round(YIN.ziel5*(1-.01*(a[3]||0))*t.preis)};
}
const yyChance=(i,l)=>Math.min(1,(i===8?Math.min(l,2):l)/YIN.odds[i]);
function yyAnteil(y,j){
 if(y.rang>=YIN.voll)return 1;
 return y.seite===2&&y.rang>=YIN.balance?.5:+(y.seite===j);
}
// Nur vor Dao 10 freigeschaltete Käufe. Produktionsaufbau zuerst,
// Nebenkäufe aus kleinem Budget. Die letzten 5 % jeder Seite bleiben geschützt.
function yyAuto(y){
 const ziel=YIN.ziel[y.rang]||Infinity;
 const frei=j=>y.geld[j]<ziel*.95;
 const t=dtBoni(y).auto,geht=i=>YIN.lokal[i][4]<YIN.voll||i===4&&!!t.e5||i===5&&!!t.e6||i===9;
 if(y.auto[0])for(let j=0;j<2;j++)if(frei(j))yyAlle(y,j,geht,!!t.klug);
 const budget=y.geld.map((v,j)=>frei(j)?v*.05:0);
 if(y.auto[1])for(let j=0;j<2;j++)for(let i=0;i<YIN.empAb.length;i++){
  if(YIN.empAb[i]>=YIN.voll&&!t.emp)continue;
  const q=yyAngebot(y,'emp',j,i);
  if(q.preis<=budget[j]&&yyKauf(y,'emp',j,i))budget[j]-=q.preis;
 }
 if(y.auto[2])for(let i=0;i<YIN.skills.length;i++){
  const q=yyAngebot(y,'skill',0,i);
  if(q.preis<=Math.min(...budget)&&yyKauf(y,'skill',0,i)){budget[0]-=q.preis;budget[1]-=q.preis;}
 }
}
function yyTick(s,dt){
 const y=s.yy;
 for(const j of [0,1])if(yyAnteil(y,j))y.geld[j]=plus(y.geld[j],dt*yyRate(y,j)*yyAnteil(y,j));
 flussTick(s,dt);
 if(y.rang>=YIN.voll&&(y.autoZeit+=dt)>=1){y.autoZeit%=1;yyAuto(y);}
 if(y.wechsel&&dtBoni(y).auto.pack&&y.roll>=0&&(y.wZeit+=dt)>=300){y.wZeit=0;y.roll=1-y.roll;}
 const j=y.roll;if(j<0||y.rang<YIN.packs)return;
 const d=yyDaten(y),a=y.rest+dt*d.speed*d.bulk,n=Math.min(Math.floor(a),Math.floor(y.geld[j]/d.preis));
 y.rest=Math.min(1,a-n);if(n<1)return;zaehlRolls(s,ROLLPACKS-2+j,n);
 y.geld[j]=Math.max(0,y.geld[j]-n*d.preis);
 for(let i=0;i<YIN.odds.length;i++){
  if(i>=YIN.neu&&s.asc<NEUAB)break;
  const hits=sample(n,yyChance(i,d.luck));if(!hits)continue;
  const alt=y.kopien[j][i]||0;y.kopien[j][i]=plus(alt,hits);if(i>=YIN.neu)neuFund(s,'y'+j+'_'+i);if(i===7&&alt<YIN.cap[i])dgNeu();
  const rest=hits-Math.max(0,YIN.cap[i]-alt);
  if(rest>0)gibDust(s,rest*YIN.dust[i]*E.dust);
 }
}
const yyBereit=y=>y.rang<YIN.ziel.length&&Math.min(...y.geld)>=YIN.ziel[y.rang];
function yyRang(s){
 const y=s.yy;if(s.asc<YIN.ab||!yyBereit(y))return false;
 const halt=dtBoni(y).behalt;s.yy={...yyNeu(),up:y.up.map(l=>halt?l.map((v,i)=>i<6?Math.floor((v||0)*halt):0):[]),tree:y.tree,fluss:y.fluss,wechsel:y.wechsel,wZeit:y.wZeit,rang:y.rang+1,auto:y.auto,seite:y.rang+1===YIN.balance||y.rang+1>=YIN.voll?2:y.seite,kopien:y.kopien};E=compute(s);return true;
}
function yyAngebot(y,typ,j,i){
 const skill=typ==='skill',a=skill?y.skill:y[typ][j],l=a[i]||0;
 let cap,ab,preis;
 if(skill){cap=YIN.skills[i][2];ab=YIN.packs;preis=YIN.skills[i][1]*YIN.ziel[ab-1]*YIN.skillF**l;}
 else if(typ==='emp'){cap=YIN.emp[j][i][2];ab=YIN.empAb[i];preis=YIN.empPreis[i]*YIN.empF**l;}
 else{const u=YIN.lokal[i];cap=yyCap(y,i);ab=yyOffen(y,i)?u[4]:y.rang<u[4]?u[4]:99;preis=Math.ceil(u[1]*u[2]**l);}
 return {a,l,cap,ab,preis,kann:y.rang>=ab&&l<cap&&(skill?Math.min(...y.geld):y.geld[j])>=preis};
}
function yyKauf(y,typ,j,i){
 const q=yyAngebot(y,typ,j,i);if(!q.kann)return false;
 y.geld[j]-=q.preis;if(typ==='skill')y.geld[1-j]-=q.preis;q.a[i]=q.l+1;return true;
}
/* geht(i): welche Upgrades. klug: statt des billigsten zuerst das mit dem meisten Produktionszuwachs je Preis */
const yyZuwachs=(y,j,i,l)=>yyMalUp(i)?Math.log(YIN.lokal[i][5]):i===6?Math.log1p((1+dtBoni(y).pure)/(1+(1+dtBoni(y).pure)*l)):i===7?Math.log1p(.05/(1+.05*l)):Math.log1p(.02/(1+.02*l));
function yyAlle(y,j,geht=()=>true,klug=false){
 for(;;){
  let pick=-1,best=Infinity;
  for(let i=0;i<YIN.lokal.length;i++){
   if(!geht(i))continue;
   const q=yyAngebot(y,'up',j,i),w=klug?q.preis/yyZuwachs(y,j,i,q.l):q.preis;if(q.kann&&w<best){best=w;pick=i;}
  }
  if(pick<0)break;yyKauf(y,'up',j,pick);
 }
}

/* ---- Zeiten für die Statistik ----
   ab: Spielzeit, seit der mitgeschrieben wird (alte Stände wissen nichts von früher). off: davon offline. asc: Dauer bis zur jeweiligen Ascension.
   rbAb: Spielzeit beim letzten Rebirth, null = unbekannt. Gezählt werden nur Rebirths, deren Anfang auch bekannt ist. */
const zeitNeu=ab=>({ab,off:0,asc:{},rbAb:null,rbN:0,rbSum:0,rbMin:0,rbLetzt:0});
function zeitLesen(o,t){const z=(v,b=t)=>typeof v==='number'&&v>=0?Math.min(v,b):0,n=zeitNeu(t);if(!o||typeof o!=='object'||!(o.ab>=0))return n;
 for(const k of['ab','off','rbN','rbSum','rbMin','rbLetzt'])n[k]=k==='rbN'?Math.floor(z(o.rbN,1e9)):z(o[k]);n.off=Math.min(n.off,t-n.ab);n.rbAb=typeof o.rbAb==='number'&&o.rbAb>=0&&o.rbAb<=t?o.rbAb:null;
 for(let i=1;i<=ASC.length;i++)if(o.asc&&o.asc[i]>0)n.asc[i]=z(o.asc[i]);return n;}
function zeitRebirth(s){const z=s.zeit,d=s.t-z.rbAb;if(z.rbAb!==null&&d>=0){z.rbN++;z.rbSum+=d;z.rbLetzt=d;z.rbMin=z.rbN>1?Math.min(z.rbMin,d):d;}z.rbAb=s.t;}

function newState(){return{yy:yyNeu(),v:FV,sv:SV,mode:'stats',t:0,last:Date.now(),st:STATS.map(()=>0),max:STATS.map(()=>0),presses:0,runT:0,fastWinter:1e9,
 winters:0,frost:0,frostTot:0,tree:{},runes:{},pools:[0],rolls:0,acc:0,
 mine:{d:1,at:1,q:0,ores:ORES.map(()=>0),up:{},grid:[],geo:0,broken:0,tgt:null},credits:0,index:{},dg:dgNeuStand(),
 dust:0,dustUp:{},disc:{},ach:{},life:{copies:0,ores:0,geo:0,credits:0,dust:0,depth:0,maxed:0},
 ewig:0,komfort:komfortNeu(),neu:{},asc:0,ascFrei:0,zielV:ZIELV,zielAlt:0,ascPP:0,ascT:0,trans:0,transTot:0,transAn:0,sing:0,fusion:{},chal:null,chalDone:{},autoAus:{},mineAuto:{ziel:'',idx:0},cond:0,condDust:0,condN:0,
 wth:null,wNext:CFG.weatherFirst,wcaught:0,zeit:zeitNeu(0),rz:rollsNeu(0),res:resNeu(),zen:zenNeu()};}

/* Sieht das nach einem Spielstand aus? (Import und Start) */
const zuNeu=o=>!!o&&typeof o==='object'&&(o.v>FV||o.sv>SV);
const istStand=o=>!!o&&typeof o==='object'&&!zuNeu(o)&&o.v>=1&&Array.isArray(o.st);
/* Was beim letzten mergeState() nicht zu retten war, in Worten */
let pruefNotiz=[];
/* Übernimmt v, wo es zum Typ der Vorgabe d passt. Unbekannte Felder bleiben erhalten. */
function uebernimm(d,v){
 if(v===undefined||v===null)return d;
 if(Array.isArray(d)){
  if(!Array.isArray(v))return d;
  return d.length&&typeof d[0]==='number'?d.map((x,i)=>typeof v[i]==='number'?v[i]:x).concat(v.slice(d.length)):v;
 }
 if(d&&typeof d==='object'){
  if(typeof v!=='object'||Array.isArray(v))return d;
  const r={...v};for(const k in d)r[k]=uebernimm(d[k],v[k]);return r;
 }
 return d===null||typeof v===typeof d?v:d;
}
/* Macht aus einem alten, fremden oder beschädigten Spielstand einen gültigen: neue Felder kommen dazu,
   negative, unendliche und unbekannte Einträge fliegen raus. */
function mergeState(o){
 if(zuNeu(o))throw Error('Der Spielstand stammt aus einer neueren Version des Spiels.');
 pruefNotiz=[];
 const n=uebernimm(newState(),o),neu=newState(),alt=!(o.sv>=2);
 const zahl=(v,d=0)=>typeof v==='number'&&v>=0?Math.min(v,ZMAX):d;
 const ganz=(v,min,max)=>Math.min(max,Math.max(min,Math.floor(zahl(v,min))));
 const stufen=(m,def)=>{const r={};for(const k in m){const max=def(k),v=Math.floor(m[k]);if(max&&v>0)r[k]=Math.min(max,v);}return r;};
 for(const k of['t','presses','runT','fastWinter','winters','frost','frostTot','rolls','wNext','wcaught','credits','dust','ascPP','ascT','trans','transTot','sing','cond','condDust','condN'])n[k]=zahl(n[k],neu[k]);
 for(const k in neu.life)n.life[k]=zahl(n.life[k]);
 n.asc=ganz(n.asc,0,ASC.length);
 n.st=neu.st.map((_,i)=>zahl(n.st[i]));n.max=neu.max.map((_,i)=>zahl(n.max[i]));n.acc=zahl(n.acc)%1;n.wNext=Math.min(n.wNext,CFG.weatherMax);
 n.runes=stufen(n.runes,k=>runeOk(k)&&ZMAX); // zählt über den Cap hinaus weiter
 n.disc=stufen(n.disc,k=>runeOk(k)&&1);for(const k in n.runes)n.disc[k]=1;
 n.ewig=n.asc>=ETERNITY.ab?ganz(n.ewig,0,ewGrenze()):0; // auch über ETERNITY.cap: Früher Erreichtes bleibt
 n.komfort=komfortLesen(o.komfort);
 if(alt){ // Stand von früher: das gekaufte alte Upgrade "Ascension" erfüllt die Voraussetzungen für Ascension 1
  n.ascFrei=n.tree.f17||o.ended?1:0;n.ascPP=n.frostTot;}
 n.ascFrei=n.ascFrei?1:0;
 if(n.autoDust===false)n.autoAus.h2=1;if(n.autoMine===false)n.autoAus.k2=1;delete n.autoDust;delete n.autoMine; // früher zwei einzelne Schalter
 n.autoAus=stufen(n.autoAus,k=>(AUTOS.includes(k)||k==='drill')&&1);
 n.tree=stufen(n.tree,k=>{const u=TREE.find(u=>u.id===k);return u&&(u.max||1);});
 n.dustUp=stufen(n.dustUp,k=>DUSTUP.find(u=>u.id===k)?.max);
 n.ach=stufen(n.ach,k=>ACH.find(a=>a.id===k)?.ziele.length);
 n.fusion=stufen(n.fusion,k=>runeOk(k)&&!runeDef(k).all&&fusMax(n));
 n.chalDone=stufen(n.chalDone,k=>CHAL.find(c=>c.id===k)?.ziel.length);
 {const c=n.chal&&CHAL.find(c=>c.id===n.chal.id);n.chal=c&&c.asc<=n.asc&&(n.chalDone[c.id]||0)<c.ziel.length?{id:c.id}:null;}
 if(!TRANS.anteile.includes(n.transAn))n.transAn=0;
 n.pools=[...new Set(n.pools)].filter(p=>Number.isInteger(p)&&POOLS[p]&&U.pool(n,p)).slice(0,U.hands(n));if(!n.pools.length)n.pools=[0];
 if(n.mode!=='runes'||!U.runes(n))n.mode='stats';
 const m=n.mine;m.up=stufen(m.up,k=>{const u=FORGE.find(u=>u.id===k);return u&&u.max;});
 m.ores=ORES.map((_,i)=>zahl(m.ores[i]));m.geo=zahl(m.geo);
 if(!o.index)n.index={...m.ores.map(Math.floor)}; // vor dem Ore Index: mit dem beginnen, was der Stand noch weiß
 n.index=stufen(n.index,k=>(k==='s'||/^\d+$/.test(k)&&!!ORES[k])&&ZMAX);
 n.res=resLesen(o.res);n.zen=zenLesen(o.zen);n.yy=yyLesen(o.yy);if(!(o.sv>=5))ziele4(n);n.dg=dgMerge(n.dg,o.dg);neuLesen(n);m.broken=zahl(m.broken);
 m.d=ganz(m.d,1,CFG.tiefeMax[CFG.tiefeMax.length-1]);m.at=ganz(m.at,1,m.d);m.q=Math.min(zahl(m.q),quota(m.d));m.grid=wandPruef(m.grid);m.tgt=null;
 {const z=(o.zielV>=1?ZIEL7:ZIEL6)[n.asc];const erfuellt=o.zielV>=1&&n.zielAlt===n.asc+1||!(o.zielV>=ZIELV)&&!!z&&n.ascPP>=z[0]&&m.d>=z[1];n.zielAlt=z&&erfuellt?n.asc+1:0;n.zielV=ZIELV;}
 if(alt){ // Erze werden zu Mining Credits, die Lebenszeit-Werte starten mit dem, was der alte Stand noch weiß
  const c=Math.floor(m.ores.reduce((a,x,i)=>a+x*(ORES[i]?ORES[i].wert:0),0));n.credits=zahl(c);m.ores=ORES.map(()=>0);
  let kopien=0;for(const k in n.runes)kopien+=n.runes[k];
  Object.assign(n.life,{copies:kopien,ores:m.broken,geo:m.geo,credits:n.credits,depth:n.tree.f6?m.d:0,maxed:cappedCount(n)});
 }
 n.zeit=zeitLesen(o.zeit,n.t);n.rz=rollsLesen(o.rz,n);n.v=FV;n.sv=SV;{const a=o.mineAuto||{};n.mineAuto={ziel:a.ziel==='s'||/^\d+$/.test(a.ziel)&&ORES[a.ziel]?String(a.ziel):'',idx:a.idx?1:0};}sellNachtrag(n);const w=n.wth;n.wth=w&&WEATHER.some(x=>x.id===w.id)&&zahl(w.left)>0?{id:w.id,left:Math.min(w.left,CFG.weatherDur),hit:!!w.hit}:null;
 return n;
}
/* Die Wand bleibt beim Laden stehen, sonst würfelt Neuladen sie neu. Ist etwas daran ungültig, wächst sie neu. */
function wandPruef(g){const zahl=(v,b)=>typeof v==='number'&&v>=0&&v<=b;if(!Array.isArray(g)||g.length!==CFG.felder)return[];
 const n=g.map(t=>t&&(t.k===undefined&&t.hp===0||TILEHP[t.k]||Number.isInteger(t.k)&&ORES[t.k])&&zahl(t.hp,t.hp?t.mx*1.001:0)&&(t.hp?zahl(t.mx,ZMAX):zahl(t.re,60)&&zahl(t.mx??1,ZMAX))?{k:t.k,hp:Math.min(t.hp,t.mx||1),mx:t.mx||1,...(t.hp?{}:{re:t.re}),...(zahl(t.u,1)&&t.u<1?{u:t.u}:{}),...(t.kr===1||t.kr===CFG.krit?{kr:t.kr}:{})}:null);
 return n.includes(null)?[]:n;}
const runeOk=k=>k==='secret'||/^\d+_\d+$/.test(k)&&!!POOLS[k.split('_')[0]]?.runes[k.split('_')[1]];
const rid=(p,i)=>p+'_'+i;
/* Die Tabellen ändern sich nie, deshalb wird jede Id nur einmal zerlegt. Offline fragt das Spiel hier millionenfach nach. */
/* Aus der Tabelle wird je Rune {id, n, x, b: [{k, max, cap, per}], cap, all, ex}: per = Zuschlag je Kopie, cap = Kopien, bis alles voll ist, all = hat All Stats */
const runeBau=(id,[n,x,b,ex={}])=>({id,n,x,ex,b:b.map(([k,max,cap])=>({k,max,cap,per:(max-1)/cap})),cap:Math.max(...b.map(z=>z[2])),all:b.some(z=>z[0]==='all')});
POOLS.forEach((P,p)=>{P.runes=P.runes.map((r,i)=>runeBau(rid(p,i),r));});
const GLITCH=runeBau('secret',SECRET),RUNEN=[...POOLS.flatMap(P=>P.runes),GLITCH];
const RUNEDEF=new Map(RUNEN.map(d=>[d.id,d]));
const runeDef=id=>RUNEDEF.get(id);
const DUP=Object.fromEntries(DUSTUP.map(u=>[u.id,u]));
const dustZuschlag=(s,id)=>1+DUP[id].p*(s.dustUp[id]||0);
/* Cap und Buffs einer Rune samt Rune Capacity, Rune Power, Fusion und Rune Effect. Runen mit All Stats bleiben davon unberührt.
   Rune Capacity hebt den Cap jedes einzelnen Bonus, der Zuschlag je Kopie bleibt gleich. */
const capMal=(s,d,cap)=>d.all?cap:Math.floor(cap*dustZuschlag(s,'cap')+1e-9);
function runeCap(s,id){const d=runeDef(id);return capMal(s,d,d.cap);}
const RUNENEFFEKT=[1];ASC.forEach((a,i)=>RUNENEFFEKT.push(RUNENEFFEKT[i]*(a.boni.runeeff||1)));
/* Werte des Hauptspiels, auf die Relic Runes wirken */
const RELHAUPT=['gluck','dust','luck','sing','runeeff','frost','trans','credit'];
const runenEffekt=s=>RUNENEFFEKT[s.asc]*condEffekt(s)*yySpezial(s,'runeeff')*relik(s.dg,'runeeff')*globalEffekt(s);
const fusPer=s=>s.tree.q4?FUSION.per2:FUSION.per; // Prestige Tree: Perfect Fusion
const runeKraft=(s,d)=>d.all?1:dustZuschlag(s,'power')*(1+fusPer(s)*(s.fusion[d.id]||0))*runenEffekt(s);
/* Alle Boni einer Rune mit diesen Kopien: [{k, f = Faktor jetzt, voll}]. runeBuff: nur einer davon, 0 = Hauptbonus */
function runeBoni(s,id){const d=runeDef(id),n=s.runes[id]||0,p=runeKraft(s,d),o=overcap(s,d);return d.b.map(b=>{const c=capMal(s,d,b.cap),x=b.per*Math.min(c,n)*(GLOBALE.includes(b.k)?1:p),ov=OVERCAP.nie.has(b.k)?1:o;return{k:b.k,f:1+x*ov,voll:n>=c,...(ov>1?{basis:1+x}:{})};});}
/* ---- Rune Overcap (ab Eternity 35) ----
   Kopien über dem regulären Cap der Rune verstärken ihre Boni: Faktor 1 + c × log10(Kopien / Cap) auf den Teil über ×1. Unter dem Cap genau 1.
   nie: All Stats, die globalen Runen-Stats und alles, was Runen, Dust oder Condensed Dust verstärkt und sich damit selbst füttern würde.
   Singularity auch nicht: Sie entsteht aus denselben überzähligen Kopien. Spät liegen Kopien bis zu 1e37-fach über dem Cap, bei c = 0,01 sind das +37 %.
   Glitched bekommt keinen Overcap, Dungeon, Relic, Yin und Yang rechnen ohnehin getrennt. Der Logarithmus wird auf Tausendstel gerundet,
   sonst müsste das Spiel alle Runen bei jeder einzelnen Kopie neu rechnen. */
const OVERCAP={c:.01,plus:1.25,baum:1.2,nie:new Set(['all','gluck','gspeed','gbulk','geff','runeeff','cond','luck','speed','bulk','dust','raff','sing'])};
const ocStaerke=s=>ewM(s,'over')?OVERCAP.c*(ewM(s,'over2')?OVERCAP.plus:1)*(s.tree.q5?OVERCAP.baum:1)*RX.oc:0;
const ocLog=(s,d)=>{const n=s.runes[d.id]||0,c=runeCap(s,d.id);return n>c&&!d.all&&d!==GLITCH?Math.floor(1000*Math.log10(n/c)+1e-9)/1000:0;};
const overcap=(s,d)=>{const c=ocStaerke(s);return c?1+c*ocLog(s,d):1;};
const runeBuff=(s,id,i=0)=>runeBoni(s,id)[i].f;
/* Produkt aller Runen je Wert. Gerechnet wird nur, wenn sich an einer noch wirksamen Kopie, einer Fusion oder einem Verstärker etwas geändert hat. */
let rpM={n:[],f:[]};
function runenProdukt(s){const c=s.dustUp.cap||0,p=s.dustUp.power||0,e=runenEffekt(s),o=ocStaerke(s),fp=fusPer(s);let neu=rpM.c!==c||rpM.p!==p||rpM.e!==e||rpM.o!==o||rpM.fp!==fp;
 for(let i=0;i<RUNEN.length;i++){const d=RUNEN[i],n=Math.min(s.runes[d.id]||0,capMal(s,d,d.cap))+(o?ocLog(s,d)*1e-6:0),f=s.fusion[d.id]||0;if(rpM.n[i]!==n||rpM.f[i]!==f){rpM.n[i]=n;rpM.f[i]=f;neu=true;}}
 if(neu){const v={};for(const d of RUNEN)if(s.runes[d.id])for(const b of runeBoni(s,d.id))v[b.k]=(v[b.k]||1)*b.f;Object.assign(rpM,{c,p,e,o,fp,v});}
 return rpM.v;}
function cappedCount(s){let n=0;for(const k in s.runes)if(s.runes[k]>=runeCap(s,k))n++;return n;}
/* Bleibt diese Rune bei der nächsten Ascension? */
const runeSelten=id=>{const d=runeDef(id);return d.ex.h!==undefined?d.ex.h:id!=='secret'&&d.x>=POOLS[id.split('_')[0]].halten;};
const bleibt=(s,id)=>s.asc>=RETENTION.ab&&(s.runes[id]||0)>0&&runeSelten(id);
/* Challenges */
const KEINE={},regel=s=>s.chal?CHAL.find(c=>c.id===s.chal.id).regel:KEINE;
const chalZahl=s=>Object.values(s.chalDone).reduce((a,x)=>a+x,0);
const chalZiel=(s,c)=>c.ziel[s.chalDone[c.id]||0];
function chalStart(s,id){const c=CHAL.find(c=>c.id===id);if(!c||s.chal||c.asc>s.asc||!chalZiel(s,c))return false;resetRun(s);s.chal={id};E=compute(s);return true;}
function chalEnde(s){s.chal=null;E=compute(s);}
/* Achievements */
const lesPfad=(s,p)=>p.split('.').reduce((o,k)=>o[k],s);
const achWert=(s,a)=>a.feld?lesPfad(s,a.feld):a.wert(s);
const achZiel=(s,a)=>a.ziele[s.ach[a.id]||0];
const achFertig=(s,a)=>{const z=achZiel(s,a);return z!==undefined&&achWert(s,a)>=z;};
function achHol(s,id){const a=ACH.find(a=>a.id===id);if(!a||!achFertig(s,a))return false;s.ach[id]=(s.ach[id]||0)+1;E=compute(s);return true;}
/* Rundet auf Zahlen, die auch nach mehrmaligem Verdoppeln sauber aussehen */
const GLATT=[1,1.5,2,2.5,3,4,5,6,8,10];
function glatt(x){if(x<=1)return 1;const p=Math.pow(10,Math.floor(Math.log10(x)+1e-9)),m=x/p;let b=1;for(const g of GLATT){if(p===1&&g%1)continue;if(Math.abs(Math.log(m/g))<Math.abs(Math.log(m/b)))b=g;}return b*p;}
/* Preis der nächsten Stufe, je Upgrade und Stufe gemerkt: Alle Automationen fragen ihn dauernd ab */
const lvM=new Map();
function lvCost(u,l){let m=lvM.get(u);if(!m)lvM.set(u,m=[]);return m[l]||(m[l]=glatt(u.c*Math.pow(u.g||1,l)));}
/* Einzige Quelle aller Boni: ruft fn(schlüssel, faktor, herkunft, gruppe) für jeden aktiven Bonus auf.
   compute() multipliziert sie, Tooltips, Stat Breakdown und Debug-Anzeige listen sie auf. */
function jederBonus(s,ruf,ohneRunen){
 const R=regel(s);let gr='';const fn=(k,f,n)=>ruf(k,f,n,gr);
 gr='Runes';if(!R.runen&&!ohneRunen)for(const id in s.runes)for(const b of runeBoni(s,id))fn(b.k,b.f,runeDef(id).n);
 gr='Prestige Tree';if(!R.baum)for(const n of TREE){const l=s.tree[n.id];if(!l)continue;for(const k in n.m)fn(k,n.m[k],n.n);for(const k in n.lv)fn(k,Math.pow(n.lv[k],l),n.n);}
 gr='Mining';if(!R.mine)for(const n of FORGE){const l=s.mine.up[n.id];if(l)for(const k in n.lv)fn(k,Math.pow(n.lv[k],l),'Mine: '+n.n);}
 gr='Rune Upgrades';for(const n of DUSTUP){const l=s.dustUp[n.id];if(l)for(const k in n.lv)fn(k,Math.pow(n.lv[k],l),'Dust: '+n.n);}
 gr='Ascensions';for(let i=0;i<s.asc;i++)for(const k in ASC[i].boni)fn(k,ASC[i].boni[k],'Ascension '+(i+1));
 gr='Achievements';for(const a of ACH){const l=s.ach[a.id];if(l)fn(a.key,1+a.b*l,'Achievement: '+a.n);}
 gr='Challenges';for(const c of CHAL){const l=s.chalDone[c.id];if(l)for(const k in c.lohn)fn(k,Math.pow(c.lohn[k],l),'Challenge: '+c.n);}
 gr='Transcendence';const tr=transSumme(s);if(tr>0){const l=Math.log10(1+tr);for(const k in TRANS.wirkung)fn(k,1+TRANS.wirkung[k]*l,'Transcendence');
  for(const x of TRANS.stufen)if(tr>=x.bei)for(const k in x.m)fn(k,x.m[k],'Transcendence '+x.bei.toLocaleString('de-DE'));}
 gr='Singularity';if(s.sing>0){const l=Math.log10(1+s.sing);for(const k in FUSION.wirkung)fn(k,1+FUSION.wirkung[k]*l,'Singularity');}
 gr='Mining';for(const k in s.index){const b=indexBonus(s,k);if(b>1)fn(INDEX.erz[k][0],b,'Ore Index: '+indexName(k));}
 gr='Condensed Dust';if(s.cond)for(const b of COND.boni)if(b.key!=='dgcoin')fn(b.key,condBonus(s.cond,b),'Condensed Dust');
 if(s.asc>=DCFG.ab){gr='Bestiary';for(const k of['dust','credit'])if(s.dg.best.f[k])fn(k,s.dg.best.f[k],'Bestiary');}
 if(s.asc>=6){gr='Rebirth';rbHaupt(s,fn);gr='Enchantments';enchBoni(s,fn);gr='Relic Runes';for(const k of RELHAUPT){const f=relik(s.dg,k);if(f!==1)fn(k,f,'Relic Runes');}}
 if(s.asc>=YIN.ab){gr='Yin & Yang';yyBoni(s.yy,fn);gr='Dao Tree';dtHaupt(s,fn);gr='Harmony River';for(const[k,f,n]of flussBoni(s.yy).haupt)fn(k,f,n);const g=flussBoni(s.yy).geff;if(g>1)fn('geff',g,'Harmony River');}
 gr='Milestones';for(const[k,f,n]of mileBoni(s).haupt)fn(k,f,n);
 if(s.asc>=RES.ab)for(const[k,f,n]of resBoni(s).m){gr=n;fn(k,f,n);}
 gr=ETERNITY.n;ewBoni(s,fn);if(ewM(s,'max'))for(const k in EWMAX)fn(k,EWMAX[k],ETERNITY.n+' '+ETERNITY.cap);
 gr='Arena';dgBoni(s,fn);
 gr='Sonstiges'; for(const k in R.m)fn(k,R.m[k],'Challenge-Regel');
 if(s.wth){const w=WEATHER.find(w=>w.id===s.wth.id),m=s.wth.hit?w.h:w.m;for(const k in m)fn(k,m[k],w.n);}
 for(const k in TEST.mul)fn(k,TEST.mul[k],'Testmodus');
}
/* Ore Index */
const FORGEP=Object.fromEntries(FORGE.filter(u=>u.p).map(u=>[u.id,u.p]));
const minePlus=(s,id)=>regel(s).mine?0:FORGEP[id]*(s.mine.up[id]||0);
const indexName=k=>k==='s'?'Stein':ORES[k].n,indexZiele=k=>INDEX.ziele[INDEX.erz[k][1]];
function indexStufe(s,k){const z=indexZiele(k),n=s.index[k]||0;let l=0;while(l<z.length&&n>=z[l])l++;return l;}
const indexWert=(s,l)=>l?1+(INDEX.boni[l-1]-1)*(1+minePlus(s,'index')+RX.index):1;
const indexBonus=(s,k)=>indexWert(s,indexStufe(s,k));
const INDEXKEYS=['s',...ORES.map((_,i)=>String(i))];
/* Stand der Regeln, die Dungeon und Relic Runes brauchen: Global Rune Effect und ob die neuen Runen schon fallen */
let geffAlt=1,neuDa=false;
function compute(s){
 if(resDa(s))resBoni(s);else if(rbo.s!==s){rbo={s};RX=rxLeer();}
 const ge=globalEffekt(s);neuDa=s.asc>=NEUAB;if(geffAlt!==ge){geffAlt=ge;dgNeu();}
 const E={};for(const k in KEYTXT)E[k]=CFG.basis[k]||1;
 if(!regel(s).runen){const v=runenProdukt(s);for(const k in v)E[k]*=v[k];}
 jederBonus(s,(k,f)=>{E[k]*=f;},true);
 const drill=regel(s).mine||regel(s).autos||s.autoAus.drill?0:s.mine.up.drill;E.drill=drill?CFG.drill*Math.pow(CFG.drillWachstum,drill-1)*Math.sqrt(E.dmg)*E.auto:0;
 E.respawn=Math.max(CFG.neuMin,CFG.neu*Math.pow(CFG.neuFaktor,regel(s).mine?0:s.mine.up.resp||0))/E.resp;
 E.multi=minePlus(s,'multi');E.dbl=minePlus(s,'dbl');E.krit=minePlus(s,'krit');E.overkill=s.tree.u4&&!regel(s).baum?OVERKILL.baum:1;
 E.luck*=E.gluck;E.speed*=E.gspeed*CFG.runeBase;E.bulk*=E.gbulk;E.rps=E.speed*E.bulk;
 return E;
}
/* Herkunft eines Multiplikators als [[Name, Faktor], ...], größter zuerst */
function quellen(s,...keys){const q=[];jederBonus(s,(k,f,n)=>{if(f!==1&&keys.includes(k))q.push([n,f]);});return q.sort((a,b)=>b[1]-a[1]);}
function statQuellen(s,i){
 const q=quellen(s,STATS[i].key,'all'),v=verstaerkt(s,i);
 if(v!==1)q.unshift([STATS[i+1].n,v]);
 if(i&&softMul(s,i)<1)q.push(['Softcap',softMul(s,i)]);
 return q;
}
let E=null;
/* Verstärkung durch den nächsthöheren Wert: Multiplier wirkt voll auf Cash, danach gilt CFG.kopplung */
const verstaerkt=(s,i)=>i+1>=STATS.length?1:i===0?1+s.st[1]:Math.pow(1+s.st[i+1],CFG.kopplung);
const statMul=(s,i)=>E.all*E[STATS[i].key]*verstaerkt(s,i);
const cashRate=s=>Math.min(ZMAX,statMul(s,0));
// Preise laufen 1, 5, 20, 100, 500, 2K ... und bleiben dadurch immer glatt
const tierMax=(s,i)=>stufeFuer(s.st[i-1],i);
function stufeFuer(v,i){v*=1+1e-9;if(v<STATS[i].kosten)return-1;let k=3*Math.floor(Math.log10(v/STATS[i].kosten)/2);while(btnCost(i,k+1)<=v)k++;while(btnCost(i,k)>v)k--;return k;}
const btnCost=(i,k)=>STATS[i].kosten*Math.pow(CFG.preisSprung,Math.floor(k/3))*CFG.preise[k%3];
const softMul=(s,i)=>s.st[i]>STATS[i].soft?Math.pow(STATS[i].soft/s.st[i],CFG.softExp):1;
/* Zuerst die beiden Faktoren, die sich aufheben (Button und Softcap), dann die Boni: Sonst übersteigt ein Zwischenergebnis die größte Zahl, die JavaScript kennt (1,8e308),
   und der Softcap fällt weg, obwohl das Ergebnis weit darunter liegt. */
const btnGain=(s,i,k)=>Math.min(ZMAX,Math.pow(CFG.ertrag,k)*softMul(s,i)*statMul(s,i));
function press(s,i,k){if(!U.stat(s,i)||s.st[i-1]<btnCost(i,k)*(1-1e-9))return 0;const g=btnGain(s,i,k);s.st[i]=plus(s.st[i],g);for(let j=0;j<i;j++)s.st[j]=0;s.presses++;knopfS=null;return g;}
const frostGain=s=>s.st[0]<CFG.winterAt?0:Math.floor(1e-9+Math.pow(s.st[0]/CFG.winterAt,CFG.winterExp)*E.frost);
function resetRun(s){s.st=STATS.map(()=>0);s.runT=0;knopfT=knopfC=0;}
function gibPP(s,g){s.frost=plus(s.frost,g);s.frostTot=plus(s.frostTot,g);s.ascPP=plus(s.ascPP,g);}
function winter(s){const g=frostGain(s);if(g<1)return 0;gibPP(s,g);s.winters++;s.fastWinter=Math.min(s.fastWinter,s.runT);resetRun(s);return g;}
const treeDa=(s,n)=>(n.asc||0)<=s.asc&&(n.ew||0)<=s.ewig,treeOffen=(s,n)=>treeDa(s,n)&&(!n.r||!!s.tree[n.r]);
const treeKauf=(s,n)=>treeOffen(s,n)&&(s.tree[n.id]||0)<(n.max||1)&&s.frost>=lvCost(n,s.tree[n.id]||0);
function buyTree(s,id){const n=TREE.find(n=>n.id===id),l=s.tree[id]||0;if(!n||!treeKauf(s,n))return false;s.frost-=lvCost(n,l);s.tree[id]=l+1;if(n.x||n.dg)resVer++;E=compute(s);return true;}
/* Ascension */
function ascFordert(s){const a=ascZiel(s);if(!a)return[];if(a.weich&&!a.tiefe)return[...(a.ewig?[{n:ETERNITY.n,k:ETERNITY.n,hat:s.ewig,soll:a.ewig,ok:s.ewig>=a.ewig}]:[]),...(a.siegel?[{n:'Zenith Seals',k:'Seals',hat:siegelZahl(s),soll:a.siegel,ok:siegelZahl(s)>=a.siegel}]:[]),...(a.ref?[{n:'Mine Reforge',k:'Reforge',hat:s.res.ref,soll:a.ref,ok:s.res.ref>=a.ref}]:[]),...(a.stage?[{n:'Stage im Dungeon',k:'Stage',hat:s.dg.max,soll:a.stage,ok:s.dg.max>=a.stage}]:[]),
 ...(a.rb?[{n:'Dungeon Rebirths',k:'Rebirths',hat:s.dg.rb,soll:a.rb,ok:s.dg.rb>=a.rb}]:[]),...(a.runen?[{n:'Neue Runen entdeckt',k:'Neue Runen',hat:neuZahl(s),soll:NEUE.length,ok:neuZahl(s)>=NEUE.length}]:[]),...(a.dao?[{n:'Dao-Rang',k:'Dao',hat:daoRang(s),soll:a.dao,ok:daoRang(s)>=a.dao}]:[]),...(a.pp?[{n:'Prestige Points in dieser Ascension',k:'PP verdient',hat:s.ascPP,soll:a.pp,ok:s.ascPP>=a.pp}]:[])];const frei=s.asc===0&&s.ascFrei;
 return[['Prestige Points in dieser Ascension',s.ascPP,a.pp,'PP verdient'],['Tiefe der Mine',U.mine(s)?s.mine.d:0,a.tiefe,'Minentiefe']].map(([n,hat,soll,k])=>({n,k,hat,soll,ok:!!frei||hat>=soll}));}
const ascBereit=s=>!!ASC[s.asc]&&ascFordert(s).every(f=>f.ok);
/* Setzt alles unterhalb der Ascension zurück. Nur was hier steht, geht verloren. Behaltene Runen geben keinen Dust. */
const ASC_RESET=['st','runT','frost','tree','pools','acc','mine','credits','dust','dustUp','trans','transTot','transAn','sing','chal','ascPP','ascT','ascFrei','wth','wNext'];
function ascReset(s){const n=newState(),runen={},fusion={};
 for(const id in s.runes)if(bleibt(s,id)){runen[id]=s.runes[id];if(s.fusion[id])fusion[id]=s.fusion[id];}
 for(const k of ASC_RESET)s[k]=n[k];s.runes=runen;s.fusion=fusion;E=compute(s);}
function ascend(s){if(!ascBereit(s))return false;const a=ASC[s.asc];s.zeit.asc[s.asc+1]=s.ascT;if(a.weich){s.ascPP=0;s.ascT=0;}else ascReset(s);if(a.dgReset)dgAscReset(s);s.asc++;if(s.asc===NEUAB)s.rz.ab7=s.t;dgNeu();E=compute(s);return true;}
/* Runen */
/* Wie viele von n Würfen mit Chance p treffen? Kleine Fälle genau, seltene über Poisson, viele über die Normalverteilung. */
function sample(n,p){
 if(p>=1)return n;
 if(p>.5)return n-sample(n,1-p); // die Näherungen unten sind nur für kleine Chancen genau
 const m=n*p;
 if(!(m>0))return 0;
 if(m<1e-3)return Math.random()<-Math.expm1(-m)?1:0; // bleibt auch bei 1 zu 100 Billiarden genau, wo 1-p schon auf 1 rundet
 if(n<=25||m<25&&p>.05){let c=0;for(let i=0;i<n;i++)if(Math.random()<p)c++;return c;}
 if(m<25){const L=Math.exp(-m);let k=0,q=1;do{k++;q*=Math.random();}while(q>L);return Math.min(n,k-1);}
 const z=Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
 return Math.max(0,Math.min(n,Math.round(m+z*Math.sqrt(m*(1-p)))));
}
/* Dust je Kopie über dem Cap, ohne und mit Boni */
function dustBasis(id,luck){const d=runeDef(id);return d.ex.dust||Math.max(1,Math.round(Math.pow(d.x*(id==='secret'?Math.max(1,luck):1)/DUST.bezug,DUST.exp)));}
const dustWert=id=>dustBasis(id,E.luck)*E.dust*(runeDef(id).x>=DUST.selten?E.raff:1);
function gibDust(s,g){s.dust=plus(s.dust,g);s.life.dust=plus(s.life.dust,g);}
/* Kopien zählen immer weiter; jede über dem Cap gibt Dust. 195 von 200 plus 20 ergibt 215 Kopien und Dust für 15. */
function gibRune(s,id,c,out){if(!(c>0))return;const have=s.runes[id]||0,cap=runeCap(s,id),jetzt=plus(have,c),ueber=jetzt-Math.max(cap,have);
 const neu=!s.disc[id];s.runes[id]=jetzt;s.disc[id]=1;if(neu&&runeDef(id).ex.asc)neuFund(s,id);s.life.copies=plus(s.life.copies,c);
 if(ueber>0)gibDust(s,ueber*dustWert(id));
 if(have<cap&&jetzt>=cap)s.life.maxed=Math.max(s.life.maxed,cappedCount(s));
 note(s,id,have,neu,out);}
const dustOffen=(s,u)=>(u.asc||0)<=s.asc&&s.life.dust>=u.ab;
const dustKauf=(s,u)=>dustOffen(s,u)&&(s.dustUp[u.id]||0)<u.max&&s.dust>=lvCost(u,s.dustUp[u.id]||0);
function buyDust(s,id){const u=DUP[id],l=s.dustUp[id]||0;if(!u||!dustKauf(s,u))return false;s.dust-=lvCost(u,l);s.dustUp[id]=l+1;E=compute(s);return true;}
/* Rune Fusion */
/* Ab Ascension 8 ohne Stufengrenze, sonst gäbe es irgendwann keine neue Singularity mehr. 300 ist nur Schutz vor Überlauf. */
const fusMax=s=>s.asc>=FUSION.frei?300:FUSION.max;
const fusKosten=(s,id)=>Math.ceil(runeDef(id).cap*FUSION.start*Math.pow(FUSION.wachstum,s.fusion[id]||0));
const fusUeber=(s,id)=>Math.max(0,(s.runes[id]||0)-runeCap(s,id));
const fusGewinn=(s,id)=>((s.fusion[id]||0)+1)*Math.max(1,Math.log10(runeDef(id).x))*E.sing;
const fusGeht=(s,id)=>s.asc>=FUSION.ab&&!runeDef(id).all&&(s.fusion[id]||0)<fusMax(s)&&fusUeber(s,id)>=fusKosten(s,id);
function fusioniere(s,id){if(!runeOk(id)||!fusGeht(s,id))return 0;const g=fusGewinn(s,id);s.runes[id]-=fusKosten(s,id);s.fusion[id]=(s.fusion[id]||0)+1;s.sing=plus(s.sing,g);E=compute(s);return g;}
/* Fuse All: fusioniert jede Rune so oft es geht. Gibt Singularity und je Rune Stufe und Buff vorher/nachher zurück. */
function fusAlle(s){const sing=s.sing,runen=[];
 for(const id in s.runes){if(!fusGeht(s,id))continue;const x={id,von:s.fusion[id]||0,buffVor:runeBuff(s,id)};while(fusioniere(s,id));x.bis=s.fusion[id];x.buffNach=runeBuff(s,id);runen.push(x);}
 return{runen,vor:sing,nach:s.sing};}
const testDrops=(s,out)=>{while(TEST.drop.length)gibRune(s,TEST.drop.shift(),1,out);};
/* gratis: Geoden und Erze. Nach Ascension 7 sind das tausendmal mehr Rolls als im Menü, die neuen seltenen Runen gibt es deshalb nur für bezahlte Rolls. */
/* Chance je Roll. Die Drops und die Anzeige der Dropzeit (eta.js) rechnen beide damit. Bei Glitched hilft Luck nicht. */
const rollChance=(d,luck)=>d.id==='secret'?1/d.x:Math.min(1,luck/d.x);
const rollPack=(s,p,n,luck,out,gratis)=>{for(const d of POOLS[p].runes)if(!d.ex.weg&&!(d.ex.asc&&(gratis||d.ex.asc>s.asc)))gibRune(s,d.id,sample(n,rollChance(d,luck)),out);};
const rollGlitch=(s,n,out)=>gibRune(s,'secret',sample(n,rollChance(GLITCH)),out);
/* ---- Zähler für Rolls ----
   ab: Spielzeit, seit der gezählt wird (alte Stände wissen nichts von früher). paid, mine, geo: so gezählt wie s.rolls, also je Roll einmal, egal wie viele Packs offen sind.
   p: ausgeführte Rolls je Pack: die Hauptpacks, danach Dungeon, Relic, Yin und Yang. p7: dasselbe seit Ascension 7, ab7: Beginn davon, null = noch nicht erreicht. */
const ROLLPACKS=POOLS.length+4,rollsNeu=ab=>({ab,paid:0,mine:0,geo:0,p:Array(ROLLPACKS).fill(0),ab7:null,p7:Array(ROLLPACKS).fill(0)});
function rollsLesen(o,n){const z=v=>typeof v==='number'&&v>=0?Math.min(v,ZMAX):0,r=rollsNeu(n.t);if(n.asc>=NEUAB)r.ab7=n.t;if(!o||typeof o!=='object'||!(o.ab>=0))return r;
 r.ab=Math.min(z(o.ab),n.t);for(const k of['paid','mine','geo'])r[k]=z(o[k]);for(const k of['p','p7'])r[k]=r[k].map((_,i)=>z(o[k]?.[i]));if(n.asc<NEUAB)r.p7.fill(0);else if(typeof o.ab7==='number'&&o.ab7>=0)r.ab7=Math.min(o.ab7,n.t);return r;}
function zaehlRolls(s,i,n){const r=s.rz;r.p[i]=plus(r.p[i],n);if(s.asc>=NEUAB)r.p7[i]=plus(r.p7[i],n);}
/* Gratis aus Geoden und Erzen: rollt alle gewählten Packs */
function rollRunes(s,n,luck,out,art='mine'){
 if(n<1)return;s.rolls=plus(s.rolls,n);s.rz[art]=plus(s.rz[art],n);testDrops(s,out);
 for(const p of s.pools)if(U.pool(s,p))rollPack(s,p,n,luck,out,true);
 rollGlitch(s,n,out);
}
/* Öffnungskosten: Jedes Pack zahlt je Roll aus seiner eigenen Währung. Reicht sie nicht für alle, rollt es so viele, wie bezahlbar sind.
   Ohne Guthaben pausiert nur dieses Pack und läuft von selbst weiter. */
const packGeld=(s,p)=>{const w=POOLS[p].preis[0];return w==='trans'?s.trans:s.st[w];};
const packWaehrung=p=>{const w=POOLS[p].preis[0];return w==='trans'?KEYTXT.trans:STATS[w].n;};
/* Ein aktives Pack wartet, solange seine Währung nicht einmal für eine Rune reicht. Die anderen rollen weiter. */
const packWartet=(s,p)=>packKann(s,p)<1;
const packKann=(s,p)=>Math.floor(packGeld(s,p)/POOLS[p].preis[1]*(1+1e-12));
function kaufRunen(s,n,luck,out){
 if(n<1)return;testDrops(s,out);let mx=0;
 for(const p of s.pools){if(!U.pool(s,p))continue;const k=Math.min(n,packKann(s,p));if(k<1)continue;
  const[w,c]=POOLS[p].preis,rest=Math.max(0,packGeld(s,p)-k*c);if(w==='trans')s.trans=rest;else s.st[w]=rest;
  zaehlRolls(s,p,k);rollPack(s,p,k,luck,out);mx=Math.max(mx,k);}
 if(mx){s.rolls=plus(s.rolls,mx);s.rz.paid=plus(s.rz.paid,mx);rollGlitch(s,mx,out);uniWurf(s,mx,out);} // Glitched kostet nichts extra und zählt je Roll einmal, egal wie viele Packs offen sind
}
/* Meldet Neues, noch nicht volle und seltene Runen. Der Deckel hält lange Offline-Zeiten klein. */
const HEISS=150;
function note(s,id,have,neu,out){const d=runeDef(id);if(!out||!neu&&(out.length>2000||have>=runeCap(s,id)&&d.x/E.luck<=HEISS))return;out.push({k:'rune',id,first:neu});}
function togglePool(s,p){if(!U.pool(s,p))return;const i=s.pools.indexOf(p);if(i>=0){if(s.pools.length>1)s.pools.splice(i,1);}else{s.pools.push(p);while(s.pools.length>U.hands(s))s.pools.shift();}}
/* Stollen */
const tileHP=d=>CFG.blockHP*Math.pow(1+(d-1)/CFG.blockBreite,CFG.blockExp);
const quota=d=>Math.min(CFG.quotaMax,Math.floor(CFG.quota+(d-1)*CFG.quotaPlus+(d-1)*(d-1)*CFG.quotaQuad)),tiefeMax=s=>CFG.tiefeMax[Math.min(s.asc,CFG.tiefeMax.length-1)];
/* Felder: Zahl = Erz, 's' Stein, 'g' Geode, 'x' Kristall */
const TILEHP={g:CFG.geodeHP,x:CFG.kristallHP,s:CFG.steinHP};
/* Runen je Geode in Sekunden Rollen, samt allem, was die Chance über ihre Obergrenze heben würde */
const geodeUeber=()=>Math.pow(Math.max(1,CFG.geode*E.geo/CFG.geodeMax),CFG.geodeMehr);
const geodeWurf=()=>Math.ceil(E.rps*CFG.geodeRolls*geodeUeber());
const mkFeld=(k,d)=>{const h=feldHP(k,d);return{k,hp:h,mx:h};},mkGeode=d=>mkFeld('g',d);
/* Gewicht eines Erzes: steigt von ab bis spitze, fällt danach mit der dritten Potenz */
const erzGewicht=(s,o,d)=>d<o.ab||(o.asc||0)>s.asc?0:o.gew*Math.min(1,(d-o.ab+1)/(o.spitze-o.ab+1))*(d>o.spitze?Math.pow(o.spitze/d,3):1);
/* So oft zählt ein Feld mit so viel vollem Leben für die Tiefe. Grundlage ist immer Mining Damage: von Hand, beim Auto Drill, in Ketten und offline gleich,
   also unabhängig von Schrittlänge, Restleben und Critical Mine. Lohn und Zähler bleiben davon unberührt. */
const overkill=mx=>OVERKILL.an?1+OVERKILL.je*(E.overkill||1)*Math.max(0,Math.log10(E.dmg/mx)):1;
const feldHP=(k,d)=>tileHP(d)*(TILEHP[k]||ORES[k]?.x?.hp||1),feldTiefe=(k,mx)=>(ORES[k]?.x?.tiefe||1)*overkill(mx);
/* Chancen je Feld als [[Art, Anteil], ...], Summe 1. Dieselbe Liste würfelt und steht in der Anzeige. */
let chD,chAsc,chG,chL,chListe=null;
function tileChancen(s,d){
 const g=Math.min(CFG.geodeMax,CFG.geode*(E?E.geo:1)),L=E?E.oreluck:1;if(chListe&&d===chD&&s.asc===chAsc&&g===chG&&L===chL)return chListe;
 const x=d>=CFG.kristallAb?CFG.kristall:0,st=d>=CFG.steinBis?0:CFG.stein*(1-(d-1)/(CFG.steinBis-1)),rest=1-g-x;
 // Ore Luck: das häufigste Erz bleibt, je seltener, desto stärker steigt das Gewicht. Danach wird auf 1 normiert.
 const w=ORES.map(o=>erzGewicht(s,o,d)),folge=w.map((g,i)=>[g,i]).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]);folge.forEach(([,i],r)=>{w[i]*=Math.pow(L,r/Math.max(1,folge.length-1));});
 const sum=w.reduce((a,b)=>a+b,0),l=[['g',g],['x',x],['s',rest*st],...w.map((v,i)=>[i,rest*(1-st)*v/sum])].filter(e=>e[1]>0);
 chD=d;chAsc=s.asc;chG=g;chL=L;chListe=l;return l;}
const erzSchnitt=(s,d)=>{let a=0,b=0;for(const[k,p]of tileChancen(s,d))if(typeof k==='number'){a+=p*ORES[k].wert;b+=p;}return a/b;};
/* u: der Wurf dieses Feldes. Er bleibt, bis das Feld abgebaut ist, und bestimmt in jeder Tiefe, was dort steht. */
function mkTile(s,d,u=Math.random()){const t=feldAus(s,d,u);t.u=u;return t;}
function feldAus(s,d,r){const l=tileChancen(s,d);for(let i=0;i<l.length;i++){r-=l[i][1];if(r<0)return mkFeld(l[i][0],d);}return mkFeld(l[l.length-1][0],d);}
function fillGrid(s){s.mine.grid=Array.from({length:CFG.felder},()=>mkTile(s,s.mine.at));}
/* Mining Credits samt Boni. Ab Ascension 2 fließt der eingestellte Teil in Transcendence. */
function gibCredits(s,w){const g=w*E.credit,t=s.asc>=TRANS.ab?s.transAn:0;s.life.credits=plus(s.life.credits,g);
 s.credits=plus(s.credits,g*(1-t));if(t){const x=g*t*TRANS.kurs*E.trans;s.transTot=plus(transSumme(s),x);s.trans=plus(s.trans,x);}return g*(1-t);}
/* Erze und Stein fallen von Hand mit einem Schlag. Damage zählt für Geoden, Kristalle und den Auto Drill.
   kette: Dieses Feld wurde von Multi Mine oder Mythril mitgenommen und löst selbst nichts davon aus. */
let mineUhr=0; // Zeit innerhalb des laufenden Schritts, siehe mineStep()
function hit(s,i,dmg,hand,out,kette){const m=s.mine,t=m.grid[i];if(!t||t.hp<=0)return;
 if(hand&&E.krit&&Math.random()<E.krit)dmg*=CFG.krit;
 t.hp-=hand&&t.k!=='g'&&t.k!=='x'?t.hp:dmg;if(t.hp>0)return;
 t.hp=0;t.re=mineUhr+E.respawn;m.broken++;let mit=!kette&&E.multi&&Math.random()<E.multi?1:0;
 if(t.k==='s'){minenCash(s,cashRate(s)*CFG.steinCash);s.index.s=plus(s.index.s||0,1);}
 else if(t.k==='g'){m.geo++;s.life.geo++;const n=geodeWurf();rollRunes(s,n,E.luck*CFG.geodeLuck,out,'geo');if(out)out.push({k:'geo',n,hand});geodenFund(s,1,out);}
 else if(t.k==='x'){const g=gibCredits(s,erzSchnitt(s,m.at)*CFG.kristallWert*tiefMal(s));if(out)out.push({k:'kri',g,hand});}
 else{const x=ORES[t.k].x;m.ores[t.k]++;s.life.ores++;s.index[t.k]=plus(s.index[t.k]||0,E.dbl&&Math.random()<E.dbl?2:1);gibCredits(s,ORES[t.k].wert*tiefMal(s));varianten(s,t.k,1,out);
  if(x){if(x.rollen)rollRunes(s,Math.ceil(E.rps*x.rollen),E.luck,out);if(x.cash)minenCash(s,cashRate(s)*x.cash);
   if(x.frisch)for(const f of m.grid)if(f.hp<=0)f.re=0;if(x.kette&&!kette)mit+=x.kette;}}
 vertiefe(s,feldTiefe(t.k,t.mx));
 while(mit-->0){const voll=[];m.grid.forEach((f,j)=>{if(f.hp>0)voll.push(j);});if(!voll.length)break;const j=voll[Math.floor(Math.random()*voll.length)];hit(s,j,m.grid[j].hp,false,out,true);}}
/* Geht von selbst weiter, sobald genug abgebaut ist, mit Overkill samt Rest. Die Wand bleibt stehen, neue Felder kommen aus der neuen Tiefe. */
function vertiefe(s,n){const m=s.mine;if(m.at!==m.d)return;m.q+=n;while(descend(s));m.q=Math.min(quota(m.d),m.q);}
function descend(s){const m=s.mine;if(m.at!==m.d||m.q<quota(m.d)||m.d>=tiefeMax(s))return false;m.q=OVERKILL.an?m.q-quota(m.d):0;m.d++;m.at=m.d;s.life.depth=Math.max(s.life.depth,m.d);return true;}
/* Leere Felder behalten ihre Wartezeit, sonst wäre Tiefe wechseln schneller als Nachwachsen. Stehende behalten Wurf und Schadensanteil:
   Eine Geode bleibt in jeder Tiefe eine Geode, hin und her wechseln würfelt also nichts neu. */
function goDepth(s,d){const m=s.mine;d=Math.max(1,Math.min(m.d,Math.floor(d)||1));if(d!==m.at){m.at=d;m.grid=m.grid.map(t=>{if(t.hp<=0)return t;const f=mkTile(s,d,t.u);f.hp=f.mx*t.hp/t.mx;if(t.kr)f.kr=t.kr;return f;});}}
/* Tiefe von Hand gewählt: Ein automatisches Ziel würde sofort zurückspringen und geht deshalb aus. Der Auto Drill läuft weiter. */
function tiefeHand(s,d){const a=s.mineAuto,war=a.idx||a.ziel!=='';a.ziel='';a.idx=0;goDepth(s,d);return!!war;}

/* ---- Auto Drill ----
   Der Drill arbeitet mit E.drill Schaden je Sekunde immer am ersten stehenden Feld. mineStep() rechnet das auf die genaue Zeit jedes Ereignisses,
   egal wie lang der Schritt ist. Nur bei sehr vielen Feldern in einem Schritt (offline mit schnellem Respawn) werden die ersten GENAU einzeln
   abgebaut und der Rest als Menge: gleiche Felder je Sekunde (abbauRate), gleiche Chancen je Feld (abbauMenge). */
const GENAU=24;
function mineStep(s,dt,out){const m=s.mine;if(m.grid.length!==CFG.felder)fillGrid(s);mineAutoStep(s,dt);
 const g=m.grid,wachse=t=>{for(let i=0;i<g.length;i++)if(g[i].hp<=0&&g[i].re<=t)g[i]=mkTile(s,m.at);};
 let t=0,n=0;wachse(0);
 if(E.drill>0)while(t<dt){wachse(t);let i=m.tgt!=null&&g[m.tgt]&&g[m.tgt].hp>0?m.tgt:g.findIndex(f=>f.hp>0);
  if(i<0){t=Math.min(...g.map(f=>f.re));continue;}
  if(n++>=GENAU){const r=dt-t,v=abbauRate(s);if(v*r>GENAU){const z=abbauMenge(s,r,out,v);t+=z;for(const f of g)if(f.hp<=0)f.re+=z;continue;}n=0;} // die Wand steht nach der Menge wie davor
  m.tgt=i;const f=g[i];if(!f.kr)f.kr=Math.random()<E.krit?CFG.krit:1; // Critical Mine gilt für das ganze Feld
  const z=f.hp/(E.drill*f.kr);if(t+z>dt){f.hp-=(dt-t)*E.drill*f.kr;t=dt;if(f.hp>0)break;f.hp=1e-9;}else t+=z;
  mineUhr=t;hit(s,i,f.hp*(1+1e-9),false,out);mineUhr=0;}
 for(const f of g)if(f.hp<=0)f.re=Math.max(0,f.re-dt);wachse(0);}
/* Felder je Sekunde im Dauerbetrieb: 1 / (mittlere Arbeit je Feld + Leerlauf je Feld). Die Arbeit ist exakt, nur der Leerlauf und die von
   Multi Mine und Mythril mitgenommenen Felder kommen aus einer kurzen Probe ohne Lohn. */
let rateMemo=new Map(),artD=null,artL=[];
/* Für das Tempo zählen von einem Feld nur Leben, Mythril-Kette und sofortiges Nachwachsen: gleiche Arten zusammengefasst als [Anteil, Leben, Kette, frisch] */
function abbauArten(s){const l=tileChancen(s,s.mine.at);if(l===artD)return artL;const m={};for(const[k,p]of l){const x=ORES[k]?.x||{},a=[p,TILEHP[k]||x.hp||1,x.kette||0,x.frisch?1:0],id=a.slice(1).join();if(m[id])m[id][0]+=p;else m[id]=a;}artD=l;return artL=Object.values(m);}
function abbauRate(s){
 const l=abbauArten(s),kr=1-E.krit*(1-1/CFG.krit);let S=0;for(const a of l)S+=a[0]*a[1];S*=tileHP(s.mine.at)/E.drill*kr;
 const r=E.respawn/S,y=Math.log(r)*20,x=y<100?Math.round(y):Math.min(260,Math.round(y/5)*5),key=x+','+Math.round(E.multi*50)+','+Math.round(E.krit*20)+','+l.map(a=>Math.round(a[0]*(a[2]||a[3]?100:40))+':'+a[1]);let v=rateMemo.get(key);
 if(!v){if(rateMemo.size>300)rateMemo.clear();rateMemo.set(key,v=abbauProbe(l,Math.exp(x/20)));}
 if(!v.n)v.lauf(2e4);else if(v.n<4e5&&(v.n<1e5||++v.mal%8===0))v.lauf(4e3); // wird mit der Benutzung genauer, am Anfang streut sie um einige Prozent
 // Ab x = 100 ist die Arbeit verschwindend klein, die Zeit je Feld wächst dann nur noch mit dem Respawn
 return v.weg/v.dran/(S*(1+v.leer/v.dran)*(x<100?1:r/Math.exp(x/20)));}
/* Probe in Einheiten der mittleren Arbeit, also unabhängig von der Tiefe. r: Respawn in diesen Einheiten */
function abbauProbe(l,r){
 const F=CFG.felder,kr=E.krit,mit=E.multi,sk=l.reduce((a,e)=>a+e[0]*e[1],0)*(1-kr*(1-1/CFG.krit)),frei=new Float64Array(F),art=new Int8Array(F).fill(-1),v={n:0,mal:0,weg:0,dran:0,leer:0};let t=0,j=-1,a3=false;
 const zieh=()=>{let u=Math.random();for(let i=0;i<l.length;i++){u-=l[i][0];if(u<0)return i;}return l.length-1;};
 const brich=(i,kette)=>{const a=l[art[i]];art[i]=-1;frei[i]=t+r;v.weg++;if(a[3]){a3=true;for(let q=0;q<F;q++)if(art[q]<0)frei[q]=t;}if(kette)return;
  let n=(mit&&Math.random()<mit?1:0)+a[2];while(n-->0){let c=0,z=-1;for(let q=0;q<F;q++)if(art[q]>=0&&Math.random()*++c<1)z=q;if(z<0)break;brich(z,true);}};
 let min=0; // frühestens dann wächst wieder ein Feld
 v.lauf=N=>{while(N>0){
   if(t>=min){min=Infinity;for(let q=0;q<F;q++)if(art[q]<0){if(frei[q]<=t)art[q]=zieh();else if(frei[q]<min)min=frei[q];}}
   if(j<0||art[j]<0){j=-1;for(let q=0;q<F;q++)if(art[q]>=0){j=q;break;}}
   if(j<0){v.leer+=min-t;t=min;continue;}
   N--;if(++v.n===1000)v.leer=v.dran=v.weg=0; // eingeschwungen
   t+=l[art[j]][1]/sk/(Math.random()<kr?CFG.krit:1);v.dran++;brich(j,false);min=a3?t:Math.min(min,t+r);a3=false;}};
 return v;}
/* Baut so viele Felder ab, wie in sec Sekunden fallen, und gibt die verbrauchte Zeit zurück. An der Front endet die Menge mit der Tiefe. */
function abbauMenge(s,sec,out,r=abbauRate(s)){const m=s.mine,l=tileChancen(s,m.at),front=m.at===m.d&&m.d<tiefeMax(s);let n=Math.floor(r*sec+Math.random());
 if(front){const je=l.reduce((a,[k,p])=>a+p*feldTiefe(k,feldHP(k,m.at)),0);n=Math.min(n,Math.ceil((quota(m.d)-m.q)/je));}
 if(n<1)return sec;let rest=n,p=1,q=0;
 for(const[k,c]of l){if(rest<1)break;const z=c>=p-1e-12?rest:sample(rest,Math.min(1,c/p));rest-=z;p-=c;if(!z)continue;m.broken+=z;q+=z*feldTiefe(k,feldHP(k,m.at));
  if(k==='s'){minenCash(s,cashRate(s)*CFG.steinCash*z);s.index.s=plus(s.index.s||0,z);}
  else if(k==='g'){m.geo+=z;s.life.geo+=z;rollRunes(s,geodeWurf()*z,E.luck*CFG.geodeLuck,out,'geo');geodenFund(s,z,out);}
  else if(k==='x')gibCredits(s,erzSchnitt(s,m.at)*CFG.kristallWert*z*tiefMal(s));
  else{const x=ORES[k].x;m.ores[k]+=z;s.life.ores+=z;s.index[k]=plus(s.index[k]||0,z+sample(z,E.dbl));gibCredits(s,ORES[k].wert*z*tiefMal(s));varianten(s,k,z,out);
   if(x&&x.rollen)rollRunes(s,Math.ceil(E.rps*x.rollen)*z,E.luck,out);if(x&&x.cash)minenCash(s,cashRate(s)*x.cash*z);}}
 vertiefe(s,q);
 return front?Math.min(sec,n/r):sec;}
const forgeOffen=(s,u)=>!!s.mine.up[u.id]||(u.asc||0)<=s.asc&&(u.ref||0)<=s.res.ref&&s.mine.d>=u.ab;
/* Auto Mine spart für den nächsten Reforge: Die Upgrades aus Reforge 6 kauft es nur, wenn sie höchstens ein Zwanzigstel der Mining Credits kosten */
const forgeAuto=(s,u)=>forgeKauf(s,u)&&(!u.ref||lvCost(u,s.mine.up[u.id]||0)<=s.credits*.05);
const forgeKauf=(s,u)=>forgeOffen(s,u)&&(s.mine.up[u.id]||0)<u.max&&s.credits>=lvCost(u,s.mine.up[u.id]||0);
function buyForge(s,id){const u=FORGE.find(u=>u.id===id),l=s.mine.up[id]||0;if(!u||!forgeKauf(s,u))return false;s.credits-=lvCost(u,l);s.mine.up[id]=l+1;E=compute(s);return true;}
/* Auto Dust, Auto Mine und Auto Tree: immer der billigste, bis zu 60 Käufe je Sekunde, egal wie lang der Schritt ist */
function autoKaeufe(dt,...a){for(let n=Math.max(1,Math.round(dt*60));n-->0&&autoKauf(...a););}
function autoKauf(s,liste,lv,geht,kauf){let b=null,c=Infinity;for(const u of liste)if(geht(s,u)){const x=lvCost(u,lv[u.id]||0);if(x<c){c=x;b=u;}}return!!b&&kauf(s,b.id);}
/* "Alle kaufen": billigstes zuerst, bis nichts mehr geht. Gibt die Zahl der Käufe zurück. */
function kaufAlle(s,...a){let n=0;while(n<5000&&autoKauf(s,...a))n++;return n;}
const alleDust=s=>kaufAlle(s,DUSTUP,s.dustUp,dustKauf,buyDust),alleMine=s=>kaufAlle(s,FORGE,s.mine.up,forgeKauf,buyForge),alleTree=s=>kaufAlle(s,TREE,s.tree,treeKauf,buyTree);
/* Zeit */
function startEvent(s,id){s.wth={id,left:TEST.dauer||CFG.weatherDur,hit:false};s.wNext=CFG.weatherMin+Math.random()*(CFG.weatherMax-CFG.weatherMin);}
/* ---- Buttons im Sekundentakt ----
   Der erste Gewinn nach einem Reset ist noch ohne Softcap. Er hing deshalb an der Schrittlänge: 1/60 Sekunde bei 60 FPS, bis zu 10 Sekunden offline, bei
   Evolution fünf Größenordnungen Unterschied. Die Automationen der Buttons rechnen darum immer genau eine Sekunde, egal wie lang der Schritt ist.
   Cash läuft dazwischen durch. Messwerte und verworfene Lösungen: SOFTCAP-ANALYSE.md */
let knopfT=0,knopfC=0; // Zeit seit dem letzten Takt und zurückgelegtes Cash aus der Mine, nach einem Reset beide 0
/* Cash aus der Mine kommt in der ersten Sekunde nach einem Reset erst nach dem Takt dazu, sonst hinge der erste Gewinn wieder an der Schrittlänge */
function minenCash(s,x){if(s.runT<1-1e-6)knopfC=plus(knopfC,x);else s.st[0]=plus(s.st[0],x);}
function knopfZeit(s,dt,out){const pp=autoLaeuft(s,'k1'),ew=s.asc>=ETERNITY.ab;
 while(dt>1e-9){const d=Math.min(dt,1-knopfT);dt-=d;knopfT+=d;s.st[0]=plus(s.st[0],cashRate(s)*d);
  const voll=knopfT>=1-1e-6;if(voll){knopfT=0;knopfTakt(s);}
  for(let i=0;i<STATS.length;i++)if(s.st[i]>s.max[i])s.max[i]=s.st[i];
  if(pp)gibPP(s,frostGain(s)*CFG.autoPP*d); // Passive Prestige
  if(voll&&ew)ewigTakt(s,out);}}
/* Nur für die Anzeige: Automatische Werte laufen zwischen zwei Takten gleichmäßig zum neuen Stand, gerechnet wird mit s.st */
const knopfVon=[];let knopfS=null;
const statZeig=(s,i)=>knopfS===s&&knopfVon[i]<s.st[i]?knopfVon[i]+(s.st[i]-knopfVon[i])*knopfT:s.st[i];
function knopfTakt(s){knopfS=s;for(let i=0;i<STATS.length;i++)knopfVon[i]=i?s.st[i]:Infinity;
 const a=s.runT>=1-1e-6?startWerte(s):null;
 for(let i=1;i<STATS.length;i++)if(U.stat(s,i)&&U.auto(s,i)){const k=tierMax(s,i);if(k>=0)s.st[i]=plus(s.st[i],autoRate(s)*btnGain(s,i,k));if(a&&s.st[i]<a[i])s.st[i]=a[i];}
 if(knopfC){s.st[0]=plus(s.st[0],knopfC);knopfC=0;}}
/* Was die Automationen in der ersten Sekunde nach einem Prestige erzeugen würden. Darunter fällt kein automatischer Wert: Sonst bremst der Softcap einen alten,
   kleinen Bestand auch dann noch, wenn die Boni längst um viele Größenordnungen gewachsen sind, und erst ein Prestige holt alles auf einmal nach. */
function startWerte(s){const a=[Math.min(ZMAX,E.all*E.cash)];
 for(let i=1;i<STATS.length;i++){const k=U.stat(s,i)&&U.auto(s,i)?stufeFuer(a[i-1],i):-1;a[i]=k<0?0:Math.min(ZMAX,autoRate(s)*Math.pow(CFG.ertrag,k)*E.all*E[STATS[i].key]);}
 return a;}
function step(s,dt,out){
 if(s.asc>=YIN.ab)yyTick(s,dt);
 E=compute(s);s.t+=dt;s.runT+=dt;s.ascT+=dt;
 // Cash und jede gekaufte Automation laufen in jedem Menü. Nur das Rollen selbst braucht das offene Runes-Menü (mode 'runes').
 const rollt=s.mode==='runes'&&U.runes(s);
 knopfZeit(s,dt,out);
 if(autoLaeuft(s,'h2'))autoKaeufe(dt,s,DUSTUP,s.dustUp,mitReserve(s,'h2',dustKauf),buyDust);
 if(autoLaeuft(s,'k2'))autoKaeufe(dt,s,FORGE,s.mine.up,mitReserve(s,'k2',forgeAuto),buyForge);
 if(autoLaeuft(s,'h4'))autoKaeufe(dt,s,TREE,s.tree,mitReserve(s,'h4',treeKauf),buyTree);
 if(s.chal){const c=CHAL.find(c=>c.id===s.chal.id);if(s.st[0]>=chalZiel(s,c)){s.chalDone[c.id]=(s.chalDone[c.id]||0)+1;chalEnde(s);if(out)out.push({k:'chal',id:c.id});}}
 if(rollt){s.acc+=E.rps*dt;const n=Math.floor(s.acc);s.acc-=n;kaufRunen(s,n,E.luck,out);}
 if(s.asc>=ETERNITY.ab){komfortStep(s,dt,out);zenithStep(s,dt,out);}
 if(U.mine(s)){s.life.depth=Math.max(s.life.depth,s.mine.d);mineStep(s,dt,out);}
 if(U.dungeon(s))for(let t=dt;t>1e-9;t-=1)dgStep(s,Math.min(1,t),out); // Kämpfe und Dungeon-Automatik immer im Sekundentakt
 if(s.wth){s.wth.left-=dt;if(s.wth.left<=0)s.wth=null;}
 else{s.wNext-=dt;if(s.wNext<=0){const a=WEATHER.filter(w=>w.u(s)),w=a[Math.floor(Math.random()*a.length)];startEvent(s,w.id);if(out)out.push({k:'wth',id:w.id});}}
}
/* Lange Zeiträume (offline, vorspulen): mindestens eine Sekunde je Schritt, höchstens WEITE.max. Weiter wird nur gerechnet, solange kein Wert auf den Buttons
   in einem Schritt um mehr als WEITE.ziel wächst, und nie über Anfang oder Ende eines Events hinweg. Der Dungeon läuft trotzdem im Sekundentakt. */
const WEITE={max:10,ziel:.01};
let weM={};
function weite(s,rest){let w=1;if(weM.s===s&&weM.t===s.t){let g=0;for(let i=0;i<s.st.length;i++){const a=weM.st[i],b=s.st[i];if(b>a)g=Math.max(g,a>0?b/a-1:1);}
  w=Math.max(1,Math.min(WEITE.max,2*weM.w,g>0?weM.w*WEITE.ziel/g:WEITE.max));}
 return Math.min(rest,w,Math.max(.01,s.wth?s.wth.left:s.wNext));}
/* Ein Schritt davon, gibt die gerechnete Zeit zurück */
function weitStep(s,rest,out){const w=weite(s,rest),st=s.st.slice();step(s,w,out);weM={s,t:s.t,w,st};return w;}
function advance(s,sec,out){if(sec<=.5)return step(s,sec,out);while(sec>1e-9)sec-=weitStep(s,sec,out);}
