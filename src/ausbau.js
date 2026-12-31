/* ==========================================================================
   AUSBAU ohne Oberfläche: Stat Breakdown.
   Alle Zahlen stehen in den Tabellen oben im jeweiligen Abschnitt.
   ========================================================================== */

/* ---- Stat Breakdown ----
   Zerlegt einen Wert in Basis und Gruppen. Quelle ist allein jederBonus(), das Produkt ist also genau der Wert aus compute().
   Gibt {n, basis, teile: [{n, f, q: [[Name, Faktor], ...]}], wert, ende}. */
const BREAKDOWN=['0','1','2','3','4','frost','speed','luck','bulk','dust','runeeff','dmg','credit','oreluck','trans','sing'];
const bdDa=(s,k)=>k in STATS?U.stat(s,+k):k==='frost'?U.winter(s):['speed','luck','bulk'].includes(k)?U.runes(s):k==='dust'?s.life.dust>0:['dmg','credit'].includes(k)?U.mineJe(s):k==='oreluck'?s.asc>=4:k==='trans'?s.asc>=TRANS.ab:k==='sing'?s.asc>=FUSION.ab:s.asc>=5;
function breakdown(s,k){
 const i=k in STATS?+k:-1,key=i<0?k:STATS[i].key,g=new Map(),dazu=(gr,n,f)=>{if(f===1)return;const x=g.get(gr)||{n:gr,f:1,q:[]};x.f*=f;x.q.push([n,f]);g.set(gr,x);};
 const basis=(CFG.basis[key]||1)*(k==='speed'?CFG.runeBase:1);
 if(i>=0&&i+1<STATS.length)dazu('Stats',STATS[i+1].n,verstaerkt(s,i));
 jederBonus(s,(b,f,n,gr)=>{if(b===key||GLOBALE.includes('g'+key)&&b==='g'+key||i>=0&&b==='all')dazu(gr,b==='all'?n+' (All Stats)':n,f);});
 if(i>0)dazu('Softcap','Ab '+STATS[i].soft.toExponential(0).replace('e+','e'),softMul(s,i));
 const teile=[...g.values()];for(const x of teile)x.q.sort((a,b)=>b[1]-a[1]);
 teile.sort((a,b)=>b.f-a.f);
 return{n:i<0?KEYTXT[k]:STATS[i].n,basis,teile,wert:Math.min(ZMAX,teile.reduce((a,x)=>a*x.f,basis)),ende:i<0?'':i?' je Button':' pro Sekunde'};}
/* Dungeon-Werte: Zeilen der Reihe nach, art '+' addiert, '×' multipliziert auf alles davor */
/* Weitere Werte nach demselben Muster: q(fn) nennt dieselben Quellen, aus denen das Spiel rechnet, ist() ist der Wert, mit dem es rechnet */
const BD_MEHR={
 rl:{n:'Dungeon Rune Luck',da:s=>U.dungeon(s),q:(s,fn)=>drQuellen(s.dg,'luck',fn),ist:s=>drWert(s.dg,'luck')},
 rs:{n:'Dungeon Rune Speed',da:s=>U.dungeon(s),q:(s,fn)=>{fn('Base',DCFG.rollSpeed);drQuellen(s.dg,'speed',fn);},ist:s=>drSpeed(s.dg)},
 rb:{n:'Dungeon Rune Bulk',da:s=>U.dungeon(s),q:(s,fn)=>drQuellen(s.dg,'bulk',fn),ist:s=>drWert(s.dg,'bulk')},
 gem:{n:'Gems',da:s=>U.dungeon(s),q:(s,fn)=>gemQuellen(s.dg,fn),ist:s=>gemMal(s.dg)},
 tok:{n:'Enchant Stones',da:s=>s.asc>=6,q:(s,fn)=>tokQuellen(s.dg,fn),ist:s=>tokMal(s.dg)},
 yin:{n:'Yin',da:s=>s.asc>=YIN.ab,q:(s,fn)=>yyQuellen(s.yy,0,fn),ist:s=>yyRate(s.yy,0),ende:' pro Sekunde'},
 yang:{n:'Yang',da:s=>s.asc>=YIN.ab,q:(s,fn)=>yyQuellen(s.yy,1,fn),ist:s=>yyRate(s.yy,1),ende:' pro Sekunde'}};
function mehrBreakdown(s,k){const b=BD_MEHR[k],l=[];let v=1;b.q(s,(n,f)=>{v*=f;if(f!==1)l.push({n,art:'×',v:f});});return{n:b.n,teile:l,wert:v,ist:b.ist(s),ende:b.ende||''};}
const BD_DG=['dmg','hp','def','as','cc','cd','coin','gear','chest'],BD_DGN={dmg:'Damage',hp:'Health',def:'Defense',as:'Attack Speed',cc:'Crit Chance',cd:'Crit Damage',coin:'Dungeon Coins',gear:'Gear Drop Rate',chest:'Chest Drop Rate'};
function dgBreakdown(s,k){
 const g=s.dg,w=dgWerte(s),i=w.i,r=w.r,l=[],u=x=>(DUPI[x].p||0)*(g.up[x]||0),z=(n,art,v)=>{if(art==='+'?v:v!==1)l.push({n,art,v});};
 const mei=()=>z('Upgrade Milestones','×',upMeil(g,k)),flach={dmg:'fd',hp:'fh',def:'ff'}[k],proz={dmg:'md',hp:'mh',def:'mf'}[k];
 if(flach){z('Base','+',DCFG[k]);z('Upgrades','×',Math.pow(DUPI[k].f,g.up[k]||0));z('Equipment','+',i[flach]);z('Equipment %','×',1+i[proz]);z('Upgrades %','×',Math.pow(DUPI[k].alle,g.up[k]||0));mei();z('Dungeon Runes','×',r[k]);}
 else if(k==='as'){z('Base','+',DCFG.as);z('Upgrades','+',u('as'));z('Equipment','+',i.as);z('Equipment %','×',1+i.am);mei();z('Dungeon Runes','×',r.as);}
 else if(k==='cc'||k==='cd'){z('Base','+',DCFG[k]);z('Upgrades','+',u(k));z('Equipment','+',i[k]);z('Dungeon Runes','+',r[k]);mei();}
 else{z('Base','+',1);z('Upgrades','+',u(k));if(k==='coin')z('Equipment','+',i.co);mei();z('Dungeon Runes','×',r[k]);z('Chests','×',1+permWert(g,k));}
 dgQuellen(s,(b,f,n)=>{if(b===k)z(n,'×',f);},g.eq);
 let v=0;for(const x of l)v=x.art==='+'?v+x.v:v*x.v;
 if((k==='as'||k==='cc')&&v>w[k]){z('Höchstwert','×',w[k]/v);v=w[k];}
 if(k==='dmg'&&w.limit!==1){z('Limit Break','×',w.limit);v*=w.limit;}
 return{n:BD_DGN[k],teile:l,wert:v,ist:w[k]};}
/* Dauerhafte Dungeon-Boni von außerhalb der Ausrüstung: fn(Wert, Faktor, Herkunft). dgWerte() multipliziert sie. */
function dgQuellen(s,fn,eq){const g=s.dg;
 for(let i=0;i<s.asc;i++)if(ASC[i].dg)for(const k in ASC[i].dg)fn(k,ASC[i].dg[k],'Ascension '+(i+1));
 for(const k in g.best.f)fn(k,g.best.f[k],'Bestiary');
 for(const[k,f]of mileBoni(s).dg)fn(k,f,'Milestones');
 if(s.asc>=YIN.ab)for(const[k,f,n]of flussBoni(s.yy).dg)fn(k,f,n);
 if(g.rb){const r=rbBoni(g.rb);for(const k of['dmg','hp','coin'])if(r[k]!==1)fn(k,r[k],'Rebirth');}
 for(const k of['dmg','hp','def','coin','gear','chest']){const f=relik(g,k);if(f!==1)fn(k,f,'Relic Runes');}
 for(const sl in eq){const it=itemVon(s,eq[sl]);if(it&&it.e)fn(ENCH[it.t].k,eFaktor(it),'Enchantments');}
 if(resDa(s))for(const[k,f,n]of resBoni(s).d)fn(k,f,n);
 for(const b of COND.boni)if(b.key==='dgcoin'&&s.cond>=b.ab)fn('coin',condBonus(s.cond,b),'Condensed Dust');
}

/* ---- Milestones ----
   Folgen allein aus den Lebenszeit-Zählern, brauchen also keinen eigenen Speicher und gelten auch für alte Stände. l: [Ziel, ID, Name] */
