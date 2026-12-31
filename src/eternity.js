/* ==========================================================================
   ETERNITY (ab Ascension 8) ohne Oberfläche: ein Button, der alle Werte davor zugleich braucht.
   Jede Einheit verdoppelt den Gewinn aller Werte in ETERNITY.werte. Name, Preise und Regeln stehen nur hier.
   s.ewig: Zahl der Einheiten, bleibt für immer.
   cap: Maximum für Käufe bis Ascension 9, danach heben es die Siegel (ZEN.cap in zenith.js, ewCap). Wer früher mehr hatte, behält Einheiten und Boni, kauft aber nichts dazu.
   ========================================================================== */
/* werte: [Schlüssel, Preis der ersten Einheit, Faktor je Einheit bis 10, danach, ab knick, ab knick2, ab knick3]. weg: true = beim Kauf auf 0 wie bei jedem Button,
   'preis' = nur der Preis geht ab (Transcendence ist auch Währung der Void Runes), false = wird nur verlangt.
   max: Cash stößt zuerst an die Zahlengrenze des Spiels (1e300). Sein Preis bleibt deshalb bei max stehen, die übrigen Werte steigen weiter.
   knick: Ab etwa Einheit 21 steht Cash an der Grenze. Der Multiplier wächst dann je Einheit nur noch um ×2, mit ×3,9 im Preis war bei 95 Schluss.
   Deshalb steigt sein Preis ab knick langsamer (f3), der von Rebirth etwas.
   Singularity gibt das Tempo vor. Ihr Preis muss je Einheit etwas mehr als ×2 steigen, denn jede Einheit verdoppelt auch ihren Gewinn: Mit ×2, ×2,1 und ×1,98 lief
   Eternity 100 nach 1,2 h von selbst durch, gewollt sind 4 bis 7 h. Messwerte in OFFLINE-BALANCING-AUDIT.md
   Singularity entsteht nur durch Fusion. Sie wird deshalb nicht verbraucht, und ab Ascension 8 geht Fusion über Stufe 10 hinaus weiter. */
const ETERNITY={ab:8,n:'Eternity',basis:2,bulkAb:10,bulkExp:.64,bulkPlus:.72,cap:100,knick:60,knick2:100,knick3:150,grenze:1e290,
 werte:[{k:'sing',erst:1e23,f:2.6,f2:2.13,f3:2.09,f4:2.11,f5:2.305,weg:false},{k:'trans',erst:1e73,f:2.2,f2:2.3,weg:'preis'},
  {k:4,erst:2e83,f:4,f2:3.9,weg:true},{k:3,erst:1e93,f:4,f2:3.9,weg:true},{k:2,erst:1e101,f:4,f2:3.9,f3:3.4,weg:true},{k:1,erst:1e152,f:4,f2:3.9,f3:2,weg:true},{k:0,erst:1e273,f:7,f2:3,weg:true,max:1e290}]};
const ewName=k=>typeof k==='number'?STATS[k].n:KEYTXT[k];
const ewHat=(s,k)=>typeof k==='number'?s.st[k]:s[k];
/* Preis der Einheit n+1 */
const ewStuecke=w=>[[ETERNITY.bulkAb,w.f],[ETERNITY.knick,w.f2],[ETERNITY.knick2,w.f3||w.f2],[ETERNITY.knick3,w.f4||w.f3||w.f2],[Infinity,w.f5||w.f4||w.f3||w.f2]];
const ewRoh=(w,n)=>{let x=w.erst,a=0;for(const[bis,f]of ewStuecke(w)){if(n<=a)break;x*=Math.pow(f,Math.min(n,bis)-a);a=bis;}return x;},ewPreis=(w,n)=>Math.min(w.max||Infinity,ewRoh(w,n));
/* Letzte Einheit, die sich noch genau rechnen lässt: Darüber lägen Preis oder Gewinn an der Zahlengrenze. Der Kauf endet dort, statt etwas zu verschenken. */
const ewEnde=()=>{let n=0;while(n<2000&&ETERNITY.werte.every(w=>w.max||ewRoh(w,n)<ETERNITY.grenze))n++;return n;};
let ewMax=null;const ewGrenze=()=>ewMax===null?ewMax=ewEnde():ewMax;
/* Summe der Preise von m Einheiten nach n. Geometrische Reihe, höchstens fünf Stücke */
function ewSumme(w,n,m){let x=0;for(const[bis,f]of ewStuecke(w)){const c=Math.min(m,Math.max(0,bis-n));if(c<=0)continue;const a=ewRoh(w,n);x+=Math.abs(f-1)<1e-12?a*c:a*(Math.pow(f,c)-1)/(f-1);n+=c;m-=c;}return Math.min(w.max||Infinity,x);}
/* So viele Einheiten gibt es zu kaufen: bis zum Cap, nie über die Zahlengrenze */
const ewZiel=s=>Math.min(ewCap(s),ewGrenze()),ewVoll=s=>s.ewig>=ewZiel(s);
const ewReicht=(s,m)=>ETERNITY.werte.every(w=>ewHat(s,w.k)>=ewSumme(w,s.ewig,m)*(1-1e-9));
/* Voll bezahlbare Einheiten, gesucht mit Halbierung statt einzeln */
function ewBezahlbar(s){if(s.asc<ETERNITY.ab||s.chal)return 0;let a=0,b=Math.max(0,ewZiel(s)-s.ewig);while(a<b){const m=Math.ceil((a+b)/2);if(ewReicht(s,m))a=m;else b=m-1;}return a;}
/* Softcap nur auf den Bulk: aus k bezahlbaren werden 1 + (k−1)^bulkExp. Vor bulkAb immer genau eine. */
const ewBulk=(k,n,x=ETERNITY.bulkExp)=>k<1?0:n<ETERNITY.bulkAb?1:Math.min(k,Math.floor(1+Math.pow(k-1,x)+1e-9));
const ewMenge=s=>ewBulk(ewBezahlbar(s),s.ewig,s.tree.v3?ETERNITY.bulkPlus:ETERNITY.bulkExp);
/* Bezahlt wird genau, was es gibt */
function ewKauf(s){const m=ewMenge(s);if(m<1)return 0;
 for(const w of ETERNITY.werte){if(!w.weg)continue;const z=w.weg===true?0:Math.max(0,ewHat(s,w.k)-ewSumme(w,s.ewig,m));if(typeof w.k==='number')s.st[w.k]=z;else s[w.k]=z;}
 s.ewig+=m;s.presses++;s.runT=0;knopfT=knopfC=0;E=compute(s);return m;}
const ewFaktor=n=>Math.pow(ETERNITY.basis,n);
function ewBoni(s,fn){if(!(s.ewig>0))return;const f=ewFaktor(s.ewig);for(const w of ETERNITY.werte)fn(typeof w.k==='number'?STATS[w.k].key:w.k,f,ETERNITY.n);}
