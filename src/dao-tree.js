/* ==========================================================================
   DAO TREE (ab Dao 15) und HARMONY RIVER (ab Dao 20) ohne Oberfläche. Alle Werte stehen in DAO_TREE und HARMONY.
   Beides liegt in s.yy (tree, fluss), bleibt bei jedem Dao-Aufstieg und wird direkt mit Yin und Yang bezahlt.
   ========================================================================== */
/* id, n Name, z Zweig (0 Start, 1 Production, 2 Rune Knowledge, 3 Prosperity, 4 Automation), r nötiger Knoten, dao nötiger Rang,
   k [Yin, Yang], ort Mittelpunkt in der Ansicht, m Boni. IDs nie umbenennen, sie stehen im Spielstand.
   Boni: yin, yang, beide = Produktion. pure = mehr Basis je Pure Essence, reso und aff = Zuschlag je Level, lv = Essence-Level über dem Cap,
   rang = Produktion je Dao-Rang, yl/ys/yb = Luck, Speed, Bulk im Yin & Yang Pack, preis = Faktor auf Rollkosten, runp = stärkt Produktionsboni der Yin- und Yang-Runen,
   behalt = Anteil der Essence-Level, der einen Aufstieg übersteht, jeDao und jeRune = Faktor je Dao-Rang und je entdeckter Rune. Alles andere sind Schlüssel aus KEYTXT. */
