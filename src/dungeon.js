/* ==========================================================================
   DUNGEON (ab Ascension 5) ohne Oberfläche. Läuft in step() mit und hält nichts außerhalb von s.dg fest.
   Balancing: DCFG, WEG, DSTAT, DTYP, DRAR, LOOT, SELL, DUPS, CHEST, CHESTW, PERM, DRUNE, DPACK, DRUP, DAUTO, ARENA.
   s.dg gilt für immer. Nur Ascension 6 (dgAscReset) und der Dungeon Rebirth setzen den laufenden Durchgang zurück (DG_LAUF). Alle Zahlen sind erste Schätzungen.
   Der Dungeon wirkt auf den Rest des Spiels über Arena (dgBoni), Bestiary, Rebirth, Enchantments und Relic Runes, der Rest auf den Dungeon nur über Condensed Dust.
   ========================================================================== */
const DCFG={ab:5,
 kills:5,bossAlle:10,                      // Gegner je Stufe, jede zehnte Stufe hat nur einen Boss
 feindHP:25,feindSD:7,feindTakt:1.5,kampfMax:45, // Leben und Schaden auf Stufe 1 (Wachstum: WEG), Sekunden je Angriff, längster Kampf (zählt dann als Niederlage)
 kraft:20,                    // Stage Power: Reduktion = Defense / (Defense + Stage Power)
 boss:{hp:3,sd:1.6,coins:1,gear:1,chest:1,respawn:1}, // Faktoren; respawn: Pause nach einem Boss
 respawn:1.5,respawnMin:.05,               // Sekunden bis zum nächsten Gegner
 coins:2.2,gear:.06,chest:.04,  // Coins je Gegner auf Stufe 1, Chancen je Gegner
 dmg:6,hp:100,def:8,as:1,cc:.05,cd:1.5,     // Startwerte der Figur
 asMax:5,ccMax:1,                          // harte Grenzen; was darüber liegt, verfällt bis LIMIT
 heil:.3,regen:.02,                        // Heilung je Sieg und je Sekunde, Anteil der Health
 erneut:15,                                // nach einer Niederlage so viele Siege, bis Auto Progress es wieder versucht
 itemW:1.065,scoreW:1.05,
 platz:[50,100,200],wertvoll:4,reserve:50, // Inventar; ab dieser Rarity nie von selbst verkaufen, dafür Plätze über dem Limit
 upC:4,upLW:1.08,upUW:1.1,                 // Item-Upgrade: Preis, Wachstum je Level und je Upgrade
 rollKosten:1,rollSpeed:1,
 stMax:5000,stEnde:6000,                   // höchste Stage bis Ascension 9 und danach, siehe stCap()
 skipMax:10};                              // Multi-Stage überspringt nie mehr als so viele Stufen auf einmal
/* Wachstum je Stufe als Faktor, gültig ab der genannten Stufe. Items wachsen mit itemW (6,5 %) je Level:
   Gegner müssen auf Dauer nah daran bleiben, sonst entsteht eine Wand. Hinter der letzten Zeile geht es endlos so weiter. */
const WEG={hp:[[1,1.121],[100,1.117],[250,1.096],[350,1.0875],[500,1.0901],[1000,1.112],[1100,1.0814],[2100,1.087],[2300,1.0835],[2900,1.0795],[3500,1.078],[5000,1.104]],sd:[[1,1.085],[100,1.101],[250,1.088],[350,1.0768],[500,1.0758]],kraft:[[1,1.075],[100,1.099],[250,1.084],[350,1.0768],[500,1.0758]],coins:[[1,1.08],[350,1.0765]]};
const wuchsM={};
const stCap=()=>DCFG.stMax+RX.stage;
function wuchs(k,st){const m=wuchsM[k]||(wuchsM[k]=[]);return m[st]||(m[st]=wuchsRoh(k,st));}
function wuchsRoh(k,st){const t=WEG[k];let x=0;for(let i=0;i<t.length&&st>t[i][0];i++)x+=(Math.min(st,t[i+1]?t[i+1][0]:Infinity)-t[i][0])*Math.log(t[i][1]);return Math.exp(Math.min(x,600));}
/* Werte auf Items. g: Wert auf Level 1 bei Faktor 1, w: 'flach' wächst mit itemW, sonst Zuschlag je Level bis max,
   s: Gewicht im Equipment Score, p: Anzeige in Prozent */
const DSTAT={
 fd:{n:'Damage',g:4,w:'flach',s:1},md:{n:'Damage',g:.1,w:.01,max:4,s:1,p:1},
 as:{n:'Attack Speed',g:.08,w:.004,max:2,s:.9},am:{n:'Attack Speed',g:.06,w:.004,max:2,s:.8,p:1},
 cc:{n:'Crit Chance',g:.03,w:.004,max:2,s:.7,p:1},cd:{n:'Crit Damage',g:.12,w:.006,max:3,s:.7,p:1},
 ff:{n:'Defense',g:5,w:'flach',s:.8},mf:{n:'Defense',g:.12,w:.01,max:4,s:.7,p:1},
 fh:{n:'Health',g:30,w:'flach',s:.8},mh:{n:'Health',g:.12,w:.01,max:4,s:.8,p:1},
 rs:{n:'Enemy Respawn Speed',g:.08,w:.004,max:2,s:.4,p:1},co:{n:'Dungeon Coins',g:.12,w:.006,max:3,s:.4,p:1}};
const SLOTS=[['helm','Helmet'],['brust','Chestplate'],['hose','Leggings'],['stiefel','Boots'],['amulett','Amulet'],['haupt','Main Hand'],['neben','Off Hand'],['ring','Ring']];
/* Item-Arten. w: Gewicht beim Drop, st: erlaubte Werte mit Stärke, fest: Hauptwerte nach Priorität */
const DTYP={
 sw1:{n:'One-Handed Sword',slot:'haupt',w:14,fest:["fd","md","as"],st:{fd:1,md:1,as:1,cc:1,cd:1}},
 sw2:{n:'Two-Handed Sword',slot:'haupt',w:12,fest:["fd","md","cd"],st:{fd:1.9,md:1.8,cd:1.7,cc:1.4}},
 schild:{n:'Shield',slot:'neben',w:14,fest:["ff","mf","fh"],st:{ff:1.3,mf:1,fh:.8,mh:.8}},
 helm:{n:'Helmet',slot:'helm',w:15,fest:["fh","mh","ff"],st:{fh:1,mh:1,ff:.8,cc:.8}},
 brust:{n:'Chestplate',slot:'brust',w:15,fest:["ff","fh","mf"],st:{ff:1,mf:1,fh:1.3,mh:1.2}},
 hose:{n:'Leggings',slot:'hose',w:15,fest:["fh","ff","mh"],st:{fh:1.1,mh:1,ff:1.1,mf:1}},
 stiefel:{n:'Boots',slot:'stiefel',w:15,fest:["as","am","rs"],st:{as:1,am:1,fh:.7,rs:1}},
 ring:{n:'Ring',slot:'ring',w:15,fest:["cc","cd","fd"],st:{cc:1,cd:1,fd:.5,md:1}},
 amulett:{n:'Amulet',slot:'amulett',w:15,fest:["md","mh","mf"],st:{md:1,mh:1,mf:1,co:1}}};
for(const t in DTYP)DTYP[t].keys=Object.keys(DTYP[t].st);
/* Seltenheit: st = Zahl der Werte von/bis, fix = davon garantiert, up = Upgrades, f = Spanne der Würfe (überlappt absichtlich), c = Farbe */
const DRAR=[
 {n:'Common',st:[1,1],fix:1,up:3,f:[.7,1],c:'#b4bccb'},{n:'Uncommon',st:[2,2],fix:1,up:5,f:[.9,1.25],c:'#5fd98a'},
 {n:'Rare',st:[3,3],fix:2,up:8,f:[1.15,1.6],c:'#58b4ff'},{n:'Epic',st:[3,3],fix:2,up:12,f:[1.45,2],c:'#b67bff'},
 {n:'Legendary',st:[4,4],fix:3,up:16,f:[1.85,2.5],c:'#ffb63d'},{n:'Mythic',st:[4,4],fix:3,up:20,f:[2.3,3.1],c:'#ff5d78'},
 {n:'Divine',st:[4,4],fix:3,up:25,f:[2.8,3.8],c:'#7ffbe6'}];
/* Chance je Variante, Reihenfolge wie rareNames */
const VARP=[0,.01,.004,.002,.001,.0001];
/* Verkauf: Alle Funde zusammen bringen im Schnitt diesen Anteil der Coins, die Gegner geben: min ohne Gear Drop Rate, mit ihr bis nahe max.
   halb: so viel Gear Drop Rate über ×1 schließt 63 % der Lücke. rar: Gewicht je Rarity, im Schnitt über den Loot der Stage zählt es genau 1. */
const SELL={min:.25,max:.5,halb:.8,rar:[.5,.75,1,1.25,1.5,2,3]};
/* Stützpunkte [Stufe, Gewichte], dazwischen linear. mischung() bringt sie auf Summe 1. */
const LOOT=[[1,[80,17,2.8,.2,0,0,0]],[25,[50,30,15,4,.9,.1,0]],[100,[20,30,28,15,6,.9,.1]],[500,[2,8,20,30,25,12,3]],[1000,[0,2,9,24,33,23,9]]];
const CHESTW=[[1,[97,3,0,0,0]],[25,[80,17,3,0,0]],[100,[45,35,16,3.8,.2]],[500,[10,25,35,24,6]],[1000,[3,14,33,35,15]]];
/* Die Tabellen ändern sich nie, deshalb wird jede Stage nur einmal gerechnet. Die Liste gehört allen Aufrufern: nur lesen. */
const mischM=new Map();
function mischung(tab,st){let m=mischM.get(tab);if(!m)mischM.set(tab,m=[]);return m[st]||(m[st]=mischungRoh(tab,st));}
function mischungRoh(tab,st){let i=0;while(i<tab.length-2&&st>tab[i+1][0])i++;const[a,x]=tab[i],[b,y]=tab[i+1],t=Math.max(0,Math.min(1,(st-a)/(b-a))),w=x.map((v,j)=>v+(y[j]-v)*t),sum=w.reduce((p,q)=>p+q,0);return w.map(v=>v/sum);}
function ziehe(w){let r=Math.random();for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i;}return w.reduce((b,v,i)=>v>0?i:b,0);}
/* Upgrades für Dungeon Coins. p: Zuschlag je Level, f: Faktor je Level, meil: Level, die den ganzen Wert je ×MEIL geben, hart: nicht mehr kaufbar, sobald dieser Wert am Limit ist */
const MEIL=1.25,M2=[10,20];
const DUPS=[
 {id:'dmg',n:'Base Damage',d:'Base Damage ×1,08, Damage ×1,025',c:15,g:1.22,max:500,frei:1,f:1.08,alle:1.025},
 {id:'hp',n:'Base Health',d:'Base Health ×1,08, Health ×1,025',c:15,g:1.22,max:500,frei:1,f:1.08,alle:1.025},
 {id:'def',n:'Base Defense',d:'Base Defense ×1,08, Defense ×1,025',c:15,g:1.22,max:500,frei:1,f:1.08,alle:1.025},
 {id:'as',n:'Attack Speed',d:'+0,03 Angriffe/s',c:60,g:1.5,max:40,p:.03,hart:'as'},
 {id:'cc',n:'Crit Chance',d:'+1 %',c:80,g:1.45,max:50,p:.01,hart:'cc'},
 {id:'cd',n:'Crit Damage',d:'+5 %',c:80,g:1.35,max:100,p:.05},
 {id:'coin',n:'Coin Multiplier',d:'+5 %, alle 10 Level ×1,25',c:100,g:1.4,max:100,p:.05,meil:[10,20,30,40,50,60,70,80,90,100]},
 {id:'chest',n:'Chest Drop Rate',d:'+2 % Chest Drop Rate',c:150,g:1.5,max:50,p:.02},
 {id:'gear',n:'Gear Drop Rate',d:'+2 % Gear Drop Rate',c:150,g:1.5,max:50,p:.02},
 {id:'rs',n:'Enemy Respawn Speed',d:'+3 % schneller',c:120,g:1.4,max:60,p:.03}];
