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
 jederBonus(s,(b,f,n,gr)=>{if(b===key||i>=0&&b==='all')dazu(gr,b==='all'?n+' (All Stats)':n,f);});
 if(i>0)dazu('Softcap','Ab '+STATS[i].soft.toExponential(0).replace('e+','e'),softMul(s,i));
 const teile=[...g.values()];for(const x of teile)x.q.sort((a,b)=>b[1]-a[1]);
 teile.sort((a,b)=>b.f-a.f);
 return{n:i<0?KEYTXT[k]:STATS[i].n,basis,teile,wert:teile.reduce((a,x)=>a*x.f,basis),ende:i<0?'':i?' je Button':' pro Sekunde'};}
/* Dungeon-Werte: Zeilen der Reihe nach, art '+' addiert, '×' multipliziert auf alles davor */
const BD_DG=['dmg','hp','def','as','cc','cd','coin','gear','chest'],BD_DGN={dmg:'Damage',hp:'Health',def:'Defense',as:'Attack Speed',cc:'Crit Chance',cd:'Crit Damage',coin:'Dungeon Coins',gear:'Gear Drop Rate',chest:'Chest Drop Rate'};
function dgBreakdown(s,k){
 const g=s.dg,w=dgWerte(s),i=w.i,r=w.r,l=[],u=x=>(DUPI[x].p||0)*(g.up[x]||0),z=(n,art,v)=>{if(art==='+'?v:v!==1)l.push({n,art,v});};
 const flach={dmg:'fd',hp:'fh',def:'ff'}[k],proz={dmg:'md',hp:'mh',def:'mf'}[k];
 if(flach){z('Base','+',DCFG[k]);z('Upgrades','×',Math.pow(DUPI[k].f,g.up[k]||0));z('Equipment','+',i[flach]);z('Equipment %','×',1+i[proz]);z('Upgrades %','×',Math.pow(DUPI[k].alle,g.up[k]||0));z('Dungeon Runes','×',r[k]);}
 else if(k==='as'){z('Base','+',DCFG.as);z('Upgrades','+',u('as'));z('Equipment','+',i.as);z('Equipment %','×',1+i.am);z('Dungeon Runes','×',r.as);}
 else if(k==='cc'||k==='cd'){z('Base','+',DCFG[k]);z('Upgrades','+',u(k));z('Equipment','+',i[k]);z('Dungeon Runes','+',r[k]);}
 else{z('Base','+',1);z('Upgrades','+',u(k));if(k==='coin')z('Equipment','+',i.co);if(k!=='gear')z('Dungeon Runes','×',r[k]);z('Chests','×',1+permWert(g,k));}
 dgQuellen(s,(b,f,n)=>{if(b===k)z(n,'×',f);});
 let v=0;for(const x of l)v=x.art==='+'?v+x.v:v*x.v;
 if((k==='as'||k==='cc')&&v>w[k]){z('Höchstwert','×',w[k]/v);v=w[k];}
 if(k==='dmg'&&w.limit!==1){z('Limit Break','×',w.limit);v*=w.limit;}
 return{n:BD_DGN[k],teile:l,wert:v,ist:w[k]};}
/* Dauerhafte Dungeon-Boni von außerhalb der Ausrüstung: fn(Wert, Faktor, Herkunft). dgWerte() multipliziert sie. */
function dgQuellen(s,fn){
 for(const b of COND.boni)if(b.key==='dgcoin'&&s.cond>=b.ab)fn('coin',condBonus(s.cond,b),'Condensed Dust');
}

/* ---- Milestones ----
   Folgen allein aus den Lebenszeit-Zählern, brauchen also keinen eigenen Speicher und gelten auch für alte Stände. l: [Ziel, ID, Name] */
const MILES=[
 {id:'dg',n:'Dungeon Kills',da:s=>U.dungeon(s),wert:s=>s.dg.life.kills,l:[[100,'verk','Auto Sell nach Rarity und Typ'],[500,'ae','Auto Equip'],[1000,'lo1','Loadout 1'],[2500,'vq','Auto Sell nach Roll Quality und Score'],[5000,'lo2','Loadout 2'],
  [1e4,'aeplus','Auto Equip mit eigenen Prioritäten'],[25e3,'lo3','Loadout 3'],[5e4,'loar','Loadout-Wechsel für die Arena'],[1e5,'vplus','Auto Sell mit eigenen Bedingungen']]},
 {id:'mine',n:'Ores Mined',da:s=>U.mineJe(s),wert:s=>s.life.ores,l:[[1e3,'mtief','Tiefe direkt wählen'],[5e3,'mopt','Beste Tiefe je Erz'],[15e3,'mhin','Sprung zur besten Tiefe'],[5e4,'mfarm','Erz automatisch farmen'],[1e5,'midx','Automatisch zum nächsten Ore-Index-Ziel']]}];
