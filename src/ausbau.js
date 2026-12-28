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