/* Chests geben immer Gems und nie Equipment */
const CHEST=[{n:'Wooden Chest',gems:[1,5],c:'#c98a4e'},{n:'Iron Chest',gems:[5,20],c:'#a9b8cc'},{n:'Golden Chest',gems:[20,100],c:'#ffc542'},{n:'Crystal Chest',gems:[100,500],c:'#5fe0ff'},{n:'Divine Chest',gems:[500,2500],c:'#e6b8ff'}];
/* Dauerhafte Funde, je Chest-Art höchstens einmal. p: Chance je Chest, w: Wirkung je Fund */
const PERM=[
 {id:'coin',n:'Coin Boost',d:'Dungeon Coins +25 %',p:1/100,w:.25},{id:'gem',n:'Gem Boost',d:'Gems +20 %',p:1/200,w:.2},
 {id:'gear',n:'Gear Drop Rate',d:'Gear Drop Rate +10 %',p:1/350,w:.1},{id:'chest',n:'Chest Drop Rate',d:'Chest Drop Rate +10 %',p:1/500,w:.1},
 {id:'hits',n:'Multi-Hit',d:'+1 Treffer je Angriff',p:1/1000,w:1},{id:'kills',n:'Multi-Kill',d:'+1 Belohnung je Sieg',p:1/2000,w:1},
 {id:'stage',n:'Multi-Stage',d:'Überspringt bis zu 2 Stages mehr',p:1/2500,w:2}];
/* Dungeon Runes, gerollt mit Gems. x: Basis-Chance 1/x (die erste füllt den Rest).
   b: Boni [Wert, Bonus je Kopie, Kopien bis voll], jeder linear mit eigenem Cap, der erste ist der Hauptbonus. Eine Rune ist voll (cap), wenn alle Boni voll sind. */
const DRUNE=[
 {id:'soldier',n:'Soldier',x:1,b:[['dmg',.01,100]]},{id:'guardian',n:'Guardian',x:4,b:[['hp',.01,100],['def',.005,50]]},{id:'steel',n:'Steel',x:8,b:[['def',.01,100],['hp',.005,50]]},
 {id:'swift',n:'Swift',x:20,b:[['as',.002,100],['dmg',.005,50]]},{id:'hunter',n:'Hunter',x:50,b:[['coin',.02,50],['gear',.005,40],['dmg',.01,25]]},{id:'assassin',n:'Assassin',x:120,b:[['cc',.002,50],['cd',.01,50],['dmg',.01,25]]},
 {id:'berserker',n:'Berserker',x:300,b:[['cd',.02,50],['dmg',.01,50],['hp',.01,25]]},{id:'treasure',n:'Treasure',x:800,b:[['chest',.02,25],['coin',.04,25],['gem',.02,25],['gear',.02,10]]},
 {id:'monarch',n:'Monarch',x:3000,b:[['dmg',.05,20],['hp',.05,20],['def',.05,20],['coin',.1,10]]},{id:'immortal',n:'Immortal',x:1e4,b:[['def',.1,10],['hp',.1,10],['dmg',.1,5],['gear',.05,5]]},
 {id:'executioner',n:'Executioner',x:4e4,b:[['dmg',.1,10],['cd',.1,10],['cc',.01,10],['as',.02,5],['coin',.2,5]]},{id:'overlord',n:'Overlord',x:2e5,b:[['dmg',.2,10],['hp',.2,10],['coin',.2,10],['def',.2,10],['gem',.1,5],['chest',.1,5]]},
 {id:'warlord',n:'Warlord',x:3e9,asc:NEUAB,b:[['dmg',.4,5],['coin',.4,5],['gear',.1,5],['cd',.2,5]]},{id:'godslayer',n:'Godslayer',x:7e9,asc:NEUAB,b:[['dmg',1,3],['hp',1,3],['def',1,3],['gem',.25,2]]}];
/* Relic Runes, zweites Pack ab dem ersten Dungeon Rebirth. Boni wie oben, linear bis zum eigenen Cap. Volle Buffs sind glatt (×2, ×3, ×5),
   nur die Rückkopplungen (Stones, Gems, Rune Effect) sind kleiner. Die erste füllt den Rest auf, wie im ersten Pack.
   Bei rund 3 Mio. Gems je Stunde und vollen Rune Upgrades: Ethereal nach Stunden, Celestial nach Tagen, Eternal nach Wochen voll, Forgotten und Origin sind Fernziele. */
const DRELIK=[
 {id:'fragment',n:'Fragment',x:2,b:[['dmg',.00005,2e4]]},{id:'ancient',n:'Ancient',x:10,b:[['hp',.00005,2e4],['def',.0001,1e4]]},{id:'sacred',n:'Sacred',x:100,b:[['coin',.0001,2e4],['hp',.0001,1e4]]},
 {id:'relic',n:'Relic',x:1e3,b:[['gem',.0002,5e3],['coin',.0004,5e3],['def',.0004,2500]]},{id:'ethereal',n:'Ethereal',x:1e4,b:[['tok',.00025,2e3],['dmg',.001,1e3],['gem',.00025,1e3]]},
 {id:'phantom',n:'Phantom',x:1e5,b:[['gear',.002,500],['chest',.002,250],['dmg',.004,250],['coin',.004,500]]},{id:'celestial',n:'Celestial',x:1e6,b:[['dust',.02,100],['frost',.04,100],['hp',.04,50],['def',.04,50]]},
 {id:'seraph',n:'Seraph',x:1e7,b:[['luck',.02,50],['credit',.08,50],['dmg',.08,25],['hp',.08,25],['tok',.01,25]]},{id:'eternal',n:'Eternal',x:1e8,b:[['sing',.1,20],['trans',.1,20],['coin',.2,20],['dmg',.2,10],['gem',.025,20]]},
 {id:'forgotten',n:'Forgotten',x:1e9,b:[['ench',.1,10],['tok',.05,10],['def',.4,10],['hp',.4,10],['frost',.4,10]]},
 {id:'origin',n:'Origin',x:1e11,b:[['runeeff',.05,5],['dmg',.8,5],['hp',.8,5],['coin',.8,5],['gem',.1,5],['trans',.8,5]]},
 {id:'samsara',n:'Samsara',x:4e9,asc:NEUAB,b:[['dmg',.4,5],['hp',.4,5],['coin',.4,5],['tok',.1,5],['dust',.4,5]]},
 {id:'akasha',n:'Akasha',x:1.3e10,asc:NEUAB,b:[['dmg',1,3],['gluck',.1,3],['frost',2,2],['trans',3,3],['ench',.25,2]]}];
for(const r of[...DRUNE,...DRELIK])r.cap=Math.max(...r.b.map(b=>b[2]));
/* Dungeon-Rune-Packs, s.dg.pack ist das gewählte, nur dieses rollt. rb: ab so vielen Dungeon Rebirths. wartet: ohne Gems hält es an und macht mit neuen weiter. */
const DPACK=[{id:'dungeon',n:'Dungeon Rune',c:'#ffa03a',kosten:DCFG.rollKosten,runen:DRUNE},{id:'relic',n:'Relic Rune',c:'#b48bff',kosten:1000,runen:DRELIK,rb:1,wartet:1}];
const packDa=(g,i)=>!!DPACK[i]&&g.rb>=(DPACK[i].rb||0);
const DRALLE=DPACK.flatMap(p=>p.runen),dgPack=g=>packDa(g,g.pack)?DPACK[g.pack]:DPACK[0];
/* Global Rune Effect verstärkt jeden Bonus, außer Rune Effect selbst und den globalen Runen-Stats */
const drEff=k=>k==='runeeff'||GLOBALE.includes(k)?1:geffAlt;
/* Alle Boni einer Dungeon oder Relic Rune mit n Kopien: [{k, w = Bonus jetzt, cap, voll}]. relik: Faktor aller Relic Runes auf einen Wert, drFaktor: dasselbe für Dungeon Runes */
const drBoni=(r,n)=>r.b.map(([k,b,c])=>({k,w:b*Math.min(c,n)*drEff(k),cap:c,voll:n>=c}));
const jeWert=l=>{const o={};for(const r of l)for(const[k,b,c]of r.b)(o[k]=o[k]||[]).push([r.id,b,c]);return o;},RELK=jeWert(DRELIK),DRK=jeWert(DRUNE);
const produkt=(g,l,e)=>{let f=1;if(l)for(const[id,b,c]of l){const n=g.runen[id];if(n)f*=1+b*Math.min(c,n)*e;}return f;},relik=(g,k)=>produkt(g,RELK[k],drEff(k)),drFaktor=(g,k)=>produkt(g,DRK[k],drEff(k));
/* Alle Faktoren auf Gems und Enchant Stones aus Chests */
/* Quellen als fn(Herkunft, Faktor): Das Spiel multipliziert sie, das Stat Breakdown zeigt sie einzeln */
const mal1=(q,...a)=>{let p=1;q(...a,(n,f)=>{p*=f;});return p;};
const gemQuellen=(g,fn)=>{fn('Chests',1+permWert(g,'gem'));fn('Dungeon Runes',drFaktor(g,'gem'));fn('Relic Runes',relik(g,'gem'));},tokQuellen=(g,fn)=>{fn('Rebirth',rbBoni(g.rb).tok);fn('Relic Runes',relik(g,'tok'));fn('Resonance',RX.tok);};
const gemMal=g=>mal1(gemQuellen,g),tokMal=g=>mal1(tokQuellen,g);
const DRUP=[
 {id:'speed',n:'Dungeon Rune Speed',d:'×1,15',c:20,g:1.6,max:30,f:1.15},{id:'luck',n:'Dungeon Rune Luck',d:'×1,1',c:30,g:1.5,max:50,f:1.1},{id:'bulk',n:'Dungeon Rune Bulk',d:'×1,1',c:50,g:1.7,max:30,f:1.1}];
