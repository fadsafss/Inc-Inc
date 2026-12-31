/* ==========================================================================
   ETERNITY MILESTONES UND AUTOMATION AB ASCENSION 8 ohne Oberfläche.
   s.komfort: Schalter fürs Hauptspiel. s.dg.aa und s.dg.eaa: Auto Arena und Auto Enchant All (Prestige Tree w1 und w2).
   Alles läuft einmal je Sekunde Spielzeit, also in jedem Menü und offline gleich. Jede Automatik ist erst freizuschalten und einzeln abschaltbar.
   ========================================================================== */
/* Feste Stufen von s.ewig. Neue Stufe = neue Zeile, IDs nicht umbenennen. */
const EWM=[[5,'btn','Button-Automation +33 %'],[10,'fill','Auto Fill'],[20,'baum','Erweiterter Prestige Tree'],[25,'auto','Auto Eternity'],[35,'over','Rune Overcap'],[50,'fuse','Auto Fuse All'],[75,'cond','Auto Condense'],[85,'over2','Rune Overcap ×1,25'],[100,'max','Global Rune Bulk ×1,1'],
 [110,'aanc','Auto Ancient Level'],[120,'z1','Rune Speed ×1,5',{m:{speed:1.5}}],[125,'aref','Auto Reforge'],[135,'z2','Rune Dust ×5',{m:{dust:5}}],[145,'z3','Rune Overcap ×1,1',{x:{oc:1.1}}],[150,'us3','Weiterer Slot für Unique Runes'],
 [160,'z4','Rune Bulk ×1,5',{m:{bulk:1.5}}],[165,'arf','Auto Reinforcement'],[170,'z5','Singularity ×2',{m:{sing:2}}],[175,'cs3','Weiterer Slot für Companions'],[185,'z6','Prestige Points ×5',{m:{frost:5}}],[195,'z7','Rune Luck und Speed ×1,5',{m:{luck:1.5,speed:1.5}}],[200,'z8','Global Rune Luck, Speed und Bulk ×1,1',{m:{gluck:1.1,gspeed:1.1,gbulk:1.1}}]];
/* Stufen über 100 mit Boni laufen über resQuellen (resonanz.js) */
const ewmZahl=s=>{let n=0;for(const x of EWM)if(s.ewig>=x[0])n++;return n;};
const EWMI=Object.fromEntries(EWM.map(([n,id])=>[id,n])),EWMAX={gbulk:1.1};
const ewM=(s,id)=>s.asc>=ETERNITY.ab&&s.ewig>=EWMI[id];
const autoRate=s=>CFG.autoRate*(ewM(s,'btn')?4/3:1);

/* ---- Einstellungen ----
   fill, ewig, fuse, cond: 1 = an. min: Auto Eternity wartet auf so viel Bulk. cmin: Auto Condense ab so viel Prozent mehr Condensed Dust,
   csafe: höchstens so viel Prozent Verlust bei einem wichtigen Wert, 0 = egal. res: Anteil in Prozent, den Auto Dust (h2), Mine (k2) und Tree (h4) stehen lassen. */
const EWMIN=[1,2,5,10],CMIN=[5,10,25,50,100],CSAFE=[0,10,25,50],RESERVE=[0,25,50,90],RESID=['h2','k2','h4'];
const komfortNeu=()=>({fill:0,ewig:0,min:1,fuse:0,cond:0,ref:0,anc:0,rf:0,cmin:25,csafe:25,res:{h2:0,k2:0,h4:0}});
function komfortLesen(o){const n=komfortNeu();if(!o||typeof o!=='object')return n;for(const k of['fill','ewig','fuse','cond','ref','anc','rf'])n[k]=o[k]?1:0;
 if(EWMIN.includes(o.min))n.min=o.min;if(CMIN.includes(o.cmin))n.cmin=o.cmin;if(CSAFE.includes(o.csafe))n.csafe=o.csafe;for(const k of RESID)if(o.res&&RESERVE.includes(o.res[k]))n.res[k]=o.res[k];return n;}
/* Reserven: Ein automatischer Kauf darf nur den Teil ausgeben, der nicht zurückgelegt ist */
const RESGELD={h2:s=>s.dust,k2:s=>s.credits,h4:s=>s.frost},RESLV={h2:s=>s.dustUp,k2:s=>s.mine.up,h4:s=>s.tree};
function mitReserve(s,id,geht){const r=s.tree.w3&&s.asc>=ETERNITY.ab?s.komfort.res[id]:0;return r?(s,u)=>geht(s,u)&&lvCost(u,RESLV[id](s)[u.id]||0)<=RESGELD[id](s)*(1-r/100):geht;}