const ab8=f=>s=>resDa(s)?f(s):0;
const MILES=[
 {id:'dg',n:'Dungeon Kills',da:s=>U.dungeon(s),wert:s=>s.dg.life.kills+s.dg.life.mk,l:[[100,'verk','Auto Sell nach Rarity und Typ'],[500,'ae','Auto Equip'],[1000,'lo1','Loadout 1'],[2500,'vq','Auto Sell nach Roll Quality und Score'],[5000,'lo2','Loadout 2'],
  [1e4,'aeplus','Auto Equip mit eigenen Prioritäten'],[15e3,'auf','Auto Open für Chests'],[25e3,'lo3','Loadout 3'],[5e4,'loar','Loadout-Wechsel für die Arena'],[1e5,'vplus','Auto Sell mit eigenen Bedingungen'],
  [1.25e5,'k1','Dungeon Coins ×1,25',{coin:1.25}],[1.5e5,'k2','Dungeon Damage ×1,25',{dmg:1.25}],[1.75e5,'k3','Health ×1,25',{hp:1.25}],[2e5,'k4','Chest Drop Rate ×1,2',{chest:1.2}],[2.4e5,'k5','Dungeon Damage ×1,25',{dmg:1.25}],[2.8e5,'k6','Dungeon Coins ×1,5',{coin:1.5}],
  [3.3e5,'k7','Global Rune Speed ×1,1',{gspeed:1.1}],[3.8e5,'k8','Dungeon Damage ×1,5',{dmg:1.5}],[4.4e5,'k9','Global Rune Luck ×1,1',{gluck:1.1}],[6e5,'k10','Dungeon Coins ×2',{coin:2}],[1e6,'k11','Damage und Health ×1,5',{dmg:1.5,hp:1.5}],[2e6,'k12','Global Rune Bulk ×1,1',{gbulk:1.1}],[4e6,'k13','Damage und Health ×3',{dmg:3,hp:3}]]},
 {id:'mine',n:'Ores Mined',da:s=>U.mineJe(s),wert:s=>s.life.ores,l:[[1e3,'mtief','Tiefe direkt wählen'],[5e3,'mopt','Beste Tiefe je Erz'],[15e3,'mhin','Sprung zur besten Tiefe'],[5e4,'mfarm','Erz automatisch farmen'],[1e5,'midx','Automatisch zum nächsten Ore-Index-Ziel'],
  [2.5e6,'o1','Mining Credits ×1,5',{credit:1.5}],[1e7,'o2','Mining Damage ×2',{dmg:2}],[3e7,'o3','Rune Dust ×1,25',{dust:1.25}],[6e7,'o4','Mining Credits ×2',{credit:2}],[1e8,'o5','Prestige Points ×1,5',{frost:1.5}],[1.5e8,'o6','Mining Damage ×3',{dmg:3}],
  [2e8,'o7','Cash ×5',{cash:5}],[2.5e8,'o8','Rune Dust ×1,5',{dust:1.5}],[3e8,'o9','Global Rune Luck ×1,1',{gluck:1.1}],[4e8,'o10','Prestige Points ×2',{frost:2}],[6e8,'o11','Transcendence ×2',{trans:2}],[1e9,'o12','Singularity ×1,5',{sing:1.5}],[2e9,'o13','Prestige Points ×3',{frost:3}]]},
 // Ab Ascension 8. Boni als {m: Hauptspiel, d: Dungeon, x: Sonderwerte}, siehe resonanz.js
 {id:'rb',n:'Dungeon Rebirths',da:s=>resDa(s),wert:ab8(s=>s.dg.rb),l:[[22,'rb1','Dungeon Coins ×2',{d:{coin:2}}],[25,'rbau','Auto Rebirth über 20 hinaus'],[28,'rback','Rückkehr +5 Stages'],[32,'rb2','Egg Drop Rate ×1,15',{x:{egg:1.15}}],[36,'rb3','Scrap ×1,25',{x:{scrap:1.25}}],[41,'rb4','Damage und Health ×3',{d:{dmg:3,hp:3}}]]},
 {id:'vari',n:'Ore Variants',da:s=>resDa(s),wert:ab8(s=>variSumme(s)),l:[[1e3,'v1','Mining Credits ×1,5',{m:{credit:1.5}}],[5e4,'v2','Rune Dust ×1,5',{m:{dust:1.5}}],[5e5,'v3','Erzvarianten ×1,25',{x:{vari:1.25}}],[3e6,'v4','Mining Credits ×3',{m:{credit:3}}]]},
 {id:'geo',n:'Special Geodes',da:s=>resDa(s)&&s.res.ref>=GEO[0].ref,wert:ab8(s=>s.res.geo.reduce((a,b)=>a+b,0)),l:[[5,'g1','Rune Dust ×2',{m:{dust:2}}],[30,'g2','Prestige Points ×1,5',{m:{frost:1.5}}],[100,'g3','Besondere Geoden ×1,25',{x:{geode:1.25}}],[300,'g4','Prestige Points ×2',{m:{frost:2}}]]},
 {id:'hat',n:'Companion Hatches',da:s=>resDa(s),wert:ab8(s=>s.dg.comp.hN.reduce((a,b)=>a+b,0)),l:[[8,'hs2','Zweiter Hatch-Slot'],[20,'chA','Auto Hatch'],[50,'chW','Auto Hatch nach Rarity'],[100,'cav','Auto Companion XP'],[200,'hs3','Dritter Hatch-Slot'],[500,'h1','Companion XP ×1,25',{x:{cxp:1.25}}],[1200,'h2','Hatching ×1,25',{x:{hatch:1.25}}],[3e3,'h3','Egg Drop Rate ×1,25',{x:{egg:1.25}}]]},
 {id:'clv',n:'Companion Levels',da:s=>resDa(s),wert:ab8(s=>compLevelSumme(s.dg)),l:[[10,'cs2','Zweiter Slot für Companions'],[40,'c1','Dungeon Damage ×2',{d:{dmg:2}}],[120,'c2','Egg Drop Rate ×1,15',{x:{egg:1.15}}],[300,'c3','Damage und Health ×3',{d:{dmg:3,hp:3}}]]},
 {id:'uni',n:'Unique Runes',da:s=>resDa(s),wert:ab8(s=>uniZahl(s)),l:[[2,'us2','Zweiter Slot für Unique Runes'],[5,'u1','Rune Speed ×1,25',{m:{speed:1.25}}],[8,'u2','Rune Bulk ×1,5',{m:{bulk:1.5}}]]},
 {id:'roll',n:'Paid Rolls',da:s=>resDa(s),wert:ab8(s=>s.res.uni.rolls),l:[[1e34,'r1','Rune Luck ×1,5',{m:{luck:1.5}}],[1e37,'r2','Rune Bulk ×1,25',{m:{bulk:1.25}}],[1e40,'r3','Rune Luck ×2',{m:{luck:2}}]]},
 {id:'anc',n:'Ancient Items',da:s=>resDa(s),wert:ab8(s=>s.dg.ancS.n),l:[[5,'a1','Scrap ×1,25',{x:{scrap:1.25}}],[15,'a2','Ancient Drops ×1,1',{x:{anc:1.1}}],[40,'a3','Scrap ×1,5',{x:{scrap:1.5}}]]},
 {id:'rf',n:'Reinforcements',da:s=>rfDa(s),wert:ab8(s=>s.dg.rfS.n),l:[[5,'f1','Enchant Stones ×1,25',{x:{tok:1.25}}],[16,'f2','Dungeon Damage ×2',{d:{dmg:2}}],[32,'f3','Enchant Stones ×1,5',{x:{tok:1.5}}]]}];
const MILE=Object.fromEntries(MILES.flatMap(m=>m.l.map(([z,id])=>[id,{z,m}])));
/* Boni der erreichten Stufen, gemerkt bis die nächste dazukommt. Sie folgen allein aus den Zählern, zahlen also nie doppelt aus.
   dg: Werte im Dungeon aus der Reihe Dungeon Kills, haupt: alle anderen */
let mbM={k:''};
function mileBoni(s){let k='';for(const m of MILES){const w=m.wert(s);let n=0;while(n<m.l.length&&w>=m.l[n][0])n++;k+=n+',';}
 if(mbM.k===k)return mbM.v;const v={dg:[],haupt:[],x:[]},z=k.split(',');
 MILES.forEach((m,i)=>m.l.slice(0,+z[i]).forEach(([,,,b])=>{if(b&&(b.m||b.d||b.x))return void v.x.push(b);for(const x in b||{})(m.id==='dg'&&!KEYTXT[x]||m.id==='dg'&&x==='dmg'?v.dg:v.haupt).push([x,b[x],m.n]);}));
 if(mbM.k)dgNeu();mbM={k,v};return v;}
/* s.dg.frei: Funktionen, die ein alter Stand schon vor den Milestones hatte */
const mi=(s,id)=>MILE[id].m.wert(s)>=MILE[id].z||!!s.dg.frei[id];

/* ---- Mine: beste Tiefe ----
   Erze je Sekunde in jeder erreichbaren Tiefe: Anteil des Erzes mal Felder je Sekunde. Die Felder begrenzt entweder der Drill (Leben der Felder)
   oder das Nachwachsen. Ohne Drill zählt nur der Anteil, weil von Hand jedes Erz mit einem Schlag fällt. */
let tiefeMemo={k:''};
function besteTiefen(s){
 const m=s.mine,D=E.drill/(1-E.krit*(1-1/CFG.krit)),k=[m.d,s.asc,E.geo.toFixed(3),E.oreluck.toFixed(3),Math.round(Math.log(Math.max(1e-9,D))*25),E.respawn.toFixed(3),E.multi,E.dbl].join();
 if(tiefeMemo.k===k)return tiefeMemo.v;
 const v={};
 for(let d=1;d<=m.d;d++){const l=tileChancen(s,d);let h=0;for(const[x,p]of l)h+=p*tileHP(d)*(TILEHP[x]||ORES[x]?.x?.hp||1);
  const t=D>0?h/D:0,r=D>0?Math.min(1/t,CFG.felder/(E.respawn+t)):1;
  for(const[x,p]of l){if(x==='g'||x==='x')continue;const e=p*r*(1+E.multi)*(1+E.dbl);if(!v[x]||e>v[x].rate*(1+1e-9))v[x]={d,rate:e};}}
 tiefeMemo={k,v};return v;}
/* Erz, dessen nächster Ore-Index-Meilenstein am schnellsten kommt */
function naechsterIndex(s){const v=besteTiefen(s);let b=null,t=Infinity;for(const k in v){const z=indexZiele(k)[indexStufe(s,k)];if(!z||!s.index[k])continue;const x=(z-s.index[k])/v[k].rate;if(x<t){t=x;b=k;}}return b;}
/* s.mineAuto: ziel = Erz zum Farmen ('' = keins), idx = 1: immer das Erz mit dem nächsten Meilenstein */
let mineAutoZ=0;
const mineAutoZiel=s=>!autosFrei(s)?null:s.mineAuto.idx&&mi(s,'midx')?naechsterIndex(s):s.mineAuto.ziel!==''&&mi(s,'mfarm')?s.mineAuto.ziel:null;
function mineAutoStep(s,dt){mineAutoZ+=dt;if(mineAutoZ<1)return;mineAutoZ=0;const a=s.mineAuto;if(!a.idx&&a.ziel==='')return;const k=mineAutoZiel(s),v=k!==null&&besteTiefen(s)[k];
 if(v)goDepth(s,v.d);else if(a.idx&&mi(s,'midx')&&autosFrei(s))goDepth(s,s.mine.d);}