/* Arena: unsterblicher Gegner, höchstens dauer Sekunden. Die Schwierigkeit ist frei wählbar in Schritten von schritt und entspricht den Gegnern
   dieser Dungeon-Stufe, nie der Figur selbst. Wählbar bis vor Stufen über der höchsten eigenen.
   Schaden je Treffer = Schaden dieser Stufe × sd × Phase × (1 − Defense / (Defense + Stage Power × kraft)), höchstens maxTreffer der Health.
   mal = (Schaden dieser Stufe / Schaden auf Stufe schritt)^malE. Punkte = Schaden × (Zeit / dauer) × mal^((Zeit / dauer)²), bei voller Zeit × voll.
   Höhere malE belohnt Überleben gegenüber reinem Schaden. Früh sterben lohnt sich nie.
   lohn: ab Highscore bei ein Faktor 1+w, danach je Zehnerpotenz noch einmal, ab 10^knick flacher werdend (weich). fest: einmaliger Faktor. Nie All Stats. */
const ARENA={dauer:30,takt:1,schritt:5,vor:50,hoch:2000,malE:.8,maxTreffer:.25,voll:1.25,sd:1.6,kraft:1.5,knick:60,weich:25,phasen:[[0,.2],[5,.5],[10,1.2],[15,3],[20,7],[25,16]],
 lohn:[{bei:100,key:'cash',w:.25},{bei:1e3,key:'mult',w:.15},{bei:1e4,key:'dmg',w:.15},{bei:1e5,key:'frost',w:.12},{bei:1e6,key:'luck',w:.1},{bei:1e7,key:'dust',w:.12},{bei:1e8,key:'evo',w:.08},{bei:1e9,key:'bulk',w:.06},{bei:1e10,key:'trans',w:.08},{bei:1e11,key:'sing',w:.08},
  {bei:1e12,key:'credit',w:.1},{bei:1e13,key:'speed',w:.05},{bei:1e15,key:'cash',fest:5},{bei:1e18,key:'dmg',fest:3},{bei:1e21,key:'luck',fest:2},{bei:1e25,key:'mult',fest:5},{bei:1e30,key:'dust',fest:3},{bei:1e35,key:'evo',fest:3},{bei:1e41,key:'trans',fest:3},{bei:1e48,key:'sing',fest:3},{bei:1e55,key:'cash',fest:100}]};

/* ---- Spielstand ----
   stufe: aktuelle, max: höchste freie, sieg: Siege auf der höchsten, farm: 1 = auf der Stufe bleiben, zurueck: Siege bis zum nächsten Versuch.
   ein: 1 = auf der höchsten Stufe fiel bisher jeder Gegner in einem Angriff, paid/rolls: dort schon ausgezahlte Coins und Loot-Rolls (beides für Multi-Stage).
   inv: alle normalen Items, anc: Ancient Items (ancient.js), eq: Slot -> Item-ID aus einem von beiden. kampf und ar (laufender Arena-Versuch) entstehen nach dem Laden neu. */
function dgNeuStand(){return{stufe:1,max:1,sieg:0,farm:0,zurueck:0,ziel:0,fehl:0,rueck:1,halt:null,coins:0,gems:0,up:{},inv:[],eq:{},nid:1,platz:100,verk:DRAR.map(()=>0),prio:'bal',voll:0,ein:1,paid:0,rolls:0,pack:0,
 anc:[],scrap:0,sq:0,ancS:ancStat(),chests:CHEST.map(()=>0),perm:{},runen:{},rup:{},rollt:0,racc:0,auf:CHEST.map(()=>0),chN:CHEST.map(()=>0),arena:{best:0,versuche:0,wahl:0},letzte:null,...ausbauNeu(),comp:compNeu(),life:{kills:0,mk:0,boss:0,coins:0,gems:0,items:0,chests:0,rolls:0,tode:0},kampf:null,ar:null};}
function dgMerge(g,roh=g){ // roh: Stand vor dem Auffüllen mit Standardwerten
 const n=dgNeuStand(),z=(v,d=0)=>typeof v==='number'&&v>=0?Math.min(v,ZMAX):d,ganz=(v,a,b)=>Math.min(b,Math.max(a,Math.floor(z(v,a)))),lv=(m,l)=>{const r={};for(const u of l){const v=ganz(m&&m[u.id],0,u.frei?LIMIT.lv:u.max||ZMAX);if(v)r[u.id]=v;}return r;};
 if(!g||typeof g!=='object')return n;
 n.max=ganz(g.max,1,DCFG.stEnde);n.stufe=ganz(g.stufe,1,n.max);n.sieg=ganz(g.sieg,0,dgSiege(n.max)-1);n.farm=g.farm?1:0;n.zurueck=ganz(g.zurueck,0,DCFG.erneut*FEHLMAX);n.coins=z(g.coins);n.gems=z(g.gems);
 n.ein=!roh||roh.ein===undefined?(n.sieg?0:1):g.ein?1:0;n.paid=z(g.paid);n.rolls=z(g.rolls);n.pack=ganz(g.pack,0,DPACK.length-1);if(g.spawn)n.spawn={mob:ganz(g.spawn.mob,0,4),v:ganz(g.spawn.v,0,5)};n.halt=g.halt&&g.halt.st>=1?{st:ganz(g.halt.st,1,n.max),mob:ganz(g.halt.mob,0,4),v:ganz(g.halt.v,0,5)}:null;
 n.ziel=ganz(g.ziel,0,n.max);n.fehl=ganz(g.fehl,0,99);n.rueck=roh&&roh.rueck===0?0:1;n.up=lv(g.up,DUPS);n.rup=lv(g.rup,DRUP);n.runen=lv(g.runen,DRALLE);n.rollt=g.rollt?1:0;n.racc=z(g.racc)%1;
 n.platz=DCFG.platz.includes(g.platz)?g.platz:n.platz;n.verk=n.verk.map((_,i)=>g.verk&&g.verk[i]?1:0);n.prio=DPRIO[g.prio]?g.prio:'bal';
 n.chests=n.chests.map((_,i)=>ganz(g.chests&&g.chests[i],0,1e15));for(const p of PERM){const l=g.perm&&g.perm[p.id];if(Array.isArray(l))n.perm[p.id]=CHEST.map((_,i)=>l[i]?1:0);}
 const ids=new Set();for(const it of Array.isArray(g.inv)?g.inv:[]){const x=itemPruef(it);if(!x){pruefNotiz.push('Ein beschädigtes Item');continue;}while(!x.id||ids.has(x.id))x.id=Math.max(z(g.nid,1),...ids,0)+1;ids.add(x.id);n.inv.push(x);}
 n.rb=Math.min(RB.max,Math.floor(z(g.rb)));n.rek=Math.min(DCFG.stEnde,Math.floor(z(g.rek)));ancMerge(n,g,ids);const alle=[...n.inv,...n.anc];
 n.nid=Math.max(ganz(g.nid,1,1e15),...[...ids].map(i=>i+1),1);
 for(const[sl]of SLOTS){const it=alle.find(i=>i.id===(g.eq&&g.eq[sl]));if(it&&DTYP[it.t].slot===sl)n.eq[sl]=it.id;}
 if(n.eq.neben&&alle.find(i=>i.id===n.eq.haupt)?.t==='sw2')delete n.eq.neben;
 if(g.arena)n.arena={best:z(g.arena.best),versuche:z(g.arena.versuche),wahl:ganz(g.arena.wahl,0,ARENA.hoch)};
 for(const k in n.life)n.life[k]=z(g.life&&g.life[k]);n.auf=n.auf.map((_,i)=>g.auf&&g.auf[i]?1:0);n.chN=n.chN.map((_,i)=>Math.floor(z(g.chN&&g.chN[i])));
 n.comp=compLesen(roh?.comp??g.comp);ausbauMerge(n,g,roh);dgGarantie(n,true);if(!packDa(n,n.pack))n.pack=0;
 if(g.vorAr&&typeof g.vorAr==='object'){n.eq={};for(const[sl]of SLOTS){const it=alle.find(i=>i.id===g.vorAr[sl]);if(it&&DTYP[it.t].slot===sl)n.eq[sl]=it.id;}} // mitten in der Arena geschlossen
 return n;}
function itemPruef(it){const T=it&&DTYP[it.t];if(!T||!Object.hasOwn(DTYP,it.t)||!Number.isInteger(it.r)||!DRAR[it.r]||!(it.l0>=1)||!Array.isArray(it.s))return null;const k=new Set(),st=it.s.filter(x=>Array.isArray(x)&&T.st[x[0]]&&!k.has(x[0])&&k.add(x[0])&&x[1]>=0&&x[1]<=1).slice(0,4).map(x=>[x[0],x[1]]);
 return st.length?{id:Number.isSafeInteger(it.id)&&it.id>0?it.id:0,t:it.t,r:it.r,l0:Math.min(DCFG.stEnde,Math.floor(it.l0)),u:Math.min(DRAR[it.r].up,Math.max(0,Math.floor(it.u)||0)),s:st,lock:it.lock?1:0,...(typeof it.v==='number'&&it.v>0?{v:Math.min(it.v,ZMAX)}:{}),...ePruef(it)}:null;}

/* ---- Items ----
   {id, t Art, r Rarity, l0 Level beim Drop, u Upgrades, s [[Wert, Wurf 0..1], ...], lock, v Verkaufswert}. Gespeichert wird nur der Wurf, der Wert folgt daraus. */
const iLevel=it=>it.l0+it.u,iMax=it=>istAnc(it)?0:DRAR[it.r].up; // Ancient Level: it.al
const potM=[],itemPot=l=>potM[l]||(potM[l]=Math.pow(DCFG.itemW,l-1));
const statBasis=(k,l)=>{const d=DSTAT[k];return d.g*(d.w==='flach'?itemPot(l):Math.min(d.max,1+d.w*(l-1)));};
const iSpanne=(it,k,l=iLevel(it))=>DRAR[it.r].f.map(f=>statBasis(k,l)*DTYP[it.t].st[k]*f);
const iWert=(it,i,l=iLevel(it))=>{const x=it.s[i],b=statBasis(x[0],l)*DTYP[it.t].st[x[0]],f=DRAR[it.r].f,a=b*f[0];return a+(b*f[1]-a)*x[1];};
/* Alle Werte eines Items als feste Liste in der Reihenfolge von DSTAT, gemerkt je Level. Kopien eines Items teilen sich dieselben Würfe (it.s) und damit die Liste. */
const DKEYS=Object.keys(DSTAT),DNR=Object.fromEntries(DKEYS.map((k,i)=>[k,i])),vekM=new WeakMap();
function itemVek(it){let m=vekM.get(it.s);if(!m||m.r!==it.r||m.t!==it.t)vekM.set(it.s,m={r:it.r,t:it.t,l:new Map()});const l=istAnc(it)?it.l0+it.al/1e3:iLevel(it);let v=m.l.get(l);if(v)return v;
 if(istAnc(it))v=ancVek(it);else{v=new Float64Array(DKEYS.length);it.s.forEach((x,j)=>{v[DNR[x[0]]]+=iWert(it,j,l);});}m.l.set(l,v);return v;}
