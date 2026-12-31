/* ==========================================================================
   RESONANCE ohne Oberfläche (ab Ascension 8): Mine Reforge, Erzvarianten, besondere Geoden, Unique Runes, Dao Challenges und die Summe aller neuen Boni.
   Begleiter stehen in companions.js, Reinforcement in ausbau.js bei den Enchantments. Balancing steht nur in den Tabellen REF, VARI, GEO, UNI und DAOCH.
   Spielstand: s.res, siehe resNeu(). IDs und Reihenfolgen gehören zum Spielstand, nie umbenennen oder umsortieren.
   ========================================================================== */
const RES={ab:8},resDa=s=>s.asc>=RES.ab;

/* ---- Alle Boni an einer Stelle ----
   Jede Quelle liefert bis zu drei Teile: m = Werte im Hauptspiel (jederBonus), d = Werte im Dungeon (dgQuellen), x = Sonderwerte.
   Sonderwerte aus XPLUS werden addiert, alle anderen multipliziert. RX hält die Sonderwerte des zuletzt gerechneten Stands, für Funktionen, die nur s.dg oder s.yy kennen. */
const XPLUS=['hits','kills','skip','index','tief','alv','clv','stage'],XMAL=['egg','hatch','cxp','anc','scrap','tok','vari','geode','yin','yang','yl','ys','cond','oc'];
const rxLeer=()=>{const x={};for(const k of XPLUS)x[k]=0;for(const k of XMAL)x[k]=1;return x;};
let RX=rxLeer(),resVer=0,rbo={};
/* Quellen der Reihe nach: fn(Herkunft, {m, d, x}) */
function resQuellen(s,fn){
 if(!resDa(s))return;const r=s.res;
 for(let i=0;i<r.ref;i++)fn('Mine Reforge',REF[i]);
 variBoni(s,b=>fn('Ore Index',b));
 for(const id of r.uni.eq.slice(0,uniSlots(s)))if(r.uni.hat[id])fn('Unique Runes',UNII[id]);
 compBoni(s,b=>fn('Companions',b));
 for(let i=0;i<r.dao.n;i++)fn('Dao Challenges',DAOCH[i]);
 {const b=rbBoni(s.dg.rb);if(b.scrap!==1||b.egg!==1)fn('Rebirth',{x:{scrap:b.scrap,egg:b.egg}});}
 for(const b of mileBoni(s).x)fn('Milestones',b);
 for(const n of TREE)if((n.x||n.dg)&&s.tree[n.id])fn('Prestige Tree',{d:n.dg,x:n.x});
 for(const[z,,,b]of EWM)if(b&&s.ewig>=z)fn(ETERNITY.n,b);
 for(const z of SIEGEL)if(s.zen.sig[z.id])fn('Zenith Seals',z);
 for(let i=0;i<s.asc;i++)if(ASC[i].x)fn('Ascension '+(i+1),{x:ASC[i].x});
}
/* Gemerkt, bis sich etwas davon ändert */
function resBoni(s){const mb=mileBoni(s);if(rbo.res===s.res&&rbo.dg===s.dg&&rbo.ver===resVer&&rbo.asc===s.asc&&rbo.rb===s.dg.rb&&rbo.mb===mb&&rbo.ew===ewmZahl(s))return rbo;
 const m=[],d=[],x=rxLeer();
 resQuellen(s,(n,b)=>{for(const k in b.m||{})m.push([k,b.m[k],n]);for(const k in b.d||{})d.push([k,b.d[k],n]);for(const k in b.x||{})if(XPLUS.includes(k))x[k]+=b.x[k];else x[k]*=b.x[k];});
 rbo={s,res:s.res,dg:s.dg,ver:resVer,asc:s.asc,rb:s.dg.rb,mb,ew:ewmZahl(s),m,d,x};RX=x;dgNeu();return rbo;}
/* Nach jeder Änderung an Reforge, Begleitern, Unique Runes oder Dao Challenges */
function resGeaendert(s){resVer++;E=compute(s);}

/* ---- Mine Reforge ----
   c: Preis in Mining Credits. Nichts in der Mine wird dabei zurückgesetzt. t: Text zur Freischaltung */