/* ---- Auto Equip ----
   Bewertet jeden Fund einmal, mit den echten Werten der ganzen Ausrüstung danach. Grenzen für Attack Speed und Crit, Upgrades und Enchantments stecken in dgWerte(). */
const AEQ={fort:['Fortschritt'],score:['Score'],dmg:['Damage',1],dps:['DPS',1],surv:['Survivability',1],farm:['Farming',1],eigen:['Eigene',1]};
const AEW={dps:'DPS',dmg:'Damage',hp:'Health',def:'Defense',coin:'Dungeon Coins',rs:'Respawn Speed'}; // Gewichte 0 bis 3 für 'eigen'
const aeArt=s=>AEQ[s.dg.ae.art][1]&&!mi(s,'aeplus')?'score':s.dg.ae.art;
/* Boni im Hauptspiel zählen mit: Ein Legendary+ Enchantment weicht nur einem Fund, der deutlich stärker ist. */
const AEHAUPT=.5,hauptWert=it=>it.e>ENCH_WEG?eHaupt(it.t,it.e,it.rf).reduce((a,x)=>a+Math.log(x[1]),0)*AEHAUPT:0;
function aeWert(s,eq,art=aeArt(s)){
 let sum=0;for(const k in eq){const it=eq[k]&&itemVon(s,eq[k]);if(it)sum+=art==='score'?iScore(it)*eFaktor(it)*Math.exp(hauptWert(it)):hauptWert(it);}
 return art==='score'?sum:aeRoh(s,eq,art)+sum;}
function aeRoh(s,eq,art){
 return aeZahl(s,dgAus(s,dgW(s).G,eq),art);}
function aeZahl(s,w,art){
 const p=stufeKraft(aeStufe(s)),l=Math.log;
 if(art==='dmg')return l(w.dmg);if(art==='dps')return l(w.dps);if(art==='surv')return l(ehp(w,p));
 if(art==='farm'){const f=feind(aeStufe(s)),z=w.respawn+Math.max(1/w.as,f.hp/w.dps);return l(w.coin/z)+.25*l(w.gear*w.chest);}
 if(art==='fort')return 2*l(w.dps)+l(ehp(w,p))+.05*l(w.coin*w.rs*w.gear*w.chest);
 if(art==='bal')return l(w.dps)+l(ehp(w,p));
 const g=s.dg.ae.w;return Object.keys(AEW).reduce((a,k)=>a+(g[k]||0)*l(Math.max(1e-9,w[k])),0);}
/* Gewechselt wird erst ab diesem Gewinn (0,2 %), sonst ginge es zwischen fast gleichen Items hin und her. Bewertet wird für die Stage, auf der es weitergehen soll. */
const AEMIN=.002,aeStufe=s=>s.dg.farm?s.dg.stufe:s.dg.max;
/* Wert des Getragenen, gemerkt bis sich etwas an der Figur ändert (dgNeu setzt dW zurück) */
let aeM={};
function aeJetzt(s){const w=dgW(s),st=aeStufe(s),a=aeArt(s);if(aeM.w!==w||aeM.st!==st||aeM.a!==a||aeM.eq!==s.dg.eq)aeM={w,st,a,eq:s.dg.eq,ohne:{},da:Object.fromEntries(Object.entries(s.dg.eq).map(([k,id])=>[k,dgHat(s,id)])),v:aeWert(s,s.dg.eq)};return aeM.v;}
/* Wert der Ausrüstung, wenn dieses Item seinen Slot übernimmt (Zweihänder und Schild verdrängen einander). Alles Übrige ist gemerkt, nur das neue Item wird gerechnet.
   Gleichbedeutend mit aeWert(s,mitItem(s,s.dg.eq,it)), aber ohne Zwischenobjekte. Gilt direkt nach aeJetzt(). M: Merker dazu, nuetzlich() hat einen eigenen. */
const eTausch=[1,1,1,1,1,1],vTausch=new Float64Array(DKEYS.length);
function aeMit(s,it,M=aeM){const sl=DTYP[it.t].slot,zwei=it.t==='sw2'||it.t==='schild'&&M.da.haupt?.t==='sw2',k=zwei?'zwei':sl;let o=M.ohne[k];
 if(!o){o=M.ohne[k]={v:new Float64Array(DKEYS.length),e:[1,1,1,1,1,1],h:0,sc:0};for(const x in M.da){const d=M.da[x];if(!d||x===sl||zwei&&(x==='haupt'||x==='neben'))continue;vekPlus(o.v,o.e,d);const h=hauptWert(d);o.h+=h;o.sc+=iScore(d)*eFaktor(d)*Math.exp(h);}}
 const h=hauptWert(it);if(M.a==='score')return o.sc+iScore(it)*eFaktor(it)*Math.exp(h);
 vTausch.set(o.v);for(let j=0;j<6;j++)eTausch[j]=o.e[j];if(istAnc(it)){const x=itemVek(it);for(let j=0;j<x.length;j++)vTausch[j]+=x[j];}else it.s.forEach((x,j)=>{vTausch[DNR[x[0]]]+=iWert(it,j);});if(it.e)eTausch[ENR[ENCH[it.t].k]]*=eFaktor(it);
 return aeZahl(s,dgFertig(M.w.G,vTausch,eTausch),M.a)+o.h+h;}
/* Ist a in keinem Wert besser als b (gleiche Art)? Dann erübrigt sich die volle Rechnung, das trifft bei vielen Funden zu. */
function schwaecher(a,b){if(!b||a.t!==b.t||eRang(a)>eRang(b))return false;if(istAnc(b)&&!istAnc(a)){const y=itemVek(b);for(let i=0;i<a.s.length;i++)if(iWert(a,i)>y[DNR[a.s[i][0]]])return false;return true;}
 if(istAnc(a)){const x=itemVek(a),y=itemVek(b);for(let i=0;i<x.length;i++)if(x[i]>y[i])return false;return true;}for(let i=0;i<a.s.length;i++){const j=b.s.findIndex(x=>x[0]===a.s[i][0]);if(j<0||iWert(a,i)>iWert(b,j))return false;}return true;}
/* Beste Ausrüstung mit diesem Item, oder null. Einhänder und Schild gegen Zweihänder wird immer als Paar verglichen. */
/* Beim direkten Wechsel bleibt der stärkere Rang am getragenen Typ. Auch bei Loadouts.
   Nur die Vorschau arbeitet mit Kopien. Erst nach erfolgreichem Wechsel wirklich tauschen. */
const eMit=(s,alt,it)=>!!alt&&alt!==it&&alt.t===it.t&&eRang(it)<eRang(alt);
function eVorschau(s,eq){let neu=eq;for(const k in eq){
 if(eq[k]===s.dg.eq[k]||!s.dg.eq[k])continue;
 const it=itemVon(s,eq[k]),alt=dgHat(s,s.dg.eq[k]);
 if(it&&eMit(s,alt,it)){if(neu===eq)neu={...eq};neu[k]={...it,e:alt.e,rf:alt.rf||0};}}
 return neu;}
function eWechsel(s,vor){const g=s.dg;for(const k in vor){
 if(!g.eq[k]||g.eq[k]===vor[k])continue;
 const alt=dgHat(s,vor[k]),it=dgHat(s,g.eq[k]);if(!alt||!it||alt.t!==it.t)continue;
 if(eMit(s,alt,it)){const e=it.e||0,r=it.rf||0;eSetz(it,alt.e,alt.rf);eSetz(alt,e,r);}
 if(g.ea.an&&g.ea.id===alt.id)g.ea.id=it.id;
 }}
function aeProbe(s,it){aeJetzt(s);
 const da=aeM.da[DTYP[it.t].slot],e0=it.e,r0=it.rf;if(!eMit(s,da,it))return aeProbeRoh(s,it);
 eSetz(it,da.e,da.rf);const b=aeProbeRoh(s,it);if(e0)eSetz(it,e0,r0);else{delete it.e;delete it.rf;}return b;}
/* Wie mitItem(), aber eq enthält die Items selbst statt ihrer IDs */
function mitFund(eq,it){const e={...eq};e[DTYP[it.t].slot]=it;if(it.t==='sw2')delete e.neben;if(it.t==='schild'&&e.haupt?.t==='sw2')delete e.haupt;return e;}
function aeProbeRoh(s,it){const g=s.dg,v0=aeM.v+AEMIN;
 if(schwaecher(it,aeM.da[DTYP[it.t].slot]))return null;
 let v=v0,b=null;const direkt=aeMit(s,it);if(direkt>v+1e-9){v=direkt;b=mitFund(aeM.da,it);}
 if(aeM.da.haupt?.t==='sw2'&&(it.t==='sw1'||it.t==='schild')){const t=it.t==='sw1'?'schild':'sw1';
  const halb=mitFund(aeM.da,it);for(const y of[...g.inv,...g.anc])if(y.t===t){const e=mitFund(halb,y),x=aeWert(s,e);if(x>v+1e-9){v=x;b=e;}}}
 return b;}