const iQual=it=>it.s.reduce((a,x)=>a+x[1],0)/it.s.length;
/* Equipment Score: jeder Wert geteilt durch die Grundgröße seiner Art, also vergleichbar zwischen Damage, Health usw.
   Level zählt einmal über scoreW, Rarity, Wurf und Item-Art stecken schon im Wert. */
/* Die Grundgröße kürzt sich heraus, übrig bleiben Gewicht, Stärke der Art und Wurf */
function iScore(it,l=iLevel(it)){if(istAnc(it))return ancScore(it);const f=DRAR[it.r].f,T=DTYP[it.t].st;let a=0;for(const x of it.s)a+=DSTAT[x[0]].s*T[x[0]]*(f[0]+(f[1]-f[0])*x[1]);return 100*Math.pow(DCFG.scoreW,l-1)*a;}
function dgItem(s,stufe,t,r,wert){
 if(!DTYP[t]){const k=Object.keys(DTYP),sum=k.reduce((a,x)=>a+DTYP[x].w,0);t=k[ziehe(k.map(x=>DTYP[x].w/sum))];}
 if(!DRAR[r])r=ziehe(mischung(LOOT,stufe));
 const T=DTYP[t],R=DRAR[r],n=R.st[0],st=T.fest.slice(0,R.fix),pool=T.keys.filter(k=>!st.includes(k));
 while(st.length<n&&pool.length)st.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
 const l0=Math.max(1,Math.floor(stufe)),schlecht=1-rbBoni(s.dg.rb).qual;return{id:s.dg.nid++,t,r,l0,u:0,s:st.map(k=>[k,1-(1-Math.random())*schlecht]),lock:0,v:wert||sellWert(s,r,l0)};}
const dgHat=(s,id)=>s.dg.inv.find(i=>i.id===id)||s.dg.anc.find(i=>i.id===id),dgTraegt=(s,id)=>{for(const k in s.dg.eq)if(s.dg.eq[k]===id)return true;return false;};
const iPreis=it=>glatt(DCFG.upC*Math.pow(DCFG.upLW,iLevel(it))*Math.pow(DCFG.upUW,it.u)*(1+it.r*.6));
/* ---- Verkaufswert ----
   Coins je Loot-Roll × Zielanteil / Items je Loot-Roll, mal Rarity-Gewicht / Durchschnitt des Gewichts. Coins und Funde hängen beide an den Loot-Rolls,
   Bosse, Multi-Kill, Corrupted und Rainbow heben sich also heraus. Golden und Empowered heben nur eines davon und stehen als Schnitt drin.
   Der Wert entsteht beim Drop und steht im Item: Stage, Loadout, Upgrades und Drop Rate ändern ihn später nicht mehr. */
const sellAnteil=gear=>SELL.min+(SELL.max-SELL.min)*(1-Math.exp(-Math.max(0,gear-1)/SELL.halb));
const sellGewicht=st=>mischung(LOOT,st).reduce((a,p,i)=>a+p*SELL.rar[i],0);
const ROLLV=1+4*VARP[4]+24*VARP[5]; // Loot-Rolls je Sieg durch Corrupted und Rainbow
let sellM={};
function sellBasis(s,st,w=dgW(s)){if(sellM.w!==w||sellM.st!==st){const p=Math.min(1,DCFG.gear*(istBoss(st)?DCFG.boss.gear:1)*w.gear);
 sellM={w,st,v:feind(st).coins*w.coin*(ROLLV+4*VARP[1])*sellAnteil(w.gear)/(p*ROLLV+VARP[2]*(Math.min(1,3*p)-p))/sellGewicht(st)};}return sellM.v;}
const sellWert=(s,r,st,w)=>Math.min(ZMAX,Math.max(1,+(sellBasis(s,st,w)*SELL.rar[r]).toPrecision(3)));
/* Formel vor dem 28.12.2026, nur noch als Untergrenze für Items ohne Wert */
const altVerkauf=it=>glatt(2*Math.pow(DCFG.upLW,iLevel(it))*(1+it.r));
const iVerkauf=it=>it.v||altVerkauf(it);
/* Items aus alten Ständen: Wert ihrer Drop-Stage mit den dauerhaften Boni, ohne Ausrüstung, nie weniger als früher */
function sellNachtrag(s){const l=s.dg.inv.filter(i=>!i.v);if(!l.length)return;const w=dgWerte(s,{});for(const it of l)it.v=Math.max(altVerkauf(it),sellWert(s,it.r,it.l0,w));}
/* Verkauft ein Item, jeder Weg läuft hier durch. nurNeu: in der Farm-Statistik nur mitzählen, wenn es aus deren Zeitfenster stammt */
function verkaufe(s,it,nurNeu){const c=iVerkauf(it);gibCoins(s,c);if(!nurNeu||farm.g===s.dg&&farm.z-farm.da.get(it)<=60)farmPlus(s.dg,5,c);return c;}
/* Belegte Plätze: alles in inv, was nicht getragen wird. Ancient Items zählen nie mit. */
const eqNormal=(g,eq)=>{let n=0;for(const k in eq)if(!g.anc.length||!g.anc.some(i=>i.id===eq[k]))n++;return n;};
const dgPlatz=g=>g.inv.length-eqNormal(g,g.eq);
let dgVer=0; // steigt bei jeder Änderung am Inventar, damit die Anzeige es nicht ständig neu baut
let dW=null,dWs=null;
const dgNeu=()=>{dW=null;dgVer++;};
function gibCoins(s,c){if(s.dg.al.an)s.dg.al.topf=plus(s.dg.al.topf,c*s.dg.al.ant/100);s.dg.coins=plus(s.dg.coins,c);s.dg.life.coins=plus(s.dg.life.coins,c);}
function raus(s,it){s.dg.inv.splice(s.dg.inv.indexOf(it),1);dgVer++;}
/* Score je Item gemerkt, bei großen Loot-Mengen wird er sehr oft verglichen */
const scM=new WeakMap(),scoreVon=it=>{const m=scM.get(it);if(m&&m.u===it.u)return m.v;const v=iScore(it);scM.set(it,{u:it.u,v});return v;};
/* Freie Items unterhalb von wertvoll. Geschütztes (darfWeg, übertragbare Enchantments) ist nie dabei. */
const verkaeuflich=(s,i)=>i.r<DCFG.wertvoll&&!i.lock&&!behaeltE(i)&&darfWeg(s,i);
/* Verkauft die zu schwächsten Items aus l */
function platzMachen(s,l,zu){if(zu<=0)return;if(zu===1&&l.length){let b=l[0];for(const i of l)if(scoreVon(i)<scoreVon(b))b=i;l=[b];}else l.sort((a,b)=>scoreVon(a)-scoreVon(b));for(const i of l.slice(0,zu)){entferne(s,i);raus(s,i);}}
/* Nimmt ein gefundenes Item auf: erst Auto Equip, dann Auto Sell, dann das Limit. Ist das Inventar voll, geht das schwächste freie Item
   unterhalb von wertvoll. Wertvolles darf in die Reserve; ist auch die voll, bleibt alles, wie es war, und es fällt nichts mehr. */
function gibItem(s,it,out){const g=s.dg;
 if(farmSellAn(s)&&dgPlatz(g)>=g.platz)farmSortiere(s);else sellSortiere(s);
 const e=aeAn(s)&&aeProbe(s,it);
 if(!g.farmSell&&!e&&autoWeg(s,it)){g.life.items++;entferne(s,it);return;}

 const alt=g.eq;g.inv.push(it);if(e)g.eq=eqIds(e);
 const viel=dgPlatz(g)-g.platz,l=viel>0?g.inv.filter(i=>verkaeuflich(s,i)):[],zu=Math.max(0,viel-l.length); // zu: so viele blieben auch nach dem Verkauf über dem Limit
 if(zu&&!e&&it.r<DCFG.wertvoll||zu>DCFG.reserve){g.inv.splice(g.inv.indexOf(it),1);g.eq=alt;if(!g.voll&&out)out.push({k:'dgVoll'});g.voll=1;return;}
 if(e)eWechsel(s,alt);platzMachen(s,l,viel);g.life.items++;if(!zu)g.voll=0;dgVer++;if(e)aeNach(s);if(g.farmSell)farmSortiere(s,e?'':it.t);else if(g.vf.res>=0)sellSortiere(s,it.t);
 if(out&&out.length<2000&&g.inv.includes(it))out.push({k:'dgItem',it,besser:!!e});} // was davon gemeldet wird, entscheidet die Oberfläche
const eqIds=eq=>{const e={};for(const k in eq)if(eq[k])e[k]=typeof eq[k]==='object'?eq[k].id:eq[k];return e;};
/* Jeder Wechsel der Ausrüstung läuft hier durch. Er verschiebt nur, verkauft also nie etwas. Abgelegtes darf in die Reserve;
   passt es auch dort nicht, bleibt alles, wie es war. */