/* ---- Eternity ---- */
/* Ein Druck für die nächste Einheit: von oben nach unten der erste Wert, dessen Forderung noch fehlt. Gedrückt wird nur, wenn das die Forderung erreicht
   oder den Wert mindestens verdreifacht, sonst baut die Reihe darunter weiter auf. Preise und Resets sind die der Buttons. */
function ewFuellen(s){if(!ewM(s,'fill')||s.chal||ewVoll(s))return false;
 for(const w of ETERNITY.werte){if(typeof w.k!=='number'||!w.k)continue;const i=w.k,p=ewPreis(w,s.ewig);if(s.st[i]>=p)continue;
  const k=tierMax(s,i);if(k<0)continue;const g=btnGain(s,i,k);if(s.st[i]+g>=p||g>=s.st[i]*3){press(s,i,k);return true;}}
 return false;}
/* Wartet auf den eingestellten Bulk, kurz vor dem Cap auf entsprechend weniger */
function ewAuto(s){if(!ewM(s,'auto')||!s.komfort.ewig)return 0;const m=ewMenge(s);return m>0&&m>=Math.min(s.komfort.min,ewZiel(s)-s.ewig)?ewKauf(s):0;}

/* ---- Condense: Vorschau und Automatik ---- */
/* Rechnet einen Condense durch, ohne ihn auszuführen: {g, neu, kopien, stats: [[Schlüssel, Faktor nachher / vorher], ...], schlecht: kleinster Faktor}. */
const CWICHTIG=['sing','trans','frost','dmg','credit','cash','mult','rebirth','super','evo','luck','speed','bulk','dust'];
function condVorschau(s){const g=condPlus(s),runes=condRunen(s);let kopien=0;for(const id in runes)kopien=plus(kopien,s.runes[id]-runes[id]);
 const t={...s,runes,dust:0,cond:plus(s.cond,g)},vor=compute(s),nach=compute(t);E=compute(s);
 const stats=CWICHTIG.map(k=>[k,nach[k]/vor[k]]).filter(x=>Math.abs(x[1]-1)>1e-4);return{g,neu:t.cond,kopien,stats,schlecht:stats.reduce((a,x)=>Math.min(a,x[1]),1)};}
/* Nur mit echtem Gewinn: Der Zuwachs hängt an der Summe allen Dusts, nach einem Condense fehlt er also erst einmal, und die Schwelle ist erst mit viel neuem Dust wieder erreicht. */
function condAuto(s){const k=s.komfort;if(!ewM(s,'cond')||!k.cond||!condGeht(s)||condPlus(s)<Math.max(1,s.cond*k.cmin/100))return 0;
 if(k.csafe&&condVorschau(s).schlecht<1-k.csafe/100)return 0;return condense(s);}

/* Auto Fill und Auto Eternity, einmal je Sekunde direkt nach den Buttons */
function ewigTakt(s,out){if(!s.komfort.fill&&!s.komfort.ewig||!autosFrei(s)||s.chal)return;let m=ewAuto(s);if(s.komfort.fill&&ewFuellen(s))m+=ewAuto(s);if(m&&out)out.push({k:'ewAuto',n:m});}
let koZ=0,koC=0;
function komfortStep(s,dt,out){koZ+=dt;if(koZ<1)return;koC+=koZ;koZ=0;if(!autosFrei(s)||s.chal)return;const k=s.komfort;
 if(k.fuse&&ewM(s,'fuse'))for(const id in s.runes)if(fusGeht(s,id)){fusAlle(s);break;}
 if(koC>=10){koC=0;const c=condAuto(s);if(c&&out)out.push({k:'condAuto',n:c});}}

/* ---- Dungeon ----
   aa: {an, takt: Minuten, besser: 1 = früher nach deutlicher Verbesserung, t: Sekunden seit dem letzten Versuch, kraft: log10 DPS × Health beim letzten Versuch}
   eaa: {an, ziel: Rarity, lim: Würfe insgesamt (0 = ohne Grenze), res: so viele Stones bleiben, n: Würfe bisher} */