const REF=[
 {c:5e46,t:['Refined und Radiant Ores']},
 {c:3e50,t:['Mining Credits ×3','Ore Index +25 %'],m:{credit:3},x:{index:.25}},
 {c:2e53,t:['Rare und Mythic Geodes']},
 {c:3e55,t:['Erzvarianten doppelt so oft'],x:{vari:2}},
 {c:1e56,t:['Corrupted Ores','Overkill gibt am Grund der Mine Mining Credits'],x:{tief:1}},
 {c:1.5e57,t:['Vier neue Mine Upgrades']},
 {c:1e58,t:['Ancient Geodes','Besondere Geoden doppelt so oft','Prestige Points ×3'],m:{frost:3},x:{geode:2}},
 {c:5e58,t:['Ancient Ores']},
 {c:3e59,t:['Prestige Points ×5, Rune Luck ×2, Rune Bulk ×1,5'],m:{frost:5,luck:2,bulk:1.5}},
 {c:1.5e62,t:['Erzvarianten doppelt so oft','Mining Credits ×5','Rune Effect ×1,1'],m:{credit:5,runeeff:1.1},x:{vari:2}},
 {c:1.5e66,asc:9,t:['Prestige Points ×3','Rune Speed ×1,5'],m:{frost:3,speed:1.5}},
 {c:1e68,asc:9,t:['Mining Credits ×10','Rune Bulk ×1,5'],m:{credit:10,bulk:1.5}}];
/* So viele Stufen sind bei dieser Ascension zu haben */
const refMax=s=>REF.filter(r=>(r.asc||0)<=s.asc).length;
const refGeht=s=>resDa(s)&&s.res.ref<refMax(s)&&s.credits>=REF[s.res.ref].c;
function reforge(s){if(!refGeht(s))return false;s.credits-=REF[s.res.ref].c;s.res.ref++;s.res.refT[s.res.ref-1]=s.t;resGeaendert(s);return true;}

/* ---- Erzvarianten ----
   Ein abgebautes Erz ist mit der Chance p zusätzlich eine Variante. mal: so viel mehr Mining Credits bringt es, und so oft zählt es für den Ore Index.
   Beides ist so gewählt, dass jede Variante im Schnitt gleich viel dazugibt: Seltene sind ein Fund, keine Pflicht.
   je: Bonus je Erz, von dem diese Variante gefunden ist (addiert). Gespeichert wird nur die Menge je Erz, gerechnet immer für ganze Mengen. */
const VARI=[
 {id:'refined',n:'Refined',c:'#9fe3ff',ref:1,p:1/1e3,mal:100,key:'credit',je:.03},
 {id:'radiant',n:'Radiant',c:'#ffe27a',ref:1,p:1/2e5,mal:2e4,key:'dust',je:.04},
 {id:'corrupted',n:'Corrupted',c:'#ff6b9d',ref:5,p:1/1.5e7,mal:1.5e6,key:'frost',je:.05},
 {id:'ancient',n:'Ancient',c:'#3fcfbe',ref:8,p:1/5e8,mal:5e7,key:'luck',je:.05}];
const variChance=(s,i)=>s.res.ref>=VARI[i].ref?VARI[i].p*RX.vari*(1+minePlus(s,'r_var')):0;
const variArten=(s,i)=>s.res.erz[i].reduce((a,n)=>a+(n>0?1:0),0),variMenge=(s,i)=>s.res.erz[i].reduce((a,n)=>a+n,0),variSumme=s=>VARI.reduce((a,_,i)=>a+variMenge(s,i),0);
function variBoni(s,fn){VARI.forEach((v,i)=>{const n=variArten(s,i);if(n)fn({m:{[v.key]:1+v.je*n}});});}
/* z abgebaute Erze der Art k. Höchstens vier Ziehungen, egal wie groß z ist. */
function varianten(s,k,z,out){if(!s.res.ref)return;
 for(let i=0;i<VARI.length;i++){const p=variChance(s,i);if(!p)break;const c=sample(z,p);if(!c)continue;const l=s.res.erz[i],neu=!l[k];l[k]=plus(l[k],c);
  gibCredits(s,ORES[k].wert*VARI[i].mal*c);s.index[k]=plus(s.index[k]||0,VARI[i].mal*c);if(neu)resVer++;
  if(i>1||neu){s.res.fund=[i,k,Math.round(s.t)];if(out)out.push({k:'vari',i,o:k,neu});}}}
/* Reforge 5: Am Grund der Mine führt Overkill nicht mehr tiefer und zählt dort für die Mining Credits */
const tiefMal=s=>RX.tief&&s.mine.d>=tiefeMax(s)?1+.1*(overkill(tileHP(s.mine.at))-1):1;

/* ---- Besondere Geoden ----
   p: Chance je abgebauter Geode, zusätzlich zum normalen Inhalt. Darin stecken Kopien von n verschiedenen Runen, so viele, wie min Minuten bezahltes Rollen
   im Schnitt bringen, mindestens eine. Also mit der normalen Rune Luck und ohne den Geoden-Zuschlag. art: selten = die beiden seltensten alten Runen je Pack, neu = die neuen seltenen Runen. */
const GEO=[
 {id:'rare',n:'Rare Geode',c:'#58b4ff',ref:3,p:1/1e6,min:15,zahl:1,art:'selten'},
 {id:'mythic',n:'Mythic Geode',c:'#ff5d78',ref:3,p:1/2e7,min:45,zahl:2,art:'neu'},
 {id:'ancient',n:'Ancient Geode',c:'#3fcfbe',ref:7,p:1/1e8,min:180,zahl:10,art:'neu'}];
