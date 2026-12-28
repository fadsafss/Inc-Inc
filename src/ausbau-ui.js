/* ==========================================================================
   OBERFLÄCHE ZUM AUSBAU: Milestones, Auto Equip, Loadouts, Auto Sell.
   Steht vor ui.js: hier nur Definitionen, ausgeführt wird erst beim Rendern. Die Regeln stehen in ausbau.js.
   ========================================================================== */
/* Knopf, der gedrückt aussieht, wenn an */
const wk=(a,v,n,an,x='')=>`<button data-a="${a}" data-v="${v}" aria-pressed="${!!an}"${x}>${n}</button>`;
/* Gesperrter Bereich: Name und nötiger Zähler */
const mileZu=id=>`<p class="mzu">${sym('schloss','mini')}${MILE[id].m.l.find(x=>x[1]===id)[2]} <small>${kurz(MILE[id].m.wert(s))} / ${kurz(MILE[id].z)} ${MILE[id].m.n}</small></p>`;

/* ---- Milestones (Reiter in Achievements) ---- */
let fSicht='ach';
function vMiles(){return`<div class="lateCols">${MILES.filter(m=>m.da(s)).map(m=>{const w=m.wert(s),next=m.l.find(x=>!mi(s,x[1]));
 return`<section class="pane"><div class="fuseTitle"><h3>${m.n}</h3><span class="mint">${kurz(w)}</span></div>${m.l.map(([z,id,n])=>{const hat=mi(s,id);return`<div class="milestone ${hat?'hit':next&&next[1]===id?'next':''}">${sym(hat?'ok':'schloss')}<span>${n}<small>${kurz(z)}</small></span></div>${next&&next[1]===id?bar('mile:'+m.id):''}`;}).join('')}</section>`;}).join('')||'<p class="muted">Noch keine Milestones</p>'}</div>`;}

/* ---- Equipment: Loadouts und Automation ---- */
let gSicht='inv';
const GSICHT=[['inv','Inventar'],['lo','Loadouts'],['auto','Automation']];
function dgLoadouts(){const g=s.dg,w=dgW(s),p=stufeKraft(g.stufe),jetzt=[w.dps,ehp(w,p),gearScore(s)];
 return`<div class="dgups lo">${g.lo.map((l,i)=>{if(!loFrei(s,i))return`<section class="pane">${mileZu('lo'+(i+1))}</section>`;
  const voll=loVoll(s,i),eq=loEq(s,i),n=voll&&dgWerte(s,eq),neu=voll&&[n.dps,ehp(n,p),Object.values(eq).reduce((a,id)=>a+iScore(dgHat(s,id)),0)],f=loFehlt(s,i);
  return`<section class="pane${g.loAkt===i?' running':''}"><div class="fuseTitle"><input data-c="loName" data-i="${i}" value="${l.n.replace(/[&"<>]/g,c=>`&#${c.charCodeAt(0)};`)}" maxlength="16" aria-label="Name von Loadout ${i+1}">${g.loAkt===i?sym('ok','mini'):''}</div>
  <div class="loslots">${SLOTS.map(([k,name])=>{const it=l.eq[k]&&dgHat(s,l.eq[k]);return`<span title="${it?itemName(it):name}" style="--r:${it?DRAR[it.r].c:'var(--rand)'}">${it?gearIcon(it):''}</span>`;}).join('')}</div>${f?`<p class="muted">${f} ${f>1?'Items fehlen':'Item fehlt'}</p>`:''}
  ${voll?`<dl class="fliste dgwerte">${['DPS','Effektive Health','Gear Score'].map((n,j)=>dgZeile(n,kurz(neu[j]),Math.abs(neu[j]/jetzt[j]-1)<.005?'':` <i class="${neu[j]>jetzt[j]?'mint':'dgrot'}">${faktor(neu[j]/jetzt[j])}</i>`)).join('')}${l.ae?dgZeile('Auto Equip',AEQ[l.ae.art][0]):''}</dl>`:'<p class="muted">Leer</p>'}
  <div class="wahl"><button data-a="loLaden" data-v="${i}"${voll&&!g.ar?'':' disabled'}>Laden</button><button data-a="loSave" data-v="${i}"${g.ar?' disabled':''}>Speichern</button><button data-a="loLeer" data-v="${i}"${voll?'':' disabled'}>Leeren</button></div></section>`;}).join('')}
 <section class="pane">${mi(s,'loar')?`<h3>Arena</h3><div class="wahl"><small>Loadout wechseln</small>${wk('loAr','1','An',g.loAr)}${wk('loAr','','Aus',!g.loAr)}</div><div class="wahl">${g.lo.map((l,i)=>wk('loArI',i,l.n.replace(/[&<>]/g,''),g.loArI===i)).join('')}</div>`:mileZu('loar')}</section></div>`;}
