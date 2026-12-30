/* ==========================================================================
   OBERFLÄCHE ZU ANCIENT EQUIPMENT, SCRAP UND DEN AUTOMATIONEN AB ASCENSION 8. Regeln in ancient.js und komfort.js.
   Pixel-Art: Ancient Items benutzen im Atlas die Zeile von Divine und bekommen ihre Farben aus der CSS-Klasse .anc (gearSprite in dungeon-ui.js).
   Für eigene Bilder reicht eine neue Atlas-Zeile und deren Nummer in ANCZEILE, .anc entfällt dann.
   ========================================================================== */
const ANCZEILE=6;
let ancWahl=null,ancTyp='alle',ancSort='score';
const scrapText=x=>`${kurz(Math.floor(x))} Scrap`;
const ancMeilText=al=>{const m=ANC.meil.find(x=>x[0]>al);return m?`Lv. ${m[0]}: ${m[1]}`:'Alle Meilensteine erreicht';};
/* Vergleich mit dem Getragenen, für normale und Ancient Items gleich */
function dgVergleich(it){const g=s.dg,w=dgW(s),neuEq=mitItem(s,g.eq,it),n=dgWerte(s,neuEq),raus=SLOTS.filter(([k])=>g.eq[k]&&!neuEq[k]).map(([k])=>dgHat(s,g.eq[k]));
 const diff=(name,a,b,f)=>Math.abs(a-b)<=1e-9*Math.max(a,b)?'':dgZeile(name,`${f(a)} → ${f(b)} `,`<i class="${b>a?'mint':'dgrot'}">${b>a?'+':'−'}${f(Math.abs(b-a))}</i>`);
 return`<h3>Wenn ausgerüstet</h3><dl class="fliste dgwerte">${diff('DPS',w.dps,n.dps,kurz)+diff('Damage',w.dmg,n.dmg,kurz)+diff('Attack Speed',w.as,n.as,kommaZ)+diff('Crit Chance',w.cc,n.cc,prozent)+diff('Crit Damage',w.cd,n.cd,prozent)+diff('Health',w.hp,n.hp,kurz)+diff('Defense',w.def,n.def,kurz)+diff('Respawn Speed',w.rs,n.rs,prozent)+diff('Dungeon Coins',w.coin,n.coin,prozent)+(()=>{const a=hauptMap(g.eq),b=hauptMap(neuEq);return Object.keys({...a,...b}).map(k=>diff(KEYTXT[k],a[k]||1,b[k]||1,faktor)).join('');})()||'<div>Kein Unterschied</div>'}</dl>${raus.length?`<p class="muted">Legt ab: ${raus.map(itemName).join(', ')}</p>`:''}`;}
const ancProz=k=>DSTAT[k].p&&['md','mf','mh','am'].includes(k)?' %':'';
/* Chance je Wert beim Reroll: hängt nur davon ab, ob ein Wert schon zweimal da ist. Unterscheiden sich die Slots, steht die Spanne da. */
function ancChancen(it){const l=it.s.map((_,i)=>ancMoeglich(it.t,it.s.filter((_,j)=>j!==i)));
 return AKEYS[it.t].map(k=>{const c=l.map(m=>m.includes(k)?1/m.length:0),a=Math.min(...c),b=Math.max(...c);return[k,a===b?prozent(a):`${prozent(a)} bis ${prozent(b)}`];});}