const DAO_TREE_AB=15,DAO_TREE=[
 {id:'w',n:'Dao Tree',z:0,k:[1.6e29,1.6e29],ort:[530,430],m:{beide:1.25}},
 {id:'p1',n:'Twin Current',z:1,r:'w',k:[7.6e29,7.6e29],ort:[265,340],m:{beide:1.5}},
 {id:'p2',n:'Deep Yin',z:1,r:'p1',k:[3e30,7.6e29],ort:[95,250],m:{yin:1.5}},
 {id:'p3',n:'High Yang',z:1,r:'p1',k:[7.6e29,3e30],ort:[435,250],m:{yang:1.5}},
 {id:'p4',n:'Rank Echo',z:1,r:'p1',dao:16,k:[5.3e31,5.3e31],ort:[265,250],m:{rang:.03}},
 {id:'p5',n:'Pure Source',z:1,r:'p2',dao:17,k:[4.1e33,1.2e33],ort:[95,160],m:{pure:.5,yin:1.25}},
 {id:'p6',n:'Strong Resonance',z:1,r:'p3',dao:17,k:[1.2e33,4.1e33],ort:[435,160],m:{reso:.02,yang:1.25}},
 {id:'p7',n:'Boundless Essence',z:1,r:'p4',dao:19,k:[2.6e36,2.6e36],ort:[265,160],m:{lv:2}},
 {id:'r1',n:'Quick Hands',z:2,r:'w',k:[1.1e30,3.8e29],ort:[795,340],m:{ys:1.5,preis:.5}},
 {id:'r2',n:'Global Luck',z:2,r:'r1',k:[3.8e30,2.3e30],ort:[625,250],m:{gluck:1.25}},
 {id:'r3',n:'Global Speed',z:2,r:'r1',k:[2.3e30,3.8e30],ort:[965,250],m:{gspeed:1.25}},
 {id:'r4',n:'Full Baskets',z:2,r:'r1',dao:16,k:[5.3e31,5.3e31],ort:[795,250],m:{yb:1.5}},
 {id:'r5',n:'Golden Dust',z:2,r:'r2',dao:17,k:[4.1e33,4.1e33],ort:[625,160],m:{dust:3,cond:1.25}},
 {id:'r6',n:'Rune Memory',z:2,r:'r3',dao:18,k:[6e34,6e34],ort:[965,160],m:{runp:.15}},
 {id:'r7',n:'Global Bulk',z:2,r:'r4',dao:19,k:[2.6e36,2.6e36],ort:[795,160],m:{gbulk:1.25}},
 {id:'h1',n:'Rising Prestige',z:3,r:'w',k:[7.6e29,7.6e29],ort:[265,520],m:{frost:3}},
 {id:'h2',n:'First Steps',z:3,r:'h1',k:[3e30,1.6e30],ort:[95,610],m:{cash:10,mult:5}},
 {id:'h3',n:'Rich Mine',z:3,r:'h1',k:[1.6e30,3e30],ort:[435,610],m:{credit:5,dmg:3}},
 {id:'h4',n:'Ten Thousand Things',z:3,r:'h1',dao:16,k:[5.3e31,5.3e31],ort:[265,610],m:{jeRune:['frost',1.02]}},
 {id:'h5',n:'Higher Rebirth',z:3,r:'h2',dao:17,k:[4.1e33,2e33],ort:[95,700],m:{rebirth:10,super:5}},
 {id:'h6',n:'Transcendent Way',z:3,r:'h3',dao:18,k:[3e34,6e34],ort:[435,700],m:{trans:5,sing:2}},
 {id:'h7',n:'Evolving Dao',z:3,r:'h4',dao:19,k:[2.6e36,2.6e36],ort:[265,700],m:{jeDao:['evo',1.1]}},
 {id:'a1',n:'Auto Essence V',z:4,r:'w',k:[6.1e29,6.1e29],ort:[795,520],m:{},auto:'e5',d:'Auto Buy kauft Essence V'},
 {id:'a2',n:'Auto Essence VI',z:4,r:'a1',k:[2.3e30,2.3e30],ort:[625,610],m:{},auto:'e6',d:'Auto Buy kauft Essence VI'},
 {id:'a3',n:'Alternating Packs',z:4,r:'a1',k:[2.3e30,2.3e30],ort:[965,610],m:{},auto:'pack',d:'Wechselt alle 5 min zwischen Yin und Yang Rune'},
 {id:'a4',n:'Lasting Essence',z:4,r:'a1',dao:16,k:[5.3e31,5.3e31],ort:[795,610],m:{behalt:.25},d:'25 % der Essence-Level bleiben beim Dao-Aufstieg'},
 {id:'a5',n:'Auto Empowerment',z:4,r:'a2',dao:17,k:[4.1e33,4.1e33],ort:[625,700],m:{},auto:'emp',d:'Auto Buy kauft auch spätere Empowerments'},
 {id:'a6',n:'Smart Order',z:4,r:'a3',dao:18,k:[6e34,6e34],ort:[965,700],m:{},auto:'klug',d:'Auto Buy nimmt zuerst, was am schnellsten zurückkommt'},
 {id:'a7',n:'Enduring Essence',z:4,r:'a4',dao:19,k:[2.6e36,2.6e36],ort:[795,700],m:{behalt:.25},d:'Weitere 25 % der Essence-Level bleiben'}
];
const DAOTI=Object.fromEntries(DAO_TREE.map(n=>[n.id,n]));
const DTHAUPT=k=>!!KEYTXT[k]; // wirkt außerhalb von Yin & Yang
const dtFrei=s=>s.asc>=YIN.ab&&s.yy.rang>=DAO_TREE_AB;
const dtOffen=(y,n)=>y.rang>=(n.dao||DAO_TREE_AB)&&(!n.r||!!y.tree[n.r]);
const dtKann=(y,n)=>!y.tree[n.id]&&dtOffen(y,n)&&y.geld[0]>=n.k[0]&&y.geld[1]>=n.k[1];
function dtKauf(s,id){const y=s.yy,n=DAOTI[id];if(!n||!dtFrei(s)||!dtKann(y,n))return false;y.geld=y.geld.map((v,j)=>Math.max(0,v-n.k[j]));y.tree[id]=1;dtM.k=null;E=compute(s);return true;}
/* Summe aller gekauften Knoten, gemerkt bis sich etwas ändert */
let dtM={k:null};
function dtBoni(y){
 const k=y.tree,n=Object.keys(k).length;if(dtM.k===k&&dtM.n===n)return dtM.v;
 const v={yin:1,yang:1,beide:1,pure:0,reso:0,aff:0,lv:0,rang:0,yl:1,ys:1,yb:1,preis:1,runp:0,behalt:0,auto:{},haupt:[],je:[]};
 for(const id in k){const n=DAOTI[id];if(!n)continue;if(n.auto)v.auto[n.auto]=1;
  for(const b in n.m){const x=n.m[b];if(b==='jeDao'||b==='jeRune')v.je.push([b,...x,n.n]);else if(DTHAUPT(b))v.haupt.push([b,x,n.n]);
   else if(['pure','reso','aff','lv','rang','runp','behalt'].includes(b))v[b]+=x;else v[b]*=x;}}
 dtM={k,n,v};return v;}
