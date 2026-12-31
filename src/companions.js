/* ==========================================================================
   COMPANIONS UND EGGS (ab Ascension 8) ohne Oberfläche. Balancing steht nur in EGG, COMP und CLV.
   Alles liegt in s.dg.comp und bleibt bei jedem Rebirth. Von jedem Begleiter gehört dir einer, weitere sind Duplikate für Companion XP.
   Der erste bleibt immer: Er steht nicht in n und kann deshalb nie verwertet werden.
   ========================================================================== */
/* p: Chance je Loot-Versuch auf Stage 1 (dieselben Versuche wie beim Ancient Equipment, also echte Siege samt Multi-Kill, nie übersprungene Stages).
   Mit der Stage steigt die Chance um (1 + Stage / 1000)^hoch, Common bleibt gleich. kills: Siege samt Multi-Kill bis zum Schlüpfen, xp: je Duplikat, lv: Preis des ersten Levels */
const EGG=[
 {n:'Common',c:'#b4bccb',p:1/800,hoch:0,kills:500,xp:1,lv:2},
 {n:'Uncommon',c:'#5fd98a',p:1/4e3,hoch:1/3,kills:1500,xp:4,lv:4},
 {n:'Rare',c:'#58b4ff',p:1/2e4,hoch:2/3,kills:5e3,xp:15,lv:8},
 {n:'Epic',c:'#b67bff',p:1/1e5,hoch:1,kills:15e3,xp:60,lv:15},
 {n:'Legendary',c:'#ffb63d',p:1/5e5,hoch:4/3,kills:4e4,xp:250,lv:30},
 {n:'Mythic',c:'#ff5d78',p:1/2.5e6,hoch:5/3,kills:1e5,xp:1000,lv:50},
 {n:'Divine',c:'#7ffbe6',p:1/1.5e7,hoch:2,kills:25e4,xp:4000,lv:80}];
/* Level: jeder Bonus wächst je Level um plus seines Grundwerts, ganze Sonderwerte (Multi-Kill ...) um 1 je 10 Level. Preis je Level: lv × g^Level */
const CLV={max:30,ende:40,plus:.1,g:1.2,ganz:10};
/* r: Rarity. m, d, x: Zuschlag je Wert auf Level 0 (.25 = +25 %), XPLUS-Werte als ganze Zahl. u: Unique, nur einmal zu finden und nie in XP umzuwandeln */
const COMP=[
 {id:'slime',n:'Moss Slime',r:0,d:{dmg:.25}},{id:'bat',n:'Cave Bat',r:0,d:{coin:.25}},{id:'beetle',n:'Tin Beetle',r:0,d:{def:.25}},{id:'mole',n:'Pebble Mole',r:0,m:{credit:.25}},
 {id:'wolf',n:'Grey Wolf',r:1,d:{dmg:.5}},{id:'moth',n:'Glow Moth',r:1,m:{dust:.5}},{id:'hare',n:'Field Hare',r:1,d:{chest:.15}},{id:'crab',n:'Iron Crab',r:1,d:{hp:.5}},
 {id:'golem',n:'Tiny Golem',r:2,d:{hp:.8,def:.8}},{id:'fox',n:'Crystal Fox',r:2,m:{luck:.4}},{id:'drake',n:'Burrow Drake',r:2,m:{dmg:1,credit:.3}},{id:'magpie',n:'Silver Magpie',r:2,d:{gear:.2,coin:.8}},
 {id:'raven',n:'Shadow Raven',r:3,d:{cd:.3},x:{egg:.2}},{id:'stag',n:'Thorn Stag',r:3,m:{frost:.3,cash:4}},{id:'owl',n:'Rune Owl',r:3,m:{speed:.25,bulk:.25}},{id:'salamander',n:'Forge Salamander',r:3,x:{scrap:.3,tok:.3}},
 {id:'dragon',n:'Ember Dragon',r:4,d:{dmg:1.5},x:{hits:1}},{id:'koi',n:'Twin Koi',r:4,x:{yin:1,yang:1,cxp:.25}},{id:'mammoth',n:'War Mammoth',r:4,d:{hp:3},x:{skip:2}},{id:'griffin',n:'Gilded Griffin',r:4,m:{frost:.4},d:{coin:3}},
 {id:'phoenix',n:'Storm Phoenix',r:5,d:{dmg:2},x:{kills:2}},{id:'kraken',n:'Abyss Kraken',r:5,m:{credit:.5},x:{vari:.3,geode:.3}},{id:'lion',n:'Sun Lion',r:5,m:{frost:.6,luck:.4}},{id:'tortoise',n:'World Tortoise',r:5,x:{hatch:.5,skip:3}},
 {id:'serpent',n:'Void Serpent',r:6,d:{dmg:3},x:{kills:2,hits:1}},{id:'whale',n:'Star Whale',r:6,m:{frost:.8,luck:.5,speed:.25}},{id:'leviathan',n:'Deep Leviathan',r:6,m:{credit:.8,dust:1},x:{vari:.5}},{id:'guardian',n:'Ancient Guardian',r:6,u:1,d:{dmg:2,hp:2},x:{anc:.2,hits:1,egg:.25}}];