/* Nach einem Wechsel durch Auto Equip. Ein gespeichertes Loadout ändert sich dabei nur, wenn der Spieler das dort eingeschaltet hat. */
function aeNach(s){const g=s.dg,l=g.lo[g.loAkt];if(l&&l.auto)l.eq={...g.eq};dgNeu();}
const aeAn=s=>!!s.dg.ae.an&&mi(s,'ae')&&!s.dg.ar&&autosFrei(s);
/* Einmal das ganze Inventar, nur nach dem Einschalten oder einer neuen Priorität */
function aeAlles(s){if(!aeAn(s))return;const b=dgBest(s,eq=>aeWert(s,eVorschau(s,eq)));if(aeWert(s,eVorschau(s,b))>aeWert(s,s.dg.eq)+AEMIN&&tausche(s,b))aeNach(s);}

/* ---- Loadouts ---- lo: [{n, eq, ae, auto: 1 = Auto Equip aktualisiert es}], loAkt: zuletzt geladenes, loAr: 1 = für die Arena wechseln, vorAr: Ausrüstung vor der Arena */
const LONAME=['Progression','Farming','Arena'],loFrei=(s,i)=>mi(s,'lo'+(i+1));
/* IDs in Loadouts, einmal je Änderung am Inventar gesammelt: Bei großen Loot-Mengen wird das tausendfach gefragt */
let loM={v:-1};
function loIds(g){if(loM.g!==g||loM.v!==dgVer)loM={g,v:dgVer,ids:new Set([...g.lo.flatMap(l=>Object.values(l.eq)),...Object.values(g.vorAr||{})])};return loM.ids;}
const imLoadout=(g,id)=>loIds(g).has(id);
function loSpeichern(s,i){const g=s.dg;if(!loFrei(s,i)||g.ar)return false;Object.assign(g.lo[i],{eq:{...g.eq},ae:JSON.parse(JSON.stringify(g.ae))});g.loAkt=i;dgVer++;return true;}
/* Fehlt ein Item inzwischen, bleibt in diesem Slot, was gerade getragen wird */
function loEq(s,i){const g=s.dg,l=g.lo[i].eq,e={};for(const[k]of SLOTS){const id=l[k]&&dgHat(s,l[k])?l[k]:l[k]?g.eq[k]:0;if(id)e[k]=id;}if(e.neben&&dgHat(s,e.haupt)?.t==='sw2')delete e.neben;return e;}
const loVoll=(s,i)=>Object.keys(s.dg.lo[i].eq).length>0,loFehlt=(s,i)=>Object.values(s.dg.lo[i].eq).filter(id=>!dgHat(s,id)).length;
function loLaden(s,i){const g=s.dg,l=g.lo[i];if(!l||!loFrei(s,i)||!loVoll(s,i)||g.ar)return false;if(!tausche(s,loEq(s,i)))return false;if(l.ae)g.ae={...JSON.parse(JSON.stringify(l.ae)),an:g.ae.an};g.loAkt=i;dgNeu();return true;}
function loLeeren(s,i){const g=s.dg;g.lo[i].eq={};g.lo[i].ae=null;g.lo[i].auto=0;if(g.loAkt===i)g.loAkt=-1;dgVer++;}
function loArena(s){const g=s.dg;if(!g.loAr||!mi(s,'loar')||!loVoll(s,g.loArI))return;g.vorAr={...g.eq};g.eq=loEq(s,g.loArI);dgNeu();}
function loZurueck(s){const g=s.dg;if(!g.vorAr)return;const e={};for(const k in g.vorAr)if(dgHat(s,g.vorAr[k]))e[k]=g.vorAr[k];g.eq=e;g.vorAr=null;dgNeu();}

/* ---- Auto Sell ----
   verk: Rarities. vf: typ = Arten, die bleiben, q = ab dieser Roll Quality behalten, sc = ab so viel Prozent des getragenen Scores behalten,
   besser = behalten, was voll ausgebaut besser wäre als das Getragene, st = Werte, die ein Item behalten lassen */
const VFQ=[0,.5,.7,.85,.95],VFS=[0,60,80,100,120];
const ENCH_WEG=4; // ab dieser Rarity ist ein Enchantment übertragbar
const loGleich=(s,i)=>{const a=s.dg.lo[i].eq,b=s.dg.eq;return SLOTS.every(([k])=>(a[k]||0)===(b[k]||0));};
const darfWeg=(s,it)=>!it.lock&&!(s.dg.ea.an&&s.dg.ea.id===it.id)&&!dgTraegt(s,it.id)&&!imLoadout(s.dg,it.id);
const behaeltE=it=>(it.e||0)>ENCH_WEG;
/* Beide Seiten voll ausgebaut; ein übertragbares Enchantment des Getragenen zieht im Vergleich mit um */
let nuM={};
function nuetzlich(s,it){const g=s.dg,voll=x=>({...x,u:iMax(x)}),sl=DTYP[it.t].slot,w=dgW(s);
 // Getragenes auf vollem Level bleibt gleich, bis sich Werte, Stage oder Ausrüstung ändern
 if(nuM.w!==w||nuM.st!==g.stufe||nuM.eq!==g.eq){const e={};for(const k in g.eq){const x=dgHat(s,g.eq[k]);if(x)e[k]=voll(x);}nuM={w,st:g.stufe,eq:g.eq,e,da:e,ohne:{},a:'bal',v:null};}
 const e=nuM.e,da=e[sl],x=voll(it);if(da&&da.t===it.t&&behaeltE(da)&&eRang(da)>eRang(x))eSetz(x,da.e,da.rf);if(da&&schwaecher(x,da))return false;
 if(nuM.v===null)nuM.v=aeWert(s,e,'bal');if(aeMit(s,x,nuM)>nuM.v+1e-9)return true;
 // Einhänder oder Schild gegen einen Zweihänder zählen nur als Paar. Fehlt die andere Hälfte noch, wird eine gleich gute angenommen.
 if(!(it.t==='sw1'||it.t==='schild')||e.haupt?.t!=='sw2')return false;const t=it.t==='sw1'?'schild':'sw1',l=[...g.inv,...g.anc].filter(x=>x.t===t);
 if(!l.length)l.push({...it,t,s:DTYP[t].fest.map(k=>[k,iQual(it)])});const n=mitItem(s,e,x);return l.some(x=>aeWert(s,mitItem(s,n,voll(x)),'bal')>nuM.v+1e-9);}
const autoWeg=(s,it)=>filterWeg(s,it)&&!behaeltE(it)&&!(s.dg.vf.besser&&nuetzlich(s,it));
/* Wollen die Filter dieses Item verkaufen? Ob es noch gebraucht wird, prüft erst der Aufrufer */
function filterWeg(s,it){const g=s.dg,v=g.vf;if(!mi(s,'verk')||!autosFrei(s)||!g.verk[it.r]||v.typ[it.t]||it.lock)return false;
 if(mi(s,'vq')){if(v.q&&iQual(it)>=v.q)return false;const alt=v.sc&&dgHat(s,g.eq[DTYP[it.t].slot]);if(alt&&iScore(it)>=iScore(alt)*v.sc/100)return false;}
 return!(mi(s,'vplus')&&it.s.some(x=>v.st[x[0]]));}
/* Verkauft ein freies Item von selbst. Übertragbare Enchantments bleiben bis zum Reset am Item. */
function autoVerkauf(s,it){if(!darfWeg(s,it)||behaeltE(it))return false;entferne(s,it,1);raus(s,it);return true;}
/* Räumt auf, was die Filter verkaufen dürfen: Je Art bleiben die besten vf.res Items, die voll ausgebaut noch etwas brächten. Mit res -1 nur bei vollem Inventar und mit 5.
   Läuft höchstens einmal je Sekunde Spielzeit umsonst, art: nur diese Art prüfen */
const VFR=[-1,0,1,3,5];let ssM={};
function sellSortiere(s,art){const g=s.dg;if(g.farmSell||g.ar||!g.verk.some(Boolean)||!mi(s,'verk')||!autosFrei(s))return;
 const eng=dgPlatz(g)>=g.platz;if(!art&&(!eng||ssM.g===g&&farm.z-ssM.z<1&&farm.z>=ssM.z))return;
 const n=g.vf.res>=0?g.vf.res:5,je={};let weg=0;
 for(const it of g.inv)if((!art||it.t===art)&&darfWeg(s,it)&&!behaeltE(it)&&filterWeg(s,it))(je[it.t]=je[it.t]||[]).push(it);
 for(const t in je){let b=0;for(const it of je[t].sort((x,y)=>reserveWert(y)-reserveWert(x)))if(b<n&&g.vf.besser&&nuetzlich(s,it))b++;else if(autoVerkauf(s,it))weg++;}
 if(!art&&!weg)ssM={g,z:farm.z};if(weg)g.voll=0;}
// Eigener, ausdrücklich aktivierter Modus. Reserve pro Typ nach ausgebautem Score, einer oder so viele wie in vf.res.
const farmSellAn=s=>s.dg.farmSell&&mi(s,'verk')&&autosFrei(s)&&!s.dg.ar,farmRes=g=>g.vf.res>=0?g.vf.res:1;
/* art: nur diese Art prüfen, reicht nach einem einzelnen Fund */
function farmSortiere(s,art){
 if(!farmSellAn(s))return;
 const g=s.dg,n=farmRes(g),je=new Map();
 for(const it of g.inv)if((!art||it.t===art)&&darfWeg(s,it)&&!behaeltE(it))je.has(it.t)?je.get(it.t).push(it):je.set(it.t,[it]);
 let weg=0;for(const l of je.values()){if(l.length<=n)continue;if(n)l.sort((a,b)=>reserveWert(b)-reserveWert(a));for(const it of l.slice(n))if(autoVerkauf(s,it))weg++;}
 if(weg)g.voll=0;
}
const reserveCache=new WeakMap();
const reserveRoh=it=>iScore(it,it.l0+iMax(it))*eFaktor(it);
function reserveWert(it){
 let x=reserveCache.get(it);
 if(!x||x.e!==it.e||x.rf!==it.rf){x={e:it.e,rf:it.rf,v:reserveRoh(it)};reserveCache.set(it,x);}
 return x.v;
}
function farmSellStart(s){
 if(!mi(s,'verk')||s.dg.ar||!autosFrei(s))return;
 const g=s.dg;g.farmSell=1;
 if(mi(s,'ae')){g.ae.an=1;g.ae.art='fort';aeAlles(s);}
 farmSortiere(s);
}
/* Das schwächste Item, das die Reserve des Farm-Modus gerade hält. Darunter hat ein Fund keine Chance. -Infinity: noch Platz */
let rmM={};
function reserveMin(s,t){const g=s.dg,n=farmRes(g);if(!n)return Infinity;const k=n+','+(g.ea.an?g.ea.id:0);if(rmM.g!==g||rmM.ver!==dgVer||rmM.k!==k)rmM={g,ver:dgVer,k,v:{}};
 if(rmM.v[t]===undefined){const l=g.inv.filter(i=>i.t===t&&darfWeg(s,i)&&!behaeltE(i)).map(reserveWert).sort((a,b)=>b-a);rmM.v[t]=l.length<n?-Infinity:l[n-1];}return rmM.v[t];}