function ancDetail(it){const g=s.dg,an=dgTraegt(s,it.id),sl=DTYP[it.t].slot,voll=it.al>=ANC.max,nx=Math.min(ANC.max,it.al+1),k0=ancGrund(it.t),bis=ancBezahlbar(g,it),z10=Math.min(ANC.max,it.al+10),zu=!!g.ar;
 const zelle=(k,a,b)=>`<td><b>${statText(k,a)}</b></td>${voll?'':`<td class="mint">${statText(k,b)}</td>`}`;
 const lv=(n,z,t)=>`<button data-a="ancLv" data-v="${it.id}" data-k="${n}"${!zu&&z>it.al&&ancKosten(it.al,z)<=g.scrap?'':' disabled'}>${t}<small>${z>it.al?scrapText(ancKosten(it.al,z)):'–'}</small></button>`;
 return`<div class="ditemkopf anc" style="--r:${ANC.c}">${gearIcon(it)}<div><h3>${itemName(it)}</h3><p>Level ${it.al} / ${ANC.max}, ${it.s.length} Slots</p><p>Score <b>${kurz(iScore(it))}</b>${an?', ausgerüstet':''}</p></div></div>
 <dl class="fliste dgwerte dgsell">${dgZeile('Scrap',kurz(Math.floor(g.scrap)))}${dgZeile('Reroll je Slot',scrapText(ANC.roll))}</dl>
 <div class="dgscroll"><table class="erzt anct"><thead><tr><th></th><th>Lv. ${it.al}</th>${voll?'':`<th>Lv. ${nx}</th>`}<th></th></tr></thead><tbody><tr class="da"><td>${DSTAT[k0].n}${ancProz(k0)}<small>Grundwert</small></td>${zelle(k0,ancGrundWert(it),ancGrundWert(it,nx))}<td></td></tr>
 ${it.s.map(([k,q],i)=>`<tr><td>${DSTAT[k].n}${ancProz(k)}<small>${prozent(q)}</small></td>${zelle(k,ancSlotWert(it,i),ancSlotWert(it,i,nx))}<td><button class="klein" data-a="ancRoll" data-v="${it.id}" data-k="${i}"${!zu&&g.scrap>=ANC.roll?'':' disabled'}>Reroll</button></td></tr>`).join('')}</tbody></table></div>
 <div class="wahl ancLv">${voll?'<button disabled>Level MAX</button>':lv(1,nx,'+1')+lv(10,z10,'+'+(z10-it.al))+lv('max',bis,bis>it.al?'Max +'+(bis-it.al):'Max')}</div><p class="muted">${ancMeilText(it.al)}</p>
 ${it.e?`<p class="eztext"><b>${eName(it.t,it.e)}</b><br>${[eWirkt(it.t,it.e),...eMain(it.t,it.e)].join('<br>')}</p>`:''}
 ${an?'':dgVergleich(it)}
 <div class="wahl"><button data-a="${an?'dgAb':'dgAn'}" data-v="${an?sl:it.id}"${zu?' disabled':''}>${an?'Ablegen':'Ausrüsten'}</button><button data-a="dgEnch" data-v="${it.id}">Enchant</button>${an?'':`<button data-a="ancWeg" data-v="${it.id}"${ancFrei(s,it)?'':' disabled'}>Verschrotten</button>`}</div>${zu?'<p class="muted">Während der Arena gesperrt</p>':''}
 <details><summary>Mögliche Werte</summary><table class="erzt"><thead><tr><th>Wert</th><th>Chance</th><th>Lv. ${it.al}</th></tr></thead><tbody>${ancChancen(it).map(([k,c])=>{const[a,b]=ancSpanne(it,k);return`<tr><td>${DSTAT[k].n}${ancProz(k)}</td><td>${c}</td><td class="matt">${statText(k,a).slice(1)} bis ${statText(k,b).slice(1)}</td></tr>`;}).join('')}</tbody></table></details>
 <details><summary>Level</summary>${ANC.meil.map(([l,t])=>`<div class="milestone ${it.al>=l?'hit':ANC.meil.find(m=>m[0]>it.al)?.[0]===l?'next':''}">${sym(it.al>=l?'ok':'schloss')}<span>${t}<small>Lv. ${l}</small></span></div>`).join('')}</details>`;}