/* Höchstes Level: 30, ab Ascension 9 40 (RX.clv) */
const compMax=()=>CLV.max+RX.clv;
const COMPI=Object.fromEntries(COMP.map(c=>[c.id,c])),COMPR=EGG.map((_,r)=>COMP.filter(c=>c.r===r));
/* egg: Vorrat je Rarity. slot: [{r, k: Siege}|0]. auto: Auto Hatch, an: erlaubte Rarities, folge: 1 = seltenste zuerst. av: Duplikate der ersten av Rarities sofort in XP, 0 = aus.
   hat: {id: {n Duplikate, lv, f Schutz}}, eq: ausgerüstet, eN und hN: gefunden und geschlüpft je Rarity, erst: Spielzeit je Rarity beim ersten Begleiter */
const compNeu=()=>({egg:EGG.map(()=>0),slot:[0,0,0],auto:0,an:EGG.map(()=>1),folge:1,av:0,xp:0,xpG:0,hat:{},eq:[],eN:EGG.map(()=>0),hN:EGG.map(()=>0),erst:EGG.map(()=>0),k:0});
function compLesen(o){const n=compNeu(),z=v=>typeof v==='number'&&v>=0?Math.min(Math.floor(v),1e15):0;resVer++;if(!o||typeof o!=='object')return n;
 for(const k of['egg','eN','hN','erst'])n[k]=n[k].map((_,i)=>z(o[k]?.[i]));n.an=n.an.map((_,i)=>o.an&&!o.an[i]?0:1);
 n.slot=n.slot.map((_,i)=>{const x=o.slot?.[i];return x&&Number.isInteger(x.r)&&EGG[x.r]?{r:x.r,k:Math.min(z(x.k),EGG[x.r].kills)}:0;});n.auto=o.auto?1:0;n.folge=o.folge===0?0:1;n.av=Math.min(EGG.length,z(o.av));n.xp=z(o.xp);n.xpG=Math.max(n.xp,z(o.xpG));n.k=z(o.k);
 for(const c of COMP){const x=o.hat&&Object.hasOwn(o.hat,c.id)&&o.hat[c.id];if(x&&typeof x==='object')n.hat[c.id]={n:c.u?0:z(x.n),lv:Math.min(CLV.ende,z(x.lv)),f:x.f?1:0};}
 // Alte SV8-Ladevorgänge konnten belegte Slots leeren. Fehlende Funde einmalig zurückgeben.
 for(let r=0;r<EGG.length;r++){
  const belegt=n.slot.filter(x=>x&&x.r===r).length;
  n.egg[r]=Math.max(n.egg[r],n.eN[r]-n.hN[r]-belegt);
 }
 n.eq=[...new Set(Array.isArray(o.eq)?o.eq:[])].filter(id=>Object.hasOwn(n.hat,id)).slice(0,4);return n;}
const hatchSlots=s=>1+(mi(s,'hs2')?1:0)+(mi(s,'hs3')?1:0),compSlots=s=>1+(mi(s,'cs2')?1:0)+(s.asc>=9?1:0)+(ewM(s,'cs3')?1:0);
const compHat=(g,id)=>g.comp.hat[id]||null,compZahl=g=>Object.keys(g.comp.hat).length,compLevelSumme=g=>{let a=0;for(const id in g.comp.hat)a+=g.comp.hat[id].lv;return a;};
/* Boni eines Begleiters auf einem Level, als Faktoren (m, d, x) */
function compWerte(c,lv){const f=1+CLV.plus*lv,r={};for(const t of['m','d','x'])if(c[t]){r[t]={};for(const k in c[t])r[t][k]=t==='x'&&XPLUS.includes(k)?c[t][k]+Math.floor(lv/CLV.ganz):1+c[t][k]*f;}return r;}
function compBoni(s,fn){const g=s.dg;for(const id of g.comp.eq.slice(0,compSlots(s)))if(g.comp.hat[id])fn(compWerte(COMPI[id],g.comp.hat[id].lv));}

