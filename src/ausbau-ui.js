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
const GSICHT=[['inv','Equipment'],['anc','Ancient'],['lo','Loadouts'],['auto','Automation']];
function dgLoadouts(){const g=s.dg,w=dgW(s),p=stufeKraft(g.stufe),jetzt=[w.dps,ehp(w,p),gearScore(s)];
 return`<div class="dgups lo">${g.lo.map((l,i)=>{if(!loFrei(s,i))return`<section class="pane">${mileZu('lo'+(i+1))}</section>`;
  const voll=loVoll(s,i),eq=loEq(s,i),n=voll&&dgWerte(s,eq),neu=voll&&[n.dps,ehp(n,p),Object.values(eq).reduce((a,id)=>a+iScore(dgHat(s,id)),0)],f=loFehlt(s,i);
  return`<section class="pane${g.loAkt===i?' running':''}"><div class="fuseTitle"><input data-c="loName" data-i="${i}" value="${l.n.replace(/[&"<>]/g,c=>`&#${c.charCodeAt(0)};`)}" maxlength="16" aria-label="Name von Loadout ${i+1}">${g.loAkt===i?(loGleich(s,i)?sym('ok','mini'):'<small>geändert</small>'):''}</div>
  <div class="loslots">${SLOTS.map(([k,name])=>{const it=l.eq[k]&&dgHat(s,l.eq[k]);return`<span title="${it?itemName(it):name}" style="--r:${it?rarVon(it).c:'var(--rand)'}">${it?gearIcon(it):''}</span>`;}).join('')}</div>${f?`<p class="muted">${f} ${f>1?'Items fehlen':'Item fehlt'}</p>`:''}
  ${voll&&Object.keys(hauptMap(eq)).length?`<p class="mint">${Object.entries(hauptMap(eq)).map(([k,v])=>`${KEYTXT[k]} ${faktor(v)}`).join(', ')}</p>`:''}
  ${voll?`<dl class="fliste dgwerte">${['DPS','Effektive Health','Gear Score'].map((n,j)=>dgZeile(n,kurz(neu[j]),Math.abs(neu[j]/jetzt[j]-1)<.005?'':` <i class="${neu[j]>jetzt[j]?'mint':'dgrot'}">${faktor(neu[j]/jetzt[j])}</i>`)).join('')}${l.ae?dgZeile('Auto Equip',AEQ[l.ae.art][0]):''}</dl>`:'<p class="muted">Leer</p>'}
  <div class="wahl"><button data-a="loLaden" data-v="${i}"${voll&&!g.ar?'':' disabled'}>Laden</button><button data-a="loSave" data-v="${i}"${g.ar||voll&&loGleich(s,i)?' disabled':''}>${voll?'Aktualisieren':'Speichern'}</button><button data-a="loLeer" data-v="${i}"${voll?'':' disabled'}>Leeren</button></div>${voll&&mi(s,'ae')?`<div class="wahl"><small>Auto Equip ändert es mit</small>${wk('loAuto',i+':1','An',l.auto)}${wk('loAuto',i+':','Aus',!l.auto)}</div>`:''}</section>`;}).join('')}
 <section class="pane">${mi(s,'loar')?`<h3>Arena</h3><div class="wahl"><small>Loadout wechseln</small>${wk('loAr','1','An',g.loAr)}${wk('loAr','','Aus',!g.loAr)}</div><div class="wahl">${g.lo.map((l,i)=>wk('loArI',i,l.n.replace(/[&<>]/g,''),g.loArI===i)).join('')}</div>`:mileZu('loar')}</section></div>`;}