/* Reiter Ancient im Equipment: Lager und Detail */
function dgAncient(){const g=s.dg,S=g.ancS,l=g.anc.filter(i=>ancTyp==='alle'||i.t===ancTyp).sort(ancSort==='lv'?(a,b)=>b.al-a.al||iScore(b)-iScore(a):ancSort==='slots'?(a,b)=>b.s.length-a.s.length||iScore(b)-iScore(a):(a,b)=>iScore(b)-iScore(a));
 let it=ancWahl&&g.anc.find(i=>i.id===ancWahl);if(!it){it=l[0];ancWahl=it?it.id:null;}
 return`<div class="dgkampf gleich ancient"><section class="pane"><div class="fuseTitle"><h3>Ancient Equipment</h3><span>${g.anc.length}</span></div>
 ${S.n||g.anc.length?`<div class="dgtools"><label>Sortieren<select data-c="ancSort">${[['score','Score'],['lv','Level'],['slots','Slots']].map(([v,n])=>`<option value="${v}"${ancSort===v?' selected':''}>${n}</option>`).join('')}</select></label><label>Typ<select data-c="ancTyp"><option value="alle">Alle</option>${Object.keys(DTYP).map(t=>`<option value="${t}"${ancTyp===t?' selected':''}>${DTYP[t].n}</option>`).join('')}</select></label></div>
 <div class="ditems">${l.map(i=>itemKachel(i,it===i,'','ancItem')).join('')||'<p class="muted">Leer</p>'}</div>`:`<div class="ancleer">${gearIcon({t:'sw2',r:ANC.r})}<p>Noch kein Ancient Drop</p></div>`}
 <dl class="fliste dgwerte">${dgZeile('Scrap',kurz(Math.floor(g.scrap)))}${dgZeile('Chance je Loot-Roll','1 / '+kurz(1/ANC.chance))}${dgZeile('Loot-Rolls je Sieg',kommaZ(ancVersuche(s)))}${dgZeile('Slots',ANC.slots.map(([n,p])=>`${n}: ${prozent(p)}`).join(' · '))}</dl>
 <h3>Scrap aus Auto Sell</h3>${vScrapTeil()}</section>
 <section class="pane dgdetail">${it?ancDetail(it):`<h3>Scrap je Item</h3><dl class="fliste dgwerte">${DRAR.map((r,i)=>dgZeile(`<span style="color:${r.c}">${r.n}</span>`,kurz(scrapWert(i,s.dg.stufe)))).join('')}</dl>`}</section></div>`;}
/* Aufteilung des automatischen Verkaufs. Nur was die Filter ohnehin entfernen, wird aufgeteilt. */
const SCRAPT={0:'Sell All',25:'25 % Scrap',50:'50 % Scrap',75:'75 % Scrap',100:'Scrap All'};
const vScrapTeil=()=>`<div class="wahl">${SCRAP.teile.map(x=>wk('ancSq',x,SCRAPT[x],s.dg.sq===x)).join('')}</div>`;

/* ---- Auto Arena, Auto Enchant All, Smart Upgrades ---- */
function vAutoArena(){if(!aaDa(s))return'';const a=s.dg.aa;return`<div class="fuseTitle"><h3>Auto Arena</h3>${wk('aaAn',a.an?'':'1',a.an?'An':'Aus',a.an,' class="klein"')}</div><div class="wahl"><small>Alle</small>${AATAKT.map(x=>wk('aaTakt',x,x+' min',a.takt===x)).join('')}</div><div class="wahl"><small>Früher bei zehnfacher Stärke</small>${wk('aaBesser','1','An',a.besser)}${wk('aaBesser','','Aus',!a.besser)}</div>`;}
function vEnchAlle(){if(!eaaDa(s))return'';const g=s.dg,a=g.eaa,z=Math.min(a.ziel,eMax(g)),l=Object.values(g.eq).map(id=>dgHat(s,id)).filter(Boolean),ok=l.filter(i=>(i.e||0)>=z).length;
 return`<div class="fuseTitle"><h3>Auto Enchant All</h3>${wk('eaaAn',a.an?'':'1',a.an?'An':'Aus',a.an,' class="klein"')}</div><div class="wahl"><small>Ziel</small>${EDR.slice(1,eMax(g)).map((x,i)=>i+2).map(r=>`<button${eGlanz(r)} style="color:${EDR[r-1].c}" data-a="eaaZiel" data-v="${r}" aria-pressed="${z===r}">${EDR[r-1].n}</button>`).join('')}</div>
 <div class="wahl"><small>Höchstens Stones</small>${EALIM.map(x=>wk('eaaLim',x,x?kurz(x):'Alle',a.lim===x)).join('')}</div><div class="wahl"><small>Stones behalten</small>${EARES.map(x=>wk('eaaRes',x,x?kurz(x):'0',a.res===x)).join('')}</div>
 <dl class="fliste dgwerte">${dgZeile('Fertig',`${ok} / ${l.length}`)}${dgZeile('Benutzt',kurz(a.n)+(a.lim?' / '+kurz(a.lim):'')+' Stones')}${dgZeile('Übrig',kurz(g.tok))}</dl>${a.an&&g.ea.an?'<p class="muted">Wartet auf Auto Enchant</p>':''}`;}
