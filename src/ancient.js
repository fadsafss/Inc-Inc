/* ==========================================================================
   ANCIENT EQUIPMENT UND SCRAP (ab Dungeon Rebirth 20) ohne Oberfläche. Balancing steht nur in ANC, APOOL und SCRAP.
   Ancient Items liegen in s.dg.anc, nie in s.dg.inv. Verkauf, Filter, Platzlimit, Farm-Modus und Rebirth fassen nur inv an und können sie deshalb nicht verlieren.
   Getragen werden sie wie alles andere über s.dg.eq, dgHat() findet beide Sorten.
   Item: {id, t Art, r 7, l0 höchste je erreichte Stage, u 0, al Ancient Level, s [[Wert, Wurf 0..1], ...] Stat Slots, inv ausgegebenes Scrap, e Enchantment}.
   l0 folgt der höchsten je erreichten Stage (ancSync): Ein Ancient Item veraltet nie und wird durch einen Rebirth nicht schwächer. Slot-Zahl und Würfe bleiben der Unterschied.
   ========================================================================== */
/* chance: je Loot-Versuch, das ist ein besiegter Gegner mit allen virtuellen Kills (ancVersuche).
   basis: Stärke des Grundwerts, f: Spanne der Slot-Würfe, beides im Maß von DRAR (Divine 2,8 bis 3,8).
   plus: Damage, Defense und Health rechnen mit so vielen Stages mehr, so viel wie ein voll aufgewertetes Divine Item. grund und slot: Zuschlag je Level, slot2: Zuschlag je Level ab dem Meilenstein 50. meil: [Level, Text, Faktor Grundwert, Faktor Slots]
   preis: Scrap je Level = c × g^(Level−1), roll: Scrap je Reroll, weg: Scrap für ein verschrottetes Ancient Item, zurueck: Anteil des ausgegebenen Scraps */
const ANC={n:'Ancient',r:7,c:'#3fcfbe',max:100,ende:150,chance:1/40000,slots:[[3,.5],[4,.3],[5,.15],[6,.05]],doppelt:2,basis:4.5,f:[2.8,3.8],plus:25,grund:.04,slot:.01,slot2:.02,
 meil:[[10,'Grundwert ×1,5',1.5,1],[25,'Slots ×1,25',1,1.25],[50,'Slots wachsen doppelt so schnell',1,1],[75,'Grundwert ×1,5',1.5,1],[100,'Grundwert ×2, Slots ×1,5',2,1.5],[125,'Grundwert ×3',3,1],[150,'Slots ×1,5',1,1.5]],
 preis:{c:6e5,g:1.04},roll:4e6,weg:1e7,zurueck:.5};
/* Mögliche Werte je Art mit ihrer Stärke. Alle sind gleich wahrscheinlich, jeder kommt höchstens ANC.doppelt-mal auf ein Item.
   Beginnt mit den Werten der normalen Items (DTYP) und ergänzt nur, was zur Art passt. */
const APOOL=Object.fromEntries(Object.keys(DTYP).map(t=>[t,{...DTYP[t].st}]));
APOOL.helm.mf=.8;APOOL.stiefel.co=1;Object.assign(APOOL.ring,{co:1,rs:1});Object.assign(APOOL.amulett,{cd:.7,rs:1});
const AKEYS=Object.fromEntries(Object.keys(APOOL).map(t=>[t,Object.keys(APOOL[t])]));
/* Höchstes Level: 100, ab Ascension 9 150 (RX.alv). ende: Grenze beim Laden */
const ancMax=()=>ANC.max+RX.alv;
const ancGrund=t=>DTYP[t].fest[0]; // verlässlicher Grundwert: der Hauptwert der Art
const istAnc=it=>it.r===ANC.r,ancDa=g=>g.rb>=RB.neu;
const rarVon=it=>istAnc(it)?ANC:DRAR[it.r];
/* Faktoren aus Level und Meilensteinen */
const ancM=[];
function ancFaktor(al){if(ancM[al])return ancM[al];let g=1+ANC.grund*(al-1),k=1+(al>=ANC.meil[2][0]?ANC.slot2:ANC.slot)*(al-1);for(const[l,,a,b]of ANC.meil)if(al>=l){g*=a;k*=b;}return ancM[al]={g,k};}
/* Grundwert und Wert eines Slots; Slots: Spanne von/bis */
const ancGrundWert=(it,al=it.al)=>statBasis(ancGrund(it.t),it.l0+ANC.plus)*DTYP[it.t].st[ancGrund(it.t)]*ANC.basis*ancFaktor(al).g;
const ancSpanne=(it,k,al=it.al)=>ANC.f.map(f=>statBasis(k,it.l0+ANC.plus)*APOOL[it.t][k]*f*ancFaktor(al).k);
const ancSlotWert=(it,i,al=it.al)=>{const[a,b]=ancSpanne(it,it.s[i][0],al);return a+(b-a)*it.s[i][1];};
function ancVek(it){const v=new Float64Array(DKEYS.length);v[DNR[ancGrund(it.t)]]+=ancGrundWert(it);it.s.forEach((x,i)=>{v[DNR[x[0]]]+=ancSlotWert(it,i);});return v;}
function ancScore(it){const F=ancFaktor(it.al),k=ancGrund(it.t);let a=DSTAT[k].s*DTYP[it.t].st[k]*ANC.basis*F.g;for(const x of it.s)a+=DSTAT[x[0]].s*APOOL[it.t][x[0]]*(ANC.f[0]+(ANC.f[1]-ANC.f[0])*x[1])*F.k;return 100*Math.pow(DCFG.scoreW,it.l0+ANC.plus-1)*a;}
/* Ein Wurf für einen Slot: Art gleich verteilt unter allem, was noch passt, der Wurf wie bei jedem Item mit der Roll Quality aus den Rebirths */
const ancMoeglich=(t,rest)=>AKEYS[t].filter(k=>rest.filter(x=>x[0]===k).length<ANC.doppelt);
function ancWurf(s,t,rest){const l=ancMoeglich(t,rest);return[l[Math.floor(Math.random()*l.length)],1-(1-Math.random())*(1-rbBoni(s.dg.rb).qual)];}
function ancItem(s,t,n){const g=s.dg;if(!DTYP[t])t=DARTEN[ziehe(DARTP)];if(!(n>=3&&n<=6))n=ANC.slots[ziehe(ANC.slots.map(x=>x[1]))][0];
 const st=[];while(st.length<n)st.push(ancWurf(s,t,st));return{id:g.nid++,t,r:ANC.r,l0:dgRek(g),u:0,s:st,lock:0,al:1,inv:0};}