function dgAutomation(){const g=s.dg,v=g.vf,plus=mi(s,'aeplus');
 return`<div class="dgkampf gleich"><section class="pane"><div class="fuseTitle"><h3>Auto Equip</h3>${mi(s,'ae')?wk('aeAn',g.ae.an?'':'1',g.ae.an?'An':'Aus',g.ae.an,' class="klein"'):''}</div>${!mi(s,'ae')?mileZu('ae'):`<div class="wahl">${Object.entries(AEQ).filter(([,x])=>!x[1]||plus).map(([k,x])=>wk('aeArt',k,x[0],aeArt(s)===k)).join('')}</div>
  ${aeArt(s)==='eigen'?Object.entries(AEW).map(([k,n])=>`<div class="wahl"><small>${n}</small>${[0,1,2,3].map(x=>wk('aeW',k+':'+x,x,(g.ae.w[k]||0)===x)).join('')}</div>`).join(''):''}${plus?'':mileZu('aeplus')}`}${s.asc>=DAUTO.ab?`<div class="fuseTitle"><h3>Auto Level</h3>${wk('alAn',g.al.an?'':'1',g.al.an?'An':'Aus',g.al.an,' class="klein"')}</div><div class="wahl"><small>Höchstens von neuen Coins</small>${DAUTO.ant.map(x=>wk('alAnt',x,x+' %',g.al.ant===x)).join('')}</div>`:''}</section>
 <section class="pane"><div class="fuseTitle"><h3>Auto Sell</h3>${mi(s,'verk')?wk('farmSell',g.farmSell?'':'1',g.farmSell?'Farm-Modus an':'Farm-Modus aus',g.farmSell,' class="klein"'):''}</div>${g.farmSell?`<p class="muted">Alle Rarities · ${farmRes(g)||'keine'} Reserve pro Typ. Gesperrtes, Getragenes, Loadouts und übertragbare Enchantments bleiben. Manuelle Filter pausieren.</p>`+vfReserve():''}${ancDa(g)?'<h3>Verkaufen oder verschrotten</h3>'+vScrapTeil():''}${g.farmSell?'':!mi(s,'verk')?mileZu('verk'):`<div class="wahl">${DRAR.map((r,i)=>`<button style="color:${r.c}" data-a="dgVerk" data-v="${i}" aria-pressed="${!!g.verk[i]}">${r.n}</button>`).join('')}</div>
  <div class="wahl"><small>Inventarplätze</small>${DCFG.platz.map(p=>wk("dgPlatz",p,p,g.platz===p)).join("")}</div>
  <div class="wahl"><small>Mögliche Upgrades</small>${wk('vfB','1','Behalten',v.besser)}${wk('vfB','','Verkaufen',!v.besser)}</div>
  ${vfReserve()}<h3>Diese Arten behalten</h3><div class="wahl">${Object.keys(DTYP).map(t=>wk('vfT',t,DTYP[t].n,v.typ[t])).join('')}</div>
  ${mi(s,'vq')?`<div class="wahl"><small>Qualität behalten ab</small>${VFQ.map(x=>wk('vfQ',x,x?prozent(x):'Aus',v.q===x)).join('')}</div><div class="wahl"><small>Score behalten ab</small>${VFS.map(x=>wk('vfS',x,x?x+' %':'Aus',v.sc===x)).join('')}</div>`:mileZu('vq')}
  <p class="muted">${autoSellText()}</p>${mi(s,'vplus')?`<h3>Diese Werte behalten</h3><div class="wahl">${Object.keys(DSTAT).map(k=>wk('vfW',k,DSTAT[k].n+(['md','am','mf','mh'].includes(k)?' %':''),v.st[k])).join('')}</div>`:mileZu('vplus')}`}</section></div>`;}
/* Wie viele Ersatz-Items je Typ beim Aufräumen bleiben. Standard: nur bei vollem Inventar, dann 5 */
const vfReserve=()=>`<div class="wahl"><small>Reserve je Typ</small>${VFR.map(x=>wk('vfRes',x,x<0?'Standard':x?x:'Keine',s.dg.vf.res===x)).join('')}</div>`;
/* Was mit den Filtern gerade passiert, in einem Satz */
function autoSellText(){const g=s.dg,v=g.vf,r=DRAR.filter((_,i)=>g.verk[i]).map(x=>x.n),b=[];if(!r.length)return'Keine Rarity gewählt, es wird nichts verkauft.';
 if(v.besser)b.push('mögliche Upgrades');for(const t in v.typ)b.push(DTYP[t].n);if(mi(s,'vq')){if(v.q)b.push(`Qualität ab ${prozent(v.q)}`);if(v.sc)b.push(`Score ab ${v.sc} % des Getragenen`);}if(mi(s,'vplus'))for(const k in v.st)b.push(DSTAT[k].n);
 return`Verkauft neue Funde: ${r.join(', ')}.${b.length?` Behält davon: ${b.join(', ')}.`:''} Auto Equip prüft zuerst. Gesperrtes, Loadouts und übertragbare Enchantments bleiben immer.`;}