function tausche(s,eq){const g=s.dg,e=eqIds(eq),vor=dgPlatz(g),nach=g.inv.length-eqNormal(g,e);if(g.ar||nach>vor&&nach>g.platz+DCFG.reserve)return false;const vorEq=g.eq;g.eq=e;eWechsel(s,vorEq);dgNeu();return true;}
/* Zweihänder und Schild schließen sich aus. Das verdrängte Item bleibt immer im Inventar. */
function mitItem(s,eq,it){const e={...eq},sl=DTYP[it.t].slot;e[sl]=dgHat(s,it.id)===it?it.id:it;if(it.t==='sw2')delete e.neben;if(it.t==='schild'&&e.haupt&&itemVon(s,e.haupt)?.t==='sw2')delete e.haupt;return e;}
/* In einer Ausrüstung stehen Item-IDs, beim Ausprobieren auch Items selbst */
const itemVon=(s,x)=>typeof x==='object'?x:dgHat(s,x);
function dgEquip(s,id){const it=dgHat(s,id);return!!it&&tausche(s,mitItem(s,s.dg.eq,it));}
function dgAb(s,slot){if(!s.dg.eq[slot])return false;const e={...s.dg.eq};delete e[slot];return tausche(s,e);}
function dgLock(s,id){const it=dgHat(s,id);if(it){it.lock=it.lock?0:1;s.dg.voll=0;dgVer++;}}
/* In der Arena ist das Storage zu, dort bleibt ein übertragbares Enchantment samt Item liegen */
const vonHand=(s,it)=>darfWeg(s,it)&&!(s.dg.ar&&behaeltE(it));
function dgSell(s,id){const it=dgHat(s,id);if(!it||istAnc(it)||!vonHand(s,it))return 0;eRaus(s,it);raus(s,it);s.dg.voll=0;return verkaufe(s,it,1);}
const dgFreie=s=>s.dg.inv.filter(i=>vonHand(s,i)),dgErloes=l=>l.reduce((a,i)=>plus(a,iVerkauf(i)),0);
const dgItemUp=(s,it)=>!s.dg.ar&&it.u<iMax(it)&&s.dg.coins>=iPreis(it);
function dgUpItem(s,id){const it=dgHat(s,id);if(!it||!dgItemUp(s,it))return false;s.dg.coins-=iPreis(it);it.u++;dgNeu();return true;}

/* ---- Werte der Figur ---- */
const permZahl=(g,id)=>(g.perm[id]||[]).reduce((a,b)=>a+b,0),permWert=(g,id)=>PERM.find(p=>p.id===id).w*permZahl(g,id);
const DUPI=Object.fromEntries([...DUPS].map(u=>[u.id,u])),DRUPI=Object.fromEntries(DRUP.map(u=>[u.id,u]));
/* Ab dieser Ascension wird Überschuss 1:1 zu Damage (10 Angriffe/s wie 5/s mit ×2, 130 % Crit Chance wie 100 % mit ×1,3)
   und Upgrades mit frei:1 gehen über ihr max hinaus. lv ist nur Schutz vor Überlauf. */
const LIMIT={ab:6,lv:3000};
const upMeil=(g,id)=>Math.pow(MEIL,(DUPI[id].meil||M2).filter(l=>(g.up[id]||0)>=l).length);
/* Zwei Teile: dgGrund sammelt alles, was nicht an der Ausrüstung hängt, dgAus legt eine Ausrüstung darauf. Wer viele Items gegen denselben Stand
   vergleicht, nimmt den Grund aus dgW(s).G und spart die erste Hälfte. */
function dgGrund(s){const g=s.dg,r={},q={},u=k=>(DUPI[k].p||0)*(g.up[k]||0),f=k=>Math.pow(DUPI[k].f,g.up[k]||0),al=k=>Math.pow(DUPI[k].alle,g.up[k]||0),m=k=>upMeil(g,k);
 for(const k of['dmg','hp','def','as','coin','cc','cd','chest','gear'])r[k]=k==='cc'||k==='cd'?0:1;
 for(const d of DRUNE){const n=g.runen[d.id];if(n)for(const[k,b,c]of d.b)if(k==='cc'||k==='cd')r[k]+=b*Math.min(c,n)*geffAlt;else if(k in r)r[k]*=1+b*Math.min(c,n)*geffAlt;}
 for(const k of['dmg','hp','def','as','cc','cd','coin','gear','chest'])q[k]=1;dgQuellen(s,(k,x)=>{if(k in q)q[k]*=x;},{});
 return{r,q,frei:s.asc>=LIMIT.ab,dmg:DCFG.dmg*f('dmg'),dmgM:al('dmg')*m('dmg')*r.dmg*q.dmg,hp:DCFG.hp*f('hp'),hpM:al('hp')*m('hp')*r.hp*q.hp,def:DCFG.def*f('def'),defM:al('def')*m('def')*r.def*q.def,
  as:DCFG.as+u('as'),asM:m('as')*r.as*q.as,cc:DCFG.cc+u('cc')+r.cc,ccM:m('cc'),cd:DCFG.cd+u('cd')+r.cd,cdM:m('cd')*q.cd,rs:1+u('rs'),rsM:m('rs'),coin:1+u('coin'),coinM:m('coin')*r.coin*(1+permWert(g,'coin'))*q.coin,
  gear:(1+u('gear'))*m('gear')*r.gear*(1+permWert(g,'gear'))*q.gear,chest:(1+u('chest'))*m('chest')*r.chest*(1+permWert(g,'chest'))*q.chest,hits:1+permWert(g,'hits')+RX.hits,kills:1+permWert(g,'kills')+RX.kills,skip:Math.min(DCFG.skipMax,permWert(g,'stage'))};}
const vekS=new Float64Array(DKEYS.length),[Vfd,Vmd,Vas,Vam,Vcc,Vcd,Vff,Vmf,Vfh,Vmh,Vrs,Vco]=['fd','md','as','am','cc','cd','ff','mf','fh','mh','rs','co'].map(k=>DNR[k]);
/* Enchantments wirken auf höchstens diese Werte, eS sammelt ihre Faktoren */
const ENR={dmg:0,hp:1,def:2,as:3,cd:4,coin:5},eS=[1,1,1,1,1,1];
function vekPlus(v,e,it){const x=itemVek(it);for(let j=0;j<v.length;j++)v[j]+=x[j];if(it.e)e[ENR[ENCH[it.t].k]]*=eFaktor(it);}
function dgAus(s,G,eq){vekS.fill(0);eS.fill(1);for(const sl in eq){const it=itemVon(s,eq[sl]);if(it)vekPlus(vekS,eS,it);}return dgFertig(G,vekS,eS);}
function dgFertig(G,v,e){
 const w={dmg:(G.dmg+v[Vfd])*(1+v[Vmd])*G.dmgM*e[0],hp:(G.hp+v[Vfh])*(1+v[Vmh])*G.hpM*e[1],def:(G.def+v[Vff])*(1+v[Vmf])*G.defM*e[2],asRoh:(G.as+v[Vas])*(1+v[Vam])*G.asM*e[3],ccRoh:(G.cc+v[Vcc])*G.ccM,cd:(G.cd+v[Vcd])*G.cdM*e[4],
  rs:(G.rs+v[Vrs])*G.rsM,coin:(G.coin+v[Vco])*G.coinM*e[5],gear:G.gear,chest:G.chest,hits:G.hits,kills:G.kills,skip:G.skip,G,limit:1,as:0,cc:0,dps:0,respawn:0};
 w.as=Math.min(DCFG.asMax,w.asRoh);w.cc=Math.min(DCFG.ccMax,w.ccRoh);if(G.frei)w.limit=Math.max(1,w.asRoh/DCFG.asMax)*(1+Math.max(0,w.ccRoh-DCFG.ccMax));w.dmg*=w.limit;w.dps=w.dmg*w.as*w.hits*(1+w.cc*(w.cd-1));w.respawn=Math.max(DCFG.respawnMin,DCFG.respawn/w.rs);return w;}
function dgWerte(s,eq=s.dg.eq){const w=dgAus(s,dgGrund(s),eq);w.r=w.G.r;w.i=Object.fromEntries(DKEYS.map((k,j)=>[k,vekS[j]]));return w;}
const dgW=s=>{if(!dW||dWs!==s.dg){dW=dgWerte(s);dWs=s.dg;}return dW;};
const gearScore=s=>Object.values(s.dg.eq).reduce((a,id)=>{const it=dgHat(s,id);return a+(it?iScore(it):0);},0);
/* Equip Best: probiert echte Werte durch, einmal mit Einhänder und Schild, einmal mit Zweihänder. a: Anteil Offense */
const DPRIO={off:['Offense',.8],bal:['Balanced',.5],def:['Defense',.2]};
const ehp=(w,p)=>w.hp*(1+w.def/p);
const prioWert=s=>{const a=DPRIO[s.dg.prio][1],p=stufeKraft(s.dg.stufe);return eq=>{const w=dgWerte(s,eq);return a*Math.log(w.dps)+(1-a)*Math.log(ehp(w,p))+1e-3*Math.log(w.coin*w.rs);};};
function dgBest(s,wert=prioWert(s)){const g=s.dg,alle=[...g.inv,...g.anc];
 let best=null,bw=-Infinity;
 for(const zwei of[false,true]){let eq={},v=wert(eq);
  for(let lauf=0;lauf<3;lauf++)for(const[sl]of SLOTS){if(zwei&&sl==='neben')continue;for(const it of alle){if(DTYP[it.t].slot!==sl||sl==='haupt'&&(it.t==='sw2')!==zwei)continue;const e={...eq,[sl]:it.id},x=wert(e);if(x>v+1e-12){v=x;eq=e;}}}
  if(v>bw){bw=v;best=eq;}}
 return best;}
/* Gleichwertiges bleibt liegen, sonst ginge es bei jedem Klick hin und her */
function dgEquipBest(s){const wert=prioWert(s),w=eq=>wert(eVorschau(s,eq)),b=dgBest(s,w);return!s.dg.ar&&w(b)>w(s.dg.eq)+1e-9&&tausche(s,b);}
/* Coin- und Gem-Upgrades */
const dgVollUp=(s,u)=>(s.dg.up[u.id]||0)>=(u.frei&&s.asc>=LIMIT.ab?LIMIT.lv:u.max)||s.asc<LIMIT.ab&&(u.hart==='as'&&dgW(s).asRoh>=DCFG.asMax||u.hart==='cc'&&dgW(s).ccRoh>=DCFG.ccMax);
const dgUpKauf=(s,u)=>!dgVollUp(s,u)&&s.dg.coins>=lvCost(u,s.dg.up[u.id]||0);
function dgBuy(s,id){const u=DUPI[id];if(!u||!dgUpKauf(s,u))return false;const l=s.dg.up[id]||0;s.dg.coins-=lvCost(u,l);s.dg.up[id]=l+1;dgNeu();return true;}
const dgRupKauf=(s,u)=>(s.dg.rup[u.id]||0)<u.max&&s.dg.gems>=lvCost(u,s.dg.rup[u.id]||0);
function dgBuyR(s,id){const u=DRUPI[id];if(!u||!dgRupKauf(s,u))return false;const l=s.dg.rup[id]||0;s.dg.gems-=lvCost(u,l);s.dg.rup[id]=l+1;return true;}

/* ---- Auto Upgrade und Auto Level (ab Ascension 6) ---- einmal je Sekunde, in jedem Menü und offline
   g.au: {an, aus: abgeschaltete Upgrades}. Immer das billigste zuerst, so bleibt keine Art liegen.
   g.al: {an, ant: höchstens so viel Prozent der neuen Coins, topf: davon noch frei}. Nur Getragenes, das höchstens DAUTO.alt Stages unter der höchsten gefallen ist.
   Auto Upgrade lässt den Topf stehen. Reicht er für nichts, ist er kleiner als der billigste Preis, es wird also nie viel zurückgehalten. */