/* Die denkbar besten Items einer Art und Rarity: jeder Wurf 100 %, jede mögliche Wahl der Nebenwerte */
const spM=new Map();
function spitzen(t,r,l0){const id=t+r,m=spM.get(id);if(m&&m.l0===l0)return m.v;const T=DTYP[t],R=DRAR[r],fix=T.fest.slice(0,R.fix),pool=T.keys.filter(k=>!fix.includes(k)),v=[];
 const wahl=(st,ab)=>{if(st.length>=R.st[0]||ab>=pool.length&&st.length===T.keys.length){v.push({id:-1,t,r,l0,u:0,s:st.map(k=>[k,1]),lock:0});return;}for(let i=ab;i<pool.length;i++)wahl([...st,pool[i]],i+1);};
 wahl(fix,0);spM.set(id,{l0,v});return v;}
/* Kann von dieser Art und Rarity auf dieser Stage gar nichts bleiben? Dann darf funde() die ganze Gruppe verkaufen, ohne die Items zu würfeln.
   Gefragt wird mit denselben Regeln wie bei einem einzelnen Fund (gibItem), nur mit den besten denkbaren Items: Mehr von einem Wert ist nie schlechter. */
let gwM={};
function gruppenRegeln(s){const g=s.dg,f=g.vf;return[g.farmSell,g.ae.an,g.ae.art,...Object.keys(AEW).map(k=>g.ae.w[k]||0),f.besser,f.res,f.q,f.sc,Object.keys(f.typ),Object.keys(f.st),g.verk,g.platz,s.chal?s.chal.id:'',mi(s,'verk'),mi(s,'ae'),mi(s,'aeplus')].join();}
function gruppeWeg(s,t,r,st,regeln,viel){const g=s.dg;if(dgPlatz(g)>=g.platz||g.ar)return false;
 const w=dgW(s),a=aeStufe(s),l0=Math.max(1,Math.floor(st));if(gwM.w!==w||gwM.ver!==dgVer||gwM.a!==a||gwM.l0!==l0||gwM.regeln!==regeln)gwM={w,ver:dgVer,a,l0,regeln,v:{}};
 const id=t+r,m=gwM.v[id];return m!==undefined?m:viel&&(gwM.v[id]=gruppeRechne(s,t,r,l0));}
/* Dieselbe Frage für einen einzelnen frischen Fund. true heißt: gibItem() würde ihn nur annehmen und gleich wieder verkaufen */
function sofortWeg(s,it){const g=s.dg;if(dgPlatz(g)>=g.platz||g.ar)return false;
 if(farmSellAn(s))return reserveRoh(it)<=reserveMin(s,it.t)&&!(aeAn(s)&&aeProbe(s,it));
 return!g.farmSell&&filterWeg(s,it)&&!(aeAn(s)&&aeProbe(s,it))&&!(g.vf.besser&&nuetzlich(s,it));}
function gruppeRechne(s,t,r,l0){const g=s.dg,f=g.vf,farm=farmSellAn(s);
 if(!farm&&(!mi(s,'verk')||!autosFrei(s)||g.farmSell||!g.verk[r]||f.typ[t]||mi(s,'vq')&&(f.q||f.sc)||mi(s,'vplus')&&Object.keys(f.st).length))return false;
 const l=spitzen(t,r,l0);if(farm){const min=reserveMin(s,t);if(l.some(x=>reserveWert(x)>min))return false;}
 if(aeAn(s)&&l.some(x=>aeProbe(s,x)))return false;
 return farm||!f.besser||!l.some(x=>nuetzlich(s,x));}
/* Felder in s.dg und ihre Prüfung beim Laden */
const ausbauNeu=()=>({farmSell:0,frei:{},ae:{an:0,art:'fort',w:{dps:2,hp:1,def:1}},lo:LONAME.map(n=>({n,eq:{},ae:null,auto:0})),loAkt:-1,loAr:0,loArI:2,vorAr:null,autoRb:0,vf:{typ:{},q:0,sc:0,besser:1,st:{},res:-1},best:bestNeu(),au:{an:0,aus:{},schwer:''},al:{an:0,ant:25,topf:0},rb:0,rek:0,tok:0,tokG:0,eN:0,eStat:ERARX.map(()=>0),sto:{},rfS:{n:0,tok:0},rbBis:20,ea:{an:0,id:0,ziel:5,lim:100,n:0},...dgKomfortNeu()});
function ausbauMerge(n,g,roh){
 const ae=x=>{const w={};for(const k in AEW){const v=Math.floor(x&&x.w&&x.w[k]);if(v>=0)w[k]=Math.min(3,v);}return{an:x&&x.an?1:0,art:x&&AEQ[x.art]&&Object.hasOwn(AEQ,x.art)?x.art:'score',w};},an=(m,d)=>{const r={};for(const k in m||{})if(Object.hasOwn(d,k)&&m[k])r[k]=1;return r;};
 const eq=e=>{const r={};for(const[k]of SLOTS){const id=e&&e[k];if(Number.isInteger(id)&&id>0)r[k]=id;}return r;};
 n.farmSell=roh?.farmSell===1?1:0;n.frei=an(g.frei,MILE);if(roh&&!roh.frei&&n.life.kills>0&&n.verk.some(x=>x))n.frei.verk=1; // hatte Auto Sell schon vor den Milestones
 if(roh&&roh.ae)n.ae=ae(g.ae);
 n.lo=n.lo.map((l,i)=>{const x=g.lo&&g.lo[i];return x&&typeof x==='object'?{n:typeof x.n==='string'&&x.n.trim()?x.n.trim().slice(0,16):l.n,eq:eq(x.eq),ae:x.ae?ae(x.ae):null,auto:x.auto?1:0}:l;});
 n.loAkt=[0,1,2].includes(g.loAkt)?g.loAkt:-1;n.loAr=g.loAr?1:0;n.loArI=[0,1,2].includes(g.loArI)?g.loArI:2;
 const v=roh&&roh.vf;if(v)n.vf={typ:an(v.typ,DTYP),q:VFQ.includes(v.q)?v.q:0,sc:VFS.includes(v.sc)?v.sc:0,besser:v.besser?1:0,st:an(v.st,DSTAT),res:VFR.includes(v.res)?v.res:-1};else if(n.frei.verk)n.vf.besser=0;
 const z=(v,d=0)=>typeof v==='number'&&v>=0?Math.min(Math.floor(v),1e15):d;
 if(roh&&roh.best){for(const k of['c','v'])n.best[k]=n.best[k].map((_,i)=>z(g.best&&g.best[k]&&g.best[k][i]));}else bestSchaetzen(n);bestRechne(n.best);
 if(g.au)n.au={an:g.au.an?1:0,aus:an(g.au.aus,DUPI),schwer:Object.hasOwn(AUSCHWER,g.au.schwer||'')?g.au.schwer:''};if(g.al)n.al={an:g.al.an?1:0,ant:DAUTO.ant.includes(g.al.ant)?g.al.ant:25,topf:typeof g.al.topf==='number'&&g.al.topf>=0?Math.min(g.al.topf,n.coins):0};
 n.rb=Math.min(RB.max,z(g.rb));n.rbBis=RBBIS.includes(g.rbBis)?g.rbBis:RB.neu;n.autoRb=g.autoRb&&autoRbFrei(n)?1:0;n.rek=Math.min(DCFG.stEnde,z(g.rek));n.tok=z(g.tok);n.tokG=z(g.tokG);n.eN=z(g.eN);n.eStat=n.eStat.map((_,i)=>z(g.eStat&&g.eStat[i]));
 for(const t in ENCH)for(let r=ENCH_WEG+1;r<=ERARX.length;r++){for(let q=0;q<=RF.max;q++){const k=eKey(t,r,q),x=z(g.sto&&g.sto[k]);if(x)n.sto[k]=x;}}
 if(g.rfS)n.rfS={n:z(g.rfS.n),tok:z(g.rfS.tok)};
 if(g.ea)n.ea={an:0,id:0,ziel:Math.min(eMax(n),Math.max(2,z(g.ea.ziel,5))),lim:z(g.ea.lim,100),n:0};dgKomfortLesen(n,g);}

/* ---- Condensed Rune Dust (ab Ascension 3) ----
   Hängt nur an der Summe des je umgewandelten Dusts: cond = (Summe / start)^exp, abgerundet. Viele kleine Resets bringen also nie mehr als ein großer.
   Bonus = 1 + c × log10(1 + 9 × cond / ab): bei der Schwelle genau 1 + c, danach je Zehnerpotenz etwa noch einmal c. Neue Schwelle = neue Zeile. */