function dgAutomation(){const g=s.dg,v=g.vf,plus=mi(s,'aeplus');
 return`<div class="dgkampf gleich"><section class="pane"><div class="fuseTitle"><h3>Auto Equip</h3>${mi(s,'ae')?wk('aeAn',g.ae.an?'':'1',g.ae.an?'An':'Aus',g.ae.an,' class="klein"'):''}</div>${!mi(s,'ae')?mileZu('ae'):`<div class="wahl">${Object.entries(AEQ).filter(([,x])=>!x[1]||plus).map(([k,x])=>wk('aeArt',k,x[0],aeArt(s)===k)).join('')}</div>
  ${aeArt(s)==='eigen'?Object.entries(AEW).map(([k,n])=>`<div class="wahl"><small>${n}</small>${[0,1,2,3].map(x=>wk('aeW',k+':'+x,x,(g.ae.w[k]||0)===x)).join('')}</div>`).join(''):''}${plus?'':mileZu('aeplus')}`}</section>
 <section class="pane"><h3>Auto Sell</h3>${!mi(s,'verk')?mileZu('verk'):`<div class="wahl">${DRAR.map((r,i)=>`<button style="color:${r.c}" data-a="dgVerk" data-v="${i}" aria-pressed="${!!g.verk[i]}">${r.n}</button>`).join('')}</div>
  <div class="wahl"><small>Mögliche Upgrades</small>${wk('vfB','1','Behalten',v.besser)}${wk('vfB','','Verkaufen',!v.besser)}</div>
  <h3>Diese Arten behalten</h3><div class="wahl">${Object.keys(DTYP).map(t=>wk('vfT',t,DTYP[t].n,v.typ[t])).join('')}</div>
  ${mi(s,'vq')?`<div class="wahl"><small>Qualität behalten ab</small>${VFQ.map(x=>wk('vfQ',x,x?prozent(x):'Aus',v.q===x)).join('')}</div><div class="wahl"><small>Score behalten ab</small>${VFS.map(x=>wk('vfS',x,x?x+' %':'Aus',v.sc===x)).join('')}</div>`:mileZu('vq')}
  ${mi(s,'vplus')?`<h3>Diese Werte behalten</h3><div class="wahl">${Object.keys(DSTAT).map(k=>wk('vfW',k,DSTAT[k].n+(['md','am','mf','mh'].includes(k)?' %':''),v.st[k])).join('')}</div>`:mileZu('vplus')}`}</section></div>`;}
/* Stat Breakdown für einen Dungeon-Wert, Reiter Stats in den Settings */
function bdDungeon(k){const b=dgBreakdown(s,k),z=x=>k==='cc'?prozent(x):mal(x);return`<div class="bd">${b.teile.map((x,i)=>`<div><span>${x.n}</span><b>${x.art==='+'?(i?'+':'')+z(x.v):faktor(x.v)}</b></div>`).join('')}<div class="bdend"><span>${b.n}</span><b>${z(b.wert)}</b></div></div>`;}