const vSchwer=()=>s.tree.w4?`<div class="wahl dgauto"><small>Schwerpunkt</small>${Object.entries(AUSCHWER).map(([k,x])=>wk('auSchwer',k,x[0],s.dg.au.schwer===k)).join('')}</div>`:'';

/* ---- Eternity Milestones und Schalter im Hauptspiel ---- */
const koAn=(k,n)=>wk('ko',k,`${n}: ${s.komfort[k]?'an':'aus'}`,s.komfort[k]);
const koWahl=(name,k,l,t)=>`<div class="wahl"><small>${name}</small>${l.map(x=>wk('koW',k+':'+x,t(x),s.komfort[k]===x)).join('')}</div>`;
function vEwMeil(){const next=EWM.find(x=>s.ewig<x[0]),da=EWM.filter(x=>s.ewig>=x[0]);
 return`${ewM(s,'fill')?`<div class="wahl ewauto">${koAn('fill','Auto Fill')}${ewM(s,'auto')?koAn('ewig','Auto Eternity'):''}</div>${ewM(s,'auto')?koWahl('Mindestens',"min",EWMIN,x=>'+'+x):''}`:''}
 <details class="ewmeil"><summary>Milestones ${da.length} / ${EWM.length}</summary>${[...da,...(next?[next]:[])].map(x=>`<div class="milestone ${x!==next?'hit':'next'}">${sym(x!==next?'ok':'schloss')}<span>${x[2]}<small>${ETERNITY.n} ${x[0]}</small></span></div>`).join('')}</details>`;}
const vCondAuto=()=>ewM(s,'cond')?`<div class="fuseTitle"><h3>Auto Condense</h3>${wk('ko','cond',s.komfort.cond?'An':'Aus',s.komfort.cond,' class="klein"')}</div>${koWahl('Ab Zuwachs','cmin',CMIN,x=>x+' %')}${koWahl('Höchster Verlust bei einem Wert','csafe',CSAFE,x=>x?x+' %':'Egal')}`:'';
const RESNAME={h2:'Rune Dust',k2:'Mining Credits',h4:'Prestige Points'};
const vReserven=()=>s.tree.w3?`<h3>Reserven</h3>${RESID.filter(k=>s.tree[k]).map(k=>`<div class="wahl"><small>${RESNAME[k]} behalten</small>${RESERVE.map(x=>wk('koRes',k+':'+x,x+' %',s.komfort.res[k]===x)).join('')}</div>`).join('')}`:'';
/* Was sich mit einem Condense ändert */
const statName=k=>KEYTXT[k]||k;
const condStats=v=>v.stats.length?`<dl class="fliste dgwerte">${v.stats.sort((a,b)=>Math.abs(Math.log(b[1]))-Math.abs(Math.log(a[1]))).slice(0,8).map(([k,f])=>`<div><dt>${statName(k)}</dt><dd><i class="${f>1?'mint':'dgrot'}">${f>=.01?'×'+mal(f):'× 1 / '+kurz(1/f)}</i></dd></div>`).join('')}</dl>`:'';
/* Overcap, das ein Condense verbraucht: stärkste zuerst */
const condOver=()=>ocStaerke(s)?Object.keys(s.runes).map(id=>[id,overcap(s,runeDef(id))]).filter(x=>x[1]>1.0005).sort((a,b)=>b[1]-a[1]):[];
/* Nächstes Ziel nach Ascension 8 */
function spaetZiel(){const g=s.dg,x=EWM.find(x=>s.ewig<x[0]);return!ancDa(g)?['Dungeon Rebirth '+RB.neu,g.rb,RB.neu,'Rebirths']:!g.ancS.n&&!g.anc.length?['Erstes Ancient Item',0,1,'Drops']:x?[x[2],s.ewig,x[0],ETERNITY.n]:g.rb<RB.max?['Dungeon Rebirth '+(g.rb+1),g.max,rbStage(g),'Stage']:null;}

