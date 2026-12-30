/* ==========================================================================
   DURCHSCHNITTLICHE DROPZEIT, KOSTEN UND DAO-RESTZEIT ohne Oberfläche.
   Hier steht keine eigene Spielregel: Chancen, Tempo, Preise und Einnahmen kommen aus denselben Funktionen, mit denen das Spiel würfelt und abrechnet
   (rollChance, drChancen, yyChance, drSpeed, yyDaten, cashRate, yyRate). Alles gilt für die Werte in diesem Moment.
   ========================================================================== */
/* Eine Quelle beschreibt, wie eine Rune fällt:
   p Chance je Roll, b Rolls, die gleichzeitig fallen (nur Dungeon und Relic, sonst einzeln), takt Würfe solcher Bündel je Sekunde, preis je Bündel, geld Guthaben,
   prod Einnahmen je Sekunde (null = nicht zuverlässig bekannt), an rollt gerade, n Kopien, cap Kopien bis alle Boni voll sind, dust ob weitere Kopien noch etwas bringen,
   w Name der Währung, bulk Rolls je Bulk für die Kosten */
function etaHaupt(s,id){const d=runeDef(id),fest=id==='secret';if(d.ex.weg)return null;const p=fest?s.pools[0]:+id.split('_')[0],i=POOLS[p].preis[0];
 return{p:rollChance(d,E.luck),b:1,takt:E.rps,preis:fest?0:POOLS[p].preis[1],bulk:E.bulk,geld:packGeld(s,p),prod:statEinnahme(s,i),an:s.mode==='runes'&&(fest||s.pools.includes(p))&&!packWartet(s,p),n:s.runes[id]||0,cap:runeCap(s,id),dust:true,w:packWaehrung(p)};}
/* Cash läuft immer, die anderen Werte nur mit ihrer Automation. Was von Hand dazukommt, lässt sich nicht vorhersagen, Transcendence aus der Mine auch nicht. */
function statEinnahme(s,i){if(typeof i!=='number')return null;if(!i)return cashRate(s);if(!U.auto(s,i))return null;const k=tierMax(s,i);return k<0?0:CFG.autoRate*btnGain(s,i,k);}
function etaDungeon(s,pack,i){const g=s.dg,P=DPACK[pack],r=P.runen[i],b=drWert(g,'bulk');
 return{p:drChancen(g,drWert(g,'luck'),P.runen)[i],b,takt:drSpeed(g),preis:P.kosten,bulk:b,geld:g.gems,prod:null,an:!!g.rollt&&dgPack(g)===P&&g.gems>=P.kosten,n:g.runen[r.id]||0,cap:r.cap,dust:false,w:'Gems'};}
function etaYin(s,j,i){const y=s.yy,d=yyDaten(y);
 return{p:i>=YIN.neu&&s.asc<NEUAB?0:yyChance(i,d.luck),b:1,takt:d.speed*d.bulk,preis:d.preis,bulk:d.bulk,geld:y.geld[j],prod:yyRate(y,j)*yyAnteil(y,j)-(flussFrei(s)?flussRate(y,j):0),an:y.roll===j&&y.geld[j]>=d.preis,n:y.kopien[j][i]||0,cap:YIN.cap[i],dust:true,w:j?'Yang':'Yin'};}

/* ln(1 − Chance), dass ein Bündel leer bleibt. log1p bleibt auch dort genau, wo 1 − p schon auf 1 rundet. Ein angebrochener Roll im Bündel zählt mit seinem Anteil, wie in drRoll(). */
function lnLeer(q){if(!(q.p>0)||!(q.b>0))return 0;if(q.p>=1)return q.b>=1?-Infinity:Math.log1p(-q.b);
 const l=Math.log1p(-q.p),g=Math.floor(q.b),f=q.b-g;return g*l+(f?Math.log1p(-f*q.p):0);}
/* Erwartete Bündel bis zu m Treffern. Für einen Treffer genau. Für mehr nach Wald: Das letzte Bündel bringt im Schnitt etwas mehr als nötig, deshalb der zweite Teil. Ohne Bündel (b = 1) ist auch das genau. */
function etaBuendel(q,m=1){const eins=-1/Math.expm1(lnLeer(q));if(m<=1)return eins;return Math.max(eins,m/(q.b*q.p)+Math.max(0,q.b-1)/(2*q.b));}
const endlich=x=>Number.isFinite(x)&&x>=0?x:null;
/* Alles für die Anzeige. null, wo es keine sinnvolle Zahl gibt. zeit und max gelten für ununterbrochenes Rollen, gebremst zusätzlich für das, was Guthaben und Einnahmen hergeben. */
function eta(q){if(!q||!(q.p>0)||!(q.takt>0)||!(q.b>0))return null;
 const N=etaBuendel(q),rest=Math.max(0,q.cap-q.n),M=rest?etaBuendel(q,rest):0,l=lnLeer(q),v=q.preis*q.takt,
  o={zeit:endlich(N/q.takt),max:rest?endlich(M/q.takt):0,voll:!rest,kosten:q.preis?endlich(N*q.preis):null,kostenMax:q.preis&&rest?endlich(M*q.preis):null,verbrauch:v,
   chance:t=>-Math.expm1(l===-Infinity?(t*q.takt>=1?l:0):t*q.takt*l),bis:c=>endlich(Math.max(1,Math.log1p(-c)/l)/q.takt)};
 if(q.preis){const ein=q.prod===null?0:Math.max(0,q.prod);o.gedeckt=q.prod!==null&&ein>=v;o.reicht=o.gedeckt?null:endlich(q.geld/(v-ein));o.leer=q.geld<q.preis&&!(ein>0);
  // Erst volles Tempo, bis das Guthaben weg ist, danach nur noch so schnell wie die Einnahmen
  if(!o.gedeckt&&q.prod!==null&&ein>0&&o.zeit!==null&&o.reicht!==null){const T=o.zeit,x=Math.exp(-o.reicht/T),g=T*(1-x)+x*T*v/ein;if(g>T*1.05)o.gebremst=endlich(g);}}
 return o;}

/* ---- Dao-Aufstieg: was fehlt noch, bei der Produktion von jetzt und ohne weitere Käufe ----
   Laufende Rolls gehen ab. s = Sekunden, null = so geht es nicht weiter, dann sagt halt, welche Seite warum stehen bleibt. */
function daoRest(s){const y=s.yy;if(y.rang>=YIN.ziel.length)return null;const ziel=YIN.ziel[y.rang],d=y.roll>=0&&y.rang>=YIN.packs?yyDaten(y):null,halt=[];
 const seiten=[0,1].map(j=>{const brutto=yyRate(y,j)*yyAnteil(y,j),rate=brutto-(d&&y.roll===j?d.preis*d.speed*d.bulk:0),fehlt=Math.max(0,ziel-y.geld[j]);
  if(fehlt>0&&!(rate>0))halt.push([j,brutto>0?'rollen':'aus']);return{rate,fehlt,s:fehlt?rate>0?fehlt/rate:null:0};});
 return{seiten,halt,s:halt.length?null:endlich(Math.max(...seiten.map(x=>x.s)))};}