const AATAKT=[10,30,60],AAPLUS=1.05,AAKRAFT=1,EARES=[0,100,1e3,1e4,1e5],EALIM=[1e4,1e5,1e6,0];
const AUSCHWER={'':['Günstigstes'],off:['Damage',{dmg:1,as:1,cc:1,cd:1}],def:['Defense',{hp:1,def:1}],farm:['Farming',{coin:1,chest:1,gear:1,rs:1}]},AUFAKTOR=.05;
const auSchwer=s=>s.tree.w4?s.dg.au.schwer:'',auMal=(s,id)=>{const a=AUSCHWER[auSchwer(s)];return a[1]&&a[1][id]?AUFAKTOR:1;}; // Bevorzugtes darf zwanzigmal so viel kosten wie der Rest
const dgKomfortNeu=()=>({aa:{an:0,takt:30,besser:1,t:0,kraft:0},eaa:{an:0,ziel:5,lim:0,res:0,n:0}});
function dgKomfortLesen(n,g){const z=v=>typeof v==='number'&&v>=0?Math.min(v,1e15):0;
 if(g.aa)n.aa={an:g.aa.an?1:0,takt:AATAKT.includes(g.aa.takt)?g.aa.takt:30,besser:g.aa.besser?1:0,t:z(g.aa.t),kraft:z(g.aa.kraft)};
 if(g.eaa)n.eaa={an:g.eaa.an?1:0,ziel:Math.min(eMax(n),Math.max(2,Math.floor(z(g.eaa.ziel)))),lim:EALIM.includes(g.eaa.lim)?g.eaa.lim:0,res:EARES.includes(g.eaa.res)?g.eaa.res:0,n:Math.floor(z(g.eaa.n))};}
const aaDa=s=>!!s.tree.w1&&U.dungeon(s),eaaDa=s=>!!s.tree.w2&&s.asc>=6;
/* Erwarteter Score bei dieser Schwierigkeit, gerechnet mit denselben Treffern wie die Arena */
function aaProbe(w,i){const a={i,t:0,hp:w.hp,dmg:0,w};for(let t=1;t<=ARENA.dauer;t++){a.t=t;a.dmg=w.dps*t;if(t===ARENA.dauer)break;a.hp-=arenaTreffer(a);if(a.hp<=0)break;}return arenaPunkte(a);}
/* Beste Schwierigkeit: erst grob, dann genau um das beste Ergebnis herum */
function aaBeste(s){const g=s.dg,w=g.loAr&&mi(s,'loar')&&loVoll(s,g.loArI)?dgWerte(s,loEq(s,g.loArI)):dgW(s),M=arenaMax(g),S=ARENA.schritt;let b={i:S,p:0};
 const pruef=i=>{const p=aaProbe(w,i);if(p>b.p)b={i,p};};for(let i=S;i<=M;i+=S*8)pruef(i);const m=b.i;for(let i=Math.max(S,m-S*8);i<=Math.min(M,m+S*8);i+=S)pruef(i);pruef(M);return b;}
function aaStep(s,dt){const g=s.dg,a=g.aa;if(!a.an||!aaDa(s)||g.ar||!autosFrei(s))return;a.t+=dt;const w=dgW(s),kraft=Math.max(0,Math.log10(w.dps)+Math.log10(w.hp));
 if(a.t<a.takt*60&&!(a.besser&&a.t>=120&&kraft>=a.kraft+AAKRAFT))return;a.t=0;a.kraft=kraft;const b=aaBeste(s);if(b.p>g.arena.best*AAPLUS)arenaStart(s,b.i);}
/* Alle getragenen Items der Reihe nach, das schwächste zuerst. Liegt im Storage etwas Besseres für die Art, wird es kostenlos angebracht.
   Zusammen mit Auto Enchant nie mehr als EAUTO Würfe je Sekunde: Es wartet, solange dort ein einzelnes Item läuft. */
let eaaZ=0;
function eaaStep(s,dt,out){const g=s.dg,a=g.eaa;if(!a.an||!eaaDa(s)||g.ar||g.ea.an||!autosFrei(s)){eaaZ=0;return;}
 const ziel=Math.min(a.ziel,eMax(g)),l=Object.values(g.eq).map(id=>dgHat(s,id)).filter(it=>it&&(it.e||0)<ziel);if(!l.length)return;
 for(const it of l){const b=eBestes(g,it.t);if(b&&b[0]>(it.e||0))eAn(s,it.id,...b);}
 eaaZ+=dt*EAUTO;let n=Math.floor(eaaZ+1e-6);eaaZ=Math.max(0,eaaZ-n);n=Math.min(n,Math.floor(g.tok-a.res),a.lim?a.lim-a.n:Infinity);
 for(const it of l.sort((x,y)=>(x.e||0)-(y.e||0))){if(!(n>0))break;const w=eBulk(s,it,n,ziel);n-=w;a.n+=w;}
 if(a.lim&&a.n>=a.lim){a.an=0;if(out)out.push({k:'dgEnchAll',n:a.n});}}
function dgKomfort(s,dt,out){eaaStep(s,dt,out);aaStep(s,dt);}