const MILE=Object.fromEntries(MILES.flatMap(m=>m.l.map(([z,id])=>[id,{z,m}])));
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
const mineAutoZiel=s=>s.mineAuto.idx&&mi(s,'midx')?naechsterIndex(s):s.mineAuto.ziel!==''&&mi(s,'mfarm')?s.mineAuto.ziel:null;
function mineAutoStep(s,dt){mineAutoZ+=dt;if(mineAutoZ<1)return;mineAutoZ=0;const a=s.mineAuto;if(!a.idx&&a.ziel==='')return;const k=mineAutoZiel(s),v=k!==null&&besteTiefen(s)[k];
 if(v)goDepth(s,v.d);else if(a.idx&&mi(s,'midx'))goDepth(s,s.mine.d);}

/* ---- Auto Equip ----
   Bewertet jeden Fund einmal, mit den echten Werten der ganzen Ausrüstung danach. Grenzen für Attack Speed und Crit, Upgrades und Enchantments stecken in dgWerte(). */
const AEQ={score:['Score'],dmg:['Damage',1],dps:['DPS',1],surv:['Survivability',1],farm:['Farming',1],eigen:['Eigene',1]};
const AEW={dps:'DPS',dmg:'Damage',hp:'Health',def:'Defense',coin:'Dungeon Coins',rs:'Respawn Speed'}; // Gewichte 0 bis 3 für 'eigen'
const aeArt=s=>AEQ[s.dg.ae.art][1]&&!mi(s,'aeplus')?'score':s.dg.ae.art;
function aeWert(s,eq,art=aeArt(s)){
 if(art==='score')return Object.values(eq).reduce((a,x)=>a+(x?iScore(itemVon(s,x)):0),0);
 const w=dgWerte(s,eq),p=stufeKraft(s.dg.stufe),l=Math.log;
 if(art==='dmg')return l(w.dmg);if(art==='dps')return l(w.dps);if(art==='surv')return l(ehp(w,p));
 if(art==='farm'){const f=feind(s.dg.stufe),z=w.respawn+Math.max(1/w.as,f.hp/w.dps);return l(w.coin/z)+.25*l(w.gear*w.chest);}
 if(art==='bal')return l(w.dps)+l(ehp(w,p));
 const g=s.dg.ae.w;return Object.keys(AEW).reduce((a,k)=>a+(g[k]||0)*l(Math.max(1e-9,w[k])),0);}
/* Beste Ausrüstung mit diesem Item, oder null. Einhänder und Schild gegen Zweihänder wird immer als Paar verglichen. */
function aeProbe(s,it){
 const g=s.dg,halt=g.eq.haupt&&dgHat(s,g.eq.haupt),kand=[mitItem(s,g.eq,it)];
 if(halt?.t==='sw2'&&(it.t==='sw1'||it.t==='schild')){const t=it.t==='sw1'?'schild':'sw1';
  for(const x of g.inv.filter(x=>x.t===t).sort((a,b)=>iScore(b)-iScore(a)).slice(0,3))kand.push(mitItem(s,mitItem(s,g.eq,it),x));}
 let v=aeWert(s,g.eq),b=null;for(const e of kand){const x=aeWert(s,e);if(x>v+1e-9){v=x;b=e;}}return b;}
function aeAnlegen(s,eq){const g=s.dg,l=g.lo[g.loAkt];g.eq={};for(const k in eq)g.eq[k]=typeof eq[k]==='object'?eq[k].id:eq[k];eq=g.eq;if(l)l.eq={...eq};dgNeu();}
const aeAn=s=>!!s.dg.ae.an&&mi(s,'ae')&&!s.dg.ar;
/* Einmal das ganze Inventar, nur nach dem Einschalten oder einer neuen Priorität */
function aeAlles(s){if(!aeAn(s))return;const b=dgBest(s,eq=>aeWert(s,eq));if(aeWert(s,b)>aeWert(s,s.dg.eq)+1e-9)aeAnlegen(s,b);}