const DAUTO={ab:6,alt:25,ant:[10,25,50,100]};
let dauZ=0;
const alItems=s=>Object.values(s.dg.eq).map(id=>dgHat(s,id)).filter(it=>it&&it.u<iMax(it)&&it.l0>=s.dg.max-DAUTO.alt);
function dgAutoStep(s,dt){const g=s.dg;dauZ+=dt;if(dauZ<1)return;dauZ=0;if(!g.au.an&&!g.al.an||s.asc<DAUTO.ab||g.ar||!autosFrei(s))return;
 if(g.al.an){const l=alItems(s);let topf=Math.min(g.al.topf,g.coins);
  for(;;){let b=null,c=Infinity;for(const it of l)if(it.u<iMax(it)){const p=iPreis(it);if(p<c){c=p;b=it;}}if(!b){topf=0;break;}if(c>topf)break;topf-=c;g.coins-=c;b.u++;dgNeu();}
  g.al.topf=topf;}
 if(g.au.an)for(let n=0;n<500;n++){const frei=auSchwer(s)?g.coins-(g.al.an?g.al.topf:0):Infinity;let b=null,c=Infinity;for(const u of DUPS){if(g.au.aus[u.id]||dgVollUp(s,u))continue;const p=lvCost(u,g.up[u.id]||0),q=p*auMal(s,u.id);if(q<c&&p<=frei){c=q;b=u;}}
  if(!b||lvCost(b,g.up[b.id]||0)>g.coins-(g.al.an?g.al.topf:0)||!dgBuy(s,b.id))break;}}

/* ---- Kampf ---- */
const istBoss=st=>st%DCFG.bossAlle===0,stufeKraft=st=>DCFG.kraft*wuchs('kraft',st);
const schutz=(def,kraft)=>def/(def+kraft);
function feind(st){const b=istBoss(st)?DCFG.boss:null;return{hp:DCFG.feindHP*wuchs('hp',st)*(b?b.hp:1),sd:DCFG.feindSD*wuchs('sd',st)*(b?b.sd:1),coins:DCFG.coins*wuchs('coins',st)*(b?b.coins:1),kraft:stufeKraft(st)};}
const gearChance=(s,st)=>Math.min(1,DCFG.gear*(istBoss(st)?DCFG.boss.gear:1)*dgW(s).gear),chestChance=(s,st)=>Math.min(1,DCFG.chest*(istBoss(st)?DCFG.boss.chest:1)*dgW(s).chest);
const worlds=['Forgotten Dungeon','Overgrown Ruins','Crystal Caverns','Frozen Fortress','Infernal Depths','Ancient Temple','Abyssal Citadel','Eternal Sanctuary'];
const creatures=('Green Slime|Goblin|Skeleton|Giant Rat|Goblin Warrior|Goblin King|Poison Slime|Forest Wolf|Mushroom Fighter|Goblin Shaman|Treant|Ancient Guardian|Crystal Slime|Cave Bat|Undead Miner|Crystal Spider|Stone Golem|Amethyst Colossus|Frost Slime|Ice Wolf|Frozen Skeleton|Ice Mage|Frost Knight|Glacial Tyrant|Magma Slime|Imp|Hellhound|Burning Skeleton|Lava Golem|Infernal Overlord|Mummy|Scarab|Temple Guard|Cursed Pharaoh|Sand Golem|Anubis|Abyss Slime|Shadow Assassin|Void Bat|Abyss Mage|Death Knight|Abyss Monarch|Light Spirit|Divine Wolf|Celestial Knight|Fallen Angel|Divine Golem|Seraphim').split('|');
const zone=st=>[50,100,200,350,500,750,1000,Infinity].findIndex(x=>st<=x);
/* Siege je Stage und Loot-Rolls eines Bosses, gültig bis zu der genannten Stage. Getrennt, damit Bosse farmen nicht mit den Siegen mitwächst. */
const SIEGE=[[10,3,3],[50,5,4],[100,10,5],[200,18,6],[350,32,8],[500,55,11],[750,95,16],[950,150,22],[1000,210,28],[Infinity,240,30]];
const siegeZeile=st=>SIEGE.find(x=>st<=x[0]),dgSiege=st=>istBoss(st)?1:siegeZeile(st)[1],bossLoot=st=>siegeZeile(st-1)[2];
const rareNames=['','Golden','Empowered','Treasure','Corrupted','Rainbow'];
function foeRoll(){const x=Math.random();let v=5,p=VARP[5];while(v&&x>=p)p+=VARP[--v]||0;return{mob:Math.floor(Math.random()*5),v}}
function spawnData(g){return g.spawn||(g.spawn=foeRoll())}
function yieldsFor(s,st){
 const w=dgW(s),v=spawnData(s.dg).v,b=istBoss(st),n=(b?bossLoot(st)*(1+(w.kills-1)*.2):w.kills)*(v===4?5:v===5?25:1);
 return {n,coins:feind(st).coins*w.coin*(v===1?5:1),gear:Math.min(1,gearChance(s,st)*(v===2?3:1)),chest:v===3?1:chestChance(s,st)}
}
/* n Loot-Rolls: zuerst, wie viele Items und Chests fallen, dann was es ist. Kleine Mengen werden einzeln gewürfelt, siehe sample(). */
function beute(s,st,n,pGear,pChest,out){const drops=sample(n,pGear),boxes=sample(n,pChest);if(boxes)verteile(boxes,mischung(CHESTW,st),(i,c)=>{s.dg.chests[i]+=c;});if(drops)funde(s,st,drops,out);return[drops,boxes];}
function belohne(s,st,out){
 const g=s.dg,q=yieldsFor(s,st),n=Math.floor(q.n)+(Math.random()<q.n%1?1:0);if(st===g.max){g.paid=plus(g.paid,q.coins*n);g.rolls+=n;}
 gibCoins(s,q.coins*n);const e=farmLog(g,1,q.coins*n);const[d,b]=beute(s,st,n,q.gear,q.chest,out);if(e){e[3]+=d;e[4]+=b;}
 ancDrops(s,out);eggSieg(s,ancVersuche(s),dgW(s).kills,out);
 g.spawn=foeRoll()
}

/* a, t, n zählen Angriffe, eingesteckte Treffer und Siege. Nur die Anzeige liest sie, um Bewegungen auszulösen. */
function neuKampf(s){const f=feind(s.dg.stufe);return{hp:dgW(s).hp,f:f.hp*(spawnData(s.dg).v===4?2:1),fx:f.hp*(spawnData(s.dg).v===4?2:1),re:0,z:0,h:0,tS:1/dgW(s).as,tF:DCFG.feindTakt,a:0,t:0,n:0,tod:0};}
function schlag(w){let d=0,c=0;for(let i=0;i<w.hits;i++){const k=Math.random()<w.cc;if(k)c=1;d+=w.dmg*(k?w.cd:1);}return[d,c];}
/* Stufe von Hand wählen: Das ist dann auch das Ziel beim Farmen */
function dgStufe(s,st){const g=s.dg;st=Math.max(1,Math.min(g.max,Math.floor(st)||1));g.ziel=st;g.zurueck=g.fehl=0;dgWechsel(s,st);}
/* Leben, Respawn und Angriffszeiten laufen beim Wechsel weiter, sonst wäre Hin und Her schneller als Kämpfen. voll: nach einem Sieg weiter, dann heilt es.
   Eine Variante gehört zu ihrer Stufe: Wer geht, trifft woanders zuerst einen gewöhnlichen Gegner und findet die Variante bei der Rückkehr wieder (halt). */
function dgWechsel(s,st,voll){const g=s.dg,a=g.kampf,alt=g.stufe;if(st===alt)return;
 const sp=spawnData(g),da=g.halt&&g.halt.st===st&&g.halt;if(da)g.halt=null;
 if(!voll&&(sp.v||!g.halt||!g.halt.v))g.halt={st:alt,mob:sp.mob,v:sp.v};
 g.spawn=voll?(da&&da.v?{mob:da.mob,v:da.v}:sp):da?{mob:da.mob,v:da.v}:{mob:sp.mob,v:0};
 g.stufe=st;if(g.ar){g.kampf=null;return;}
 g.kampf=neuKampf(s);if(!a)return;const k=g.kampf;for(const x of['a','t','n','tod'])k[x]=a[x];k.tS=Math.min(k.tS,a.tS);if(voll)return;
 k.hp=Math.min(k.hp,Math.max(1e-9,a.hp));k.tF=a.tF;if(a.re>0){k.re=a.re;k.f=0;k.d=a.d;k.c=a.c;}}
/* Multi-Stage: nur wenn die höchste Stufe normal geschafft wurde und jeder Gegner in einem Angriff fiel. Übersprungen wird nur,
   was der normale Angriff ohne Glück ebenso schafft, nie ein Boss und nie der Anfang einer neuen Umgebung. Gibt die Zahl der übersprungenen Stufen. */
const festerTreffer=w=>w.dmg*w.hits*(w.cc>=1?w.cd:1);
/* Rückkehr nach einem Dungeon Rebirth (ab Ascension 8 und Rebirth RUECK.ab): Unter der Bestmarke aus früheren Läufen (g.rek) geht es schneller aufwärts.
   Bis RUECK.voll der Bestmarke höchstens rueckMax() Stages auf einmal, danach gleichmäßig weniger, ab RUECK.ende gelten wieder die normalen Regeln.
   Sonst bleibt alles gleich: an der Front, jeder Gegner dazwischen muss im ersten Angriff fallen (auch Bosse), Loot gibt es für genau eine Stage, nie über die Bestmarke hinaus.
   Ausnutzen lässt es sich nicht: g.max steigt je Lauf nur einmal bis g.rek, von Hand zurückgehen ändert daran nichts. */
const RUECK={ab:21,start:12,je:1,grenze:40,voll:.25,ende:.9};
const rueckAn=s=>s.asc>=RES.ab&&s.dg.rb>=RUECK.ab&&s.dg.max<s.dg.rek;
const rueckMax=s=>Math.min(RUECK.grenze,Math.floor(RUECK.start+RUECK.je*(s.dg.rb-RUECK.ab)+RX.skip+(mi(s,'rback')?5:0)));
/* Erlaubte Stages auf einmal an dieser Stelle, 0 = keine Rückkehr */
function rueckStages(s,st){if(!rueckAn(s))return 0;const q=st/s.dg.rek;if(q>=RUECK.ende)return 0;const m=rueckMax(s),t=Math.max(0,(q-RUECK.voll)/(RUECK.ende-RUECK.voll));return Math.floor(m+(DCFG.skipMax-m)*t);}
function dgSkip(s,st){const g=s.dg,w=dgW(s);if(!w.skip||!g.ein||g.farm||g.ar||istBoss(st)||st!==g.max)return 0;const d=festerTreffer(w),R=rueckStages(s,st);let n=0;
 if(R>DCFG.skipMax){while(n<R&&st+1+n<=g.rek&&feind(st+1+n).hp<=d)n++;return istBoss(st+n)?n-1:n;}
 while(n<Math.min(w.skip,DCFG.skipMax)){const x=st+1+n;if(istBoss(x)||zone(x)!==zone(x-1)||feind(x).hp>d)break;n++;}return n;}