const ANCACT={
 ancItem(d){ancWahl=+d.v;if(innerWidth<=900)setTimeout(()=>$('.dgdetail')?.scrollIntoView({block:'nearest'}));},
 ancLv(d){const m=ancLevel(s,+d.v,d.k==='max'?Infinity:+d.k);if(!m)toast('Nicht genug Scrap');},
 ancRoll(d){const x=ancReroll(s,+d.v,+d.k);if(x)toast(`${DSTAT[x[0]].n}${ancProz(x[0])}, Wurf ${prozent(x[1])}`);},
 ancWeg(d){const it=s.dg.anc.find(i=>i.id===+d.v);if(!it)return;dialog({titel:'Ancient Item verschrotten?',ja:'Verschrotten',gefahr:true,text:`<p><b>${itemName(it)}</b>, Level ${it.al}, ${it.s.length} Slots</p><p>${it.s.map(x=>DSTAT[x[0]].n+ancProz(x[0])).join(', ')}</p><p>+${scrapText(ancWert(it))}</p>${it.e?`<p>${behaeltE(it)?eName(it.t,it.e)+' kommt ins Storage.':eName(it.t,it.e)+' geht verloren.'}</p>`:''}`,
  tat(){const x=ancScrap(s,it.id);if(x){ancWahl=dgAuswahl=null;toast('+'+scrapText(x));}else toast('Geht gerade nicht');}});},
 ancSq(d){if(ancDa(s.dg)&&SCRAP.teile.includes(+d.v))s.dg.sq=+d.v;},ancSicht(){dgSeite='gear';gSicht='anc';$('#inhalt').scrollTop=0;},
 dgScrap(d){const it=dgHat(s,+d.v);if(!it||istAnc(it))return;const tat=()=>{const x=dgScrap(s,it.id);if(x)toast('+'+scrapText(x));};if(it.r<DCFG.wertvoll)return tat();
  dialog({titel:'Verschrotten?',ja:'Verschrotten',gefahr:true,text:`<p>${itemName(it)}, Level ${iLevel(it)}</p><p>+${scrapText(scrapWert(it.r,it.l0))}</p>`,tat});},
 dgScrapAll(){const l=dgFreie(s);if(!l.length||!ancDa(s.dg))return;dialog({titel:'Alle verschrotten?',ja:'Verschrotten',gefahr:true,text:`<p><b>${l.length} ${l.length===1?'Item':'Items'} · +${scrapText(l.reduce((a,i)=>a+scrapWert(i.r,i.l0),0))}</b></p><p class="matt">Ausgerüstete, gesperrte und Items in Loadouts bleiben.</p>`,
  tat(){let x=0;for(const i of l)x+=dgScrap(s,i.id);toast('+'+scrapText(x));}});},
 aaAn(d){s.dg.aa.an=d.v?1:0;s.dg.aa.t=1e9;},aaTakt(d){if(AATAKT.includes(+d.v))s.dg.aa.takt=+d.v;},aaBesser(d){s.dg.aa.besser=d.v?1:0;},
 eaaAn(d){const a=s.dg.eaa;a.an=d.v?1:0;if(d.v)a.n=0;},eaaZiel(d){s.dg.eaa.ziel=+d.v;},eaaLim(d){s.dg.eaa.lim=+d.v;s.dg.eaa.n=0;},eaaRes(d){s.dg.eaa.res=+d.v;},
 auSchwer(d){if(Object.hasOwn(AUSCHWER,d.v))s.dg.au.schwer=d.v;},
 ko(d){if(['fill','ewig','fuse','cond'].includes(d.v))s.komfort[d.v]=s.komfort[d.v]?0:1;},koW(d){const[k,x]=d.v.split(':');s.komfort[k]=+x;},koRes(d){const[k,x]=d.v.split(':');s.komfort.res[k]=+x;}
};
document.addEventListener('change',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c==='ancSort')ancSort=e.target.value;else if(c==='ancTyp')ancTyp=e.target.value;else return;ancWahl=null;render();});