/* ---- Loadouts ---- lo: [{n, eq, ae}], loAkt: zuletzt geladenes, loAr: 1 = für die Arena wechseln, vorAr: Ausrüstung vor der Arena */
const LOMAX=3,LONAME=['Progression','Farming','Arena'],loFrei=(s,i)=>mi(s,'lo'+(i+1));
const imLoadout=(g,id)=>g.lo.some(l=>Object.values(l.eq).includes(id))||!!g.vorAr&&Object.values(g.vorAr).includes(id);
function loSpeichern(s,i){const g=s.dg;if(!loFrei(s,i)||g.ar)return false;Object.assign(g.lo[i],{eq:{...g.eq},ae:JSON.parse(JSON.stringify(g.ae))});g.loAkt=i;dgVer++;return true;}
/* Fehlt ein Item inzwischen, bleibt in diesem Slot, was gerade getragen wird */
function loEq(s,i){const g=s.dg,l=g.lo[i].eq,e={};for(const[k]of SLOTS){const id=l[k]&&dgHat(s,l[k])?l[k]:l[k]?g.eq[k]:0;if(id)e[k]=id;}if(e.neben&&dgHat(s,e.haupt)?.t==='sw2')delete e.neben;return e;}
const loVoll=(s,i)=>Object.keys(s.dg.lo[i].eq).length>0,loFehlt=(s,i)=>Object.values(s.dg.lo[i].eq).filter(id=>!dgHat(s,id)).length;
function loLaden(s,i){const g=s.dg,l=g.lo[i];if(!l||!loFrei(s,i)||!loVoll(s,i)||g.ar)return false;g.eq=loEq(s,i);if(l.ae)g.ae={...JSON.parse(JSON.stringify(l.ae)),an:g.ae.an};g.loAkt=i;dgNeu();return true;}
function loLeeren(s,i){const g=s.dg;g.lo[i].eq={};g.lo[i].ae=null;if(g.loAkt===i)g.loAkt=-1;dgVer++;}
function loArena(s){const g=s.dg;if(!g.loAr||!mi(s,'loar')||!loVoll(s,g.loArI))return;g.vorAr={...g.eq};g.eq=loEq(s,g.loArI);dgNeu();}
function loZurueck(s){const g=s.dg;if(!g.vorAr)return;const e={};for(const k in g.vorAr)if(dgHat(s,g.vorAr[k]))e[k]=g.vorAr[k];g.eq=e;g.vorAr=null;dgNeu();}

/* ---- Auto Sell ----
   verk: Rarities. vf: typ = Arten, die bleiben, q = ab dieser Roll Quality behalten, sc = ab so viel Prozent des getragenen Scores behalten,
   besser = behalten, was voll ausgebaut besser wäre als das Getragene, st = Werte, die ein Item behalten lassen */
const VFQ=[0,.5,.7,.85,.95],VFS=[0,60,80,100,120];
const ENCH_WEG=4; // ab dieser Rarity ist ein Enchantment übertragbar
const darfWeg=(s,it)=>!it.lock&&!dgTraegt(s,it.id)&&!imLoadout(s.dg,it.id);
const behaeltE=it=>(it.e||0)>ENCH_WEG;
function nuetzlich(s,it){const g=s.dg,voll=x=>({...x,u:iMax(x)}),e={};for(const k in g.eq){const x=dgHat(s,g.eq[k]);if(x)e[k]=voll(x);}const n=mitItem(s,e,voll(it));return aeWert(s,n,'bal')>aeWert(s,e,'bal')+1e-9;}
function autoWeg(s,it){const g=s.dg,v=g.vf;if(!mi(s,'verk')||!g.verk[it.r]||v.typ[it.t]||behaeltE(it)||it.lock)return false;
 if(mi(s,'vq')){if(v.q&&iQual(it)>=v.q)return false;const alt=v.sc&&dgHat(s,g.eq[DTYP[it.t].slot]);if(alt&&iScore(it)>=iScore(alt)*v.sc/100)return false;}
 if(mi(s,'vplus')&&it.s.some(x=>v.st[x[0]]))return false;
 return!(v.besser&&nuetzlich(s,it));}