/* Stat Breakdown für einen Dungeon-Wert, Reiter Stats in den Settings */
function bdDungeon(b,proz){const z=x=>proz?prozent(x):mal(x);return`<div class="bd">${b.teile.map((x,i)=>`<div><span>${x.n}</span><b>${x.art==='+'?(i?'+':'')+z(x.v):faktor(x.v)}</b></div>`).join('')}<div class="bdend"><span>${b.n}</span><b>${z(b.wert)}${b.ende||''}</b></div></div>`;}

/* ---- Condense (Reiter im Runen-Menü) ---- */
const condZeile=(n,a,b)=>`<div><dt>${n}</dt><dd>${a}${b&&b!==a?` <i class="${b==='0'?'dgrot':'mint'}">→ ${b}</i>`:''}</dd></div>`;
function vCond(){const g=condPlus(s),neu=s.cond+g,next=COND.boni.find(b=>s.cond<b.ab),da=COND.boni.filter(b=>neu>=b.ab||b===next),v=condVorschau(s),oc=condOver();
 return`<div class="dgkampf gleich cond"><section class="pane"><div class="condZahl">${sym('dust')}<div><b>${fmt(s.cond,0)}</b><span>Condensed Dust</span></div></div>
 ${next?`<div class="fuseTitle"><small>${condName(next.key)}</small><small>${fmt(s.cond,0)} / ${kurz(next.ab)}</small></div>${bar('cond')}`:''}
 <dl class="fliste dgwerte">${condZeile('Rune Dust',fmt(s.dust,1),'0')}${condZeile('Kopien über dem Cap',fmt(v.kopien,0),v.kopien?'0':'')}${condZeile('Condensed Dust',fmt(s.cond,0),fmt(neu,0))}</dl>
 <button class="gross pp" data-a="condense"${condGeht(s)?'':' disabled'}>Condense <b>+${fmt(g,0)}</b></button>${g?'':`<p class="muted">Ab ${fmt(condFehlt(s),1)} Dust</p>`}<p class="muted">Nur Dust, den du noch hast, zählt. Ausgegebener zählt nicht${autoAn(s,'h2')?', und Auto Dust gibt gerade welchen aus':''}.</p>${vCondAuto()}</section>
 <section class="pane"><h3>Boni</h3><dl class="fliste dgwerte">${da.map(b=>condZeile(condName(b.key),neu>=b.ab?faktor(condBonus(s.cond,b)):`<span class="muted">Ab ${kurz(b.ab)}</span>`,neu>=b.ab?faktor(condBonus(neu,b)):'')).join('')}</dl>${g&&v.stats.length?`<h3>Danach</h3>${condStats(v)}`:''}${oc.length?`<h3>Overcap, der endet</h3><dl class="fliste dgwerte">${oc.slice(0,5).map(([id,f])=>dgZeile(runeDef(id).n,'+'+prozent(f-1))).join('')}${oc.length>5?dgZeile('Weitere',oc.length-5):''}</dl>`:''}</section></div>`;}

/* ---- Bestiary (Reiter unter Battle) ---- */
let bSicht='kampf',bZone=null;
const BESTKEY={coin:'Dungeon Coins',dmg:'Damage',hp:'Health',chest:'Chest Drop Rate',gear:'Gear Drop Rate',dust:'Rune Dust',credit:'Mining Credits'};
const bestBar=(a,n)=>{const l=bestStufe(a,n);return a.z[l]?n/a.z[l]:1;};
function bestKarte(bild,name,n,a,key){const l=bestStufe(a,n),w=bestWert(a,n),z=a.z[l];
 return`<div class="pane${n?'':' leer'}">${bild}<div><h3>${n?name:'???'}</h3><b class="mint">${n?`${BESTKEY[a.k]} ${w?'+'+prozent(w):''}`:'&nbsp;'}</b><p>${kurz(n)} Kills</p></div>${n?`<footer>${breit(key,z?kurz(n)+' / '+kurz(z):kurz(n))}${z?`<small>Dann +${prozent(bestWert(a,z))}</small>`:''}</footer>`:''}</div>`;}