/* Loot genau einer Stufe, gerechnet auf der letzten übersprungenen. Was im Kampf schon ausgezahlt wurde, geht davon ab. */
function skipLohn(s,st,out){const g=s.dg,w=dgW(s),n=siegeSoll(g,st),c=Math.max(0,feind(st).coins*w.coin*n-g.paid);if(c)gibCoins(s,c);
 const e=farmLog(g,0,c),[d,b]=beute(s,st,Math.max(0,n-g.rolls),gearChance(s,st),chestChance(s,st),out);if(e){e[3]+=d;e[4]+=b;}}
function dgKill(s,out){const g=s.dg,k=g.kampf,st=g.stufe;k.n++;g.life.kills++;g.life.mk+=dgW(s).kills-1;if(st===g.max&&k.h>1)g.ein=0;if(istBoss(st))g.life.boss++;bestZaehl(s,st);belohne(s,st,out);
 k.re=dgW(s).respawn*(istBoss(st)?DCFG.boss.respawn:1);k.f=0;k.hp=Math.min(dgW(s).hp,k.hp+dgW(s).hp*DCFG.heil);
 if(st===g.max&&(g.sieg+=istBoss(st)?1:dgW(s).kills)>=siegeSoll(g,st)){const n=dgSkip(s,st);if(n){skipLohn(s,st+n,out);g.skip={n,z:performance.now()};if(out)out.push({k:'dgSkip',n});}g.sieg=g.paid=g.rolls=0;g.ein=1;g.max=Math.min(Math.max(stCap(),g.max),g.max+1+n);if(g.max>g.rek)ancSync(g);if(s.res.rAb!==null&&g.max>=g.rek){s.res.rueck.push([g.rb,s.t-s.res.rAb]);if(s.res.rueck.length>30)s.res.rueck.shift();s.res.rAb=null;}if(g.max>=garantStage.hits&&st<garantStage.kills)dgGarantie(g);}
 const ziel=g.farm?g.rueck?Math.min(g.ziel||g.stufe,g.max):g.stufe:g.max;if(st===ziel)g.fehl=0;
 if(g.stufe<ziel){if(g.zurueck>0)g.zurueck--;if(g.zurueck<=0){const re=k.re;dgWechsel(s,ziel,true);g.kampf.re=re;g.kampf.f=0;g.kampf.d=k.d;g.kampf.c=k.c;}}}
/* Niederlage: nichts geht verloren, weiter eine Stufe darunter. Nach DCFG.erneut Siegen geht es zurück zum Ziel, nach mehreren Niederlagen
   hintereinander entsprechend später. Beim Farmen lässt sich die Rückkehr abschalten (rueck). */
const FEHLMAX=5;
function dgTod(s){const g=s.dg;g.life.tode++;if(g.stufe===g.max){g.sieg=0;g.ein=1;}if(g.farm&&!(g.ziel>=g.stufe))g.ziel=g.stufe;
 if(g.stufe===(g.farm?g.ziel:g.max)&&g.fehl<99)g.fehl++;g.zurueck=DCFG.erneut*(g.farm?Math.max(1,Math.min(FEHLMAX,g.fehl)):1);const st=g.stufe-1;if(st>0)dgWechsel(s,istBoss(st)?st-1:st); // nicht auf einem Boss landen
 g.kampf={...neuKampf(s),a:g.kampf.a,t:g.kampf.t,n:g.kampf.n,tod:g.kampf.tod};g.kampf.tod++;g.kampf.re=DCFG.respawn*2;g.kampf.f=0;}
/* Farm-Statistik: Beute der letzten 60 Sekunden Spielzeit. Nach Offline-Zeit oder Vorspulen bleibt so nur das Ende stehen.
   l: [Zeit, Kills, Coins von Gegnern, Equipment, Chests, Coins aus Verkäufen, Wert aller Funde], da: Item -> Zeit des Funds.
   Wer ein altes Lager von Hand leert, ändert die Statistik nicht. */
let farm={g:null,z:0,l:[],da:new WeakMap()};
function farmUhr(g,dt){if(farm.g!==g)farm={g,z:0,l:[],da:new WeakMap()};farm.z+=dt;const l=farm.l;let n=0;while(n<l.length&&l[n][0]<farm.z-60)n++;if(n)l.splice(0,n);}
/* Ein Eintrag je Zeitpunkt. Gibt ihn zurück, damit die Beute nachgetragen werden kann. */
function farmLog(g,kills,coins){if(farm.g!==g)return null;const l=farm.l;let a=l[l.length-1];if(!a||a[0]!==farm.z)l.push(a=[farm.z,0,0,0,0,0,0]);a[1]+=kills;a[2]+=coins;return a;}
function farmPlus(g,i,x){if(farm.g!==g)return;const l=farm.l;let a=l[l.length-1];if(!a||a[0]!==farm.z)l.push(a=[farm.z,0,0,0,0,0,0]);a[i]+=x;}
function fund(s,st,out){const it=dgItem(s,st);if(farm.g===s.dg)farm.da.set(it,farm.z);farmPlus(s.dg,6,it.v);gibItem(s,it,out);}
/* n Dinge nach den Anteilen p (Summe 1) verteilen: fn(Art, Zahl) für alles, was vorkommt. Wenige einzeln, viele mit sample(). */
function verteile(n,p,fn){
 if(n<=8){const z=new Array(p.length).fill(0);while(n-->0)z[ziehe(p)]++;z.forEach((c,i)=>{if(c)fn(i,c);});return;}
 let rest=1;for(let i=0;i<p.length&&n>0;i++){const c=p[i]>=rest-1e-12?n:sample(n,Math.min(1,p[i]/rest));rest-=p[i];n-=c;if(c)fn(i,c);}}
const DARTEN=Object.keys(DTYP),DARTP=(sum=>DARTEN.map(t=>DTYP[t].w/sum))(DARTEN.reduce((a,t)=>a+DTYP[t].w,0));
/* n Funde einer Stage. Art und Rarity werden für jeden gewürfelt. Kann selbst das denkbar beste Item einer Art und Rarity hier nichts mehr ausrichten,
   geht die ganze Gruppe gleich in den Verkauf, sonst entsteht jedes Item einzeln. Das Ergebnis ist dasselbe, nur schneller. Seltenes zuerst. */
const GRUPPE=4; // so viele gleiche Funde lohnen die Prüfung der ganzen Gruppe, darunter ist einzeln würfeln schneller
function funde(s,st,n,out){const g=s.dg,z=[],regeln=gruppenRegeln(s);verteile(n,mischung(LOOT,st),(r,c)=>z.push([r,c]));
 for(let i=z.length-1;i>=0;i--){const r=z[i][0];verteile(z[i][1],DARTP,(j,c)=>{const t=DARTEN[j];
  const l0=Math.max(1,Math.floor(st));let weg=0,wert=sellWert(s,r,l0);
  for(;c>0;c--){if(gruppeWeg(s,t,r,st,regeln,c>=GRUPPE)){weg+=c;break;}
   const it=dgItem(s,st,t,r,wert);if(sofortWeg(s,it)){weg++;continue;}
   if(farm.g===g)farm.da.set(it,farm.z);farmPlus(g,6,it.v);gibItem(s,it,out);wert=sellWert(s,r,l0);}
  if(weg){g.life.items+=weg;entferneMenge(s,r,l0,wert,weg);}});}}
/* Erlös vieler gleicher Funde auf einmal, sonst wie verkaufe() */
function verkaufeMenge(s,v){gibCoins(s,v);farmPlus(s.dg,5,v);return v;}
function farmSumme(g){const da=farm.g===g,t=Math.max(1,Math.min(60,da?farm.z:0)),sum=i=>da?farm.l.reduce((a,x)=>plus(a,x[i]),0):0,m=60/t,gegner=sum(2)*m,verkauf=sum(5)*m,wert=sum(6)*m;
 return{t,kills:sum(1)/t,gegner,verkauf,wert,gesamt:plus(gegner,verkauf),bonus:gegner>0?verkauf/gegner:0,wertBonus:gegner>0?wert/gegner:0,gear:sum(3)*m,chests:sum(4)*m};}
function dgStep(s,dt,out){
 farmUhr(s.dg,dt);
 dgRollen(s,dt,out);eAutoStep(s,dt,out);aufStep(s,dt,out);dgAutoStep(s,dt);dgKomfort(s,dt,out);if(s.dg.ar){arenaStep(s,dt,out);return;}
 if(autoRebirth(s,out))return;
 const g=s.dg;if(!g.kampf)g.kampf=neuKampf(s);let rest=dt,schutzZ=0;
 while(rest>1e-9&&schutzZ++<500){const k=g.kampf,w=dgW(s);k.hp=Math.min(k.hp,w.hp);k.tS=Math.min(k.tS,1/w.as);
  if(k.re>0){const t=Math.min(k.re,rest);k.re-=t;rest-=t;k.hp=Math.min(w.hp,k.hp+w.hp*DCFG.regen*t);if(k.re<=1e-9){const f=feind(g.stufe);k.re=k.z=k.h=0;k.f=k.fx=f.hp*(spawnData(g).v===4?2:1);k.tS=Math.min(k.tS,1/w.as);k.tF=DCFG.feindTakt;}continue;}
  const t=Math.min(k.tS,k.tF,rest);k.tS-=t;k.tF-=t;rest-=t;k.z+=t;k.hp=Math.min(w.hp,k.hp+w.hp*DCFG.regen*t);
  if(k.tS<=1e-9){k.tS=1/w.as;k.a++;k.h++;const[d,c]=schlag(w);k.f-=d;k.d=d;k.c=c;if(k.f<=0){dgKill(s,out);continue;}}
  if(k.tF<=1e-9){k.tF=DCFG.feindTakt;k.t++;const f=feind(g.stufe);k.hp-=f.sd*(1-schutz(w.def,f.kraft));if(k.hp<=0||k.z>=DCFG.kampfMax)dgTod(s);}}}

/* ---- Chests ---- */
const chestGems=(s,i)=>CHEST[i].gems.map(x=>x*gemMal(s.dg));
/* Summe von n gleichverteilten ganzen Zahlen a bis b: einzeln gezogen, große Mengen über die Normalverteilung mit derselben Streuung */
function summeGleich(n,a,b){if(!(n>0))return 0;if(a===b)return n*a;if(n<=200){let x=0;for(let j=0;j<n;j++)x+=a+Math.floor(Math.random()*(b-a+1));return x;}
 const w=b-a+1,z=Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());return Math.max(n*a,Math.min(n*b,Math.round(n*(a+b)/2+z*Math.sqrt(n*(w*w-1)/12))));}
