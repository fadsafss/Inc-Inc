/* ==========================================================================
   DAO CHALLENGES (Rang 21 bis 25) ohne Oberfläche. Lohn und Reihenfolge stehen in DAOCH (resonanz.js), der Schwierigkeitsgrad nur hier in DCH.
   Ein Versuch r lebt nur im Speicher, nie im Spielstand. dcTick(s, r, dt) und dcTipp(s, r, a) sind die einzigen Wege, etwas zu ändern,
   Oberfläche, Tests und Bot benutzen dieselben. Boni aus dem Spiel ändern hier nichts. Das übrige Spiel läuft weiter, ein Fehlversuch kostet nichts.
   a: 0 = Yin, 1 = Yang, 2 = beide (nur Flow)
   ========================================================================== */
/* phasen: Abschnitte der Reihe nach [Art, Umfang]. leben: so viele Fehler sind erlaubt, der nächste beendet den Versuch */
const DCH=[
 {phasen:[['balance',120]],leben:2},
 {phasen:[['flow',7]],leben:2},
 {phasen:[['mirror',[3,3,4,4,5,5,6,6]]],leben:2},
 {phasen:[['control',9]],leben:2},
 {phasen:[['balance',50],['mirror',[4,5,6]],['flow',3],['control',4]],leben:3},
 // Zenith Challenges ab Ascension 9. h = 1: schmalere Ziele und mehr Tempo, siehe HART
 {phasen:[['balance',150]],leben:2,h:1},
 {phasen:[['flow',8]],leben:2,h:1},
 {phasen:[['mirror',[4,5,5,6,6,7,7]]],leben:2,h:1},
 {phasen:[['control',11]],leben:2,h:1},
 {phasen:[['balance',60],['mirror',[5,6,7]],['flow',4],['control',5]],leben:3,h:1}];
