/* Spielt die Systeme ab Ascension 8 (runBot mit alles): Reforge, Eggs und Companions, Unique Runes, Reinforcement, Dao Challenges.
   Nur Handlungen, die ein Spieler auch hat, und nur während er am Spiel ist. o.ohne: Liste abgeschalteter Systeme (comp, uni, rf, dao, rueck, geo).
   Dao Challenges spielt er wirklich durch, mit Reaktionszeit und Fehlgriffen. Die Zeit dafür fehlt ihm beim Rollen (J.block). */
function resNeuJ(){return{ref:{},vari:{},geo:{},comp:{},hatch:{},uni:{},rf:{},dao:[],daoZ:0,sig:{},ewz:{},baum:{},ewig100:0,rbZ:{},pp9:0};}
/* Ein Versuch einer Dao Challenge. o.reakt Sekunden Reaktion, o.fehl Anteil falscher Eingaben. Gibt [geschafft, Sekunden] zurück. */
function dcBot(s,i,o={}){const r=dcStart(s,i);if(!r)return[0,0];const R=o.reakt||.5,F=o.fehl??.03;let z=0;const dt=.05;
 const tipp=a=>{dcTipp(s,r,Math.random()<F?1-a:a);z=R*(.7+.6*Math.random());};
 while(!r.ende&&r.t<1200){dcTick(s,r,dt);if((z-=dt)>0||r.ende)continue;const p=r.p;
  if(r.art==='balance'){const d=p.x-p.m;if(d>p.w*.45&&p.a===1)tipp(0);else if(d<-p.w*.45&&p.a===0)tipp(1);}
  else if(r.art==='flow'){const d=p.z-p.x,a=Math.abs(d)<.02?2:d>0?1:0;if(a!==p.a&&(Math.abs(d)>.04||a===2)){dcTipp(s,r,a);z=R;}}
  else if(r.art==='mirror'){if(p.zeigt<0&&!(p.warte>0))tipp(DCP.mirror.loesung(p)[p.ein.length]);}
  else{ // Control: jetzt wechseln, wenn der Rest der Zeit genau bis zum Ziel reicht
   const ziel=p.x+(p.a?1:-1)*p.v*p.t,d=p.z-Math.max(-1,Math.min(1,ziel)),richtig=p.a?d<0:d>0;if(p.n>0&&richtig){const um=p.x-(p.a?1:-1)*p.v*p.t;if(p.a?um<=p.z+.03&&um>=p.z-.12||um>p.z:um>=p.z-.03&&um<=p.z+.12||um<p.z)tipp(1-p.a);}}}
 return[r.ende===1?1:0,r.t];}