function vBestiary(){const g=s.dg,b=g.best,da=z=>[0,1,2,3,4,5].some(i=>b.c[z*6+i]),v=b.v.some(x=>x),akt=bZone===null?Math.min(zone(g.stufe),7):bZone,summe=bonusTilesDg(b.f);
 const zonen=worlds.map((_,z)=>z).filter(da);if(v)zonen.push(8);
 if(!zonen.includes(akt))zonen.push(akt);zonen.sort((a,b)=>a-b);
 const p=zonen.indexOf(akt),pfeil=d=>`<button data-a="bZone" data-v="${zonen[p+d]??akt}" aria-label="${d<0?'Vorherige':'Nächste'} Zone" ${zonen[p+d]===undefined?'disabled':''}>${d<0?'‹':'›'}</button>`;
 return`<div class="dgkampf best"><div><div class="wahl bzonen">${pfeil(-1)}<b>${akt===8?'Varianten':worlds[akt]}</b>${pfeil(1)}</div>
 <div class="oindex">${akt===8?rareNames.map((n,i)=>i?bestKarte(`<i class="bbild sprite${i-1} mod${i}"></i>`,n,b.v[i],bestVar(i),'best:v'+i):'').join(''):[0,1,2,3,4,5].map(i=>{const j=akt*6+i;return bestKarte(`<i class="bbild sprite${j}"></i>`,creatures[j]+(i===5?' <small class="gold">Boss</small>':''),b.c[j],bestArt(j),'best:c'+j);}).join('')}</div></div>
 <section class="pane"><h3>Boni</h3>${summe||'<p class="muted">Noch keine</p>'}</section></div>`;}
const bonusTilesDg=f=>Object.keys(f).length?`<dl class="fliste dgwerte">${Object.keys(BESTKEY).filter(k=>f[k]).map(k=>dgZeile(BESTKEY[k],'+'+prozent(f[k]-1))).join('')}</dl>`:'';