/* ---- Eggs ---- */
const eggChance=(s,r,st=s.dg.stufe)=>Math.min(1,EGG[r].p*Math.pow(1+st/1000,EGG[r].hoch)*RX.egg);
const eggKills=r=>Math.max(1,Math.ceil(EGG[r].kills/RX.hatch));
/* Nach jedem echten Sieg: v Loot-Versuche auf Eggs, k Siege samt Multi-Kill für alle belegten Slots */
let eggM={};
function eggSieg(s,v,k,out){if(!resDa(s))return;const g=s.dg,C=g.comp;
 if(eggM.st!==g.stufe||eggM.x!==RX.egg){const p=EGG.map((_,r)=>eggChance(s,r));eggM={st:g.stufe,x:RX.egg,p,sum:p.reduce((a,b)=>a+b,0)};}
 let n=sample(v,Math.min(1,eggM.sum));while(n-->0){const r=ziehe(eggM.p.map(x=>x/eggM.sum));C.egg[r]++;C.eN[r]++;if(out)out.push({k:'egg',r});}
 C.k+=k;const S=hatchSlots(s);for(let i=0;i<S;i++){const x=C.slot[i];if(!x)continue;x.k+=k;if(x.k>=eggKills(x.r)){C.slot[i]=0;schluepfe(s,x.r,out);}}
 if(C.auto&&mi(s,'chA')&&autosFrei(s))for(let i=0;i<S;i++)if(!C.slot[i]){const r=eggWahl(s);if(r<0)break;eggLegen(s,i,r);}}
const eggWahl=s=>{const C=s.dg.comp,frei=C.egg.map((n,r)=>n>0&&(!mi(s,'chW')||C.an[r])?r:-1).filter(r=>r>=0);return frei.length?mi(s,'chW')&&!C.folge?frei[0]:frei[frei.length-1]:-1;};
function eggLegen(s,i,r){const C=s.dg.comp;if(!resDa(s)||i<0||i>=hatchSlots(s)||C.slot[i]||!(C.egg[r]>0))return false;C.egg[r]--;C.slot[i]={r,k:0};return true;}
/* Nimmt ein Egg wieder heraus. Der Fortschritt geht dabei verloren, das Egg nicht. */
function eggRaus(s,i){const C=s.dg.comp,x=C.slot[i];if(!x)return false;C.slot[i]=0;C.egg[x.r]++;return true;}
function schluepfe(s,r,out){const C=s.dg.comp,l=COMPR[r].filter(c=>!(c.u&&C.hat[c.id])),c=l[Math.floor(Math.random()*l.length)];C.hN[r]++;if(!C.erst[r])C.erst[r]=Math.max(1,Math.round(s.t));
 return gibComp(s,c.id,out);}
function gibComp(s,id,out){const C=s.dg.comp,c=COMPI[id],x=C.hat[id],neu=!x;if(neu)C.hat[id]={n:0,lv:0,f:0};else if(!c.u){x.n++;if(C.av>c.r&&mi(s,'cav')&&!x.f)compXP(s,id,x.n);}
 if(neu&&!C.eq.length){C.eq.push(id);resGeaendert(s);}if(out)out.push({k:'comp',id,neu});return c;}

/* ---- Companion XP ---- Nur Duplikate, nie der erste und nie ein Unique. f schützt auch die Duplikate, von Hand wie automatisch. */
const compXPWert=id=>EGG[COMPI[id].r].xp*RX.cxp;
function compXP(s,id,n=Infinity){const C=s.dg.comp,x=C.hat[id];if(!x||COMPI[id].u||x.f)return 0;n=Math.min(x.n,Math.floor(n));if(!(n>0))return 0;x.n-=n;const g=Math.round(compXPWert(id)*n);C.xp+=g;C.xpG+=g;return g;}
/* Alle ungeschützten Duplikate bis zu dieser Rarity */
function compAlleXP(s,r=EGG.length-1){let g=0;for(const c of COMP)if(c.r<=r)g+=compXP(s,c.id);return g;}
const compPreis=(id,lv)=>Math.ceil(EGG[COMPI[id].r].lv*Math.pow(CLV.g,lv));
function compLevel(s,id,n=1){const C=s.dg.comp,x=C.hat[id];let k=0;if(!x)return 0;while(k<n&&x.lv<compMax()&&C.xp>=compPreis(id,x.lv)){C.xp-=compPreis(id,x.lv);x.lv++;k++;}if(k)resGeaendert(s);return k;}
function compSetzen(s,id){const C=s.dg.comp;if(!C.hat[id])return false;const i=C.eq.indexOf(id);if(i>=0)C.eq.splice(i,1);else{C.eq.push(id);while(C.eq.length>compSlots(s))C.eq.shift();}resGeaendert(s);return true;}
function compSchutz(s,id){const x=s.dg.comp.hat[id];if(x)x.f=x.f?0:1;}
