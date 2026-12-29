/* Spielt nur Yin & Yang mit den echten Regeln (runYin) oder neben dem Hauptspiel (yySpieler, gibt nach jedem Dao true zurück). Kauft jedes bezahlbare Upgrade, mit dem das nächste Dao früher kommt, produziert die Seite, der bis zum Ziel mehr fehlt,
   und rollt Runen, sobald ein Roll je Takt höchstens o.anteil der Produktion kostet (halb & halb auf beide Packs). o: std, seed, schau = Sekunden zwischen zwei Blicken */
function yySpieler(s,o={}){
 const anteil=o.anteil||.3;let pack=0;
 const rest=(y,z)=>[0,1].reduce((a,j)=>a+Math.max(0,z-y.geld[j])/yyRate(y,j),0);
 const kaufe=(y,j,z)=>{for(let mehr=true;mehr;){mehr=false;for(let i=0;i<YIN.lokal.length;i++){const q=yyAngebot(y,'up',j,i);if(!q.kann)continue;const vor=rest(y,z);yyKauf(y,'up',j,i);if(rest(y,z)<vor)mehr=true;else{q.a[i]=q.l;y.geld[j]+=q.preis;}}}};
 return t=>{const y=s.yy,z=YIN.ziel[y.rang];if(y.rang>=20)return false;
  if(yyBereit(y)){yyRang(s);return true;}
  for(let j=0;j<2;j++){kaufe(y,j,z);YIN.emp[j].forEach(([k],i)=>{const q=yyAngebot(y,'emp',j,i);if(q.kann&&q.preis<z*.02)yyKauf(y,'emp',j,i);});}
  if(y.rang>=YIN.packs)for(let i=0;i<4;i++){const q=yyAngebot(y,'skill',0,i);if(q.kann&&q.preis<z*.05)yyKauf(y,'skill',0,i);}
  const f=j=>Math.max(0,z-y.geld[j])/yyRate(y,j);
  y.seite=y.rang>=YIN.voll||y.rang>=YIN.balance&&Math.abs(f(0)-f(1))<.2*Math.max(f(0),f(1))?2:f(0)>f(1)?0:1;
  if(y.rang>=YIN.packs){const d=yyDaten(y),k=d.preis*d.speed*d.bulk;pack=t%600<300?0:1;y.roll=yyRate(y,pack)*(y.seite===2?yyAnteil(y,pack):1)*anteil>k?pack:-1;}
  return false;};}
function runYin(o={}){
 let x=(o.seed||1)*0x9E3779B9|0;Math.random=()=>{x=x+0x6D2B79F5|0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const s=newState();s.asc=6;s.dust=0;E=compute(s);const zeit=[],schau=o.schau||5,ende=(o.std||20)*3600,dt=1;let t=0;
 const spiel=yySpieler(s,o);
 while(t<ende&&s.yy.rang<20){t+=dt;yyTick(s,dt);if(t%schau===0&&spiel(t))zeit.push(t);}
 return JSON.stringify({zeit,kopien:s.yy.kopien,rang:s.yy.rang,dust:s.dust});}
