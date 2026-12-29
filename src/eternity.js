/* ==========================================================================
   ETERNITY (ab Ascension 8) ohne Oberfläche: ein Button, der alle Werte davor zugleich braucht.
   Jede Einheit verdoppelt den Gewinn aller Werte in ETERNITY.werte. Name, Preise und Regeln stehen nur hier.
   s.ewig: Zahl der Einheiten, bleibt für immer.
   ========================================================================== */
/* werte: [Schlüssel, Preis der ersten Einheit, Faktor je Einheit bis 10, Faktor danach]. weg: true = beim Kauf auf 0 wie bei jedem Button,
   'preis' = nur der Preis geht ab (Transcendence ist auch Währung der Void Runes), false = wird nur verlangt.
   max: Cash stößt zuerst an die Zahlengrenze des Spiels (1e300). Sein Preis bleibt deshalb bei max stehen, die übrigen Werte steigen weiter.
   Singularity entsteht nur durch Fusion. Sie wird deshalb nicht verbraucht, und ab Ascension 8 geht Fusion über Stufe 10 hinaus weiter. */
const ETERNITY={ab:8,n:'Eternity',basis:2,bulkAb:10,bulkExp:.64,grenze:1e290,
 werte:[{k:'sing',erst:1e23,f:2,f2:2.1,weg:false},{k:'trans',erst:1e73,f:2.2,f2:2.3,weg:'preis'},
  {k:4,erst:2e83,f:4,f2:3.9,weg:true},{k:3,erst:1e93,f:4,f2:3.9,weg:true},{k:2,erst:1e101,f:4,f2:3.9,weg:true},{k:1,erst:1e152,f:4,f2:3.9,weg:true},{k:0,erst:1e273,f:7,f2:3,weg:true,max:1e290}]};
const ewName=k=>typeof k==='number'?STATS[k].n:KEYTXT[k];
const ewHat=(s,k)=>typeof k==='number'?s.st[k]:s[k];
/* Preis der Einheit n+1 */
const ewRoh=(w,n)=>w.erst*Math.pow(w.f,Math.min(n,ETERNITY.bulkAb))*Math.pow(w.f2,Math.max(0,n-ETERNITY.bulkAb)),ewPreis=(w,n)=>Math.min(w.max||Infinity,ewRoh(w,n));
/* Letzte Einheit, die sich noch genau rechnen lässt: Darüber lägen Preis oder Gewinn an der Zahlengrenze. Der Kauf endet dort, statt etwas zu verschenken. */
const ewEnde=()=>{let n=0;while(n<2000&&ETERNITY.werte.every(w=>w.max||ewRoh(w,n)<ETERNITY.grenze))n++;return n;};
let ewMax=null;const ewGrenze=()=>ewMax===null?ewMax=ewEnde():ewMax;
/* Summe der Preise von m Einheiten nach n. Geometrische Reihe, höchstens zwei Stücke */
function ewSumme(w,n,m){const teil=(a,f,c)=>c<=0?0:Math.abs(f-1)<1e-12?a*c:a*(Math.pow(f,c)-1)/(f-1),x=Math.max(0,Math.min(m,ETERNITY.bulkAb-n));return Math.min(w.max||Infinity,teil(ewRoh(w,n),w.f,x)+teil(ewRoh(w,n+x),w.f2,m-x));}
const ewReicht=(s,m)=>ETERNITY.werte.every(w=>ewHat(s,w.k)>=ewSumme(w,s.ewig,m)*(1-1e-9));
/* Voll bezahlbare Einheiten, gesucht mit Halbierung statt einzeln */
function ewBezahlbar(s){if(s.asc<ETERNITY.ab||s.chal)return 0;let a=0,b=Math.max(0,ewGrenze()-s.ewig);while(a<b){const m=Math.ceil((a+b)/2);if(ewReicht(s,m))a=m;else b=m-1;}return a;}
/* Softcap nur auf den Bulk: aus k bezahlbaren werden 1 + (k−1)^bulkExp. Vor bulkAb immer genau eine. */
const ewBulk=(k,n)=>k<1?0:n<ETERNITY.bulkAb?1:Math.min(k,Math.floor(1+Math.pow(k-1,ETERNITY.bulkExp)+1e-9));
const ewMenge=s=>ewBulk(ewBezahlbar(s),s.ewig);
/* Bezahlt wird genau, was es gibt */
function ewKauf(s){const m=ewMenge(s);if(m<1)return 0;
 for(const w of ETERNITY.werte){if(!w.weg)continue;const z=w.weg===true?0:Math.max(0,ewHat(s,w.k)-ewSumme(w,s.ewig,m));if(typeof w.k==='number')s.st[w.k]=z;else s[w.k]=z;}
 s.ewig+=m;s.presses++;s.runT=0;E=compute(s);return m;}
const ewFaktor=n=>Math.pow(ETERNITY.basis,n);
function ewBoni(s,fn){if(!(s.ewig>0))return;const f=ewFaktor(s.ewig);for(const w of ETERNITY.werte)fn(typeof w.k==='number'?STATS[w.k].key:w.k,f,ETERNITY.n);}