/* ---- Dungeon Rebirth (Reiter unter Battle) ---- */
const RBTXT={start:v=>`Start ab Stage ${v}`,dmg:v=>`Dungeon Damage ${faktor(v)}`,hp:v=>`Dungeon Health ${faktor(v)}`,coin:v=>`Dungeon Coins ${faktor(v)}`,tok:v=>`Enchant Stones ${faktor(v)}`,sieg:v=>`${prozent(1-v)} weniger Kills bis zur höchsten Stage`,qual:v=>`Roll Quality +${prozent(v)}`,dust:v=>`Rune Dust ${faktor(v)}`,credit:v=>`Mining Credits ${faktor(v)}`,frost:v=>`Prestige Points ${faktor(v)}`,scrap:v=>`Scrap ${faktor(v)}`,egg:v=>`Egg Drop Rate ${faktor(v)}`};
const rbText=l=>Object.entries(RBTXT).filter(([k])=>k in l&&!(l[k]===1&&k!=='qual')&&l[k]).map(([k,f])=>f(l[k]));
const rbZeilen=i=>[...rbText(rbLohn(i)),...(i===ERAB?['Celestial und Eternal Enchantments']:[]),...(i===RB.neu?['Ancient Equipment','Scrap']:[]),...(resDa(s)&&i===RUECK.ab?['Schneller zurück zur Bestmarke']:[]),...(resDa(s)&&i===RF.ab?['Reinforced Enchantments','Auto Rebirth über '+RB.neu+' hinaus']:[])];
function vRebirth(){const g=s.dg,n=g.rb,voll=n>=RB.max,ziel=voll?DCFG.stMax:rbStage(g),zeig=[...RB.lohn.keys()].map(i=>i+1).concat(n>=RB.lohn.length&&!voll?[n+1]:[]);
 return`<div class="dgkampf gleich"><section class="pane"><div class="hero">${sym('rebirth')}<span>Rebirths<strong>${n} / ${RB.max}</strong></span></div><div class="fuseTitle"><small>Stage</small><small>${g.max} / ${ziel}</small></div>${bar('rb')}
 <button class="gross pp" data-a="dgRebirth"${rbGeht(s)?'':' disabled'}>${voll?'MAX':'Dungeon Rebirth'}</button><dl class="fliste dgwerte">${dgZeile('Höchste Stage',dgRek(g))}</dl>${n>=RB.auto?n<rbEnde(g)||g.rb>=RBAB&&!voll?`<div class="fuseTitle"><h3>Auto Rebirth</h3>${wk('dgAutoRb',g.autoRb?'':'1',g.autoRb?'An':'Aus',g.autoRb,' class="klein"')}</div><p class="muted">${g.autoRb&&autoRbHalt(s)?'Wartet: '+autoRbHalt(s):g.rb>=RBAB?'':`Bis Rebirth ${RB.neu}`}</p>${g.rb>=RBAB?`<div class="wahl"><small>Bis Rebirth</small>${RBBIS.filter(x=>x>RB.neu).map(x=>wk('rbBis',x,x,g.rbBis===x)).join('')}</div>`:''}`:`<button class="rbneu" data-a="ancSicht">${gearIcon({t:'sw2',r:ANC.r})}<div><b>Ancient Equipment</b><small>${g.anc.length} ${g.anc.length===1?'Item':'Items'} · ${scrapText(g.scrap)}</small></div></button>`:''}${n?`<h3>Boni</h3>${rbText(rbBoni(n)).map(t=>`<p class="mint">${t}</p>`).join('')}`:''}</section>
 <section class="pane">${zeig.map(i=>`<div class="milestone ${i<=n?'hit':i===n+1?'next':''}">${sym(i<=n?'ok':'schloss')}<span>${rbZeilen(i).join('<br>')}<small>Rebirth ${i}</small></span></div>`).join('')}</section></div>`;}