const runenEntdeckt=s=>Object.keys(s.disc).length;
function dtHaupt(s,fn){const v=dtBoni(s.yy);for(const[k,f,n]of v.haupt)fn(k,f,n);for(const[art,k,f,n]of v.je)fn(k,f**(art==='jeDao'?s.yy.rang:runenEntdeckt(s)),n);}

/* ---- Harmony River ----
   Behälter ("Harmony Basins") am Fluss. ab: so viele volle Behälter braucht es, k [Yin, Yang], m Boni (dg = im Dungeon).
   s.yy.fluss: b = eingezahlt je Behälter [Yin, Yang], wahl = gewählter Behälter, auto = Anteil der Produktion für Auto Fill (0 = aus). */
const HARMONY={ab:20,name:'Harmony Basin',teile:[.1,.25,.5,1],auto:[0,.1,.25,.5,1],tief:3e3,becken:[
 {n:'Moonlit Spring',ab:0,k:[1.3e38,1.3e38],m:{yin:1.5}},
 {n:'Sunlit Spring',ab:0,k:[1.8e38,1.8e38],m:{yang:1.5}},
 {n:'Lucky Pool',ab:0,k:[4.8e38,1.6e38],m:{gluck:1.25}},
 {n:'Swift Pool',ab:0,k:[3e38,9e38],m:{gspeed:1.25}},
 {n:'Dust Basin',ab:3,k:[1.8e39,6e38],m:{dust:2,cond:1.5}},
 {n:'Miners Basin',ab:3,k:[1.6e39,4.8e39],m:{dmg:3,credit:3}},
 {n:'Merchant Basin',ab:3,k:[9e39,9e39],m:{dg:{coin:1.5}}},
 {n:'Warrior Basin',ab:3,k:[1.4e39,1.26e40],m:{dg:{dmg:1.5,hp:1.25}}},
 {n:'Singular Well',ab:6,k:[2.2e40,3.6e39],m:{sing:2,frost:3}},
 {n:'Transcendent Well',ab:6,k:[4e39,3e40],m:{trans:3}},
 {n:'Overflowing Lake',ab:6,k:[2.5e40,2.5e40],m:{gbulk:1.25}},
 {n:'Twin Lake',ab:9,k:[3.2e40,3.2e40],m:{beide:2}},
 {n:'Mirror Lake',ab:9,k:[6.3e40,7e39],m:{geff:1.1}},
 {n:'Sea of Harmony',ab:12,k:[1.2e41,1.2e41],m:{all:3,gluck:1.25,gspeed:1.25}}]};
/* Zweite Ausbaustufe ab Ascension 9 (fluss.t = 1), sobald alle Becken voll sind: Jedes Becken lässt sich noch einmal füllen, für tief-mal so viel, und gibt seinen Bonus ein zweites Mal.
   Bis dahin gilt überall die erste Stufe. beckenKosten, beckenStand, beckenVoll und beckenOffen meinen immer die gerade laufende. */
const flussNeu=()=>({b:HARMONY.becken.map(()=>[0,0]),d:HARMONY.becken.map(()=>[0,0]),t:0,wahl:0,auto:0});
const flussFrei=s=>s.asc>=YIN.ab&&s.yy.rang>=HARMONY.ab;
const vollRoh=(y,i,t)=>{const b=(t?y.fluss.d:y.fluss.b)[i],k=HARMONY.becken[i].k,f=t?HARMONY.tief:1;return b[0]>=k[0]*f&&b[1]>=k[1]*f;};
const flussTief=y=>!!y.fluss.t&&flussBoni(y).n>=HARMONY.becken.length;
const beckenKosten=(y,i)=>flussTief(y)?HARMONY.becken[i].k.map(v=>v*HARMONY.tief):HARMONY.becken[i].k,beckenStand=(y,i)=>(flussTief(y)?y.fluss.d:y.fluss.b)[i];
const beckenVoll=(y,i)=>vollRoh(y,i,flussTief(y));
let flM={k:null};
/* Volle Behälter und ihre Boni, gemerkt je Zahl und Lage der vollen */
function flussBoni(y){
 if(flM.k===y.fluss&&!flM.neu)return flM.v;
 const v={n:0,nt:0,voll:[],tief:[],yin:1,yang:1,beide:1,geff:1,haupt:[],dg:[]};
 for(const t of[0,1])HARMONY.becken.forEach((b,i)=>{if(!((t?v.tief:v.voll)[i]=vollRoh(y,i,t)))return;if(t)v.nt++;else v.n++;for(const k in b.m)if(k==='dg')for(const d in b.m.dg)v.dg.push([d,b.m.dg[d],b.n]);else if(k==='geff')v.geff*=b.m[k];else if(DTHAUPT(k))v.haupt.push([k,b.m[k],b.n]);else v[k]*=b.m[k];});
 flM={k:y.fluss,neu:false,v};return v;}