const geoLos=(()=>{let v=null;return art=>{if(!v){v={selten:[],neu:[]};for(const P of POOLS){const l=P.runes.filter(d=>!d.ex.weg&&!d.all);v.neu.push(...l.filter(d=>d.ex.asc));v.selten.push(...l.filter(d=>!d.ex.asc).sort((a,b)=>b.x-a.x).slice(0,2));}}return v[art];};})();
const geoChance=(s,i)=>s.res.ref>=GEO[i].ref?GEO[i].p*RX.geode*(1+minePlus(s,'r_geo')):0;
/* Seit Reforge 3 gibt es die seltenen Runen nicht mehr nur aus bezahlten Rolls */
const geoOffen=s=>resDa(s)&&s.res.ref>=GEO[1].ref;
function geodenFund(s,z,out){if(s.res.ref<GEO[0].ref)return;
 for(let i=0;i<GEO.length;i++){const p=geoChance(s,i);if(!p)break;const c=sample(z,p);if(c)geoOeffnen(s,i,c,out);}}
function geoOeffnen(s,i,c,out){const G=GEO[i],l=geoLos(G.art),n=Math.min(G.zahl,l.length);s.res.geo[i]=plus(s.res.geo[i],c);
 const jede=n===l.length,je=new Map();if(jede)for(const d of l)je.set(d,c);else for(let j=0;j<Math.min(c,50);j++){const r=l.slice();for(let q=0;q<n;q++){const d=r.splice(Math.floor(Math.random()*r.length),1)[0];je.set(d,(je.get(d)||0)+c/Math.min(c,50));}}
 for(const[d,m]of je)gibRune(s,d.id,Math.max(1,Math.round(m*Math.max(1,E.rps*G.min*60*rollChance(d,E.luck)))),out);
 s.res.gfund=[i,Math.round(s.t)];if(out)out.push({k:'geo2',i,n:c});}

/* ---- Unique Runes ----
   Feste Chance 1/x je bezahltem Roll, zusätzlich zu allem anderen. Kein Luck, keine Kopien, kein Condense, keine Fusion, kein Overcap.
   Fünf Packs zugleich zählen wie ein Roll (kaufRunen gibt das Maximum je Schritt). Nur eingesetzte Runen wirken. */
const UNI=[
 {id:'excavation',n:'Excavation',c:'#d08a5e',x0:3e33,m:{credit:5},x:{vari:1.5}},
 {id:'eternity',n:'Eternity',c:'#fff1bd',x0:4e34,m:{evo:5,trans:5,sing:5}},
 {id:'dominion',n:'Dominion',c:'#ff5d78',x0:2e35,d:{dmg:10,hp:10}},
 {id:'fortune',n:'Fortune',c:'#6fe08a',x0:1e36,d:{gear:1.5,chest:1.5},x:{geode:1.5}},
 {id:'incubation',n:'Incubation',c:'#ffb3d1',x0:3e36,x:{hatch:2,egg:1.5}},
 {id:'prosperity',n:'Prosperity',c:'#ffc64a',x0:2e38,m:{frost:5,cash:100}},
 {id:'equilibrium',n:'Equilibrium',c:'#e9e4ff',x0:5e39,x:{yin:5,yang:5,yl:2,ys:2}},
 {id:'salvage',n:'Salvage',c:'#a9b8cc',x0:3e40,x:{scrap:2,tok:2}},
 {id:'resonance',n:'Resonance',c:'#7fe9ff',x0:1.2e41,m:{speed:2,bulk:2}},
 {id:'reliquary',n:'Reliquary',c:'#3fcfbe',x0:5e41,x:{anc:1.5,kills:2}},
 {id:'ascendant',n:'Ascendant',c:'#b98cff',x0:1.5e42,m:{frost:4,luck:4,credit:4},d:{dmg:25}}];
const UNII=Object.fromEntries(UNI.map(u=>[u.id,u])),uniZahl=s=>Object.keys(s.res.uni.hat).length;
const uniSlots=s=>1+(mi(s,'us2')?1:0)+(s.asc>=9?1:0)+(ewM(s,'us3')?1:0);
/* n: bezahlte Rolls dieses Schritts, einmal gezählt */
function uniWurf(s,n,out){if(!resDa(s)||!(n>0))return;const u=s.res.uni;u.rolls=plus(u.rolls,n);
 for(const r of UNI)if(!u.hat[r.id]&&sample(n,1/r.x0)>0){u.hat[r.id]=Math.max(1,Math.round(s.t));if(out)out.push({k:'uni',id:r.id});}}