const COND={ab:3,start:1e27,exp:.45,boni:[
 {ab:1,key:'speed',c:.12},{ab:10,key:'luck',c:.15},{ab:100,key:'bulk',c:.12},{ab:1e3,key:'dust',c:.15},{ab:1e4,key:'runeeff',c:.02},{ab:1e5,key:'frost',c:.2},{ab:1e6,key:'credit',c:.2},{ab:1e7,key:'dgcoin',c:.2},{ab:1e8,key:'auto',c:.15}]};
const condName=k=>k==='dgcoin'?'Dungeon Coins':KEYTXT[k];
const condAus=dust=>Math.floor(Math.pow(Math.max(0,dust)/COND.start,COND.exp)*(1+1e-12));
const condBonus=(cond,b)=>cond>=b.ab?1+b.c*Math.log10(1+9*cond/b.ab):1;
const condPlus=s=>Math.max(0,condAus(s.condDust+s.dust*yySpezial(s,'cond'))-s.cond);
/* Dust, der für den nächsten Punkt noch nötig ist (insgesamt in der Hand) */
const condFehlt=s=>(COND.start*Math.pow(s.cond+1,1/COND.exp)-s.condDust)/yySpezial(s,'cond');
const condGeht=s=>s.asc>=COND.ab&&condPlus(s)>=1;
/* Was Condense von den Kopien übrig lässt: jede Rune höchstens bis zu ihrem regulären Cap samt Rune Capacity. Kein regulärer Buff geht dabei verloren. */
const condRunen=s=>{const r={},h=!!s.tree.n8;for(const id in s.runes){const n=s.runes[id],c=runeCap(s,id);r[id]=n<=c?n:h?Math.min(n,Math.floor(c*Math.sqrt(n/c))):c;}return r;}; // Careful Condense (n8) lässt die Hälfte vom Overcap stehen, er wächst mit dem Logarithmus
/* Verbraucht den jetzigen Dust und die Kopien über dem Cap. Der Dust dieser Kopien ist schon beim Roll geflossen, die Kopien selbst zahlen deshalb nichts mehr aus.
   Fusionen, Rune Upgrades, Entdeckungen und Statistiken bleiben. Wiederholen ohne neuen Dust bringt nichts, weil cond nur an der Summe hängt. */
function condense(s){if(!condGeht(s))return 0;const g=condPlus(s);s.condDust=plus(s.condDust,s.dust*yySpezial(s,'cond'));s.cond=plus(s.cond,g);s.condN++;s.dust=0;s.runes=condRunen(s);E=compute(s);return g;}
let condEffM=[0,1];
const condEffekt=s=>{if(condEffM[0]!==s.cond)condEffM=[s.cond,condBonus(s.cond,COND.boni.find(b=>b.key==='runeeff'))];return condEffM[1];};

/* ---- Bestiary ----
   best: c = Siege je Gegner (Zone × 6 + Gegner, 5 = Boss), v = Siege je Variante. f: daraus gerechnete Faktoren, nicht gespeichert.
   Je Meilenstein addiert sich w auf den Bonus der Kategorie. Kategorien: eine je Gegner einer Zone, Bosse im Wechsel. */
const BEST={mob:{z:[10,100,1e3,1e4,1e5],w:[.005,.005,.01,.015,.02],k:['coin','dmg','hp','chest','gear']},boss:{z:[10,50,250],w:[.02,.03,.05],k:['dust','credit']},
 v:{z:[10,100,1e3],w:[.02,.03,.05],k:['','coin','gear','chest','dmg','dust']},regenbogen:{z:[1,5,25],w:[.02,.03,.05]}};
const bestNeu=()=>({c:creatures.map(()=>0),v:rareNames.map(()=>0),f:{}});
const bestArt=i=>i%6===5?{...BEST.boss,k:BEST.boss.k[Math.floor(i/6)%2]}:{...BEST.mob,k:BEST.mob.k[i%6]};
const bestVar=i=>({...(i===5?BEST.regenbogen:BEST.v),k:BEST.v.k[i]});
const bestStufe=(a,n)=>a.z.filter(z=>n>=z).length,bestWert=(a,n)=>a.w.slice(0,bestStufe(a,n)).reduce((x,y)=>x+y,0);
function bestRechne(b){const f={};b.c.forEach((n,i)=>{const a=bestArt(i),w=bestWert(a,n);if(w)f[a.k]=(f[a.k]||1)+w;});b.v.forEach((n,i)=>{if(!i)return;const a=bestVar(i),w=bestWert(a,n);if(w)f[a.k]=(f[a.k]||1)+w;});b.f=f;}
function bestZaehl(s,st){const g=s.dg,b=g.best,v=spawnData(g).v,i=zone(st)*6+(istBoss(st)?5:g.spawn.mob),z=(l,j,a)=>{l[j]++;if(a.z.includes(l[j])){bestRechne(b);dgNeu();}};z(b.c,i,bestArt(i));if(v)z(b.v,v,bestVar(v));}
/* Stände von vor dem Bestiary: bekannte Siege nach Stufen auf die schon besuchten Gegner verteilt. Varianten beginnen bei 0. */
function bestSchaetzen(n){if(!(n.life.kills>0))return;const w=n.best.c.map(()=>0),bw=w.slice();let sum=0,bs=0;for(let st=1;st<n.max;st++){const z=zone(st)*6;if(istBoss(st)){bw[z+5]++;bs++;}else{const k=dgSiege(st)/5;for(let m=0;m<5;m++)w[z+m]+=k;sum+=k*5;}}
 const mobs=Math.max(0,n.life.kills-n.life.boss);n.best.c=w.map((x,i)=>i%6===5?(bs?Math.floor(n.life.boss*bw[i]/bs):0):sum?Math.floor(mobs*x/sum):0);}

/* ---- Dungeon Rebirth (ab Ascension 7) ----
   neu: ab hier Ancient Equipment und Scrap (ancient.js), dort endet auch Auto Rebirth.
   lohn[i]: Belohnung des (i+1)-ten Rebirths, bleibt für immer. Danach gibt jeder weitere noch einmal weiter. start gilt der höchste Wert, der Rest multipliziert sich.
   sieg: Anteil der nötigen Siege auf Stufen, die schon einmal geschafft sind. qual: hebt jeden Wurf auf neuen Items. */
const RB={asc:7,max:41,ab:1000,plus:100,auto:10,neu:20,lohn:[{start:25,dmg:1.5,hp:1.5},{start:50,coin:2,tok:1.25},{dmg:1.5,hp:1.5,qual:.1,dust:1.5},{start:100,coin:2,credit:1.5},{sieg:.8,dmg:1.5,hp:1.5,tok:1.25},{start:150,sieg:.8,qual:.1,coin:2},
 {start:200,sieg:.8,dmg:1.5,hp:1.5,coin:1.5},{sieg:.8,dmg:1.5,hp:1.5,coin:1.2},{dmg:1.2,hp:1.2,coin:2,tok:1.25},{start:300,sieg:.75,dmg:1.5,hp:1.5,coin:1.5},{dmg:1.5,hp:1.5,coin:2},{sieg:.75,dmg:1.5,hp:1.5,coin:1.2},
 {qual:.1,dmg:1.2,hp:1.2,coin:2},{start:400,sieg:.75,dmg:1.5,hp:1.5,coin:1.5},{dmg:1.5,hp:1.5,coin:1.2},{dmg:1.2,hp:1.2,coin:2,tok:1.25},{start:500,sieg:.75,dmg:1.5,hp:1.5,coin:1.5},{dmg:1.5,hp:1.5,coin:1.2},{dmg:1.5,hp:1.5,coin:2},{dmg:2,hp:2,coin:2},
 /* 21 bis 41 */ {dmg:1.5,hp:1.5,coin:1.5},{dmg:1.2,hp:1.2,coin:2,scrap:1.25},{start:600,dmg:1.5,hp:1.5,coin:1.2},{dmg:1.2,hp:1.2,coin:1.5,egg:1.1},{dmg:1.5,hp:1.5,coin:2,tok:1.5},{sieg:.8,dmg:1.2,hp:1.2,coin:1.5},{dmg:1.5,hp:1.5,coin:1.2,scrap:1.25},{start:700,dmg:1.2,hp:1.2,coin:2},{dmg:1.2,hp:1.2,coin:1.5,frost:2},{dmg:2,hp:2,coin:2,scrap:1.25},
 {sieg:.8,dmg:1.2,hp:1.2,coin:1.5},{start:800,dmg:1.5,hp:1.5,coin:1.2},{dmg:1.2,hp:1.2,coin:2,egg:1.1},{dmg:1.2,hp:1.2,coin:1.5,frost:2},{dmg:1.5,hp:1.5,coin:1.5,tok:1.5},{sieg:.8,dmg:1.2,hp:1.2,coin:1.5},{start:900,dmg:1.5,hp:1.5,coin:1.2},{dmg:1.2,hp:1.2,coin:2,scrap:1.25},{dmg:1.2,hp:1.2,coin:1.5,egg:1.1},{start:1000,dmg:2,hp:2,coin:2,scrap:1.5},{dmg:2,hp:2,coin:2,frost:3}],weiter:{dmg:1.2,hp:1.2,coin:1.2}};