const rundZufall=x=>{const f=Math.floor(x);return f+(Math.random()<x-f?1:0);}; // im Schnitt genau x, egal ob einzeln oder gebündelt
/* Öffnet n Chests einer Art, gleichwertig zu n einzelnen: Für jeden offenen Fund wird gezogen, in welcher Chest er steckt, ein Gem Boost gilt also
   ab der nächsten. Schon Gefundenes fällt aus dieser Art nicht mehr, die anderen Chancen bleiben gleich. */
const garantStage={hits:50,kills:100};
const kistenLimit=p=>garantStage[p.id]?Math.ceil(1/p.p):0;
// Der erste fehlende Fund belegt den Wooden-Slot. Bereits gefundene Boni zählen mit.
function dgGarantie(g,laden=false){
 for(const p of PERM){
  const limit=kistenLimit(p);if(!limit)continue;
  if(dgRek(g)<garantStage[p.id]&&!(laden&&g.chN.some(n=>n>=limit)))continue;
  const l=g.perm[p.id]||(g.perm[p.id]=CHEST.map(()=>0));
  if(laden)g.chN.forEach((zahl,i)=>{if(zahl>=limit)l[i]=1;});
  if(dgRek(g)>=garantStage[p.id]&&!l.some(Boolean)){l[0]=1;if(!laden)dgNeu();}
 }
}
function dgOpen(s,i,n){const g=s.dg;n=Math.min(Math.floor(n),g.chests[i]||0);if(!(n>=1))return null;const[a,b]=CHEST[i].gems,neu=[],m0=gemMal(g);let gems=0,ab=n;
 for(const p of PERM){const l=g.perm[p.id]||(g.perm[p.id]=CHEST.map(()=>0));if(l[i])continue;const pos=1+Math.floor(Math.log(1-Math.random())/Math.log1p(-p.p));if(pos<=n||(kistenLimit(p)&&g.chN[i]+n>=kistenLimit(p))){l[i]=1;neu.push(p.id);if(p.id==='gem')ab=pos;}}
 gems=rundZufall(summeGleich(ab,a,b)*m0+(n>ab?summeGleich(n-ab,a,b)*gemMal(g):0));
 g.chests[i]-=n;g.gems=plus(g.gems,gems);g.life.gems=plus(g.life.gems,gems);g.life.chests=plus(g.life.chests,n);g.chN[i]=plus(g.chN[i],n);if(neu.length)dgNeu();return{n,gems,neu,i,tok:gibTok(s,i,n)};}
/* Mehrere Arten auf einmal, von der kleinsten zur größten. an: welche, sonst alle. Ergebnis zusammengefasst */
function dgOpenAlle(s,an){const x={n:0,gems:0,tok:0,neu:[],arten:CHEST.map(()=>0)};CHEST.forEach((_,i)=>{if(an&&!an[i])return;const r=dgOpen(s,i,s.dg.chests[i]);if(!r)return;x.n+=r.n;x.gems+=r.gems;x.tok+=r.tok;x.arten[i]=r.n;for(const id of r.neu)x.neu.push([id,i]);});return x.n?x:null;}
/* Auto Open: einmal je Sekunde, überall und auch offline. Schalter je Art in g.auf */
let aufZ=0;
const aufAn=s=>mi(s,'auf')&&autosFrei(s)&&s.dg.auf.some(x=>x);
function aufStep(s,dt,out){aufZ+=dt;if(aufZ<1)return;aufZ=0;if(!aufAn(s))return;const x=dgOpenAlle(s,s.dg.auf);if(x&&out)for(const[id,i]of x.neu)out.push({k:'dgPerm',id,i});}
/* Enchant Stones je Chest: Chance und Schnitt mit allen Boni */
const tokWirklich=(s,i)=>tokSchnitt(i)*tokMal(s.dg);

/* ---- Dungeon Runes ---- */
const drQuellen=(g,id,fn)=>{fn('Upgrades',Math.pow(DRUPI[id].f,g.rup[id]||0));fn('Global Rune '+id[0].toUpperCase()+id.slice(1),globalRunen()[id]);},drWert=(g,id)=>mal1(drQuellen,g,id),drSpeed=g=>DCFG.rollSpeed*drWert(g,'speed');
/* Echte Chancen im gewählten Pack, Summe 1: die seltenste zuerst mit Luck, jede nimmt höchstens die Hälfte vom Rest, die erste bekommt, was übrig ist */
function drChancen(g,L=drWert(g,'luck'),R=dgPack(g).runen){const p=[];let rest=1;for(let i=R.length-1;i>0;i--){p[i]=R[i].asc&&!neuDa?0:Math.min(rest/2,L/R[i].x);rest-=p[i];}p[0]=rest;return p;}
function drRoll(s,n){const g=s.dg,R=dgPack(g).runen,b=n*drWert(g,'bulk');let k=Math.floor(b)+(Math.random()<b%1?1:0),rest=1;const p=drChancen(g),neu=[];g.life.rolls=plus(g.life.rolls,k);zaehlRolls(s,ROLLPACKS-4+DPACK.indexOf(dgPack(g)),k);
 for(let i=R.length-1;i>=0&&k>0;i--){const c=i?sample(k,Math.min(1,p[i]/rest)):k;rest-=p[i];k-=c;if(!c)continue;const id=R[i].id,vor=g.runen[id]||0;g.runen[id]=plus(vor,c);drMerk(g,id,c);if(!vor){neu.push(id);if(R[i].asc)neuFund(s,'d:'+id);}if(vor<R[i].cap)dW=null;}
 return neu;}
/* Letzte Drops, nur für die Anzeige und nicht im Spielstand */
let drDrops=[],drOwner=null;
function drMerk(g,id,n){if(drOwner!==g){drOwner=g;drDrops=[];}const v=drDrops.findIndex(x=>x.id===id);if(v>=0)drDrops.splice(v,1);drDrops.unshift({id,n});if(drDrops.length>8)drDrops.pop();}
function dgRollen(s,dt,out){const g=s.dg;if(!g.rollt)return;const kann=Math.floor(g.gems/dgPack(g).kosten);if(kann<1&&dgPack(g).wartet){g.racc=Math.min(1,g.racc+drSpeed(g)*dt);return;}if(kann<1){g.rollt=0;g.racc=0;return;}
 g.racc+=drSpeed(g)*dt;const n=Math.min(kann,Math.floor(g.racc));if(n<1)return;g.racc%=1;g.gems-=n*dgPack(g).kosten;const neu=drRoll(s,n);if(out)for(const id of neu)out.push({k:'dgRune',id});}

/* ---- Arena ----
   Die Werte der Figur werden beim Start festgehalten. Solange steht der normale Kampf. */
const arenaMax=g=>Math.min(ARENA.hoch,Math.ceil((g.max+ARENA.vor)/ARENA.schritt)*ARENA.schritt);
const arenaPass=(g,st)=>Math.max(ARENA.schritt,Math.min(arenaMax(g),Math.round(st/ARENA.schritt)*ARENA.schritt||ARENA.schritt));
const arenaWahl=g=>arenaPass(g,g.arena.wahl||g.max); // ohne Wahl: so schwer wie die eigene Stufe
const arenaMal=st=>{const x=Math.pow(wuchs('sd',st)/wuchs('sd',ARENA.schritt),ARENA.malE),p=Math.pow(10,Math.max(0,Math.floor(Math.log10(x)+1e-9)-1));return x<10?Math.round(x*10)/10:Math.round(x/p)*p;};
function arenaStart(s,st){const g=s.dg;if(g.ar||!(st>0))return false;st=arenaPass(g,st);loArena(s);const w={...dgW(s)};g.arena.wahl=st;g.ar={i:st,t:0,hp:w.hp,dmg:0,w,tS:1/w.as,tF:ARENA.takt,a:0,n:0};return true;}
const arenaPhase=t=>ARENA.phasen.reduce((a,x)=>t>=x[0]?x[1]:a,1);
const arenaPunkte=a=>a.dmg*(a.t/ARENA.dauer)*Math.pow(arenaMal(a.i),Math.min(1,a.t/ARENA.dauer)**2)*(a.t>=ARENA.dauer-1e-6?ARENA.voll:1);
const arenaKraft=st=>stufeKraft(st)*ARENA.kraft;
function arenaTreffer(a){return Math.min(DCFG.feindSD*wuchs('sd',a.i)*ARENA.sd*arenaPhase(a.t)*(1-schutz(a.w.def,arenaKraft(a.i))),a.w.hp*ARENA.maxTreffer);}
function arenaStep(s,dt,out){const a=s.dg.ar;let rest=dt,z=0;while(rest>1e-9&&z++<500){const t=Math.min(a.tS,a.tF,rest,ARENA.dauer-a.t);a.tS-=t;a.tF-=t;rest-=t;a.t+=t;
  if(a.tS<=1e-9){a.tS=1/a.w.as;a.a++;[a.d,a.c]=schlag(a.w);a.dmg=plus(a.dmg,a.d);}
  if(a.t>=ARENA.dauer-1e-6){arenaEnde(s,out);return;}
  if(a.tF<=1e-9){a.tF=ARENA.takt;a.n++;a.hp-=arenaTreffer(a);if(a.hp<=0){a.hp=0;arenaEnde(s,out);return;}}}}
function arenaEnde(s,out){const g=s.dg,a=g.ar;if(!a)return;const p=arenaPunkte(a),rekord=p>g.arena.best;g.arena.versuche++;g.letzte={p,dmg:a.dmg,t:a.t,i:a.i,rekord};if(rekord)g.arena.best=p;g.ar=null;loZurueck(s);if(out)out.push({k:'arena',p,rekord});}
/* Zehnerpotenzen des Highscores, die zählen: bis knick alle, danach immer langsamer. Bis Stage 1.000 bleibt damit alles wie es war,
   ohne den Knick wüchse zum Beispiel Cash bis zum letzten Rebirth auf ×1e24. */
const arenaZehner=best=>{const d=Math.log10(best)-ARENA.knick;return d<=0?d+ARENA.knick:ARENA.knick+ARENA.weich*Math.log1p(d/ARENA.weich);};
const arenaBonus=(best,l)=>best<l.bei?1:l.fest||Math.pow(1+l.w,1+arenaZehner(best)-Math.log10(l.bei));
function dgBoni(s,fn){if(s.asc<DCFG.ab||!s.dg.arena.best)return;for(const l of ARENA.lohn)if(s.dg.arena.best>=l.bei)fn(l.key,arenaBonus(s.dg.arena.best,l),'Arena');}