/* ---- Condense (Reiter im Runen-Menü) ---- */
const condZeile=(n,a,b)=>`<div><dt>${n}</dt><dd>${a}${b&&b!==a?` <i class="${b==='0'?'dgrot':'mint'}">→ ${b}</i>`:''}</dd></div>`;
function vCond(){const g=condPlus(s),neu=s.cond+g,next=COND.boni.find(b=>s.cond<b.ab),da=COND.boni.filter(b=>neu>=b.ab||b===next),kopien=Object.values(s.runes).reduce((a,x)=>a+x,0);
 return`<div class="dgkampf gleich cond"><section class="pane"><div class="condZahl">${sym('dust')}<div><b>${fmt(s.cond,0)}</b><span>Condensed Dust</span></div></div>
 ${next?`<div class="fuseTitle"><small>${condName(next.key)}</small><small>${fmt(s.cond,0)} / ${kurz(next.ab)}</small></div>${bar('cond')}`:''}
 <dl class="fliste dgwerte">${condZeile('Rune Dust',fmt(s.dust,1),'0')}${condZeile('Runen-Kopien',fmt(kopien,0),'0')}${condZeile('Condensed Dust',fmt(s.cond,0),fmt(neu,0))}</dl>
 <button class="gross pp" data-a="condense"${condGeht(s)?'':' disabled'}>Condense <b>+${fmt(g,0)}</b></button>${g?'':`<p class="muted">Ab ${fmt(condFehlt(s),1)} Dust</p>`}</section>
 <section class="pane"><h3>Boni</h3><dl class="fliste dgwerte">${da.map(b=>condZeile(condName(b.key),neu>=b.ab?faktor(condBonus(s.cond,b)):`<span class="muted">Ab ${kurz(b.ab)}</span>`,neu>=b.ab?faktor(condBonus(neu,b)):'')).join('')}</dl></section></div>`;}

const AUSBAUACT={
 condense(){const g=condPlus(s);if(!condGeht(s))return;const l=COND.boni.filter(b=>s.cond+g>=b.ab);dialog({titel:'Condense?',ja:'Condense',
  text:`<dl class="fliste">${condZeile('Condensed Dust',fmt(s.cond,0),fmt(s.cond+g,0))}${l.map(b=>condZeile(condName(b.key),faktor(condBonus(s.cond,b)),faktor(condBonus(s.cond+g,b)))).join('')}</dl><p><b>Zurückgesetzt:</b> Rune Dust und alle Runen-Kopien.</p><p><b>Bleibt:</b> Fusionen, Rune Upgrades, Entdeckungen, Dungeon Runes und Statistiken.</p>`,
  tat(){sichere('vor Condense');const n=condense(s);save();if(n)toast(`+${fmt(n,0)} Condensed Dust`);}});},
 fSicht(d){fSicht=d.v;$('#inhalt').scrollTop=0;},gSicht(d){gSicht=d.v;$('#inhalt').scrollTop=0;},
 loLaden(d){loLaden(s,+d.v);},loSave(d){const i=+d.v,tat=()=>{if(loSpeichern(s,i))toast(`${s.dg.lo[i].n} gespeichert`);};if(!loVoll(s,i)||s.dg.loAkt===i)return tat();dialog({titel:'Loadout überschreiben?',ja:'Überschreiben',text:'<p>Deine jetzige Ausrüstung ersetzt das gespeicherte Loadout.</p>',tat});},
 loLeer(d){loLeeren(s,+d.v);},loAr(d){s.dg.loAr=d.v?1:0;},loArI(d){s.dg.loArI=+d.v;},
 aeAn(d){s.dg.ae.an=d.v?1:0;aeAlles(s);},aeArt(d){if(AEQ[d.v]){s.dg.ae.art=d.v;aeAlles(s);}},aeW(d){const[k,x]=d.v.split(':');s.dg.ae.w[k]=+x;aeAlles(s);},
 vfB(d){s.dg.vf.besser=d.v?1:0;},vfT(d){const t=s.dg.vf.typ;if(t[d.v])delete t[d.v];else t[d.v]=1;},vfQ(d){s.dg.vf.q=+d.v;},vfS(d){s.dg.vf.sc=+d.v;},vfW(d){const t=s.dg.vf.st;if(t[d.v])delete t[d.v];else t[d.v]=1;},
 /* Mine */
 mHin(d){const v=besteTiefen(s)[d.v];if(v&&mi(s,'mhin'))goDepth(s,v.d);},mFarm(d){const a=s.mineAuto;a.idx=0;a.ziel=a.ziel===d.v?'':d.v;mineAutoZ=1;},mIdx(){const a=s.mineAuto;a.idx=a.idx?0:1;a.ziel='';mineAutoZ=1;}
};
document.addEventListener('change',e=>{const t=e.target,c=t.dataset&&t.dataset.c;if(c==='loName')s.dg.lo[+t.dataset.i].n=t.value.trim().slice(0,16)||LONAME[+t.dataset.i];else if(c==='mTief'){const v=Math.floor(+t.value);if(v>=1){s.mineAuto.ziel='';s.mineAuto.idx=0;goDepth(s,v);}t.value=s.mine.at;}else return;render();});