const HART={balance:p=>{p.w*=.8;p.tm=1.25;},flow:p=>{p.w*=.8;p.tm=1.2;},mirror:p=>{p.zz=.65;},control:p=>{p.w*=.85;p.tm=1.2;p.v*=1.2;}};
const zz=(a,b)=>a+Math.random()*(b-a);
/* Eine Phase: neu(p, Umfang) legt an, tick(p, dt) rechnet und gibt 1 (geschafft), -1 (Fehler) oder 0, tipp(p, a) nimmt eine Eingabe an. soll und ist: Fortschritt */
const DCP={
 /* Die Waage x (−1 bis 1) zieht zur produzierenden Seite. Im Zielbereich läuft die Zeit, am Rand gibt es einen Fehler. Kräfte und Zielbereich ändern sich. */
 balance:{neu:n=>({x:0,a:0,ist:0,soll:n,v:[.12,.12],wz:8,m:0,mz:0,w:.32}),
  tick(p,dt){p.wz-=dt;if(p.wz<=0){p.wz=zz(7,11);p.v=[zz(.08,.2),zz(.08,.2)];p.mz=zz(-.35,.35);}p.m+=Math.sign(p.mz-p.m)*Math.min(Math.abs(p.mz-p.m),.04*dt);
   p.x+=(p.a?1:-1)*p.v[p.a]*(p.tm||1)*dt;if(Math.abs(p.x)>=1){p.x=p.m;p.a=1-p.a;return-1;}if(Math.abs(p.x-p.m)<=p.w)p.ist+=dt;return p.ist>=p.soll?1:0;},
  tipp(p,a){if(a<2)p.a=a;return 0;}},
 /* Anteil x von Yang (0 bis 1). Eine Strömung zieht mit, ihre Richtung wechselt. Jedes Ziel z muss 7 Sekunden gehalten werden, höchstens 45 Sekunden je Ziel. */
 flow:{neu:n=>({x:.5,a:2,ist:0,soll:n,z:zz(.15,.35),w:.07,h:0,hs:7,s:.015,wz:9,rest:45}),
  tick(p,dt){p.wz-=dt;if(p.wz<=0){p.wz=zz(8,13);p.s=-Math.sign(p.s)*zz(.01,.025);}p.rest-=dt;p.x=Math.max(0,Math.min(1,p.x+(p.s*(p.tm||1)+(p.a===2?0:p.a?.07:-.07))*dt));
   if(Math.abs(p.x-p.z)<=p.w)p.h+=dt;else p.h=Math.max(0,p.h-dt*.5);
   if(p.h>=p.hs){p.h=0;p.ist++;p.rest=45;const alt=p.z;do{p.z=zz(.12,.88);}while(Math.abs(p.z-alt)<.2);}
   if(p.ist>=p.soll)return 1;if(p.rest<=0){p.rest=45;p.h=0;return-1;}return 0;},
  tipp(p,a){p.a=a;return 0;}},
 /* Folge f merken und wiederholen. art: 0 gleich, 1 gespiegelt (Yin und Yang vertauscht), 2 rückwärts. zeigt: laufende Stelle, −1 = Eingabe */
 mirror:{neu(l){const p={l,ist:0,soll:l.length};DCP.mirror.runde(p);return p;},runde(p){p.f=Array.from({length:p.l[p.ist]},()=>Math.random()<.5?0:1);if(p.f.every(x=>x===p.f[0]))p.f[Math.floor(Math.random()*p.f.length)]^=1;p.art=p.ist<2?0:Math.floor(Math.random()*3);p.ein=[];p.zeigt=0;p.zt=1.2;p.rest=30;p.warte=0;},
  tick(p,dt){if(p.warte>0){p.warte-=dt;if(p.warte<=0){if(p.ist>=p.soll)return 1;DCP.mirror.runde(p);}return 0;}
   if(p.zeigt>=0){p.zt-=dt;if(p.zt<=0){p.zeigt++;p.zt=p.zz||.85;if(p.zeigt>=p.f.length)p.zeigt=-1;}return 0;}
   p.rest-=dt;if(p.rest<=0){DCP.mirror.runde(p);return-1;}return 0;},
  loesung:p=>p.art===1?p.f.map(x=>1-x):p.art===2?p.f.slice().reverse():p.f,
  tipp(p,a){if(p.zeigt>=0||p.warte>0||a>1)return 0;const l=DCP.mirror.loesung(p);if(l[p.ein.length]!==a){DCP.mirror.runde(p);return-1;}p.ein.push(a);if(p.ein.length===l.length){p.ist++;p.warte=.8;}return 0;}},
 /* Zeiger x (−1 bis 1) wandert mit fester Geschwindigkeit zur produzierenden Seite. Alle 14 Sekunden muss er im Ziel z stehen. Je Ziel gibt es zwei Wechsel, übrige bleiben, höchstens vier. */
 control:{neu:n=>({x:0,a:0,ist:0,soll:n,z:zz(-.6,.6),w:.16,v:.12,takt:14,t:14,n:2}),
  tick(p,dt){p.t-=dt;p.x=Math.max(-1,Math.min(1,p.x+(p.a?1:-1)*p.v*dt));if(p.t>0)return 0;const ok=Math.abs(p.x-p.z)<=p.w;p.t=p.takt;p.n=Math.min(4,p.n+2);if(ok)p.ist++;const alt=p.z;do{p.z=zz(-.75,.75);}while(Math.abs(p.z-alt)<.25);return ok?p.ist>=p.soll?1:0:-1;},
  tipp(p,a){if(a<2&&a!==p.a&&p.n>0){p.n--;p.a=a;}return 0;}}};
function dcStart(s,i){if(!daoFrei(s,i))return null;s.res.dao.v[i]++;const r={i,k:0,t:0,leben:DCH[i].leben,ende:0,fehler:0};dcPhase(r);return r;}
function dcPhase(r){const[art,n]=DCH[r.i].phasen[r.k];r.art=art;r.p=DCP[art].neu(n);if(DCH[r.i].h)HART[art](r.p);}
function dcErgebnis(s,r,e){if(e===1){if(++r.k>=DCH[r.i].phasen.length){r.ende=1;dcFertig(s,r);}else dcPhase(r);}else if(e===-1){r.fehler=.6;if(r.leben--<=0)r.ende=-1;}
 if(r.ende)s.res.dao.z[r.i]=plus(s.res.dao.z[r.i],r.t);return r.ende;}
/* Lange Pausen (verdeckter Tab) zählen nicht: je Aufruf höchstens eine Viertelsekunde */
function dcTick(s,r,dt){if(!r||r.ende)return r?r.ende:0;dt=Math.min(.25,dt);r.t+=dt;r.fehler=Math.max(0,r.fehler-dt);return dcErgebnis(s,r,DCP[r.art].tick(r.p,dt));}
function dcTipp(s,r,a){if(!r||r.ende)return 0;return dcErgebnis(s,r,DCP[r.art].tipp(r.p,a));}
function dcFertig(s,r){const d=s.res.dao;d.b[r.i]=d.b[r.i]?Math.min(d.b[r.i],r.t):r.t;if(r.i===d.n&&r.i<DAOCH.length||r.i===DAOCH.length+d.m){if(r.i<DAOCH.length)d.n++;else d.m++;resGeaendert(s);}}