const rbLohn=n=>RB.lohn[n-1]||RB.weiter;
let rbM={n:-1};
function rbBoni(n){if(rbM.n===n)return rbM.v;const v={dmg:1,hp:1,coin:1,tok:1,dust:1,credit:1,sieg:1,start:1,qual:0,scrap:1,egg:1,frost:1};for(let i=1;i<=n;i++){const l=rbLohn(i);for(const k in l)if(k==='start')v.start=Math.max(v.start,l.start);else if(k==='qual')v.qual+=l.qual;else v[k]=Math.min(1e100,v[k]*l[k]);}rbM={n,v};return v;}
/* rbFrei: Wer schon einen Rebirth hatte, bevor er auf Ascension 7 rückte, darf weitermachen */
const dgRek=g=>Math.max(g.rek,g.max),rbStage=g=>RB.ab+RB.plus*g.rb,rbFrei=s=>s.asc>=RB.asc||s.dg.rb>0,rbGeht=s=>rbFrei(s)&&!s.dg.ar&&s.dg.rb<RB.max&&s.dg.max>=rbStage(s.dg);
/* Nötige Siege auf einer Stufe. dgSiege() ist der Grundwert. */
const siegeSoll=(g,st)=>istBoss(st)?1:Math.max(1,Math.ceil(dgSiege(st)*(g.rb&&st<=g.rek?rbBoni(g.rb).sieg:1)));
/* Was ein Durchgang im Dungeon ist. Alles andere in s.dg bleibt: Runes, Gems, Chests und ihre Boni, Bestiary, Arena, Zähler, Automation, Rebirths. */
const DG_LAUF=['sieg','farm','zurueck','coins','up','inv','eq','voll','ein','paid','rolls','kampf','spawn','skip','ziel','fehl','halt','stufe','max'];
/* Ancient Items bleiben samt Enchantment dort, wo sie sind: angelegt und in den Loadouts. */
function dgLaufNeu(s){const g=s.dg,n=dgNeuStand(),nur=eq=>{const e={};for(const k in eq)if(g.anc.some(i=>i.id===eq[k]))e[k]=eq[k];return e;},eq=nur(g.eq);g.ar=null;g.rek=dgRek(g);for(const k of DG_LAUF)g[k]=n[k];g.eq=eq;g.al.topf=0;
 if(!g.anc.some(i=>i.id===g.ea.id)){g.ea.an=0;g.ea.id=0;}g.vorAr=null;for(const l of g.lo)l.eq=nur(l.eq);g.loAkt=-1;dgNeu();}
/* Ascension 6: der Dungeon beginnt wieder bei Stage 1, ohne Belohnung aus dem Rebirth */
function dgAscReset(s){for(const it of s.dg.inv)eRaus(s,it);dgLaufNeu(s);}
/* Setzt den Lauf zurück. Übertragbare Enchantments kommen vorher ins Storage, auch von abgelegten Items. */
function dgRebirth(s){if(!rbGeht(s))return false;const g=s.dg;for(const it of g.inv)eRaus(s,it);dgLaufNeu(s);g.rb++;zeitRebirth(s);
 const st=rbBoni(g.rb).start;g.max=g.stufe=st;dgNeu();const c=dgW(s).coin;let x=0;for(let i=1;i<st;i++)x+=siegeSoll(g,i)*feind(i).coins*c;gibCoins(s,x);E=compute(s);if(resDa(s))s.res.rAb=s.t;return true;}
/* Auto Rebirth (Rebirth 10 bis 20): höchstens einer je Schritt, genau wie von Hand. Wartet, solange etwas liegt, das ein Rebirth vernichten würde
   und der Spieler ausdrücklich gesperrt hat, während Auto Enchant läuft und wenn ein Enchantment nicht ins Storage passt. Bei Rebirth 20 schaltet es sich ab. */
/* Ab Rebirth RBAB darf der Spieler das Ende von Auto Rebirth höher setzen (g.rbBis). Voreinstellung bleibt 20, von selbst ändert sich nichts. */
const RBBIS=[20,30,35,40,41],RBAB=25,rbEnde=g=>g.rb>=RBAB?g.rbBis:RB.neu,autoRbFrei=g=>g.rb>=RB.auto&&g.rb<rbEnde(g);
const autoRbHalt=s=>{const g=s.dg;return g.inv.some(i=>i.lock)?'Gesperrtes Item':g.ea.an?'Auto Enchant läuft':g.inv.some(i=>behaeltE(i)&&!sGeht(s,i))?'Enchantment Storage voll':'';};
function autoRebirth(s,out){const g=s.dg;if(!g.autoRb)return false;if(!autoRbFrei(g)){g.autoRb=0;return false;}
 if(!autosFrei(s)||!rbGeht(s)||autoRbHalt(s)||!dgRebirth(s))return false;
 if(!autoRbFrei(g))g.autoRb=0;if(out)out.push({k:'dgRebirth',n:g.rb});return true;}
function rbHaupt(s,fn){const r=rbBoni(s.dg.rb);for(const k of['dust','credit','frost'])if(r[k]!==1)fn(k,r[k],'Rebirth');}

/* ---- Enchantments (ab Ascension 6) ----
   Item-Feld e: 0 keins, 1 bis 7 = Common bis Divine, 8 Celestial, 9 Eternal (beide ab Dungeon Rebirth ERAB). k: Wert im Dungeon, w: Faktor je Rarity.
   haupt: Boni im Hauptspiel ab Legendary (m, für starke Werte s), nur solange das Item getragen wird. Der Zweihänder ersetzt auch den Schild und trägt dessen Bonus mit. */
/* Grundchancen je Wurf als 1 zu x, Common bekommt den Rest. Bei rund 2.000 bis 5.000 Stones je Stunde im späten Farmen ergibt das ein Divine alle 10 bis 20 Stunden. */
const ERARX=[0,25,150,750,2500,1e4,7e4,1e6,1e7],ERAB=5;
const eMax=g=>g.rb>=ERAB?ERARX.length:7;
/* Namen und Farben der Enchantments. Items selbst gibt es weiter nur bis Divine. */
const EDR=[...DRAR.map(x=>({n:x.n,c:x.c})),{n:'Celestial',c:'#cfe6ff',f:'linear-gradient(135deg,#fff,#8fc4ff)'},{n:'Eternal',c:'#fff1bd',f:'linear-gradient(135deg,#fff 20%,#ffd15c)'}];
/* Echte Chancen, Summe genau 1. L hebt alles über Common an, bis Divine zusammen höchstens auf die Hälfte.
   hoch: Celestial und Eternal kommen dazu, ihr Anteil geht nur von Common ab, alle anderen Chancen bleiben gleich. */
function eChancen(L=1,hoch=false){const p=ERARX.slice(0,hoch?9:7).map(x=>x?L/x:0),sum=p.slice(0,7).reduce((a,b)=>a+b,0),k=Math.min(1,.5/sum);for(let i=1;i<p.length;i++)p[i]*=k;p[0]=1-p.slice(1).reduce((a,b)=>a+b,0);return p;}
const eLuck=s=>relik(s.dg,'ench'); // Relic Rune
let eCM=[-1];
const eCh=s=>{const L=eLuck(s),h=eMax(s.dg)>7;if(eCM[0]!==L||eCM[1]!==h)eCM=[L,h,eChancen(L,h)];return eCM[2];};
const EW={dmg:[1.05,1.1,1.2,1.35,1.55,1.8,2.25],zwei:[1.07,1.14,1.28,1.5,1.8,2.2,2.9],schutz:[1.04,1.08,1.16,1.3,1.5,1.7,2],as:[1.02,1.04,1.07,1.1,1.15,1.2,1.3],cd:[1.03,1.06,1.1,1.16,1.24,1.34,1.5],m:[1.1,1.25,1.5],s:[1.05,1.12,1.25]};
for(const k of['dmg','zwei','schutz','as','cd'])EW[k].push(...[1.02,1.05].map(f=>+(EW[k][6]*f).toFixed(6)));
const ENCH={sw1:{n:'Sharpness',k:'dmg',w:EW.dmg,haupt:{cash:EW.m}},sw2:{n:'Brutality',k:'dmg',w:EW.zwei,haupt:{cash:EW.m,credit:EW.m}},schild:{n:'Protection',k:'def',w:EW.schutz,haupt:{credit:EW.m}},
 helm:{n:'Vitality',k:'hp',w:EW.schutz,haupt:{luck:EW.m}},brust:{n:'Fortitude',k:'def',w:EW.schutz,haupt:{frost:EW.m}},hose:{n:'Endurance',k:'hp',w:EW.schutz,haupt:{dust:EW.m}},stiefel:{n:'Swiftness',k:'as',w:EW.as,haupt:{speed:EW.s}},
 ring:{n:'Precision',k:'cd',w:EW.cd,haupt:{bulk:EW.s}},amulett:{n:'Fortune',k:'coin',w:EW.dmg,haupt:{sing:EW.s}}};
/* Celestial und Eternal: zusätzlich zum vollen Divine-Bonus im Hauptspiel */
const ENEU={sw1:{cash:[3,10]},sw2:{cash:[3,10],credit:[2,5]},schild:{credit:[2,5]},helm:{luck:[2,5]},brust:{frost:[2,5]},hose:{dmg:[2,5]},stiefel:{speed:[1.5,3]},ring:{bulk:[1.5,3]},amulett:{dao:[2,5]}};
const eFaktor=it=>it.e?eStark(it.t,it.e,it.rf):1;
/* ---- Reinforcement (ab Ascension 8 und Dungeon Rebirth RF.ab) ----
   Item-Feld rf: 0 bis 5, gehört zum Enchantment und wandert immer mit ihm. Nur übertragbare Enchantments (ab Legendary), bezahlt mit Enchant Stones, gelingt immer.
   je[Rarity]: Zuschlag je Stufe im Dungeon. Im Hauptspiel wächst der Teil über ×1 um das haupt-fache davon. Höhere Rarities wachsen schneller, Celestial und Eternal bleiben vorn. */