/* Einsetzen oder herausnehmen, kostenlos. Sind alle Slots belegt, weicht die zuerst eingesetzte. */
function uniSetzen(s,id){const u=s.res.uni;if(!u.hat[id])return false;const i=u.eq.indexOf(id);if(i>=0)u.eq.splice(i,1);else{u.eq.push(id);while(u.eq.length>uniSlots(s))u.eq.shift();}resGeaendert(s);return true;}

/* ---- Dao Challenges: Rang 21 bis 25 ---- Der Ablauf steht in dao-challenges.js, hier nur Lohn und Rang */
const DAOCH=[
 {id:'balance',n:'Balance',m:{frost:1.5},x:{yin:10,yang:10}},
 {id:'flow',n:'Flow',m:{dust:2},x:{yl:2,ys:2}},
 {id:'mirror',n:'Mirror',m:{credit:1.5},x:{vari:1.5,cxp:1.5}},
 {id:'control',n:'Control',m:{luck:1.5},x:{cond:1.5,hatch:1.25}},
 {id:'perfect',n:'Perfect Equilibrium',m:{frost:2,runeeff:1.03},d:{dmg:3,hp:3},x:{oc:1.25}}];
const daoRang=s=>s.yy.rang+(s.yy.rang>=YIN.ziel.length&&s.res?s.res.dao.n:0),/* Ab Platz DAOCH.length: die Zenith Challenges ab Ascension 9, dieselben fünf in schwer. Sie geben keinen Rang, nur den Fortschritt fürs Siegel (dao.m). */
 daoFrei=(s,i)=>resDa(s)&&s.yy.rang>=YIN.ziel.length&&(i<DAOCH.length?i<=s.res.dao.n&&!!DAOCH[i]:zenDa(s)&&s.res.dao.n>=DAOCH.length&&i-DAOCH.length<=s.res.dao.m&&i<DAOCH.length*2);

/* ---- Spielstand ----
   ref, refT: Stufe und Spielzeit je Stufe. erz: Menge je Variante und Erz. geo: geöffnete besondere Geoden. fund, gfund: letzter Fund, nur Anzeige.
   uni: hat = gefunden (Spielzeit), eq = eingesetzt, rolls = bezahlte Rolls seit der Freischaltung.
   dao: n = geschafft, m = davon in schwer (Zenith), v = Versuche, b = beste Zeit, z = Zeit insgesamt je Challenge. rueck: letzte Rückkehrzeiten zur Bestmarke [Rebirth, Sekunden]. */
const DCHN=()=>[...DAOCH,...DAOCH].map(()=>0);
const resNeu=()=>({ref:0,refT:[],erz:VARI.map(()=>ORES.map(()=>0)),geo:GEO.map(()=>0),fund:null,gfund:null,uni:{hat:{},eq:[],rolls:0},dao:{n:0,m:0,v:DCHN(),b:DCHN(),z:DCHN()},rueck:[],rAb:null});
function resLesen(o,s){const n=resNeu();resVer++;if(!o||typeof o!=='object')return n;const z=v=>typeof v==='number'&&v>=0?Math.min(v,ZMAX):0,g=v=>Math.floor(z(v));
 n.ref=Math.min(REF.length,g(o.ref));n.refT=(Array.isArray(o.refT)?o.refT:[]).slice(0,n.ref).map(z);n.erz=n.erz.map((l,i)=>l.map((_,k)=>g(o.erz?.[i]?.[k])));n.geo=n.geo.map((_,i)=>g(o.geo?.[i]));
 if(Array.isArray(o.fund)&&VARI[o.fund[0]]&&ORES[o.fund[1]])n.fund=[o.fund[0],o.fund[1],z(o.fund[2])];if(Array.isArray(o.gfund)&&GEO[o.gfund[0]])n.gfund=[o.gfund[0],z(o.gfund[1])];
 if(o.uni){for(const u of UNI)if(o.uni.hat?.[u.id]>0)n.uni.hat[u.id]=z(o.uni.hat[u.id]);n.uni.eq=[...new Set(Array.isArray(o.uni.eq)?o.uni.eq:[])].filter(id=>n.uni.hat[id]).slice(0,4);n.uni.rolls=z(o.uni.rolls);}
 if(o.dao){n.dao.n=Math.min(DAOCH.length,g(o.dao.n));n.dao.m=n.dao.n<DAOCH.length?0:Math.min(DAOCH.length,g(o.dao.m));for(const k of['v','b','z'])n.dao[k]=n.dao[k].map((_,i)=>z(o.dao[k]?.[i]));}
 n.rueck=(Array.isArray(o.rueck)?o.rueck:[]).filter(x=>Array.isArray(x)&&x[0]>0&&x[1]>=0).slice(-30).map(x=>[g(x[0]),z(x[1])]);n.rAb=typeof o.rAb==='number'&&o.rAb>=0?z(o.rAb):null;return n;}
