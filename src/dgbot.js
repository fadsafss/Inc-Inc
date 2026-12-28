/* Spielt nur den Dungeon mit den echten Regeln: echte Drops, Würfe, Coins, Gems und Preise.
   o.art: bal | off | def (Equip-Best-Vorliebe) | klug (wechselt bei Bedarf) | afk (schaut nur alle 30 min herein) | boss (farmt an Wänden den letzten Boss)
   o.perm: so viele permanente Funde je Art von Anfang an. Arena alle 30 min dreimal rund um die passende Schwierigkeit. */
function arenaProbe(w,i){const a={i,t:0,hp:w.hp,dmg:0,w};for(let t=1;t<=ARENA.dauer;t++){a.t=t;a.dmg=w.dps*t;if(t===ARENA.dauer)break;a.hp-=arenaTreffer(a);if(a.hp<=0)break;}return{t:a.t,p:arenaPunkte(a)};}
/* Beste Schwierigkeit für diese Werte und die höchste, die man ganz übersteht */
function arenaBeste(w,bis){let b=null,voll=0;for(let st=5;st<=bis;st+=5){const v=arenaProbe(w,st);if(v.t>=30)voll=st;if(!b||v.p>b.p)b={...v,st};}return{...b,voll};}
function runDungeon(o){
 const s=o.start?mergeState(o.start):newState();s.asc=Math.max(5,s.asc);s.ascPP=1e99;E=compute(s);const g=s.dg,art=o.art||'klug',ende=performance.now()+(o.ms||40000),aus=[`== ${art}${o.perm?' perm '+o.perm:''}`],ziele=[10,25,50,100,150,200,250,350,400,450,500,650,750,850,1000,1100,1250,1500,1750,2000],f=x=>x<1e4?x.toFixed(1):x.toExponential(1).replace('e+','e');let zi=0,t=0,wand=0,vm=1,skips=0,kampfN=[0,0],kampfB=[0,0],kc=0,cm=0;const waende=[];
 for(const p of PERM)if(o.perm)g.perm[p.id]=CHEST.map((_,i)=>i<o.perm?1:0);
 const dt=.5,schau=art==='afk'?1800:30;
 const kaufe=()=>{for(let n=0;n<400;n++){const l=[...DUPS.filter(u=>dgUpKauf(s,u)).map(u=>[lvCost(u,g.up[u.id]||0),()=>dgBuy(s,u.id)]),...Object.values(g.eq).map(id=>dgHat(s,id)).filter(it=>dgItemUp(s,it)&&it.l0>=g.max-20).map(it=>[iPreis(it),()=>dgUpItem(s,it.id)])].sort((a,b)=>a[0]-b[0]);if(!l.length)break;l[0][1]();}
  CHEST.forEach((_,c)=>dgOpen(s,c,g.chests[c]));for(const u of DRUP)while(g.gems>lvCost(u,g.rup[u.id]||0)*2&&dgBuyR(s,u.id));g.rollt=1;
  if(s.asc>=6&&!g.ar){for(let r=7;r>4;r--)for(const[k]of SLOTS){const it=g.eq[k]&&dgHat(s,g.eq[k]);if(it&&(it.e||0)<r&&it.l0>=g.max-60&&g.sto[it.t+':'+r])eAn(s,it.id,r);}
   while(g.tok>=1){const l=Object.values(g.eq).map(id=>dgHat(s,id)).sort((a,b)=>(a.e||0)-(b.e||0));if(!l.length||(l[0].e||0)>=7)break;for(let i=0;i<25;i++)eWurf(s,l[0]);}}};
 while(t<o.std*3600&&performance.now()<ende&&g.max<(o.bis||1100)){const k0=g.life.kills,b0=g.life.boss;dgStep(s,dt,null);t+=dt;
  if(g.life.boss>b0)kampfB[0]+=g.life.boss-b0;kampfN[0]+=g.life.kills-k0;
  if(g.skip){skips+=g.skip.n;g.skip=null;}
  if(ascBereit(s)){ascend(s);s.ascPP=1e99;}
  if(o.rb!==undefined&&rbGeht(s)){const L=o.log||(o.log={t:0,k:0,tok:0,c:0});aus.push(`RB ${g.rb+1} bei Stage ${g.max}: ${((t-L.t)/3600).toFixed(1)} h, gesamt ${(t/3600).toFixed(1)} h, Kills ${g.life.kills-L.k}, Chests ${g.life.chests-L.c}, Stones ${g.tokG-L.tok}, Würfe ${g.eN}, je Rarity ${g.eStat.join('/')}, getragen ${SLOTS.map(([k])=>g.eq[k]?dgHat(s,g.eq[k]).e||0:'-').join('')}, Lager ${Object.entries(g.sto).map(x=>x.join('x')).join(' ')||'-'}, dps ${f(dgW(s).dps)}, Preis/Coins ${f(ePreis(s,5))}/${f(g.coins)}, Bestiary ${Object.entries(g.best.f).map(([k,v])=>k+v.toFixed(2)).join(' ')}`);
   if(g.rb>=o.rb)break;L.t=t;L.k=g.life.kills;L.tok=g.tokG;L.c=g.life.chests;dgRebirth(s);kaufe();vm=g.max;wand=t;}
  if(g.max>vm){if(t-wand>3600)waende.push(`${vm}: ${((t-wand)/3600).toFixed(1)} h`);vm=g.max;wand=t;if(g.farm){g.farm=0;dgStufe(s,g.max);}}
  if(art==='boss'){if(t-wand>600&&!g.farm&&g.max>10){dgStufe(s,Math.floor((g.max-1)/10)*10);g.farm=1;}else if(g.farm&&t%1200===0){g.farm=0;dgStufe(s,g.max);}}
  if(t%schau===0)kaufe();
  if(t%(schau*4)===0){g.prio=art==='off'||art==='def'?art:art==='klug'||art==='afk'?(schutz(dgW(s).def,stufeKraft(g.max))>.75?'off':'bal'):'bal';dgEquipBest(s);if(dgPlatz(g)>g.platz*.7)for(const it of dgFreie(s))dgSell(s,it.id);}
  if(t%1800===0&&!g.ar){const st=arenaBeste(dgW(s),arenaMax(g)).st;for(const d of[-5,0,5]){arenaStart(s,st+d);while(g.ar){dgStep(s,.5,null);t+=.5;}t=Math.ceil(t);}g.rollt=1;}
  while(zi<ziele.length&&g.max>=ziele[zi]){const st=ziele[zi++],w=dgW(s),fe=feind(st-1||1),bo=feind(Math.ceil(st/10)*10),gew=JSON.stringify(g.eq),pr=g.prio,P={};
   for(const x of['off','bal','def']){g.prio=x;P[x]=dgWerte(s,dgBest(s));}g.prio=pr;
   const probe=x=>{const b=arenaBeste(P[x],arenaMax(g));return`${x} St. ${b.st} ${b.t} s, voll bis ${b.voll} ${f(b.p)}`;};
   aus.push(`${String(st).padStart(4)} ${(t/3600).toFixed(1).padStart(5)}h dps ${f(w.dps)} kill ${(fe.hp/w.dps).toFixed(2)}s boss ${(bo.hp/w.dps).toFixed(1)}s hp ${f(w.hp)} red ${(100*schutz(w.def,stufeKraft(st))).toFixed(0)}% tod in ${(w.hp/(fe.sd*(1-schutz(w.def,fe.kraft))/1.5)).toFixed(0)}s cd ${w.cd.toFixed(1)} as ${w.as.toFixed(1)} cc ${w.cc.toFixed(2)} | coins/h ${f((g.life.coins-cm)/Math.max(.1,t/3600-kc))} up ${['dmg','hp','def'].map(k=>g.up[k]||0).join('/')} gems ${f(g.life.gems)} score ${f(gearScore(s))} rar ${Object.values(g.eq).map(id=>dgHat(s,id).r).join('')} perm ${PERM.map(p=>permZahl(g,p.id)).join('')} runen ${DRUNE.map(r=>Math.floor(9*Math.min(1,(g.runen[r.id]||0)/r.cap))).join('')} kills ${g.life.kills} tode ${g.life.tode} skips ${skips} | arena ${f(g.arena.best)} St.${g.arena.wahl}\n       probe ${probe('off')} | ${probe('bal')} | ${probe('def')}`);kc=t/3600;cm=g.life.coins;}}
 aus.push('Wände über 1 h: '+(waende.join(', ')||'keine'));{const w=dgW(s),b=feind(Math.ceil(g.max/10)*10),r=1-schutz(w.def,b.kraft);aus.push(`Stand: Boss-Kampf ${(b.hp/w.dps).toFixed(1)} s, Tod nach ${(w.hp/Math.max(1e-9,b.sd*r/1.5-w.hp*DCFG.regen)).toFixed(1)} s, Items ${Object.entries(g.eq).map(([k,id])=>{const i=dgHat(s,id);return k+' '+DRAR[i.r].n[0]+i.l0+'+'+i.u;}).join(', ')}, voll ${g.voll} inv ${g.inv.length} up ${['dmg','hp','def','as','cc','cd','coin','rs'].map(k=>g.up[k]||0).join('/')} coins ${f(g.coins)} gems ${f(g.gems)}`);}
 aus.push(`Ende: Stage ${g.max} nach ${(t/3600).toFixed(1)} h, Highscore ${f(g.arena.best)}`);return aus.join('\n');}