/* Prüfung beim Laden. Die Slot-Zahl folgt aus der Liste und ändert sich nie. */
function ancPruef(it,rek){if(!it||!Object.hasOwn(DTYP,it.t)||!Array.isArray(it.s))return null;const l=[];for(const x of it.s)if(Array.isArray(x)&&Object.hasOwn(APOOL[it.t],x[0])&&x[1]>=0&&x[1]<=1&&l.length<6&&l.filter(y=>y[0]===x[0]).length<ANC.doppelt)l.push([x[0],x[1]]);
 return l.length?{id:Number.isSafeInteger(it.id)&&it.id>0?it.id:0,t:it.t,r:ANC.r,l0:rek,u:0,s:l,lock:0,al:Math.min(ANC.ende,Math.max(1,Math.floor(it.al)||1)),inv:typeof it.inv==='number'&&it.inv>0?Math.min(it.inv,ZMAX):0,...ePruef(it)}:null;}
/* Nach einem neuen Stage-Rekord wachsen alle Ancient Items mit */
function ancSync(g){if(!g.anc.length)return;const l=dgRek(g);if(g.anc[0].l0===l&&g.anc[g.anc.length-1].l0===l)return;for(const it of g.anc)it.l0=l;dgNeu();}

/* ---- Drops ----
   Fest je Loot-Versuch, ohne Pity und unabhängig von Gear Drop Rate, Stage und Spielzeit. Multi-Kill und die Varianten Corrupted und Rainbow zählen wie bei jedem Loot,
   ein Boss wie jeder andere Gegner: Mit einem Zuschlag wäre eine leichte Boss-Stage der beste Ort. Multi-Hit ändert nur, wie schnell ein Gegner fällt. Für übersprungene Stages gibt es keinen Versuch, weil dort niemand besiegt wurde. */
const ancVersuche=s=>{const v=spawnData(s.dg).v;return dgW(s).kills*(v===4?5:v===5?25:1);};
function ancDrops(s,out){const g=s.dg;if(!ancDa(g))return;const v=ancVersuche(s);g.ancS.v+=v;let n=sample(v,ANC.chance*RX.anc);while(n-->0)gibAncient(s,ancItem(s),out);}
/* Aufnehmen: eigenes Lager ohne Limit, Auto Equip prüft es wie jeden Fund */
function gibAncient(s,it,out){const g=s.dg,S=g.ancS;g.anc.push(it);dgVer++;S.n++;S.je[it.t]=(S.je[it.t]||0)+1;S.slot=Math.max(S.slot,it.s.length);
 const e=aeAn(s)&&aeProbe(s,it),b=!!e&&tausche(s,e);if(b)aeNach(s);if(out)out.push({k:'dgAnc',it,besser:b});return it;}
/* Nach Level, Reroll oder Verschrotten kann etwas anderes besser sein */
const ancNeu=s=>{dgNeu();aeAlles(s);};

/* ---- Scrap ----
   Wert = Rarity × (1 + Fundstage / 1000): auf Stage 1.000 das Doppelte, auf Stage 3.000 das Vierfache.
   sq: Anteil des automatischen Verkaufs, der stattdessen verschrottet wird. Jedes Item wird einzeln zugeteilt (große Mengen binomial), gibt also entweder Coins oder Scrap. */