const beckenOffen=(y,i)=>y.rang>=HARMONY.ab&&!!HARMONY.becken[i]&&(flussTief(y)?flussBoni(y).nt:flussBoni(y).n)>=HARMONY.becken[i].ab;
/* Legt höchstens das Fehlende ein und gibt zurück, was geflossen ist. Ein Rest unter einem Billionstel gilt als voll, damit Rundung nie aufhält. */
function beckenEin(s,i,menge){const y=s.yy,out=[0,0];if(!flussFrei(s)||!beckenOffen(y,i)||beckenVoll(y,i))return out;
 const b=beckenStand(y,i),k=beckenKosten(y,i);
 for(const j of[0,1]){const m=Math.max(0,Math.min(k[j]-b[j],menge[j],y.geld[j]));if(!(m>0))continue;y.geld[j]=Math.max(0,y.geld[j]-m);b[j]+=m;if(k[j]-b[j]<=k[j]*1e-12)b[j]=k[j];out[j]=m;}
 if(beckenVoll(y,i)){flM.neu=true;dgNeu();E=compute(s);}
 return out;}
const beckenZahle=(s,i,teil)=>beckenEin(s,i,s.yy.geld.map(v=>v*teil));
/* Auto Fill nimmt nur von dem, was in diesem Schritt neu dazukam, und lässt die Rollkosten des laufenden Packs stehen. Danach kauft Auto Buy, Handkäufe gehen immer vor. */
function flussTick(s,dt){const y=s.yy,f=y.fluss;if(!f.auto||y.rang<HARMONY.ab)return;
 if(beckenVoll(y,f.wahl)||!beckenOffen(y,f.wahl)){const i=HARMONY.becken.findIndex((_,i)=>beckenOffen(y,i)&&!beckenVoll(y,i));if(i<0)return;f.wahl=i;}
 beckenEin(s,f.wahl,[0,1].map(j=>dt*flussRate(y,j)));}
/* Was Auto Fill je Sekunde nimmt. Die Rollkosten bleiben übrig, mindestens aber ein Milliardstel der Produktion: Bei 1e35 je Sekunde gehen 1e17 Kosten sonst
   in der Rundung unter, das Guthaben bleibt auf 0 und die Runen rollen bei 100 % Auto Fill nie. */
function flussRate(y,j){const d=yyDaten(y),v=yyRate(y,j)*yyAnteil(y,j);return y.fluss.auto*Math.max(0,v-(y.roll===j?Math.max(d.preis*d.speed*d.bulk,v*1e-9):0));}
function spaetLesen(y,o){
 y.tree={};if(y.rang>=DAO_TREE_AB&&o.tree&&typeof o.tree==='object')for(let mehr=true;mehr;){mehr=false;for(const n of DAO_TREE)if(o.tree[n.id]&&!y.tree[n.id]&&dtOffen(y,n)){y.tree[n.id]=1;mehr=true;}}
 y.fluss=flussNeu();const f=o.fluss;if(y.rang>=HARMONY.ab&&f&&typeof f==='object'){
  y.fluss.b=HARMONY.becken.map((k,i)=>[0,1].map(j=>{const v=f.b?.[i]?.[j];return Number.isFinite(v)&&v>0?Math.min(v,k.k[j]):0;}));
  y.fluss.t=f.t?1:0;if(f.t)y.fluss.d=HARMONY.becken.map((k,i)=>[0,1].map(j=>{const v=f.d?.[i]?.[j];return Number.isFinite(v)&&v>0?Math.min(v,k.k[j]*HARMONY.tief):0;}));
  if(HARMONY.becken[f.wahl])y.fluss.wahl=f.wahl;if(HARMONY.auto.includes(f.auto))y.fluss.auto=f.auto;}
 y.wechsel=o.wechsel?1:0;y.wZeit=Number.isFinite(o.wZeit)?Math.min(300,Math.max(0,o.wZeit)):0;}