const RF={ab:25,max:5,preis:[1e5,4e5,1.5e6,6e6,2.5e7],je:[0,0,0,0,.02,.03,.04,.06,.1],haupt:2,n:['','I','II','III','IV','V']};
const eStark=(t,e,rf=0)=>ENCH[t].w[e-1]*(1+RF.je[e-1]*(rf||0));
/* Reihenfolge zweier Enchantments einer Art: erst die Rarity, dann die Stufe */
const eRang=it=>(it.e||0)+(it.rf||0)/10;
function eSetz(it,e,rf){it.e=e||0;if(rf>0)it.rf=rf;else delete it.rf;}
const ePruef=it=>{if(!(it.e>=1&&it.e<=ERARX.length))return{};const e=Math.floor(it.e),r=e>ENCH_WEG&&it.rf>0?Math.min(RF.max,Math.floor(it.rf)):0;return r?{e,rf:r}:{e};};
const rfDa=s=>s.asc>=RES.ab&&s.dg.rb>=RF.ab,rfPreis=it=>RF.preis[it.rf||0],rfGeht=(s,it)=>rfDa(s)&&!s.dg.ar&&!!it&&behaeltE(it)&&(it.rf||0)<RF.max&&s.dg.tok>=rfPreis(it);
function reinforce(s,id){const g=s.dg,it=dgHat(s,id);if(!rfGeht(s,it))return 0;const c=rfPreis(it);g.tok-=c;it.rf=(it.rf||0)+1;g.rfS.n++;g.rfS.tok=plus(g.rfS.tok,c);dgNeu();E=compute(s);return it.rf;}
const rfSumme=s=>Object.values(s.dg.eq).reduce((a,id)=>a+(dgHat(s,id)?.rf||0),0);
/* Boni im Hauptspiel eines Items: [[Wert, Faktor], ...] */
function eHauptRechne(t,e){const m={};for(const k in ENCH[t].haupt)m[k]=ENCH[t].haupt[k][Math.min(e,7)-ENCH_WEG-1];if(e>7)for(const k in ENEU[t])m[k]=(m[k]||1)*ENEU[t][k][e-8];return Object.entries(m);}
const EHAUPT=Object.fromEntries(Object.keys(ENCH).map(t=>[t,ERARX.map((_,i)=>i>=ENCH_WEG?eHauptRechne(t,i+1):[])]));
const eHaupt=(t,e,rf=0)=>e>ENCH_WEG?rf?EHAUPT[t][e-1].map(([k,f])=>[k,1+(f-1)*(1+RF.haupt*RF.je[e-1]*rf)]):EHAUPT[t][e-1]:[];
function enchBoni(s,fn,eq=s.dg.eq){for(const sl in eq){const it=itemVon(s,eq[sl]);if(it&&it.e)for(const[k,f]of eHaupt(it.t,it.e,it.rf))fn(k,f,ENCH[it.t].n);}}
/* Enchant Stones (im Code tok) je Chest: Chance, von, bis */
const TOK=[[.05,1,1],[.1,1,1],[.25,1,1],[.5,1,1],[1,1,3]],tokSchnitt=i=>TOK[i][0]*(TOK[i][1]+TOK[i][2])/2;
function gibTok(s,i,n){if(s.asc<6)return 0;const[p,a,b]=TOK[i],f=tokMal(s.dg);const x=rundZufall(summeGleich(sample(n,p),a,b)*f);s.dg.tok=plus(s.dg.tok,x);s.dg.tokG=plus(s.dg.tokG,x);return x;}
/* Storage: Schlüssel Art:Rarity, ab Reinforcement I Art:Rarity:Stufe. So bleiben alte Einträge gültig und verstärkte getrennt. */
const eKey=(t,r,rf)=>t+':'+r+(rf?':'+rf:'');
/* Das stärkste im Storage für diese Art: [Rarity, Stufe] oder null */
const eBestes=(g,t)=>{for(let r=ERARX.length;r>ENCH_WEG;r--)for(let q=RF.max;q>=0;q--)if(g.sto[eKey(t,r,q)]>0)return[r,q];return null;};
const eLager=(g,t,r,n=1,rf=0)=>{const k=eKey(t,r,rf),v=(g.sto[k]||0)+n;if(v>0)g.sto[k]=v;else delete g.sto[k];dgVer++;};
/* Löst ein übertragbares Enchantment vom Item ins Storage */
/* In der Arena ist das Storage zu. 1e15 ist die Grenze, bis zu der es sicher zählt und gespeichert wird. */
const sGeht=(s,it)=>!s.dg.ar&&(s.dg.sto[eKey(it.t,it.e,it.rf)]||0)<1e15;
function eRaus(s,it){if(!it||!behaeltE(it)||!sGeht(s,it))return false;eLager(s.dg,it.t,it.e,1,it.rf);eSetz(it,0);dgNeu();return true;}
/* Ein Wurf. Das bessere bleibt auf dem Item, ein übertragbares verdrängtes oder schwächeres kommt ins Storage. */
function eWurf(s,it){const g=s.dg;if(s.asc<6||g.ar||!it||g.tok<1)return 0;g.tok--;g.eN++;const r=ziehe(eCh(s))+1;g.eStat[r-1]++;const e0=it.e||0,neu=r>e0,weg=neu?e0:r,rf=neu?it.rf:0;if(neu){eSetz(it,r);dgNeu();}if(weg>ENCH_WEG)eLager(g,it.t,weg,1,rf);return r;}
/* Auto Enchant: höchstens EAUTO Würfe je Sekunde, endet am Ziel, am Limit oder ohne Stones */
const EAUTO=1e4;let eZ=0;
/* Bis zu n Würfe auf einmal, gleichwertig zu einzelnen: Erst wird gezogen, der wievielte Wurf das Ziel trifft, danach verteilen sich die Würfe davor
   auf alles unter dem Ziel. Nach dem Treffer fällt kein Wurf und kein Stone mehr an. Das Beste bleibt auf dem Item, der Rest ab Legendary kommt ins Storage. */
function eBulk(s,it,n,ziel){const g=s.dg,p=eCh(s),e0=it.e||0;n=Math.min(n,Math.floor(g.tok));if(!(n>0)||e0>=ziel)return 0;
 const z=p.map(()=>0),P=p.slice(ziel-1).reduce((a,b)=>a+b,0),k=P>0?Math.floor(Math.log(1-Math.random())/Math.log1p(-P)):Infinity,da=k<n,vor=da?k:n;
 if(vor>0)verteile(vor,p.slice(0,ziel-1).map(x=>x/(1-P)),(i,c)=>{z[i]+=c;});
 if(da)z[ziehe(p.slice(ziel-1).map(x=>x/P))+ziel-1]++;
 const w=vor+(da?1:0);g.tok-=w;g.eN+=w;let top=e0;z.forEach((c,i)=>{g.eStat[i]+=c;if(c&&i+1>top)top=i+1;});
 if(top>e0){z[top-1]--;if(e0>ENCH_WEG)eLager(g,it.t,e0,1,it.rf);}for(let i=ENCH_WEG;i<z.length;i++)if(z[i]>0)eLager(g,it.t,i+1,z[i]);
 if(top>e0){eSetz(it,top);dgNeu();}return w;}
function eAutoStart(s,id){const g=s.dg,it=dgHat(s,id);g.ea.ziel=Math.min(g.ea.ziel,eMax(g));if(!it||s.asc<6||g.ar||g.tok<1||(it.e||0)>=g.ea.ziel)return false;Object.assign(g.ea,{an:1,id,n:0});eZ=0;return true;}
function eAutoStep(s,dt,out){const g=s.dg,a=g.ea;if(!a.an||g.ar||!autosFrei(s))return;const it=dgHat(s,a.id),ziel=Math.min(a.ziel,eMax(g));
 eZ+=dt*EAUTO;const n=Math.floor(eZ+1e-6);eZ=Math.max(0,eZ-n);if(it&&n>0)a.n+=eBulk(s,it,a.lim?Math.min(n,a.lim-a.n):n,ziel);
 if(!it||(it.e||0)>=ziel||g.tok<1||a.lim&&a.n>=a.lim){a.an=0;if(out)out.push({k:'dgEnch',it,n:a.n});}}
function eAn(s,id,r,rf=0){const g=s.dg,it=dgHat(s,id);if(!it||s.asc<6||g.ar||!(g.sto[eKey(it.t,r,rf)]>0))return false;if(!(r>ENCH_WEG&&r<=ERARX.length)||it.e===r&&(it.rf||0)===rf)return false;eRaus(s,it);eLager(g,it.t,r,-1,rf);eSetz(it,r,rf);dgNeu();return true;}

/* ---- Neue seltene Runen (ab Ascension 7) ---- */
/* Alle neuen Runen: Hauptspiel mit ihrer Id, Dungeon und Relic mit 'd:'+Id, Yin und Yang mit 'y'+Seite+'_'+Platz. pack zählt Hauptpacks, Dungeon, Relic, Yin, Yang durch. */
const NEUE=[...POOLS.flatMap((P,p)=>P.runes.filter(d=>d.ex.asc).map(d=>({id:d.id,n:d.n,x:d.x,pack:P.name}))),
 ...DPACK.flatMap(P=>P.runen.filter(r=>r.asc).map(r=>({id:'d:'+r.id,n:r.n,x:r.x,pack:P.n}))),
 ...[0,1].flatMap(j=>YIN.runen[j].slice(YIN.neu).map(([n],i)=>({id:'y'+j+'_'+(YIN.neu+i),n,x:YIN.odds[YIN.neu+i],pack:(j?'Yang':'Yin')+' Rune'})))];
const NEUIDS=new Set(NEUE.map(r=>r.id));
/* s.neu: einmal gefunden, zählt für immer, auch wenn ein Reset die Kopien nimmt */
function neuFund(s,id){if(NEUIDS.has(id)&&!s.neu[id])s.neu[id]=1;}
const neuZahl=s=>Object.keys(s.neu).length;
/* Nur bekannte IDs, dazu alles, wovon der Stand schon Kopien oder eine Entdeckung hat */
function neuLesen(n){const alt=n.neu;n.neu={};for(const r of NEUE){const y=/^y(\d)_(\d+)$/.exec(r.id);
 if(alt[r.id]||n.disc[r.id]||r.id[1]===':'&&n.dg.runen[r.id.slice(2)]>0||y&&n.yy.kopien[y[1]][y[2]]>0)n.neu[r.id]=1;}}
