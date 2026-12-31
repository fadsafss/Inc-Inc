/* ==========================================================================
   ZENITH ohne Oberfläche (ab Ascension 9): sieben Siegel, der Eternity-Cap dahinter und drei weitere Automationen.
   Balancing: SIEGEL (Ziele und Lohn), ZEN (Cap je Siegel). Upgrades stehen in TREE (Feld asc:9), Milestones in EWM, die zweite Ausbaustufe des Flusses in HARMONY.
   Spielstand: s.zen, siehe zenNeu(). Ein Siegel ist eine Sammlung: einmal erreicht, bleibt es für immer. IDs nie umbenennen.
   ========================================================================== */
/* cap: Eternity-Cap nach 0, 1, 2, 3, 4 Siegeln. brauchen: so viele verlangt Ascension 10, welche ist egal */
const ZEN={ab:9,cap:[100,125,150,175,200],brauchen:ZENZIEL},zenDa=s=>s.asc>=ZEN.ab;
/* bed: [Text, Stand, Ziel]. Alle Bedingungen eines Siegels müssen zugleich erfüllt sein. m, d, x: Lohn wie überall in resonanz.js */
const SIEGEL=[
 {id:'forge',n:'Forge Seal',c:'#d08a5e',b:'reforge',bed:[['Mine Reforge',s=>s.res.ref,11]],m:{credit:5,frost:2},x:{vari:1.5}},
 {id:'balance',n:'Equilibrium Seal',c:'#e9e4ff',b:'dao',bed:[['Zenith Challenges',s=>s.res.dao.m,5],['Tiefe Becken',s=>flussBoni(s.yy).nt,8]],m:{speed:1.25},x:{yin:1.5,yang:1.5}},
 {id:'conquest',n:'Conquest Seal',c:'#ff5d78',b:'dr_warlord',bed:[['Dungeon Rebirth',s=>s.dg.rb,41],['Stage',s=>dgRek(s.dg),6000]],m:{speed:1.5},d:{dmg:10,hp:10}},
 {id:'river',n:'River Seal',c:'#58dcca',b:'fluss',bed:[['Tiefe Becken',s=>flussBoni(s.yy).nt,14]],m:{trans:10,bulk:1.5}},
 {id:'companion',n:'Companion Seal',c:'#ffb63d',b:'egg4',bed:[['Companions',s=>compZahl(s.dg),20],['Companion Level',s=>compLevelSumme(s.dg),430]],m:{luck:1.5},x:{hatch:1.5,cxp:1.5}},
 {id:'ancient',n:'Ancient Seal',c:'#3fcfbe',b:'brust_2',bed:[['Ancient Level, beste 8 Items',s=>ancBeste(s.dg),1150],['Reinforcement, getragen',s=>rfSumme(s),35]],m:{bulk:1.25},x:{scrap:2,anc:1.5}},
 {id:'constellation',n:'Constellation Seal',c:'#b98cff',b:'maxed',bed:[['Fusion-Stufen',s=>fusSumme(s),2230],['Condensed Dust',s=>s.cond,1e43]],m:{sing:2},x:{oc:1.1}}];
const SIEGELI=Object.fromEntries(SIEGEL.map(z=>[z.id,z]));
const ancBeste=g=>g.anc.map(i=>i.al).sort((a,b)=>b-a).slice(0,SLOTS.length).reduce((a,b)=>a+b,0);
const fusSumme=s=>{let n=0;for(const id in s.fusion)n+=s.fusion[id];return n;};
const siegelHat=(s,id)=>!!s.zen.sig[id],siegelZahl=s=>{let n=0;for(const id in s.zen.sig)n++;return n;};
/* Fortschritt je Bedingung: [Text, Stand, Ziel, Anteil 0 bis 1]. Condensed Dust läuft über Größenordnungen, sonst stünde der Balken bis zuletzt auf 0. */
const siegelStand=(s,z)=>z.bed.map(([n,w,soll])=>{const h=w(s);return[n,h,soll,Math.min(1,soll>1e6?Math.log10(1+h)/Math.log10(1+soll):h/soll)];});
const siegelReif=(s,z)=>z.bed.every(([,w,soll])=>w(s)>=soll*(1-1e-12));
/* Eternity-Cap: bis Ascension 9 genau 100, danach nach Zahl der Siegel. Wer früher mehr hatte, behält es. */
const ewCap=s=>zenDa(s)?ZEN.cap[Math.min(ZEN.cap.length-1,siegelZahl(s))]:ETERNITY.cap;

/* Spielstand: sig = {id: Spielzeit beim Erreichen} */
const zenNeu=()=>({sig:{}});
function zenLesen(o){const n=zenNeu();if(o&&typeof o==='object'&&o.sig&&typeof o.sig==='object')for(const z of SIEGEL){const v=Object.hasOwn(o.sig,z.id)?o.sig[z.id]:0;if(typeof v==='number'&&v>0)n.sig[z.id]=Math.min(v,ZMAX);}return n;}

/* Einmal je Sekunde Spielzeit, auch offline: neue Siegel und die drei Automationen aus den Eternity Milestones */
let zenZ=0;
function zenithStep(s,dt,out){if(!zenDa(s))return;zenZ+=dt;if(zenZ<1)return;zenZ=0;
 if(!s.yy.fluss.t&&flussBoni(s.yy).n>=HARMONY.becken.length){s.yy.fluss.t=1;flM.neu=true;}
 let neu=0;for(const z of SIEGEL)if(!s.zen.sig[z.id]&&siegelReif(s,z)){s.zen.sig[z.id]=Math.max(1,s.t);neu=1;if(out)out.push({k:'siegel',id:z.id});}
 if(neu)resGeaendert(s);if(!autosFrei(s)||s.chal)return;const k=s.komfort;
 if(k.ref&&ewM(s,'aref'))while(reforge(s));
 if(k.anc&&ewM(s,'aanc')&&!s.dg.ar)for(let n=0;n<20;n++){const l=getragen(s).filter(it=>istAnc(it)&&it.al<ancMax()).sort((a,b)=>a.al-b.al);if(!l.length||!ancLevel(s,l[0].id,1))break;}
 if(k.rf&&ewM(s,'arf')&&!s.dg.ar)for(let n=0;n<8;n++){const l=getragen(s).filter(it=>behaeltE(it)&&(it.rf||0)<RF.max).sort((a,b)=>rfPreis(a)-rfPreis(b)||(b.e||0)-(a.e||0));if(!l.length||!reinforce(s,l[0].id))break;}}
const getragen=s=>Object.values(s.dg.eq).map(id=>dgHat(s,id)).filter(Boolean);
