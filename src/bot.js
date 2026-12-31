/* Spielt wie ein aufmerksamer Mensch, der immer nur ein Menü offen hat, und misst Durststrecken.
   o.runen / o.mine: Anteil der Zeit im Runes-Menü und von Hand in der Mine, der Rest sind Buttons.
   Großer Fortschritt = Tree-Kauf, neue Rune, neues Erz, neue Upgrade-Art, Achievement, Challenge, Ascension.
   Kleiner Fortschritt = zusätzlich Upgrade-Level, Tiefe, volle Rune, Cash-Rekord x10. */
/* Spielweisen für o.profil. reakt: Sekunden zwischen zwei Entscheidungen, hand: Klicks je Sekunde in der Mine,
   o.alles: spielt ab Ascension 5 auch Dungeon, Arena und Yin & Yang (dgSpieler, yySpieler) und merkt Stages, Dao und Voraussetzungen.
   an/von: nur so viele Sekunden je Abschnitt am Spiel, sonst liegt es im Runes-Menü. ab: so spielt es erst ab dieser Ascension, davor wie aktiv. */
const PROFILE={aktiv:{reakt:0,hand:5,runen:.3,mine:.2},normal:{reakt:5,hand:3,runen:.35,mine:.2},halb:{reakt:2,hand:3,an:240,von:900},auto:{reakt:2,hand:3,runen:.3,mine:.2,an:60,von:900,ab:3}};
/* Fester Zufall für vergleichbare Läufe */
function saat(x){Math.random=()=>{x=x+0x6D2B79F5|0;let t=Math.imul(x^x>>>15,1|x);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function runBot(o){
 if(o.seed!==undefined)saat(o.seed);const PR=PROFILE[o.profil]||{reakt:0,hand:5};if(PR.runen){o.runen=PR.runen;o.mine=PR.mine;}
 const J={seed:o.seed,profil:o.profil,asc:[],tree:{},erst:{},kurve:[],wart:{},anteil:[],chal:{}};let kNext=0,ascC=0,ascD=0;const merk=(a,id,l,x)=>{if(o.json)J.tree[s.asc+a+id+'_'+l]=[Math.round(s.t),x];};
 const s=o.start?mergeState(o.start):newState(),t0=s.t;E=compute(s);const ende=performance.now()+(o.ms||50000);
 const ev=[],seen={},luecken=[],snaps=[],zeiten=[],kleinL=[];let gross=0,klein=0,grossN='Start',rekord=1,next=0,best=0,pressN=0,klicks=0,gekauft={};
 const H=()=>(s.t/3600).toFixed(2),f=x=>x<1e4?x.toFixed(1):x.toExponential(1);
 const G=k=>{const d=(s.t-gross)/60;if(d>=12)luecken.push([H(),'A'+s.asc,Math.round(d)+'min',grossN+' -> '+k]);gross=s.t;grossN=k;L(k);};
 const L=k=>{const d=(s.t-klein)/60;if(d>=8)kleinL.push([H(),'A'+s.asc,Math.round(d)+'min -> '+k]);klein=s.t;};
 const einmal=(k,g=true)=>{if(seen[k])return;seen[k]=1;if(g)G(k);else L(k);ev.push(H()+' '+k);};
 const minenHand=dt=>{const H=PR.hand*dt;for(let h=0;h<H;h++){if(h+1>H&&Math.random()>H-h)break;const m=s.mine,i=m.grid.findIndex(t=>t.hp>0&&t.k!=='g'&&t.k!=='x'||t.hp>0&&t.hp<E.dmg*8);if(i>=0)hit(s,i,E.dmg,true,null);}};
 let dgS=null,yyS=null,mst=0,mz=0,mA=0;const marken=[10,25,50,100,150,200,250,300,350,400,500,600,750,900,1000];if(o.alles)Object.assign(J,{dg:[],dao:[],bed:[],wand:[],ppk:[],start:Math.round(s.t)});let ppN=0;
 let SP=null,RP=null,spN=0;
 let engpass=null,okS=0,okT=0,okM=0;const engAus=[];let ascStart=o.start?s.t-s.ascT:0,wVor=0,cashAsc=0;let daoStart=ascStart,yyN=0;
 while(s.t-t0<o.std*3600&&performance.now()<ende){
  const dt=s.asc||s.t>7200?(o.dt||1):.5,z=(s.t%600)/600;
  const pause=PR.von&&s.asc>=(PR.ab||0),zu=pause?s.t%PR.von:0,da=(!pause||zu<PR.an)&&(!PR.reakt||s.t%PR.reakt<dt)&&!(J.block>s.t); // block: er spielt gerade eine Dao Challenge
  // Ab Ascension 7 hängt viel an den neuen Runen, bis alle entdeckt sind bleibt länger das Runes-Menü offen
  const rA=s.asc>=NEUAB&&neuZahl(s)<NEUE.length&&!pause?Math.max(o.runen,.6):o.runen;
  let akt='B';if(pause)akt=zu>=PR.an?'R':U.mine(s)&&zu>PR.an*.75&&s.mine.d<tiefeMax(s)?'M':'B';
  else if(U.runes(s)&&z<rA)akt='R';else if(U.mine(s)&&z<rA+o.mine&&s.mine.d<tiefeMax(s))akt='M';
  if(J.block>s.t)akt='B';
  s.mode=akt==='R'?'runes':'stats';step(s,dt,null);if(!s.chal)cashAsc=Math.max(cashAsc,s.st[0]);
  if(o.json){if(s.t>=kNext){kNext=s.t+30;const l=x=>+Math.log10(1+x).toFixed(3);J.kurve.push([Math.round(s.t),s.asc,l(s.ascPP),l(s.max[0]),l(s.life.credits),l(s.life.dust),l(s.trans),s.mine.d,l(E.luck),l(E.rps),...s.st.slice(1).map(l)]);}
   if(s.mode==='runes'&&typeof packKann==='function')for(const p of s.pools){const w=J.wart[p]||(J.wart[p]=[0,0]);w[0]+=dt;if(packKann(s,p)<Math.floor(E.rps*dt))w[1]+=dt;}}
  if(o.alles&&s.asc>=5){if(!dgS)dgS=dgSpieler(s,o);const g=s.dg;
   if(mA!==s.asc){mA=s.asc;mst=0;mz=s.t;}
   if(g.max>mst){if(s.t-mz>600)J.wand.push([s.asc,mst,Math.round(s.t-mz)]);for(const m of marken)if(m>mst&&m<=g.max)J.dg.push([s.asc,m,Math.round(s.t-ascStart),+Math.log10(dgW(s).dps).toFixed(2)]);mst=g.max;mz=s.t;}
   if(s.t>=ppN){ppN=s.t+300;J.ppk.push([s.asc,Math.round(s.t-ascStart),+Math.log10(1+s.ascPP).toFixed(2),g.max,s.yy.rang]);}
   if(da){dgS(s.t);if(s.asc>=6){if(!yyS)yyS=yySpieler(s,o);if(pause||s.t>=yyN){yyN=s.t+5;if(yyS(s.t))J.dao.push(Math.round(s.t-daoStart));}}}}
  if(o.alles&&s.asc>=7){if(!SP)SP=spaetSpieler(s,J,o);SP.sicht();if(!RP)RP=resSpieler(s,J,o);RP.sicht();if(da&&s.t>=spN){spN=s.t+5;SP.tu();RP.tu();}}
  if(!da){if(akt==='M')minenHand(dt);continue;}
  if(akt==='B'){
   const off=TREE.filter(n=>treeOffen(s,n)&&(s.tree[n.id]||0)<(n.max||1)).map(n=>lvCost(n,s.tree[n.id]||0));
   const need=off.length?Math.min(...off):Infinity;
   if(!s.chal){
    const g=frostGain(s),schnitt=g/Math.max(1,s.runT);if(s.runT>20)best=Math.max(best,schnitt);
    if(g>=1&&s.runT>45&&(s.frost+g>=need&&g>.2*need||s.runT>150&&schnitt<best*.85&&g>s.ascPP*.02||s.runT>900)){winter(s);best=0;klicks++;einmal('Prestige 1');}
   }
   // Challenge versuchen, höchstens 20 min
   if(s.asc>=2&&s.tree.f12&&!s.chal&&o.chal!==false&&!(s.chalPause>s.t)){const c=CHAL.filter(c=>c.asc<=s.asc&&chalZiel(s,c)&&chalZiel(s,c)<cashAsc/1e2).sort((a,b)=>chalZiel(s,a)-chalZiel(s,b))[0];if(c){winter(s);chalStart(s,c.id);s.chalSeit=s.t;ev.push(H()+' Start '+c.id);}}
   if(s.chal&&s.t-s.chalSeit>1200){ev.push(H()+' FEHLSCHLAG '+s.chal.id+(s.chalDone[s.chal.id]||0)+' '+f(s.st[0]));chalEnde(s);s.chalPause=s.t+3600;}
   const c0=s.st[0];
   let plan=false;if(!s.chal&&s.runT>45&&need<Infinity){s.st[0]+=cashRate(s)*45;const g=frostGain(s);plan=s.frost+g>=need&&g>.2*need;s.st[0]=c0;}
   if(s.chal){const zi=chalZiel(s,CHAL.find(c=>c.id===s.chal.id));if(zi&&c0+cashRate(s)*60>=zi)plan=true;}
   if(!plan&&!(SP&&SP.ewig())&&(s.asc<ETERNITY.ab||s.chal||s.ewig>=(o.ewig||20)))for(let i=STATS.length-1;i>=1;i--){if(!U.stat(s,i))continue;const k=tierMax(s,i);if(k<0)continue;const g=btnGain(s,i,k);
    if(U.auto(s,i)&&g<s.st[i]*.5)continue;if(g>=s.st[i]*(i===1?.12:o.th||3)){press(s,i,k);pressN++;break;}}
  }
  if(akt==='M')minenHand(dt);
  // Käufe: alles Bezahlbare, billigstes zuerst
  for(const n of TREE)while(buyTree(s,n.id)){gekauft.tree=(gekauft.tree||0)+1;G(n.n+' '+s.tree[n.id]);merk('t',n.id,s.tree[n.id],s.ascPP);if(s.tree[n.id]===1)ev.push(H()+' A'+s.asc+' '+n.n);}
  if(U.mine(s))for(const u of FORGE){let v=s.mine.up[u.id]||0;while((!u.ref||forgeAuto(s,u))&&buyForge(s,u.id)){klicks++;L(u.n);merk('m',u.id,s.mine.up[u.id],s.life.credits-ascC);}if(!v&&s.mine.up[u.id])einmal('Mine '+u.n);}
  for(const u of DUSTUP){let v=s.dustUp[u.id]||0;while(buyDust(s,u.id)){klicks++;L(u.n);merk('d',u.id,s.dustUp[u.id],s.life.dust-ascD);}if(!v&&s.dustUp[u.id])einmal('Dust '+u.n);}
  for(const a of ACH)while(achHol(s,a.id)){klicks++;G('Ach '+a.id+s.ach[a.id]);}
  if(s.wth&&!s.wth.hit&&Math.random()<.05){s.wth.hit=true;s.wcaught++;}
  // Condense verbraucht nur Dust und Kopien über dem Cap. Mit Overcap prüft der Bot wie ein Spieler die Vorschau
  if(s.asc>=COND.ab&&o.cond!==0&&condPlus(s)>=Math.max(1,s.cond*(o.cond||1))&&(!ocStaerke(s)||condVorschau(s).schlecht>.75)){condense(s);ev.push(H()+' Condense '+f(s.cond));einmal('Condense');}
  // Ab Ascension 9 lohnt Condense trotz verlorenem Overcap, sobald viel zusammengekommen ist. Vorher wartete der Bot bis zum Siegel und bekam den ganzen Gewinn auf einmal
  if(zenDa(s)&&o.cond!==0&&condPlus(s)>=Math.max(1,s.cond*(o.condz||1e3))){condense(s);ev.push(H()+' Condense '+f(s.cond));}
  if(zenDa(s)&&!siegelHat(s,'constellation')&&s.cond<1e43&&s.cond+condPlus(s)>=1e43)condense(s);
  if(s.asc>=TRANS.ab)s.transAn=.5;
  if(s.asc>=FUSION.ab)for(const id in s.runes)while(fusioniere(s,id)){klicks++;einmal('Fusion '+runeDef(id).n+s.fusion[id],false);}
  {const al=POOLS.map((_,p)=>p).filter(p=>U.pool(s,p)),zahlt=typeof packKann==='function'?al.filter(p=>packKann(s,p)>=E.rps*2):al,av=zahlt.length?zahlt:al,neu=s.asc>=NEUAB?av.filter(p=>POOLS[p].runes.some(d=>d.ex.asc&&!s.neu[d.id])):[],leer=av.filter(p=>POOLS[p].runes.some(d=>!d.ex.asc&&(s.runes[d.id]||0)<runeCap(s,d.id))),off=leer.length?leer:neu.length?neu:av.filter(p=>POOLS[p].runes.some(d=>!(d.ex.asc>s.asc)&&(s.runes[d.id]||0)<runeCap(s,d.id)));
   // Vor Ascension 7 gehört jede zweite Viertelstunde den Packs, in denen bald eine Fusion fällig ist. Seit Condense die Runen behält, säße der Bot sonst auf dem Pack mit der letzten seltenen Rune fest
   const fus=s.asc>=FUSION.ab&&s.asc<NEUAB&&Math.floor(s.t/900)%2?av.filter(p=>POOLS[p].runes.some(d=>!d.ex.asc&&(s.fusion[d.id]||0)<FUSION.max&&(fusKosten(s,d.id)-fusUeber(s,d.id))/(E.rps*rollChance(d,E.luck))<600)):[];
   const n=U.hands(s),l=(fus.length?fus:off.length?off:av.slice()).sort((a,b)=>b-a);const dreh=Math.floor(s.t/1200)%Math.max(1,l.length);s.pools=[...l.slice(dreh),...l.slice(0,dreh),...(fus.length?off.filter(p=>!l.includes(p)):[])].slice(0,n);if(!s.pools.length)s.pools=[0];}
  for(const id in s.disc)if(!seen['r'+id]){seen['r'+id]=1;J.erst[id]=Math.round(s.t);G('Rune '+runeDef(id).n);if(runeDef(id).x>1e4)ev.push(H()+' Rune '+runeDef(id).n);}
  for(const id in s.runes){const k='c'+s.asc+id;if(!seen[k]&&s.runes[id]>=runeCap(s,id)){seen[k]=1;L('voll '+id);}}
  if(U.mine(s)){if(s.mine.d!==wVor){wVor=s.mine.d;if(wVor%5===0)L('Tiefe '+wVor);}ORES.forEach(x=>{if((x.asc||0)<=s.asc&&s.mine.d>=x.ab&&s.mine.d>1)einmal('Erz '+x.n);});}
  if(U.runes(s))einmal('Runes');for(const k in s.chalDone){einmal('Chal '+k+s.chalDone[k]);const c=k+s.chalDone[k];if(!J.chal[c])J.chal[c]=[s.asc,Math.round(s.t-ascStart)];}
  while(s.max[0]>=rekord*10){rekord*=10;L('Cash');}
  // Was fordert die nächste Ascension zuletzt? Zeit je Voraussetzung, dazu Overkill über die Zeit an der Front
  if(U.mine(s)&&s.mine.d<tiefeMax(s)){const v=overkill(tileHP(s.mine.d));okS+=v*dt;okT+=dt;okM=Math.max(okM,v);}
  if(ASC[s.asc]){if(!engpass)engpass={};ascFordert(s).forEach((x,i)=>{if(x.ok&&engpass[i]===undefined)engpass[i]=s.t;});}
  if(o.tiefen)for(const d of o.tiefen)if(s.mine.d>=d)einmal('T'+d);
  if(ascBereit(s)){const engZeit={...engpass};{const[p,m]=[engpass[0],engpass[1]].map(x=>x??s.t),h=x=>(x/3600).toFixed(2);engAus.push(`A${s.asc+1} PP ${h(p)} Tiefe ${h(m)} nurMine ${h(Math.max(0,m-p))} okMittel ${(okS/Math.max(1,okT)).toFixed(2)} okMax ${okM.toFixed(2)}`);engpass=null;okS=okT=okM=0;}zeiten.push([`A${s.asc+1}`,H(),'Dauer '+((s.t-ascStart)/3600).toFixed(2)]);J.asc.push(Math.round(s.t));if(o.dump&&o.json&&(s.asc===6||s.asc===7))J['s'+(s.asc+1)]=JSON.parse(JSON.stringify(s));if(o.alles)J.bed.push([s.asc+1,...ascFordert(s).map((x,i)=>Math.round((engZeit[i]??s.t)-ascStart))]);{const v={};jederBonus(s,(k,f,n,g)=>{if(g==='Runes')v[k]=(v[k]||0)+Math.log10(f);});J.anteil.push(v);}ascend(s);if(s.asc===6)daoStart=s.t;ascStart=s.t;ascC=s.life.credits;ascD=s.life.dust;cashAsc=0;G('ASCENSION '+s.asc);ev.push(H()+' === ASC '+s.asc);best=0;rekord=1;wVor=0;}
  if(s.t>=next){next+=(o.takt||1800);snaps.push([H(),'A'+s.asc,s.st.map(f).join(' '),'W'+s.winters,'PP'+f(s.ascPP),'L'+f(E.luck),'R'+f(E.rps),'D'+s.mine.d,'MC'+f(s.life.credits),'Dust'+f(s.life.dust),'T'+f(s.trans),'Cond'+f(s.cond)+' n'+s.condN,'Ores'+f(s.life.ores),'Boni c'+f(E.cash)+' m'+f(E.mult)+' r'+f(E.rebirth)+' s'+f(E.super)+' e'+f(E.evo)+' all'+f(E.all)+' pp'+f(E.frost)+' mc'+f(E.credit)+' d'+f(E.dust)+' dmg'+f(E.dmg)+' dr'+f(E.drill)+' re'+f(E.respawn)].join(' | '));}
  if(o.halt!==undefined&&s.asc>=o.halt&&!(o.dao&&s.yy.rang<o.dao)&&!(o.ewig&&s.ewig<o.ewig))break;
 }
 if(s.t-gross>720)luecken.push([H(),'A'+s.asc,Math.round((s.t-gross)/60)+'min',grossN+' -> (Ende der Messung)']);
 if(o.json){if(o.dump){s.kampf=null;J.s=s;}J.t=Math.round(s.t);J.stand=s.asc;J.max=s.max.map(x=>+Math.log10(1+x).toFixed(1));J.fertig=o.halt===undefined?1:+(s.asc>=o.halt);J.luecke=luecken.map(x=>[+x[0],x[1],parseInt(x[2]),x[3]]);return JSON.stringify(J);}
 if(o.dump){s.kampf=null;return JSON.stringify(s);}
 return[`### runen ${o.runen} mine ${o.mine}: ${H()} h, A${s.asc}`,'ASC: '+zeiten.map(x=>x.join(' ')).join('; ')+(s.asc<(o.halt||3)?` | A${s.asc} seit ${((s.t-ascStart)/3600).toFixed(2)} h: ${s.asc<3?ascFordert(s).map(x=>f(x.hat)+'/'+f(x.soll)).join(', '):''}`:''),
  'ENGPASS: '+engAus.join('; '),`Prestiges ${s.winters}, Drücke ${pressN}, Kauf/Fuse/Claim-Klicks ${klicks}`,
  'LÜCKEN groß >=12: '+(luecken.map(x=>x.join(' ')).join('; ')||'keine'),'LÜCKEN klein >=8: '+(kleinL.map(x=>x.join(' ')).join('; ')||'keine'),o.ev?'EREIGNISSE: '+ev.join('; '):'',o.snap?snaps.join('\n'):''].filter(Boolean).join('\n');
}