/* ---- Enchantments ---- */
let eSicht='ench',eItem=null;
const eFarbe=e=>EDR[e-1].f||EDR[e-1].c,eGlanz=e=>e>7?` class="e${e}"`:'',ELAG=[9,8,7,6,5];
const eName=(t,e,rf=0)=>`<span${eGlanz(e)} style="color:${EDR[e-1].c}">${EDR[e-1].n} ${ENCH[t].n}${rfText(rf)}</span>`;
const eWirkt=(t,e,rf=0)=>`${BESTKEY[ENCH[t].k]||{def:'Defense',as:'Attack Speed',cd:'Crit Damage'}[ENCH[t].k]} ${faktor(eStark(t,e,rf))}`;
const eMain=(t,e,rf=0)=>eHaupt(t,e,rf).map(([k,f])=>`${KEYTXT[k]} ${faktor(f)}`);
const hauptMap=eq=>{const m={};enchBoni(s,(k,f)=>{m[k]=(m[k]||1)*f;},eq);return m;};
const eWahl=()=>{const g=s.dg;let it=eItem&&dgHat(s,eItem);if(!it){it=g.eq.haupt?dgHat(s,g.eq.haupt):g.inv[0]||g.anc[0];eItem=it?it.id:null;}return it;};
const ELIM=[100,1e3,1e4,0];
function eItems(){const g=s.dg,x=eWahl(),l=[...SLOTS.map(([k])=>g.eq[k]&&dgHat(s,g.eq[k])).filter(Boolean)];if(x&&!l.includes(x))l.push(x);return`<div class="ditems">${l.map(i=>`<button class="ditem" style="--r:${rarVon(i).c}" data-a="eItem" data-v="${i.id}" aria-pressed="${x===i}" aria-label="${itemName(i)}">${gearIcon(i)}${ePunkt(i)}<small>Lv. ${istAnc(i)?i.al:iLevel(i)}</small></button>`).join('')||'<p class="muted">Kein Equipment</p>'}</div>`;}
const ePunkt=it=>it.e?`<i class="epunkt" style="--e:${eFarbe(it.e)}" title="${EDR[it.e-1].n} ${ENCH[it.t].n}"></i>`:'';
function vEnchant(){const g=s.dg,it=eWahl(),a=g.ea;if(!it)return'<p class="muted">Kein Equipment</p>';
 if(eSicht==='lager')return vLager(it);const e=it.e||0,lauf=a.an;
 return`<div class="ench kompaktEnch"><section class="pane">${eItems()}
 <div class="ditemkopf" style="--r:${rarVon(it).c}">${gearIcon(it)}<div><h3>${itemName(it)}</h3>${e?`<p><b>${eName(it.t,e,it.rf)}</b></p><p>${[eWirkt(it.t,e,it.rf),...eMain(it.t,e,it.rf)].join('<br>')}</p>`:'<p class="muted">Kein Enchantment</p>'}</div></div>
 <button class="gross pp" data-a="eWurf"${g.tok>=1&&!g.ar&&!lauf?'':' disabled'}>Enchant <b>1</b> ${sym('dtok','mini')}</button>
 <h3>Auto Enchant</h3><div class="wahl bzonen"><button aria-label="Niedrigeres Ziel" data-a="eZiel" data-v="${a.ziel-1}"${lauf||a.ziel<=2?' disabled':''}>‹</button><b style="color:${EDR[a.ziel-1].c}">Ziel · ${EDR[a.ziel-1].n}</b><button aria-label="Höheres Ziel" data-a="eZiel" data-v="${a.ziel+1}"${lauf||a.ziel>=eMax(g)?' disabled':''}>›</button></div>
 <div class="wahl"><small>Höchstens</small>${ELIM.map(x=>wk('eLim',x,x?kurz(x):'Alle',a.lim===x,lauf?' disabled':'')).join('')}</div>
 <button class="gross" data-a="eAuto"${lauf||g.tok>=1&&!g.ar&&e<a.ziel?'':' disabled'}>${lauf?`Stoppen · ${kurz(a.n)}`:'Starten'}</button>${vReinforce(it)}${vEnchAlle()}</section>
</div>`;}
function vLager(it){const g=s.dg,stufen=[5,4,3,2,1,0],lag=t=>ELAG.flatMap(r=>stufen.map(q=>[t,r,g.sto[eKey(t,r,q)]||0,q])).filter(x=>x[2]),l=Object.keys(ENCH).flatMap(lag);
 return`<div class="dgkampf gleich ench"><section class="pane">${eItems()}<div class="ditemkopf" style="--r:${rarVon(it).c}">${gearIcon(it)}<div><h3>${itemName(it)}</h3><p>${it.e?`<b>${eName(it.t,it.e,it.rf)}</b>`:'Kein Enchantment'}</p></div></div>
 ${lag(it.t).map(([,r,,q])=>{return`<div class="up"><i class="epunkt weit" style="--e:${eFarbe(r)}"></i><div><b>${eName(it.t,r,q)}</b><small>${[eWirkt(it.t,r,q),...eMain(it.t,r,q)].join('<br>')}</small></div><button data-a="eAn" data-v="${r}" data-k="${q}"${!g.ar&&(it.e!==r||(it.rf||0)!==q)?'':' disabled'}>Gratis anbringen</button></div>`;}).join('')||`<p class="muted">Nichts für ${DTYP[it.t].n} im Storage</p>`}
 <button class="gross" data-a="eRaus"${behaeltE(it)&&!g.ar?'':' disabled'}>Ins Storage lösen</button></section>
 <section class="pane"><h3>Storage</h3>${l.map(([t,r,n,q])=>`<div class="milestone">${gearIcon({t,r:Math.min(6,r-1)})}<span><b>${eName(t,r,q)}</b><small>${DTYP[t].n}, ${[eWirkt(t,r,q),...eMain(t,r,q)].join(', ')}</small></span><b class="mini">${kurz(n)}</b></div>`).join('')||'<p class="muted">Leer</p>'}</section></div>`;}