function resSpieler(s,J,o={}){
 const S=J.res=resNeuJ(),aus=new Set(o.ohne||[]),pr=PROFILE[o.profil]||{},reakt={aktiv:.5,normal:.65,halb:.7,auto:.8}[o.profil]||.6;let daoP=0;
 const m=(l,k)=>{if(l[k]===undefined)l[k]=Math.round(s.t);};
 const sicht=()=>{if(!resDa(s))return;const g=s.dg,C=g.comp;for(let i=1;i<=s.res.ref;i++)m(S.ref,i);VARI.forEach((_,i)=>{if(variMenge(s,i))m(S.vari,i);});GEO.forEach((_,i)=>{if(s.res.geo[i])m(S.geo,i);});
  for(const id in C.hat)m(S.comp,id);C.hN.forEach((n,r)=>{if(n)m(S.hatch,r);});for(const id in s.res.uni.hat)m(S.uni,id);for(let i=1;i<=g.rfS.n;i++)m(S.rf,i);if(s.ewig>=100&&!S.ewig100)S.ewig100=Math.round(s.t);
  for(const id in s.zen.sig)m(S.sig,id);for(const e of[110,125,140,150,160,175,190,200])if(s.ewig>=e)m(S.ewz,e);for(const n of TREE)if(n.asc===9&&s.tree[n.id])m(S.baum,n.id);
  for(const x of[25,30,35,40,41])if(g.rb>=x)m(S.rbZ,x);if(!S.pp9&&s.asc===8&&ASC[8]&&s.ascPP>=ASC[8].pp)S.pp9=Math.round(s.t);};
 /* Was ein Begleiter gerade wert ist: im Dungeon, solange noch Rebirths offen sind, danach Prestige Points und Mining Credits */
 const wert=c=>{const w=compWerte(c,s.dg.comp.hat[c.id].lv),dg=s.dg.rb<RB.max?1:.1,G={credit:1,frost:1,luck:.6,speed:.6,bulk:.6,dust:.2,dmg:dg,hp:dg*.5,def:dg*.2,cd:dg*.5,coin:dg*.3};let v=0;
  for(const t of['m','d'])for(const k in w[t]||{})v+=(t==='m'&&k==='dmg'?.2:G[k]||.1)*Math.log(w[t][k]);for(const k in w.x||{})v+=k==='kills'||k==='hits'?dg*.4*w.x[k]:k==='skip'?.05:.3*Math.log(w.x[k]);return v;};
 const tu=()=>{if(!resDa(s))return;const g=s.dg,C=g.comp;
  if(aus.has('rueck'))RUECK.ab=99;
  while(!aus.has('ref')&&reforge(s));
  if(!aus.has('comp')){C.auto=mi(s,'chA')?1:0;for(let i=0;i<hatchSlots(s);i++)if(!C.slot[i]){const r=C.hN.reduce((a,b)=>a+b,0)<20?C.egg.findIndex(n=>n>0):eggWahl(s);if(r>=0)eggLegen(s,i,r);}
   compAlleXP(s);const l=COMP.filter(c=>C.hat[c.id]).sort((a,b)=>wert(b)-wert(a)).slice(0,compSlots(s));for(const c of l)if(!C.eq.includes(c.id)){for(const id of C.eq.slice())if(!l.some(x=>x.id===id)||C.eq.length>=compSlots(s)&&!l.some(x=>x.id===id))compSetzen(s,id);compSetzen(s,c.id);}
   for(let i=0;i<30;i++){const x=C.eq.filter(id=>C.hat[id].lv<compMax()).sort((a,b)=>compPreis(a,C.hat[a].lv)-compPreis(b,C.hat[b].lv))[0];if(!x||!compLevel(s,x))break;}
   // Fehlt nur noch das Siegel, zählt jedes Level gleich viel: das billigste zuerst
   if(zenDa(s)&&!siegelHat(s,'companion'))for(let i=0;i<60;i++){const x=Object.keys(C.hat).filter(id=>C.hat[id].lv<compMax()).sort((a,b)=>compPreis(a,C.hat[a].lv)-compPreis(b,C.hat[b].lv))[0];if(!x||!compLevel(s,x))break;}}
  if(!aus.has('uni')){const u=s.res.uni,ord=['ascendant','prosperity','excavation','resonance','incubation','equilibrium','reliquary','eternity','dominion','fortune','salvage'];if(!ewVoll(s))ord.unshift('eternity');if(s.yy.fluss.t&&flussBoni(s.yy).nt<14&&s.asc>=9)ord.splice(3,0,'equilibrium');
   const l=ord.filter((id,i)=>u.hat[id]&&ord.indexOf(id)===i).slice(0,uniSlots(s));if(l.some(id=>!u.eq.includes(id))){for(const id of u.eq.slice())if(!l.includes(id))uniSetzen(s,id);for(const id of l)if(!u.eq.includes(id))uniSetzen(s,id);}}
  if(!aus.has('rf')&&rfDa(s)){for(let i=0;i<9;i++){const l=Object.values(g.eq).map(id=>dgHat(s,id)).filter(it=>it&&behaeltE(it)&&(it.rf||0)<RF.max).sort((a,b)=>rfPreis(a)-rfPreis(b)||b.e-a.e);if(!l.length||!reinforce(s,l[0].id))break;}}
  if(g.rb>=RBAB){g.rbBis=41;g.autoRb=autoRbFrei(g)?1:0;}
  const dn=s.res.dao.n<DAOCH.length?s.res.dao.n:DAOCH.length+s.res.dao.m;
  if(!aus.has(dn<DAOCH.length?'dao':'zdao')&&!aus.has('dao')&&daoFrei(s,dn)&&s.t>=daoP&&!(J.block>s.t)){const i=dn,[ok,z]=dcBot(s,i,{reakt});S.dao.push([i+21,ok,Math.round(z),Math.round(s.t)]);S.daoZ+=z;J.block=s.t+z;daoP=J.block+(pr.von||600);}
 };
 return{sicht,tu};}