/* Felder in s.dg und ihre Prüfung beim Laden */
const ausbauNeu=()=>({frei:{},ae:{an:0,art:'score',w:{dps:2,hp:1,def:1}},lo:LONAME.map(n=>({n,eq:{},ae:null})),loAkt:-1,loAr:0,loArI:2,vorAr:null,vf:{typ:{},q:0,sc:0,besser:1,st:{}}});
function ausbauMerge(n,g,roh){
 const ae=x=>{const w={};for(const k in AEW){const v=Math.floor(x&&x.w&&x.w[k]);if(v>0)w[k]=Math.min(3,v);}return{an:x&&x.an?1:0,art:x&&AEQ[x.art]&&Object.hasOwn(AEQ,x.art)?x.art:'score',w};},an=(m,d)=>{const r={};for(const k in m||{})if(Object.hasOwn(d,k)&&m[k])r[k]=1;return r;};
 const eq=e=>{const r={};for(const[k]of SLOTS){const id=e&&e[k];if(Number.isInteger(id)&&id>0)r[k]=id;}return r;};
 n.frei=an(g.frei,MILE);if(roh&&!roh.frei&&n.life.kills>0&&n.verk.some(x=>x))n.frei.verk=1; // hatte Auto Sell schon vor den Milestones
 if(roh&&roh.ae)n.ae=ae(g.ae);
 n.lo=n.lo.map((l,i)=>{const x=g.lo&&g.lo[i];return x&&typeof x==='object'?{n:typeof x.n==='string'&&x.n.trim()?x.n.trim().slice(0,16):l.n,eq:eq(x.eq),ae:x.ae?ae(x.ae):null}:l;});
 n.loAkt=[0,1,2].includes(g.loAkt)?g.loAkt:-1;n.loAr=g.loAr?1:0;n.loArI=[0,1,2].includes(g.loArI)?g.loArI:2;
 const v=roh&&roh.vf;if(v)n.vf={typ:an(v.typ,DTYP),q:VFQ.includes(v.q)?v.q:0,sc:VFS.includes(v.sc)?v.sc:0,besser:v.besser?1:0,st:an(v.st,DSTAT)};else if(n.frei.verk)n.vf.besser=0;}

/* ---- Condensed Rune Dust (ab Ascension 3) ----
   Hängt nur an der Summe des je umgewandelten Dusts: cond = (Summe / start)^exp, abgerundet. Viele kleine Resets bringen also nie mehr als ein großer.
   Bonus = 1 + c × log10(1 + 9 × cond / ab): bei der Schwelle genau 1 + c, danach je Zehnerpotenz etwa noch einmal c. Neue Schwelle = neue Zeile. */
const COND={ab:3,start:3e22,exp:.45,boni:[
 {ab:1,key:'speed',c:.12},{ab:10,key:'luck',c:.15},{ab:100,key:'bulk',c:.12},{ab:1e3,key:'dust',c:.15},{ab:1e4,key:'runeeff',c:.02},{ab:1e5,key:'frost',c:.2},{ab:1e6,key:'credit',c:.2},{ab:1e7,key:'dgcoin',c:.2}]};
const condName=k=>k==='dgcoin'?'Dungeon Coins':KEYTXT[k];
const condAus=dust=>Math.floor(Math.pow(Math.max(0,dust)/COND.start,COND.exp)*(1+1e-12));
const condBonus=(cond,b)=>cond>=b.ab?1+b.c*Math.log10(1+9*cond/b.ab):1;
const condPlus=s=>Math.max(0,condAus(s.condDust+s.dust)-s.cond);
/* Dust, der für den nächsten Punkt noch nötig ist (insgesamt in der Hand) */
const condFehlt=s=>COND.start*Math.pow(s.cond+1,1/COND.exp)-s.condDust;
const condGeht=s=>s.asc>=COND.ab&&condPlus(s)>=1;
/* Setzt Runen-Kopien und den jetzigen Dust auf 0. Fusionen, Rune Upgrades, Entdeckungen und Statistiken bleiben. */
function condense(s){if(!condGeht(s))return 0;const g=condPlus(s);s.condDust=plus(s.condDust,s.dust);s.cond=plus(s.cond,g);s.condN++;s.dust=0;s.runes={};E=compute(s);return g;}
let condEffM=[0,1];
const condEffekt=s=>{if(condEffM[0]!==s.cond)condEffM=[s.cond,condBonus(s.cond,COND.boni.find(b=>b.key==='runeeff'))];return condEffM[1];};