const AUSBAUACT={
 bSicht(d){bSicht=d.v;$('#inhalt').scrollTop=0;},bZone(d){bZone=+d.v;},
 dgRebirth(){const g=s.dg;if(!rbGeht(s))return;const n=g.inv.filter(behaeltE).length;dialog({titel:'Dungeon Rebirth?',ja:'Rebirth',gefahr:true,
  text:`<p><b>Zurückgesetzt:</b> Stage, Dungeon Coins, Coin-Upgrades, Equipment und Inventar (${g.inv.length} Items).</p><p><b>Bleibt:</b> ${ancDa(g)?`Ancient Equipment mit Level und Enchantments (${g.anc.length}), Scrap, `:''}permanente Chest-Funde, Multi-Stage, Dungeon Runes, Relic Runes, Gems, Chests, Arena-Highscore, Bestiary, Milestones, Enchant Stones, Storage, Loadout-Einstellungen und das ganze Hauptspiel.</p>${n?`<p>${n} übertragbare ${n>1?'Enchantments kommen':'Enchantment kommt'} ins Storage.</p>`:''}<p><b>Dauerhaft dazu:</b></p>${rbZeilen(g.rb+1).map(t=>`<p class="mint">${t}</p>`).join('')}${g.rb?'':'<p class="mint">Neues Runen-Pack im Dungeon</p>'}`,
  tat(){gesichert('rb',`vor Dungeon Rebirth ${s.dg.rb+1}`,()=>{if(dgRebirth(s)){eItem=dgAuswahl=null;bSicht='kampf';save();toast(`Dungeon Rebirth ${s.dg.rb}`);}});}});},
 eSicht(d){eSicht=d.v;$('#inhalt').scrollTop=0;},eItem(d){if(!s.dg.ea.an)eItem=+d.v;},dgEnch(d){eItem=+d.v;eSicht='ench';dgSeite='ench';$('#inhalt').scrollTop=0;},
 eWurf(){const it=eWahl(),vor=it&&it.e||0,r=eWurf(s,it);if(r>ENCH_WEG)toast(`${EDR[r-1].n} ${ENCH[it.t].n}!${r<=vor?' Im Storage.':''}`);},
 eZiel(d){if(!s.dg.ea.an&&+d.v>=2&&+d.v<=eMax(s.dg))s.dg.ea.ziel=+d.v;},eLim(d){s.dg.ea.lim=+d.v;},eAuto(){const a=s.dg.ea,it=eWahl();if(a.an)a.an=0;else if(it)eAutoStart(s,it.id);},
 eRaus(){eRaus(s,eWahl());},eAn(d){const it=eWahl(),r=+d.v,q=+d.k||0,tat=()=>{if(it&&eAn(s,it.id,r,q))toast(`${EDR[r-1].n} ${ENCH[it.t].n} angebracht`);};if(!it||eRang(it)<=r+q/10)return tat();
  dialog({titel:'Besseres Enchantment ersetzen?',ja:'Ersetzen',text:`<p>${eName(it.t,it.e,it.rf)} kommt ins Storage, ${eName(it.t,r,q)} kommt auf das Item.</p>`,tat});},
 condense(){const g=condPlus(s);if(!condGeht(s))return;const l=COND.boni.filter(b=>s.cond+g>=b.ab),v=condVorschau(s),oc=condOver().length;
  dialog({titel:'Condense?',gefahr:v.schlecht<.75,ja:'Condense',
  text:`<dl class="fliste">${condZeile('Condensed Dust',fmt(s.cond,0),fmt(s.cond+g,0))}${l.map(b=>condZeile(condName(b.key),faktor(condBonus(s.cond,b)),faktor(condBonus(s.cond+g,b)))).join('')}</dl>${condStats(v)?'<h3>Danach</h3>'+condStats(v):''}<p><b>Verbraucht:</b> Rune Dust und ${fmt(v.kopien,0)} Kopien über dem Cap${oc?`, dazu der Overcap von ${oc} ${oc===1?'Rune':'Runen'}`:''}.</p><p><b>Bleibt:</b> alle Kopien bis zum Cap, Fusionen, Rune Upgrades, Entdeckungen und Statistiken.</p>`,
  tat(){gesichert('cond',undefined,()=>{const n=condense(s);save();if(n)toast(`+${fmt(n,0)} Condensed Dust`);});}});},
 fSicht(d){fSicht=d.v;$('#inhalt').scrollTop=0;},gSicht(d){gSicht=d.v;$('#inhalt').scrollTop=0;},
 loLaden(d){if(!loLaden(s,+d.v))keinPlatz();},loAuto(d){const[i,x]=d.v.split(':');s.dg.lo[i].auto=x?1:0;},loSave(d){const i=+d.v,tat=()=>{if(loSpeichern(s,i))toast(`${s.dg.lo[i].n} gespeichert`);};if(!loVoll(s,i))return tat();dialog({titel:'Loadout aktualisieren?',ja:'Aktualisieren',text:'<p>Deine jetzige Ausrüstung ersetzt das gespeicherte Loadout.</p>',tat});},
 loLeer(d){loLeeren(s,+d.v);},loAr(d){s.dg.loAr=d.v?1:0;},loArI(d){s.dg.loArI=+d.v;},
 aeAn(d){s.dg.ae.an=d.v?1:0;aeAlles(s);},aeArt(d){if(AEQ[d.v]){s.dg.ae.art=d.v;aeAlles(s);}},aeW(d){const[k,x]=d.v.split(':');s.dg.ae.w[k]=+x;dgNeu();aeAlles(s);},
 farmSell(d){if(!d.v){s.dg.farmSell=0;return;}
  dialog({titel:'Farm-Modus aktivieren?',ja:'Aktivieren und verkaufen',gefahr:true,text:'<p>Verkauft sofort und bei jedem Fund alle freien Items bis auf '+(farmRes(s.dg)===1?'eine':farmRes(s.dg)||'keine')+' Reserve pro Typ, auch Divine. Deine Filter pausieren. Locks, Loadouts, getragene Items und übertragbare Enchantments bleiben geschützt.</p>'+(mi(s,'ae')?'<p>Auto Equip wechselt auf Fortschritt.</p>':''),tat(){farmSellStart(s);}});},
 vfB(d){s.dg.vf.besser=d.v?1:0;},vfT(d){const t=s.dg.vf.typ;if(t[d.v])delete t[d.v];else t[d.v]=1;},vfQ(d){s.dg.vf.q=+d.v;},vfS(d){s.dg.vf.sc=+d.v;},vfW(d){const t=s.dg.vf.st;if(t[d.v])delete t[d.v];else t[d.v]=1;},
 /* Mine */
 mHin(d){const v=besteTiefen(s)[d.v];if(v&&mi(s,'mhin'))handTiefe(v.d);},mFarm(d){const a=s.mineAuto;a.idx=0;a.ziel=a.ziel===d.v?'':d.v;mineAutoZ=1;},mIdx(){const a=s.mineAuto;a.idx=a.idx?0:1;a.ziel='';mineAutoZ=1;}
};
document.addEventListener('change',e=>{const t=e.target,c=t.dataset&&t.dataset.c;if(c==='loName')s.dg.lo[+t.dataset.i].n=t.value.trim().slice(0,16)||LONAME[+t.dataset.i];else if(c==='mTief'){const v=Math.floor(+t.value);if(v>=1)handTiefe(v);t.value=s.mine.at;}else return;render();});

function logEnchant(){const g=s.dg,it=eWahl()||{t:"sw1"},e=it.e||0;return `<div class="dg">${eItems()} <section class="pane"><div class="dgscroll"><table class="erzt etab"><thead><tr><th>${ENCH[it.t].n}</th><th>Chance</th><th>Bonus</th><th>Rolls</th></tr></thead><tbody>${eCh(s).map((p,i)=>`<tr${e===i+1?' class="da"':''}><td${eGlanz(i+1)} style="color:${EDR[i].c}">${EDR[i].n}</td><td>${i?`1 / ${kurz(Math.round(1/p))}`:prozent(p)}</td><td>${[faktor(ENCH[it.t].w[i]),...eMain(it.t,i+1)].join('<br>')}</td><td>${kurz(g.eStat[i])}</td></tr>`).join('')}</tbody></table></div><dl class="fliste dgwerte">${dgZeile('Rolls gesamt',kurz(g.eN))}</dl></section></div>`;}