const SCRAP={rar:[1,3,10,30,100,350,1000],je:1000,teile:[0,25,50,75,100]};
const scrapWert=(r,st)=>SCRAP.rar[r]*(1+st/SCRAP.je)*RX.scrap;
const scrapTeil=g=>ancDa(g)?g.sq/100:0;
function gibScrap(s,x,n){const g=s.dg;g.scrap=plus(g.scrap,x);g.ancS.scrap=plus(g.ancS.scrap,x);g.ancS.weg+=n;}
/* Ein Item von selbst entfernen: verkaufen oder verschrotten */
function entferne(s,it,nurNeu){const q=scrapTeil(s.dg);if(q&&Math.random()<q){gibScrap(s,scrapWert(it.r,it.l0),1);return 0;}return verkaufe(s,it,nurNeu);}
/* n gleiche Funde auf einmal, sonst wie entferne() */
function entferneMenge(s,r,l0,wert,n){const q=scrapTeil(s.dg),k=q?sample(n,q):0;farmPlus(s.dg,6,wert*n);if(k)gibScrap(s,scrapWert(r,l0)*k,k);if(n>k)verkaufeMenge(s,wert*(n-k));}
/* Von Hand */
function dgScrap(s,id){const it=s.dg.inv.find(i=>i.id===id);if(!it||!ancDa(s.dg)||!vonHand(s,it))return 0;eRaus(s,it);raus(s,it);s.dg.voll=0;const x=scrapWert(it.r,it.l0);gibScrap(s,x,1);return x;}
const ancWert=it=>ANC.weg+Math.floor(it.inv*ANC.zurueck);
/* Ein Ancient Item bewusst verschrotten. Getragenes, Loadouts und das Ziel von Auto Enchant sind geschützt, ein übertragbares Enchantment kommt ins Storage. */
const ancFrei=(s,it)=>!s.dg.ar&&darfWeg(s,it);
function ancScrap(s,id){const g=s.dg,it=g.anc.find(i=>i.id===id);if(!it||!ancFrei(s,it)||behaeltE(it)&&!eRaus(s,it))return 0;g.anc.splice(g.anc.indexOf(it),1);const x=ancWert(it);gibScrap(s,x,0);ancNeu(s);return x;}

/* ---- Level und Reroll ---- */
const ancPreis=al=>glatt(ANC.preis.c*Math.pow(ANC.preis.g,al-1));
const ancPreisS=[0];
/* Summe von Level a bis b */
function ancKosten(a,b){while(ancPreisS.length<ANC.ende)ancPreisS.push(ancPreisS[ancPreisS.length-1]+ancPreis(ancPreisS.length));return ancPreisS[b-1]-ancPreisS[a-1];}
const ancBezahlbar=(g,it)=>{let b=it.al;while(b<ancMax()&&ancKosten(it.al,b+1)<=g.scrap)b++;return b;};
/* Kauft bis zu n Level, aber nur, was ganz bezahlt ist. n = 10 kauft weniger, wenn Level 100 näher liegt. */
function ancLevel(s,id,n){const g=s.dg,it=g.anc.find(i=>i.id===id);if(!it||g.ar||!(n>0))return 0;const z=n===Infinity?ancBezahlbar(g,it):Math.min(ancMax(),it.al+n),c=ancKosten(it.al,z);if(z<=it.al||c>g.scrap)return 0;
 const m=z-it.al;g.scrap-=c;g.ancS.aus=plus(g.ancS.aus,c);it.inv=plus(it.inv,c);it.al=z;g.ancS.lv=Math.max(g.ancS.lv,z);ancNeu(s);return m;}
/* Würfelt genau einen Slot neu. Level, Slot-Zahl, andere Slots, Enchantment und Art bleiben. */
function ancReroll(s,id,i){const g=s.dg,it=g.anc.find(x=>x.id===id);if(!it||g.ar||!it.s[i]||g.scrap<ANC.roll)return null;const l=it.s.slice();l[i]=ancWurf(s,it.t,it.s.filter((_,j)=>j!==i));
 g.scrap-=ANC.roll;g.ancS.aus=plus(g.ancS.aus,ANC.roll);it.inv=plus(it.inv,ANC.roll);g.ancS.re++;it.s=l;ancNeu(s);return l[i];}
/* Spielstand: anc = Lager, scrap, sq = Scrap-Anteil, ancS = Statistik (v: Loot-Versuche seit der Freischaltung) */
const ancStat=()=>({n:0,je:{},slot:0,lv:0,re:0,scrap:0,aus:0,weg:0,v:0});
function ancMerge(n,g,ids){const z=v=>typeof v==='number'&&v>=0?Math.min(v,ZMAX):0,rek=dgRek(n);
 for(const x of Array.isArray(g.anc)?g.anc:[]){const it=ancPruef(x,rek);if(!it){pruefNotiz.push('Ein beschädigtes Ancient Item');continue;}while(!it.id||ids.has(it.id))it.id=Math.max(z(g.nid),1,...ids)+1;ids.add(it.id);n.anc.push(it);}
 n.scrap=z(g.scrap);n.sq=SCRAP.teile.includes(g.sq)?g.sq:0;const a=g.ancS;if(a&&typeof a==='object'){for(const k in n.ancS)if(k!=='je')n.ancS[k]=z(a[k]);for(const t in DTYP){const x=Math.floor(z(a.je&&a.je[t]));if(x)n.ancS.je[t]=x;}}}