/* Vergleicht Builds bei gleichem Aufwand: je Stufe dieselben zufälligen Drops, dieselben Upgrades und Runen, nur die Auswahl unterscheidet sich. */
function runBuilds(){const aus=[];for(const st of[25,50,100,250,500,750,1000]){const sum={};for(let lauf=0;lauf<12;lauf++){const s=newState();s.asc=5;const g=s.dg;g.max=g.stufe=st;const l=Math.max(0,Math.round(st*.42));for(const k of['dmg','hp','def'])g.up[k]=l;g.up.as=Math.min(40,st/6|0);g.up.cc=Math.min(30,st/8|0);g.up.cd=Math.min(100,st/4|0);
  for(const[i,r]of DRUNE.entries())g.runen[r.id]=Math.max(0,Math.round(r.cap*Math.min(1,st/(60+30*i))));
  for(const t in DTYP)for(let i=0;i<8;i++){const it=dgItem(s,Math.max(1,st-Math.floor(Math.random()*8)),t);it.u=Math.round(iMax(it)*.7);g.inv.push(it);}
  for(const x of['off','bal','def']){DPRIO.off[1]=.97;DPRIO.def[1]=.06;g.prio=x;const w=dgWerte(s,dgBest(s)),v=arenaBeste(w,st+200),a=sum[x]||(sum[x]={dps:0,ehp:0,t:0,p:0,b:0,v:0,z:0});a.dps+=Math.log10(w.dps)/12;a.ehp+=Math.log10(ehp(w,stufeKraft(st)))/12;a.t+=v.t/12;a.b+=v.st/12;a.v+=v.voll/12;a.p+=Math.log10(v.p)/12;a.z+=arenaProbe(w,st).t/12;}}
  for(const x in sum){const a=sum[x];aus.push(`${String(st).padStart(4)} ${x} dps 1e${a.dps.toFixed(1)} ehp 1e${a.ehp.toFixed(1)} überlebt auf eigener Stufe ${a.z.toFixed(0)} s, ganz bis ${a.v.toFixed(0)}, beste ${a.b.toFixed(0)} mit ${a.t.toFixed(0)} s, Punkte 1e${a.p.toFixed(2)}`);}}
 return aus.join('\n');}
