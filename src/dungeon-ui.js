/* ==========================================================================
   DUNGEON-OBERFLÄCHE. Liest nur s.dg und ruft die Funktionen aus dungeon.js auf, rechnet selbst nichts Spielrelevantes.
   Wird vor ui.js geladen: Hier stehen nur Definitionen, ausgeführt wird erst beim Rendern.
   dungeonArt() liefert Icons für den Atlas ART, pixelHero() und pixelRoom() die Figuren. Beides lässt sich austauschen, ohne den Kampf anzufassen.
   ========================================================================== */

/* ---- Icons ---- */
function dungeonArt({art,path,pen,oval,pos,spin,grad,ink,stone,glyph,gemCut,shine,gold,silver}){
 const rar=DRAR.map((r,i)=>grad('rar'+i,['ffffff',r.c.slice(1),r.c.slice(1),'2b2140'].join(' '))),stahl=silver;
 art['menu-Dungeon']=path('M5 45V18L11 14V6H17V11H21V5H27V11H31V6H37V14L43 18V45Z',stahl,ink,2)+path('M5 45V18L11 14V45Z','#ffffff40')+path('M15 45V29Q15 19 24 19Q33 19 33 29V45Z',ink,'#7e5bd0',2)+pen('M20 45V24M24 45V21M28 45V24M16 32H32','#8b98b8',2)+path('M20 12L24 8L28 12L24 17Z',gold,ink,1.2);
 art.dcoin=oval(24,26,20,20,'#5a2f8f',ink)+oval(24,23,20,20,gold,ink)+path('M24 10L35 23L24 37L13 23Z','#b45f0c','#fff19a',1.6)+path('M24 10L24 37L13 23Z','#ffffff38');
 art.dgem=gemCut(grad('dgem','fff0ff ff8ae6 d13bd0 4b1770'))+shine(33,11,4);
 art.d_sw1=c=>spin(path('M20 31L20 9L24 1L28 9L28 31Z',c,ink)+path('M24 1L24 31H20V9Z','#ffffff70')+path('M12 31H36V36H12Z',gold,ink)+path('M21 36H27V46H21Z','#6b3f2a',ink),38);
 art.d_sw2=c=>spin(path('M17 33L15 10L24 -1L33 10L31 33Z',c,ink)+path('M24 -1L24 33H17L15 10Z','#ffffff66')+pen('M24 8V29','#1c1740',1.6)+path('M7 33L14 31H34L41 33L36 38H12Z',gold,ink)+path('M21 38H27V49H21Z','#6b3f2a',ink),38);
 art.d_schild=c=>path('M5 8L24 2L43 8L41 28L24 46L7 28Z',c,ink,2)+path('M24 2V46L7 28L5 8Z','#ffffff4d')+path('M24 13L32 22L24 34L16 22Z',ink,'#ffffff90',1.4);
 art.d_helm=c=>path('M6 30L8 14L24 3L40 14L42 30L38 44H29V29H19V44H10Z',c,ink,2)+path('M8 14L24 3V29H19V44H10L6 30Z','#ffffff4a')+path('M21 1H27L26 19H22Z',gold,ink,1.3);
 art.d_brust=c=>path('M4 11L16 4L24 12L32 4L44 11L38 24L37 42L24 46L11 42L10 24Z',c,ink,2)+path('M4 11L16 4L24 12V46L11 42L10 24Z','#ffffff45')+path('M24 18L30 25L24 33L18 25Z',gold,ink,1.3);
 art.d_hose=c=>path('M10 4H38L42 45H28L24 20L20 45H6Z',c,ink,2)+path('M10 4H22V22L16 45H6Z','#ffffff48')+path('M9 4H39V11H9Z',gold,ink,1.3)+path('M8 26H18L17 33H7ZM30 26H40L41 33H31Z',c,ink,1.4);
 art.d_stiefel=c=>path('M8 4H24V26L42 33L45 44H8Z',c,ink,2)+path('M8 4H15V44H8Z','#ffffff55')+path('M7 40H46V45H7Z','#3b2a50',ink)+pen('M10 12H22M10 18H22',ink,1.6);
 art.d_ring=c=>oval(24,30,15,15,'none',ink,8)+oval(24,30,15,15,'none',c,5)+path('M24 2L34 10L24 20L14 10Z',c,ink)+path('M24 2V20L14 10Z','#ffffff70');
 art.d_amulett=c=>pen('M7 4Q9 24 24 26Q39 24 41 4',gold,3)+path('M24 20L36 31L24 47L12 31Z',c,ink,2)+path('M24 20V47L12 31Z','#ffffff60');
 for(const t in DTYP){const f=art['d_'+t];delete art['d_'+t];rar.forEach((c,i)=>{art[t+'_'+i]=f(c);});art[t]=f(stahl);}
 art.ench=path('M24 3L30 17L45 20L33 30L37 45L24 37L11 45L15 30L3 20L18 17Z',grad('ench','ffffff d9b6ff 9150e8 3b1670'),ink,2)+path('M24 3L24 37L11 45L15 30L3 20L18 17Z','#ffffff38')+path('M24 16L30 25L24 33L18 25Z',gold,ink,1.3);
 art.dtok=path('M24 3L42 13V35L24 45L6 35V13Z',grad('dtok','f4e6ff b98cff 7b3fe0 321266'),ink,2)+path('M24 3V45L6 35V13Z','#ffffff33')+path('M24 12L28 21L37 24L28 27L24 36L20 27L11 24L20 21Z','#fff6c8',ink,1.3);
 CHEST.forEach((c,i)=>{const f=grad('chest'+i,['ffffff',c.c.slice(1),c.c.slice(1),'2a1838'].join(' '));art['chest'+i]=path('M4 20Q4 6 15 6H33Q44 6 44 20V24H4Z',f,ink,2)+path('M4 24H44V42H4Z',f,ink,2)+path('M4 20Q4 6 15 6H20V42H4Z','#ffffff30')+path('M10 7H15V42H10ZM33 7H38V42H33Z',i>2?stahl:gold,ink,1)+path('M19 20H29V31H19Z',gold,ink)+path('M22 23H26V28H22Z',ink)+(i>2?shine(36,8,5):'');});
 const marks=['M12 4V21M7 21H17M12 21V28M12 4L9 8M12 4L15 8','M12 27Q3 20 3 12Q4 6 9 8L12 11L15 8Q20 6 21 12Q21 20 12 27','M4 7L12 4L20 7V16Q19 24 12 28Q5 24 4 16Z','M3 10H14Q19 9 16 5M2 16H19Q23 17 20 22M5 22H12','M4 27L20 5M20 5H12M20 5V13M4 27L8 28M4 27L3 23','M12 4L15 13L12 28L9 13ZM5 13H19','M5 5L19 27M19 5L5 27M3 22L9 28M21 22L15 28','M3 13H21V26H3ZM3 13Q3 6 9 6H15Q21 6 21 13M12 15V20','M3 24L4 9L9 16L12 6L15 16L20 9L21 24Z','M12 3L20 8V17Q19 24 12 28Q5 24 4 17V8ZM8 15H16M12 11V20','M6 4L18 28M18 4L6 28M12 4V28','M2 12L7 17L12 4L17 17L22 12L19 26H5ZM8 21H16'];
 marks.push('M4 6L20 26M20 6L4 26M12 3V11M8 6H16M3 22L7 27M21 22L17 27','M12 3L16 13L12 29L8 13ZM4 9Q8 13 12 13Q16 13 20 9M6 3L8 7M18 3L16 7');
 marks.push('M12 3L18 11L15 28L6 24L8 12ZM8 12L18 11M15 28L11 17','M4 27V9L12 4L20 9V27M8 27V14H16V27M4 9H20','M12 3V29M5 10H19M8 3H16M6 29H18','M12 3L21 12L12 29L3 12ZM3 12H21M12 3L8 12L12 29L16 12','M12 29Q3 22 8 14Q12 9 10 3Q20 9 18 17Q17 25 12 29M12 24Q9 20 12 16Q15 20 12 24','M5 28V12Q5 4 12 4Q19 4 19 12V28L15 24L12 28L9 24ZM9 13V15M15 13V15','M16 5Q6 7 6 16Q6 25 16 27Q10 22 10 16Q10 10 16 5M19 11L20 14L23 15L20 16L19 19','M12 8V28M12 12Q4 3 2 8Q2 16 12 18M12 12Q20 3 22 8Q22 16 12 18M9 4H15','M12 16Q7 9 3 13Q1 16 3 19Q7 23 12 16Q17 9 21 13Q23 16 21 19Q17 23 12 16ZM12 4V8M12 24V28','M7 9Q7 3 13 4Q19 6 15 12Q12 15 12 20M12 25V28M3 20L6 23M21 20L18 23','M12 3L14 12L22 16L14 19L12 29L10 19L2 16L10 12ZM5 5L8 9M19 5L16 9M5 27L8 23M19 27L16 23');
 marks.push('M12 6Q20 6 20 14Q20 21 12 21Q6 21 6 15Q6 11 11 11Q15 11 15 15M12 26Q22 26 23 16M2 16Q2 27 12 29','M4 5V27Q8 24 12 27Q16 24 20 27V5Q16 3 12 6Q8 3 4 5ZM12 6V27M7 11h2M7 16h2M15 11h2M15 16h2');
 DRALLE.forEach((r,i)=>art['dr_'+r.id]=stone(47+i,glyph(marks[i]),i>7&&i<14||i>19));
 art.drpack_relic=pos(art.dr_relic,20,22,.8)+pos(art.dr_origin,36,34,.6);
 art.drpack_dungeon=pos(art['menu-Dungeon'],21,21,.9)+pos(art.dr_monarch,35,35,.6);
}
const DRUNEFARBE=['c9d2e6','6fe08a','8fa9cc','7fe9ff','ffc64a','a06bff','ff5b4d','ffdd66','ffa03a','58f0c8','ff3f86','e9b0ff','ff8a3d','fff0c2',
 'b8c4dc','c9a06a','fff0a8','e58bff','8affec','8f9bff','7fd0ff','ffb3d1','a4ff7a','ff7a5c','fff6d0','7dffb8','b9a2ff'];
const DGSIGN={dmg:'sw1',hp:'d_hp',def:'schild',as:'blitz',cc:'klee',cd:'power',coin:'dcoin',chest:'chest2',gear:'brust',rs:'uhr',gem:'dgem',hits:'sw2',kills:'challenge',stage:'asc',speed:'blitz',luck:'klee',bulk:'steine'};

/* ---- Bausteine ---- */
let dgSeite='battle',dgAuswahl=null,dgSort='score',dgFilter='alle',dgLetzteTruhe=null,drSicht='samm',drWahl=null;
const DGSEITEN=[['battle','Battle','challenge'],['gear','Inventar','brust_2'],['up','Upgrades','balken'],['runes','Runes','dr_monarch'],['arena','Arena','menu-Achievements'],['ench','Enchant','ench'],['comp','Companions','companion']];
const prozent=(x,n=1)=>komma((x*100).toFixed(n).replace(/\.0+$/,''))+' %',kommaZ=(x,n=2)=>x<1000?ohneNullen(komma(x.toFixed(n))):kurz(x);
const dgZeile=(a,b,c='')=>`<div><dt>${a}</dt><dd>${b}${c}</dd></div>`;
/* Teure Listen nur neu bauen, wenn sich ihr Schlüssel ändert */
const dgMemo={};function merke(k,schl,fn){const m=dgMemo[k];if(m&&m.schl===schl)return m.h;const h=fn();dgMemo[k]={schl,h};return h;}
const dgEqItems=()=>Object.fromEntries(SLOTS.map(([k])=>[k,s.dg.eq[k]&&dgHat(s,s.dg.eq[k])]));
const itemName=it=>`${rarVon(it).n} ${DTYP[it.t].n}`;
const statText=(k,v)=>DSTAT[k].p?'+'+prozent(v):'+'+(k==='as'?kommaZ(v)+'/s':kurz(v));
const dgKauf=()=>DUPS.some(u=>dgUpKauf(s,u));
/* Werte für Leisten, gerufen aus barVal() */
function dgBar(a){const g=s.dg,k=g.kampf,A=g.ar;switch(a[1]){case'strike':{const t=dgSeite==='arena'?A:!A?k:null;if(!t||t.re)return 0;const speed=A?A.w.as:dgW(s).as;return speed>=4?1:1-t.tS*speed}case'p':return k?k.hp/dgW(s).hp:1;case'e':return k?(k.re>0?0:k.f/k.fx):1;case's':return g.stufe===g.max?g.sieg/siegeSoll(g,g.max):1;
 case'ap':return A?A.hp/A.w.hp:0;case'at':return A?1-A.t/ARENA.dauer:0;case'am':{const n=ARENA.lohn.find(l=>l.bei>g.arena.best);return n?Math.log10(1+g.arena.best)/Math.log10(1+n.bei):1;}case'r':return g.rollt?(drSpeed(g)>6?1:g.racc%1):0;}return 0;}

/* ---- Battle ---- */
function dgBattle(){const g=s.dg,w=dgW(s),k=g.kampf||{hp:w.hp,f:1,fx:1,re:0},f=feind(g.stufe),red=schutz(w.def,f.kraft),boss=istBoss(g.stufe),q=yieldsFor(s,g.stufe);
 return`<div class="dgkampf"><section class="pane"><div class="kopf dgstufe"><button class="klein pf" data-a="dgStufe" data-v="${g.stufe-10}"${g.stufe<=1?' disabled':''} aria-label="10 Stufen zurück">«</button><button class="klein pf" data-a="dgStufe" data-v="${g.stufe-1}"${g.stufe<=1?' disabled':''} aria-label="Stufe zurück">‹</button><h3>Stage ${g.stufe}${boss?' · Boss':''}</h3><button class="klein pf" data-a="dgStufe" data-v="${g.stufe+1}"${g.stufe>=g.max?' disabled':''} aria-label="Stufe vor">›</button><button class="klein pf" data-a="dgStufe" data-v="${g.stufe+10}"${g.stufe>=g.max?' disabled':''} aria-label="10 Stufen vor">»</button><small>Höchste ${g.max}</small>
 <div class="wahl"><button data-a="dgFarm" data-v="" aria-pressed="${!g.farm}">Auto Progress</button><button data-a="dgFarm" data-v="1" aria-pressed="${!!g.farm}">Farm Stage</button></div>
</div>${dgZiel(g,true)}
 ${pixelRoom(g,w)}
 <div class="dgloot gruen">HP ${breit('dg:p',kurz(Math.max(0,k.hp))+' / '+kurz(w.hp))}
 <div class="dglohn"><span>${sym('dcoin','mini')}+${kurz(q.coins)}</span><span>${sym('brust_2','mini')}${prozent(q.gear)}</span><span>${sym('chest0','mini')}${prozent(q.chest)}</span><span>×${kommaZ(q.n)} Loot</span></div></div>
 ${g.ar?'<p>Pausiert während der Arena</p>':dgZiel(g)}</section>
 <section class="pane kampfwerte"><div class="wahl dgstats"><button data-a="dgStats" data-v="stats" aria-pressed="${!farmView}">Stats</button><button data-a="dgStats" data-v="farm" aria-pressed="${farmView}">Farm · 60 s</button></div>${farmView?farmStats(g):`<dl class="fliste dgwerte">${dgZeile('DPS',kurz(w.dps))+dgZeile('Damage',kurz(w.dmg))+dgZeile('Attack Speed',kommaZ(w.as)+'/s')+dgZeile('Health',kurz(w.hp))+dgZeile('Defense',kurz(w.def))}</dl>`}</section></div>`;}

/* ---- Equipment ---- */
const itemKachel=(it,an,mark='',a='dgItem')=>`<button class="ditem${istAnc(it)?' anc':''}" style="--r:${rarVon(it).c}" data-a="${a}" data-v="${it.id}" aria-pressed="${an}" aria-label="${itemName(it)}, Score ${kurz(iScore(it))}">${gearIcon(it)}<b>${kurz(iScore(it))}</b><small>Lv. ${istAnc(it)?`${it.al} · ${it.s.length}`:iLevel(it)}</small>${ePunkt(it)}${a==='ancItem'&&dgTraegt(s,it.id)?sym('sw1','dlock'):it.lock||imLoadout(s.dg,it.id)?sym(it.lock?'schloss':'ok','dlock'):''}${mark}</button>`;
function dgListe(){const g=s.dg,sort={score:(a,b)=>iScore(b)-iScore(a),rar:(a,b)=>b.r-a.r||iScore(b)-iScore(a),lv:(a,b)=>iLevel(b)-iLevel(a)||iScore(b)-iScore(a)}[dgSort];
 return g.inv.filter(i=>!dgTraegt(s,i.id)&&(dgFilter==='alle'||i.t===dgFilter)).sort(sort);}
function dgDetail(){const it=dgAuswahl&&dgHat(s,dgAuswahl);if(!it)return'<p class="muted">Tippe ein Item an.</p>';if(istAnc(it))return ancDetail(it);
 const g=s.dg,an=dgTraegt(s,it.id),sl=DTYP[it.t].slot,alt=!an&&g.eq[sl]&&dgHat(s,g.eq[sl]),neuEq=an?null:mitItem(s,g.eq,it),sc=iScore(it),raus=neuEq?SLOTS.filter(([k])=>g.eq[k]&&!neuEq[k]).map(([k])=>dgHat(s,g.eq[k])):[],altSc=[alt,...raus].filter(Boolean).reduce((a,x)=>a+iScore(x),0),voll=it.u>=iMax(it);
 return`<div class="ditemkopf" style="--r:${DRAR[it.r].c}">${gearIcon(it)}<div><h3>${itemName(it)}</h3><p>Level ${iLevel(it)}${it.u?` (Drop ${it.l0})`:''}, Upgrades ${it.u} / ${iMax(it)}</p><p>Score <b>${kurz(sc)}</b>${an?'':` <i class="${sc>=altSc?'mint':'dgrot'}">${sc>=altSc?'+':'−'}${kurz(Math.abs(sc-altSc))}</i>`}, Qualität ${prozent(iQual(it))}</p></div></div>
 <dl class="fliste dgwerte dgsell">${dgZeile('Sell Value',sym('dcoin','mini')+'+'+kurz(iVerkauf(it))+' Coins')}${ancDa(g)?dgZeile('Scrap',kurz(scrapWert(it.r,it.l0))):''}</dl>
 <table class="erzt"><tbody>${it.s.map(([k,q],i)=>{const[a,b]=iSpanne(it,k);return`<tr><td>${DSTAT[k].n}${DSTAT[k].p&&['md','mf','mh','am'].includes(k)?' %':''}</td><td><b>${statText(k,iWert(it,i))}</b></td><td class="matt rangeOnly">${statText(k,a).slice(1)} bis ${statText(k,b).slice(1)}</td><td>${prozent(q)}</td></tr>`;}).join('')}</tbody></table>
 ${it.e?`<p class="eztext"><b>${eName(it.t,it.e,it.rf)}</b><br>${[eWirkt(it.t,it.e,it.rf),...eMain(it.t,it.e,it.rf)].join('<br>')}</p>`:''}
 ${an?'':dgVergleich(it)}
 <div class="wahl"><button data-a="${an?'dgAb':'dgAn'}" data-v="${an?sl:it.id}"${g.ar?' disabled':''}>${an?'Ablegen':'Ausrüsten'}</button><button data-a="dgItemUp" data-v="${it.id}"${dgItemUp(s,it)?'':' disabled'}>${voll?'Upgrade MAX':`Upgrade ${kurz(iPreis(it))} Coins`}</button><button data-a="dgLock" data-v="${it.id}" aria-pressed="${!!it.lock}">${it.lock?'Entsperren':'Sperren'}</button>${s.asc>=6?`<button data-a="dgEnch" data-v="${it.id}">Enchant</button>`:''}${an?'':`<button data-a="dgSell" data-v="${it.id}"${vonHand(s,it)?'':' disabled'}>Verkaufen</button>${ancDa(g)?`<button data-a="dgScrap" data-v="${it.id}"${vonHand(s,it)?'':' disabled'}>Verschrotten</button>`:''}`}</div>${g.ar?'<p class="muted">Während der Arena gesperrt</p>':''}`;}
const sellText=l=>`${l.length} ${l.length===1?'Item':'Items'} · +${kurz(dgErloes(l))} Coins`;
function dgGear(){if(gSicht==='lo')return dgLoadouts();if(gSicht==='auto')return dgAutomation();if(gSicht==='anc'&&ancDa(s.dg))return dgAncient();const g=s.dg,eq=dgEqItems(),frei=dgFreie(s);
 const knopf=(a,v,n,an)=>`<button data-a="${a}" data-v="${v}" aria-pressed="${an}">${n}</button>`;
 return`<div class="dggear"><section class="pane"><div class="dgpuppe">${SLOTS.map(([k,n])=>`<div class="dgslot s-${k}">${eq[k]?itemKachel(eq[k],dgAuswahl===eq[k].id):`<div class="ditem leer">${gearIcon({t:({haupt:'sw1',neben:'schild'}[k]||k),r:0})}</div>`}<small>${n}</small></div>`).join('')}<div class="dgfig">${pixelHero(eq)}</div></div>
 <div class="fuseTitle"><h3>Gear Score ${kurz(gearScore(s))}</h3><button class="klein" data-a="dgBest"${g.ar||!g.inv.length&&!g.anc.length?' disabled':''}>Equip Best</button></div><div class="wahl">${Object.entries(DPRIO).map(([k,v])=>knopf('dgPrio',k,v[0],g.prio===k)).join('')}</div></section>
 <section class="pane"><div class="fuseTitle"><h3>Inventar ${dgPlatz(g)} / ${g.platz}</h3><button class="klein dgalle" data-a="dgSellAll"${frei.length?'':' disabled'}>Alle verkaufen${frei.length?`<small>${sellText(frei)}</small>`:''}</button>${ancDa(g)?`<button class="klein dgalle" data-a="dgScrapAll"${frei.length?'':' disabled'}>Alle verschrotten</button>`:''}</div>${g.voll?'<p class="fehler">Inventar voll: Es fällt kein Equipment mehr. Verkauf oder entsperr etwas.</p>':''}
 <div class="dgtools"><label>Sortieren<select data-c="dgSort">${[['score','Score'],['rar','Rarity'],['lv','Level']].map(([v,n])=>`<option value="${v}"${dgSort===v?' selected':''}>${n}</option>`).join('')}</select></label><label>Typ<select data-c="dgFilter"><option value="alle">Alle</option>${Object.keys(DTYP).map(t=>`<option value="${t}"${dgFilter===t?' selected':''}>${DTYP[t].n}</option>`).join('')}</select></label></div>
 <div class="ditems">${merke('inv',[dgVer,dgSort,dgFilter,dgAuswahl,OPT.zahl].join(),()=>dgListe().map(i=>itemKachel(i,dgAuswahl===i.id)).join('')||'<p class="muted">Leer</p>')}</div>
 <section class="inventarTruhen">${dgChests()}</section></section>
 <section class="pane dgdetail">${dgDetail()}</section></div>`;}

/* ---- Upgrades ---- */
const dgKachel=(a,u,l,c,unit,can,max,dazu='')=>OPT.yyHide&&max?'':`<div class="up">${sym(DGSIGN[u.id])}<div><b>${u.n}</b><em>Lv. ${l}</em><small>${u.d}</small>${dazu}</div><button data-a="${a}" data-v="${u.id}"${can?'':' disabled'}>${max?'MAX':kurz(c)+' '+unit}</button></div>`;
/* Meilensteine eines Upgrades: ×1,25 je erreichtem Level, der nächste steht dabei */
const dgMeil=u=>{const l=s.dg.up[u.id]||0,z=(u.meil||M2).find(x=>x>l),f=upMeil(s.dg,u.id);return`<small class="dgmeil">${f>1?`<i class="mint">×${mal(f)}</i> `:''}${z?`Lv. ${z}: ×${mal(MEIL)}`:''}</small>`;};
const dgUps=()=>{const g=s.dg,auto=s.asc>=DAUTO.ab;return`${auto?`<div class="wahl dgauto"><small>Auto Upgrade</small>${wk('auAn',g.au.an?'':'1',g.au.an?'An':'Aus',g.au.an)}<button data-a="auAlle" data-v="1">Alle an</button><button data-a="auAlle" data-v="">Alle aus</button></div>${vSchwer()}`:''}<div class="dgups">${DUPS.map(u=>{const l=g.up[u.id]||0,voll=dgVollUp(s,u);return dgKachel('dgUp',u,l,lvCost(u,l),'Coins',dgUpKauf(s,u),voll,dgMeil(u)+(auto?wk('auUp',u.id,'Auto',!g.au.aus[u.id],` class="klein dgau" aria-label="Auto Upgrade ${u.n}"`):''));}).join('')}</div>`;};

/* ---- Chests ---- */
const permName=id=>PERM.find(p=>p.id===id).n;
/* Beute zusammengefasst: Summe, dann je Art, wenn es mehrere waren */
function truhenBeute(x){const l=x.arten.map((n,i)=>n?`${kurz(n)} ${CHEST[i].n.split(' ')[0]}`:'').filter(Boolean);
 return`<div class="pane truhenneu" role="status"><b>${kurz(x.n)} ${x.n===1?'Chest':'Chests'}</b><span>+${kurz(x.gems)} ${sym('dgem','mini')}</span>${x.tok?`<span>+${kurz(x.tok)} ${sym('dtok','mini')}</span>`:''}${l.length>1?`<small>${l.join(', ')}</small>`:''}${x.neu.map(([id,i])=>`<b class="mint">${permName(id)} aus ${CHEST[i].n}</b>`).join('')}</div>`;}
function dgChests(log=false){const g=s.dg,x=dgLetzteTruhe,tw=mischung(CHESTW,g.stufe),f=tokMal(g),mult=gemMal(g),auf=mi(s,'auf'),ench=s.asc>=6;
 return`${log?"":`<div class="truhenkopf"><div class="wahl"><button class="pp" data-a="dgOpenAlle"${g.chests.some(n=>n)?'':' disabled'}>Alle öffnen</button>${mult>1?`<small>Gems ${faktor(mult)}</small>`:''}${ench&&f>1?`<small>Enchant Stones ${faktor(f)}</small>`:''}</div>${auf?`<div class="wahl"><small>Auto Open</small>${wk('dgAuf','alle','Alle an',g.auf.every(x=>x))}${wk('dgAuf','','Alle aus',!g.auf.some(x=>x))}</div>`:mileZu('auf')}</div>
 ${x?truhenBeute(x):''}
 `}<div class="dgtruhen">${CHEST.map((c,i)=>{const n=g.chests[i],[a,b]=chestGems(s,i),p=PERM.filter(p=>g.perm[p.id]&&g.perm[p.id][i]).length;return`<section class="pane${n?'':' leer'}">${sym('chest'+i)}<h3>${c.n}</h3><b>${kurz(n)}</b>${log?`<p>${kurz(a)} bis ${kurz(b)} ${sym('dgem','mini')}</p>${ench?`<p title="Grundchance ${prozent(TOK[i][0])}">Ø ${kommaZ(tokWirklich(s,i),3)} ${sym('dtok','mini')}</p>`:''}`:""}${log?"":`<div class="wahl">${[['1','1'],['10','10'],['alle','Alle']].map(([v,t])=>`<button data-a="dgOpen" data-k="${i}" data-v="${v}"${n>=(v==='10'?10:1)?'':' disabled'}>${t}</button>`).join('')}${auf?wk('dgAuf',i,'Auto',g.auf[i]):''}</div>`}${log?`<dl class="fliste">${dgZeile('Geöffnet',kurz(g.chN[i]))}${dgZeile('Permanent',p===PERM.length?`<span class="mint">${p} / ${PERM.length}</span>`:`${p} / ${PERM.length}`)}${dgZeile(`Stage ${g.stufe}`,prozent(tw[i]))}${ench?dgZeile('Stone-Chance',prozent(TOK[i][0])):''}</dl>`:""}</section>`;}).join('')}</div>
 ${log?`<div class="matt">Erster Multi-Hit spätestens auf Stage ${garantStage.hits}, erster Multi-Kill auf Stage ${garantStage.kills}. Darunter siehst du die geöffneten Kisten bis zur Garantie je Art.</div><div class="dgscroll"><table class="erzt dgmatrix"><thead><tr><th>Permanent</th><th>Aktuell</th>${CHEST.map((c,i)=>`<th>${sym('chest'+i,'mini')}</th>`).join('')}</tr></thead><tbody>${PERM.map(p=>{const z=permZahl(g,p.id),e=permWert(g,p.id);return`<tr><td>${sym(DGSIGN[p.id],'mini')} ${p.n}</td><td>${z?(p.w>=1?'+'+e:'+'+prozent(e)):'–'}</td>${CHEST.map((_,i)=>`<td>${g.perm[p.id]&&g.perm[p.id][i]?sym('ok','mini'):`<span class="matt">1 / ${kurz(1/p.p)}${kistenLimit(p)?`<br><small>${g.chN[i]} / ${kistenLimit(p)}</small>`:""}</span>`}</td>`).join('')}</tr>`;}).join('')}</tbody></table></div>`:''}`;}

/* ---- Dungeon Runes ---- */
const DRKEY={dmg:'Damage',hp:'Health',def:'Defense',as:'Attack Speed',coin:'Dungeon Coins',cc:'Crit Chance',cd:'Crit Damage',chest:'Chest Drop Rate',gem:'Gems',tok:'Enchant Stones',gear:'Gear Drop Rate',ench:'Enchantment Luck'};
/* Text eines Bonus: Crit wird addiert, alles andere multipliziert (kleine Werte in Prozent) */
const drText=(k,w)=>k==='cc'||k==='cd'||w<.1?'+'+prozent(w,2):'×'+mal(1+w);
const drFarbe=r=>`style="--c:#${DRUNEFARBE[DRALLE.indexOf(r)]}"`;
function dgRunes(){const g=s.dg,P=dgPack(g),R=P.runen.filter(r=>!(r.asc>s.asc));
 if(drSicht==='up')return`<div class="dgups">${DRUP.map(u=>{const l=g.rup[u.id]||0;return dgKachel('dgRup',u,l,lvCost(u,l),'Gems',dgRupKauf(s,u),l>=u.max);}).join('')}</div>`;
 const p=drChancen(g),basis=drChancen(g,1),z=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`,drops=drOwner===g?drDrops:[];
 let i=R.findIndex(r=>r.id===drWahl);if(i<0)i=Math.max(0,R.reduce((a,r,j)=>g.runen[r.id]?j:a,0));
 const r=R[i],n=g.runen[r.id]||0,wartet=g.rollt&&g.gems<P.kosten,eq=etaDungeon(s,DPACK.indexOf(P),P.runen.indexOf(r)),e=eta(eq);
 return`<div class="rsicht"><div class="packs"><h3>Rune-Packs</h3>${DPACK.filter(q=>!q.rb||rbFrei(s)).map(q=>{const j=DPACK.indexOf(q);if(!packDa(g,j))return`<button class="pack" style="--c:#77809c;--pf:#2a2f45" disabled>${sym('schloss','gem')}<span>Ab Dungeon Rebirth ${q.rb}</span></button>`;return`<button class="pack${q===P?' offen':''}" style="--c:${q.c};--pf:${j?'#33214f':'#4a2c17'}" data-a="drPack" data-v="${j}" aria-pressed="${q===P}">${sym('drpack_'+q.id,'gem')}<span>${q.n}</span><small>${q.runen.filter(r=>g.runen[r.id]).length} / ${q.runen.filter(r=>!(r.asc>s.asc)).length}${q===P&&g.rollt?wartet?' · Wartet':' · Aktiv':''}</small><i>${kurz(q.kosten)} ${q.kosten>1?'Gems':'Gem'}</i></button>`;}).join('')}<div class="drletzte"><h3>Letzte Drops</h3><ul>${drops.slice(0,6).map(d=>{const x=DRALLE.find(y=>y.id===d.id);return`<li ${drFarbe(x)}>${sym('dr_'+d.id,'mini')}<b>${x.n}</b><small>+${kurz(d.n)}</small></li>`;}).join('')}</ul></div></div>
 <div class="rrechts"><div class="werte"><span>Luck<b class="c0">×${mal(drWert(g,'luck'))}</b></span><span>Speed<b class="c1">${mal(drSpeed(g))}/s</b></span><span>Bulk<b class="c0">×${mal(drWert(g,'bulk'))}</b></span></div>${rollenBudget(g.gems,P.kosten,drWert(g,'bulk'))}
 <div class="rgitter">${R.map((x,j)=>({x,j})).sort((a,b)=>a.x.x-b.x.x).map(({x,j})=>{const k=g.runen[x.id]||0;return`<button class="rune${k?'':' zu'}" ${drFarbe(x)} data-a="drRune" data-v="${x.id}" aria-pressed="${i===j}">${k?sym('dr_'+x.id,'gem'):sym('frage','gem')}<b>${k?x.n:'???'}</b><small>×${kurz(k)}</small></button>`;}).join('')}</div></div>
 <div class="rdetail${n?'':' zu'}" ${drFarbe(r)}>${n?sym('dr_'+r.id,'gem'):sym('frage','gem')}<h3>${n?r.n:'???'}</h3><dl>${z('Aktuelle Chance','1 / '+mal(1/p[i]))+etaZeilen(eq,e)}</dl>${n?boniListe(drBoni(r,n).map(b=>({...b,t:drText(b.k,b.w)})),n,k=>DRKEY[k]||KEYTXT[k]):'<p class="rboni zu">???</p>'}</div>
 <div class="drroll">${bar('dg:r')}<button class="violett" data-a="dgRoll"${g.gems<P.kosten&&!g.rollt?' disabled':''}>${g.rollt?'Rollen stoppen':'Rollen starten'}</button></div></div>`;}

/* ---- Arena ---- */
function dgArena(){const g=s.dg,a=g.ar,w=a?a.w:dgW(s),i=a?a.i:arenaWahl(g),b=g.arena.best,next=ARENA.lohn.find(l=>l.bei>b),L=g.letzte,M=arenaMax(g);
 const pf=(d,t,l)=>`<button class="klein pf" data-a="dgSchwer" data-v="${i+d}"${a||(d<0?i<=ARENA.schritt:i>=M)?' disabled':''} aria-label="${l}">${t}</button>`;
 return`<div class="dgkampf"><section class="pane"><div class="kopf dgstufe dgschwer">${pf(-50,'«','50 leichter')+pf(-5,'‹','5 leichter')}<h3>Difficulty ${i}</h3>${pf(5,'›','5 schwerer')+pf(50,'»','50 schwerer')}<small>Score ×${kurz(arenaMal(i))}</small></div>
 ${pixelRoom(g,w,i)}
 <div class="dgleben"><div class="gruen">${breit('dg:ap',a?`${kurz(a.hp)} / ${kurz(w.hp)}`:kurz(w.hp))}<small>Du</small></div><div class="gelb">${breit('dg:at',a?komma((ARENA.dauer-a.t).toFixed(1))+' s':ARENA.dauer+' s')}<small>Zeit</small></div></div>
 ${a?`<dl class="fliste dgwerte">${dgZeile('Score',kurz(arenaPunkte(a)))+dgZeile('Total Damage',kurz(a.dmg))+dgZeile('DPS',kurz(a.t?a.dmg/a.t:0))+dgZeile('Schaden je Treffer',kurz(arenaTreffer(a)))}</dl>`
 :`<button class="gross pp" data-a="dgArena">Starten</button>${vAutoArena()}${L?`<dl class="fliste dgwerte">${dgZeile('Letzter Score',kurz(L.p),L.rekord?' <i class="mint">Rekord</i>':'')+dgZeile('Total Damage',kurz(L.dmg))+dgZeile('Überlebt',komma(L.t.toFixed(1))+' s')+dgZeile('Difficulty',L.i)}</dl>`:''}`}</section>
 <section class="pane"><div class="hero">${sym('menu-Achievements')}<span>Highscore<strong>${kurz(b)}</strong></span></div>${next?`${bar('dg:am')}<p class="muted">Nächster Bonus ab ${kurz(next.bei)}</p>`:''}
 ${ARENA.lohn.map(l=>{const hat=b>=l.bei;return`<div class="milestone ${hat?'hit':l===next?'next':''}">${sym(signs[l.key]||l.key)}<span>${hat||l===next?KEYTXT[l.key]:'???'}${hat||l===next?` ×${mal(arenaBonus(Math.max(b,l.bei),l))}`:''}<small>${hat&&!l.fest?`Bei ${kurz(b*10)}: ×${mal(arenaBonus(b*10,l))}`:'Ab '+kurz(l.bei)}</small></span>${sym(hat?'ok':'schloss','mini')}</div>`;}).join('')}</section></div>`;}
function vDungeon(){if(dgSeite==='chests'){dgSeite='gear';gSicht='inv';}if(dgSeite==='ench'&&s.asc<6||dgSeite==='comp'&&!resDa(s))dgSeite='battle';if(bSicht==='rb'&&!rbFrei(s))bSicht='kampf';const P={battle:bSicht==='best'?vBestiary:bSicht==='rb'?vRebirth:dgBattle,ench:vEnchant,gear:dgGear,up:dgUps,runes:dgRunes,arena:dgArena,comp:vComp};
 return`<div class="akarte ascview dg"><div class="asNav dgnav">${DGSEITEN.filter(x=>(x[0]!=='ench'||s.asc>=6)&&(x[0]!=='comp'||resDa(s))).map(([k,n,ic])=>`<button data-a="dgPage" data-v="${k}" aria-pressed="${k===dgSeite}">${sym(ic,'mini')}${n}${k==='gear'&&s.dg.chests.some(x=>x)?' •':''}</button>`).join('')}</div>${dgUnterseiten()}${P[dgSeite]()}</div>`;}
const reiter=(a,l,an)=>`<div class="reiter">${l.map(([v,n])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${an===v}">${n}</button>`).join('')}</div>`;
const dgMobil=matchMedia("(max-width:900px)");
dgMobil.addEventListener("change",()=>{if(tab==="dungeon")render();});
const dgUnterseiten=()=>`${dgSeite==='battle'?reiter('bSicht',[['kampf','Battle'],['best','Bestiary'],...(rbFrei(s)?[['rb','Rebirth']]:[])],bSicht):dgSeite==='ench'?reiter('eSicht',[['ench','Enchant'],['lager','Storage']],eSicht):''}${dgSeite==='gear'?`<div class="reiter">${GSICHT.filter(([v])=>v!=='anc'||ancDa(s.dg)).map(([v,n])=>`<button data-a="gSicht" data-v="${v}" aria-pressed="${gSicht===v}">${n}</button>`).join('')}</div>`:''}${dgSeite==='runes'?`<div class="reiter">${[['samm','Sammlung'],['up','Upgrades']].map(([v,n])=>`<button data-a="drSicht" data-v="${v}" aria-pressed="${drSicht===v}">${n}</button>`).join('')}</div>`:''}`;
const kopfDungeon=()=>`<span class="guthaben">${sym('dcoin')}${kurz(Math.floor(s.dg.coins))}${sym('dgem')}${kurz(Math.floor(s.dg.gems))}${s.asc>=6?sym('dtok')+kurz(s.dg.tok):''}</span>`;

/* ---- Bewegungen: vergleicht nach jedem Rendern die Zähler aus dem Kampf. Abschaltbar, ohne Einfluss auf den Kampf. ---- */
let dgZuletzt={};
function pixelRoom(g,w,duel=-1){
 const arena=duel>=0,k=arena?g.ar:g.kampf,st=g.stufe,b=arena||istBoss(st),z=zone(arena?duel:st),sp=spawnData(g),v=arena?0:sp.v,id=z*6+(b?5:sp.mob),a=arena?!!g.ar:!g.ar&&k&&!k.re;
 const title=arena?'Arena':worlds[z],hp=k&&k.fx||feind(st).hp*(v===4?2:1);
 return `<div class="room env${z}"><small class="area">${title}</small>
 <span class="foeHud rotb"><strong>${rareNames[v]} ${creatures[id]}</strong>${arena?'':breit('dg:e',kurz(Math.max(0,k?k.f:hp))+' / '+kurz(hp))}</span>
 <i class="monster sprite${id} mod${v} ${b?'large':''}"></i>
 <span class="floatNumber" data-pop="hit"></span>
 <small class="tag">${arena?'Duell':b?'BOSS':st===g.max?g.sieg+' / '+siegeSoll(g,st)+' Kills':'Farm'}</small>
 ${!arena&&k?.re>0?'<b class="resp">Respawn · '+kommaZ(k.re)+' s</b>':''}${!arena&&g.skip&&performance.now()-g.skip.z<2500?`<b class="skip" role="status">+${g.skip.n} ${g.skip.n>1?'Stages':'Stage'}</b>`:''}</div>
 <div class="swing">${sym('sw1','mini')} Angriff ${bar('dg:strike')}<b>${kommaZ(w.as)} / s</b></div>`
}
function dgBewegt(){
 const g=s.dg,k=g.ar||g.kampf,el=document.querySelector('.floatNumber');
 if(!k||!el||!!g.ar!==(dgSeite==='arena'))return;
 const prev=dgZuletzt,now=performance.now();
 if(prev.el!==el||prev.ar!==!!g.ar){dgZuletzt={el,ar:!!g.ar,a:k.a,sum:0,time:0};return}
 if(k.a!==prev.a){prev.a=k.a;prev.sum+=k.d||0}
 if(prev.sum&&(!buendeln()||now-prev.time>=650)){
  prev.time=now;el.textContent='−'+kurz(prev.sum);prev.sum=0;
  el.style.color=k.c?'#ffcd54':'#fff4cf';
  el.getAnimations().forEach(x=>x.cancel());
  el.animate([{opacity:1,transform:'translateY(0)'},{opacity:1,offset:.55},{opacity:0,transform:ruhig()?'none':'translateY(-2rem)'}],{duration:620})
 }
}
let farmView=false;
function farmStats(g){
 const f=farmSumme(g),bonus=x=>f.gegner?'+'+prozent(x):'–';
 return'<dl class="fliste dgwerte">'+dgZeile('Messzeit',Math.floor(f.t)+' / 60 s')+dgZeile('Kills / s',kommaZ(f.kills))+dgZeile('Enemy Coins / min',kurz(f.gegner))+dgZeile('Equipment Coins / min',kurz(f.verkauf))+dgZeile('Total Coins / min',kurz(f.gesamt))+dgZeile('Sell Bonus',bonus(f.bonus))
  +dgZeile('Wert aller Funde / min',kurz(f.wert),f.gegner?` <i class="matt">${bonus(f.wertBonus)}</i>`:'')+dgZeile('Equipment / min',kommaZ(f.gear))+dgZeile('Chests / min',kommaZ(f.chests))+dgZeile('Zeit je Gegner',f.kills?kommaZ(1/f.kills)+' s':'–')+'</dl><p class="muted">Letzte 60 Sekunden · Besiegte Gegner ohne virtuelle Kills.</p>'
}
/* Atlas: sieben Seltenheiten und Basisfigur in Zeilen. Spalten 0–8 für Inventar,
   9–10 aufgerichtete Klingen, 11–14 einzeln wechselbare Rüstungsebenen. */
const gearColumn={helm:0,brust:1,hose:2,stiefel:3,sw1:4,sw2:5,schild:6,ring:7,amulett:8};
/* Ancient hat eigene Pixelgrafiken. */
function gearSprite(col,row,style='',cls=''){
 if(row==='a')return ancientSprite(col,style,cls);
 return `<span aria-hidden="true" class="gearPixel ${cls}" style="background-position:${col*100/14}% ${row*100/7}%;${style}"></span>`;
}
const gearRow=it=>it?istAnc(it)?'a':it.r:7; // 7 ist die Basisfigur ohne Item
const gearIcon=it=>gearSprite(gearColumn[it.t],gearRow(it),'','ic');
function pixelHero(eq){
 const rank=k=>gearRow(eq[k]), two=eq.haupt?.t==='sw2', color=rank('brust')==='a'?'#a9793f':['#876042','#656540','#7388a8','#775590','#bc894b','#634052','#cdd6dc','#bc825b'][rank('brust')];
 const part=(j,r,x,y,w,h,ang=0)=>gearSprite(j,r,`left:${x/5}%;top:${y/5}%;width:${w/5}%;height:${h/5}%;transform:rotate(${ang}deg)`);
 const plate=(j,k,...args)=>part(j,rank(k),...(rank(k)==='a'?({
  11:[144,38,212,190],12:[140,169,220,165],13:[120,291,260,137],14:[110,373,280,113]
 })[j]:args));
 const layer=d=>`<svg viewBox="0 0 500 500" aria-hidden="true" fill="${color}" stroke="#100f1b" stroke-width="8" stroke-linejoin="round">${d}</svg>`;
 const arm=d=>`<path d="${d}" stroke-width="54" fill="none"/><path d="${d}" stroke="${color}" stroke-width="39" fill="none"/><path d="${d}" stroke="#10081777" stroke-width="31" fill="none" transform="translate(0 5)"/><path d="${d}" stroke="${color}" stroke-width="20" fill="none" transform="translate(0 -3)"/><path d="${d}" stroke="#ffffff55" stroke-width="6" fill="none" transform="translate(0 -10)"/>`;
 const hand=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-21 -12L-11 -20H13L21 -11V13L12 20H-15L-21 11Z"/><path d="M-17 1H18V13H-14Z" fill="#21183177" stroke="none"/><path d="M-16 -9H11" stroke="#ffffff99" stroke-width="5"/><path d="M-10 0H19M-10 10H19" stroke-width="4"/></g>`;
 const cuff=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-23 -17L-8 -25L23 -21L28 17L-10 23L-24 13Z"/><path d="M-21 -12L-7 -20L20 -17L18 -8L-11 -5Z" fill="#ffffff6b" stroke="none"/><path d="M-20 1L4 6L23 0V15L-9 19L-20 12Z" fill="#140b2288" stroke="none"/><path d="M7 -20V19" stroke-width="5"/></g>`;
 const guards=cuff(153,277,-42)+cuff(346,277,42);
 const legs=plate(14,'stiefel',110,393,280,84)+plate(13,'hose',120,307,260,106);
 const arms=arm('M176 246L154 279L123 283')+arm('M324 246L345 282L378 293');
 const body=plate(12,'brust',140,185,220,140)+plate(11,'helm',144,24,212,190);
 if(two){
  // Oberarme hinter den Schulterplatten, beide Fäuste direkt auf der Griffachse.
  const sleeves=layer('<path d="M167 219L148 272L159 295L188 288L201 233ZM303 230L317 290L345 293L355 273L334 217Z" fill="#453542"/><path d="M155 253L184 264M318 257L345 247" stroke-width="6"/>');
  const vambrace=`<path d="M145 274L154 254L178 259L196 276L229 301L214 332L178 315L151 295Z"/>
   <path d="M149 274L160 284L177 282L196 266L186 287L181 303L215 316V329L178 311L154 294Z" fill="#1e12279c" stroke="none"/>
   <path d="M156 264L174 268L165 273H154ZM195 281L216 299L193 292Z" fill="#fffbd8" stroke="none"/>
   <path d="M175 311L177 291L194 273M204 324L208 304L219 294" fill="none" stroke-width="6"/>`;
  const fist=`<path d="M-23 -7L-14 -18H7L19 -10L21 6L10 18H-11L-22 9Z" stroke-width="6"/>
   <path d="M-19 0L-6 7L16 3L8 15H-10L-19 8Z" fill="#24172b88" stroke="none"/>
   <path d="M-16 -9L-10 -14H6L10 -9L-6 -6Z" fill="#fffbe0" stroke="none"/>
   <path d="M-7 2L-10 14M2 3L0 15M11 1L9 12M-20 1L-14 -5L-6 0L-10 7L-19 8" stroke-width="4" fill="none"/>`;
  const fore=layer('<g transform="translate(-19 0) scale(1.13 1)">'+vambrace+'</g>'+'<g transform="translate(459 19) scale(-.71 .89)">'+vambrace+'</g>');
  const grip=layer(`<g transform="translate(14 6)"><path d="M234 353L279 269" stroke-width="16"/><path d="M234 353L279 269" stroke="#996448" stroke-width="7"/><path d="M221 354L232 343L245 350L242 362L229 365Z" stroke-width="6"/>
   <g transform="translate(269 292) rotate(19)">${fist}</g><g transform="translate(247 328) rotate(21) scale(-1 1)">${fist}</g></g>`);
  return `<div class="paperHero" aria-hidden="true">${legs}${sleeves}${body}${fore}${part(10,rank('haupt'),264,16,138,369,27)}${grip}</div>`;
 }
 const sword=eq.haupt?part(9,rank('haupt'),55,96,98,222,-12):layer('<path d="M120 310L112 230L94 173L106 166L125 229L134 308Z" fill="#985834"/>');
 return `<div class="paperHero" aria-hidden="true">${legs}${layer(arms)}${body}${layer(guards)}${sword}${layer(hand(122,283)+hand(378,293))}${eq.neben?part(6,rank('neben'),305,203,163,167):''}</div>`;
}
/* Was gerade gespielt wird und warum es vom gewählten Ziel abweicht */
function dgZiel(g,oben){const ziel=g.farm?g.ziel||g.stufe:g.max,weg=g.stufe<ziel,n=g.zurueck;
 const t=`${g.farm?'Farm-Ziel':'Ziel'}: Stage ${ziel}`;
 if(oben)return weg?`<p class="dgziel oben">${t}. <b>Gerade Stage ${g.stufe} nach einer Niederlage.</b>${g.farm&&!g.rueck?'':` Zurück nach ${Math.max(1,n)} ${n>1?'Siegen':'Sieg'}`}</p>`:'';
 return`${g.farm&&!weg?`<p class="dgziel">${t}</p>`:''}${g.farm?`<button class="klein" data-a="dgRueck" aria-pressed="${!!g.rueck}">Von selbst zurück: ${g.rueck?'an':'aus'}</button>`:''}`;}
/* Meldungen aus dem Kampf */
let vollZ=-1e9;
function dgEvent(e){if(e.k==='dgItem'){const m=OPT.mItem;if(m==='besser'?e.besser:m!=='aus'&&e.it.r>=+m)toastSammel('item',`${itemName(e.it)} gefunden`,e.it.r+(e.besser?.5:0));}else if(e.k==='dgAnc')toastSammel('anc',`${itemName(e.it)} mit ${e.it.s.length} Slots`,e.it.s.length);else if(e.k==='dgEnchAll')OPT.mEnch&&toast(`Auto Enchant All beendet, ${kurz(e.n)} Rolls`);else if(e.k==='ewAuto');else if(e.k==='condAuto')toastSammel('cond',`Auto Condense +${kurz(e.n)}`,0);else if(e.k==='dgRune'){const r=DRALLE.find(x=>x.id===e.id);if(OPT.mRune==='alle'||OPT.mRune==='selten'&&r.x>=50)toast(`Neue ${DRELIK.includes(r)?'Relic':'Dungeon'} Rune: ${r.n}`);}else if(e.k==='dgSkip');else if(e.k==='dgPerm')OPT.mChest&&toastSammel('perm',`${permName(e.id)} aus ${CHEST[e.i].n}`,e.i);else if(e.k==='dgVoll'){if(performance.now()-vollZ>6e5){vollZ=performance.now();toast('Inventar voll: Es fällt kein Equipment mehr');}}else if(e.k==='dgEnch')OPT.mEnch&&toast(e.it&&(e.it.e||0)>=s.dg.ea.ziel?`${EDR[e.it.e-1].n} ${ENCH[e.it.t].n} nach ${kurz(e.n)} Rolls`:`Auto Enchant beendet, ${kurz(e.n)} Rolls`);else if(e.k==='dgRebirth')toastSammel('autorb',`Auto Rebirth: Dungeon Rebirth ${e.n}`,e.n);else if(resEvent(e));else if(e.k==='arena')toast(`Arena: ${kurz(e.p)}${e.rekord?', neuer Highscore!':''}`);else return false;return true;}

const keinPlatz=()=>{if(!s.dg.ar)toast('Inventar voll: Verkauf erst ein Item');};
/* ---- Klicks ---- */
const DGACT={
 dgStats(d){farmView=d.v==="farm"},dgPage(d){dgSeite=d.v;$('#inhalt').scrollTop=0;},
 dgStufe(d){const g=s.dg;if(g.ar)return;dgStufe(s,+d.v);g.farm=g.stufe<g.max?1:g.farm;},
 dgFarm(d){const g=s.dg;if(g.ar)return;g.farm=d.v?1:0;if(g.farm&&g.ziel>g.stufe&&g.zurueck)return;dgStufe(s,g.farm?g.stufe:g.max);},dgRueck(){s.dg.rueck=s.dg.rueck?0:1;},
 dgItem(d){dgAuswahl=dgAuswahl===+d.v?null:+d.v;if(dgAuswahl&&innerWidth<=900)setTimeout(()=>$('.dgdetail')?.scrollIntoView({block:'nearest'}));},dgAn(d){if(!dgEquip(s,+d.v))keinPlatz();},dgAb(d){if(!dgAb(s,d.v))keinPlatz();},dgItemUp(d){dgUpItem(s,+d.v);},dgLock(d){dgLock(s,+d.v);},
 dgSell(d){const it=dgHat(s,+d.v);if(!it)return;const tat=()=>{const c=dgSell(s,it.id);if(c)toast(`+${kurz(c)} Dungeon Coins`);};
  if(it.r<DCFG.wertvoll)return tat();dialog({titel:'Verkaufen?',ja:'Verkaufen',gefahr:true,text:`<p>${itemName(it)}, Level ${iLevel(it)}, Score ${kurz(iScore(it))}</p><p>+${kurz(iVerkauf(it))} Dungeon Coins</p>`,tat});},
 dgSellAll(){const l=dgFreie(s);if(!l.length)return;const n=DRAR.map((r,i)=>[r.n,l.filter(x=>x.r===i).length]).filter(x=>x[1]),teuer=l.some(x=>x.r>=DCFG.wertvoll);
  dialog({titel:'Alle verkaufen?',ja:'Verkaufen',gefahr:true,text:`<p><b>${sellText(l)}</b></p><p>${n.map(x=>x[1]+' '+x[0]).join(', ')}</p>${teuer?'<p class="fehler">Darunter sind wertvolle Items.</p>':''}<p class="matt">Ausgerüstete, gesperrte und Items in Loadouts bleiben.</p>`,
   tat(){const weg=l.filter(x=>dgSell(s,x.id));toast(weg.length?sellText(weg):'Nichts verkauft');}});},
 dgBest(){toast(dgEquipBest(s)?'Bestes Equipment angelegt':'Du trägst schon das Beste');},dgPrio(d){if(DPRIO[d.v])s.dg.prio=d.v;},dgPlatz(d){s.dg.platz=+d.v;s.dg.voll=0;},
 dgVerk(d){const g=s.dg,i=+d.v;if(g.verk[i]){g.verk[i]=0;return;}if(i<DCFG.wertvoll){g.verk[i]=1;return;}
  dialog({titel:`${DRAR[i].n} von selbst verkaufen?`,ja:'Auto Sell an',gefahr:true,text:'<p>Neue Funde dieser Rarity landen dann nie im Inventar.</p>',tat(){g.verk[i]=1;}});},
 dgUp(d){dgBuy(s,d.v);},auAn(d){s.dg.au.an=d.v?1:0;},auAlle(d){s.dg.au.aus=d.v?{}:Object.fromEntries(DUPS.map(u=>[u.id,1]));},auUp(d){const a=s.dg.au.aus;if(a[d.v])delete a[d.v];else if(DUPI[d.v])a[d.v]=1;},
 alAn(d){s.dg.al.an=d.v?1:0;s.dg.al.topf=0;},alAnt(d){if(DAUTO.ant.includes(+d.v)){s.dg.al.ant=+d.v;s.dg.al.topf=0;}},dgRup(d){dgBuyR(s,d.v);},drSicht(d){drSicht=d.v;$('#inhalt').scrollTop=0;},drRune(d){drWahl=d.v;},drPack(d){const i=+d.v;if(packDa(s.dg,i)&&s.dg.pack!==i){s.dg.pack=i;drWahl=null;}},dgRoll(){s.dg.rollt=s.dg.rollt?0:1;},
 dgOpen(d){const i=+d.k,r=dgOpen(s,i,d.v==='alle'?s.dg.chests[i]:+d.v);if(r)dgLetzteTruhe={...r,neu:r.neu.map(id=>[id,i]),arten:CHEST.map((_,j)=>j===i?r.n:0)};},
 dgOpenAlle(){const r=dgOpenAlle(s);if(r)dgLetzteTruhe=r;},dgAuf(d){const a=s.dg.auf;if(d.v===''||d.v==='alle')a.fill(d.v?1:0);else a[+d.v]=a[+d.v]?0:1;},
 dgSchwer(d){if(!s.dg.ar)s.dg.arena.wahl=arenaPass(s.dg,+d.v);},dgArena(){arenaStart(s,arenaWahl(s.dg));}
};
document.addEventListener('change',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c==='dgSort')dgSort=e.target.value;else if(c==='dgFilter')dgFilter=e.target.value;else return;render();});

function logKampf(){const g=s.dg,w=dgW(s),f=feind(g.stufe),red=schutz(w.def,f.kraft),q=yieldsFor(s,g.stufe);return `<section class="pane"><h3>Stage ${g.stufe}</h3><dl class="fliste dgwerte">${dgZeile('DPS',kurz(w.dps))+dgZeile('Damage',kurz(w.dmg))+dgZeile('Attack Speed',kommaZ(w.as)+'/s')+dgZeile('Crit Chance',prozent(w.cc))+dgZeile('Crit Damage','×'+kommaZ(w.cd))+(w.limit>1?dgZeile('Attack Speed ohne Limit',kommaZ(w.asRoh)+'/s')+dgZeile('Crit Chance ohne Limit',prozent(w.ccRoh))+dgZeile('Damage durch Überschuss','×'+kommaZ(w.limit)):'')+dgZeile('Health',kurz(w.hp))+dgZeile('Defense',kurz(w.def))+dgZeile('Weniger Schaden',prozent(red))+dgZeile('Gegner greift an mit',kurz(f.sd*(1-red)))+dgZeile('Enemy Respawn',kommaZ(w.respawn)+' s')+dgZeile('Dungeon Coins','×'+kommaZ(w.coin))+dgZeile('Gear Drop Rate','×'+kommaZ(w.gear))+dgZeile('Chest Drop Rate','×'+kommaZ(w.chest))+dgZeile('Treffer je Angriff',w.hits)+dgZeile('Loot-Rolls je Sieg',kommaZ(q.n))+dgZeile('Multi-Stage','+'+w.skip)+dgZeile('Gear Score',kurz(gearScore(s)))}</dl></section>`;}

// Werte bleiben sichtbar. Die Spanne erscheint nur beim Halten.
{
 let timer,shift=false,touch=false;
 const update=()=>document.body.classList.toggle('showRanges',shift||touch);
 const end=()=>{clearTimeout(timer);touch=false;update();};
 window.addEventListener('keydown',e=>{if(e.key==='Shift'){shift=true;update();}});
 window.addEventListener('keyup',e=>{if(e.key==='Shift'){shift=false;update();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){shift=false;end();}});
 window.addEventListener('blur',()=>{shift=false;end();});
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||e.target.closest('button')||!e.target.closest('.dgdetail,.ancient .anct'))return;
  end();timer=setTimeout(()=>{touch=true;update();},380);
 },true);
 for(const name of ['pointerup','pointercancel'])document.addEventListener(name,end,true);
}
// Eigene Ancient-Silhouetten auf einem Pixelraster. Die offene Visierform
// wird nur am Charakter mit einem Gesicht hinterlegt.
const ancientArt=new Map();
function ancientSprite(col,style,cls){
 if(!ancientArt.has(col)){
 const palette=['#151323','#423149','#89503c','#cb7844','#f8c677','#fff1bb','#13454f','#209b96','#70f3cc','#e2fff0','#f4ac78'];
 const k=col>=11?[0,1,2,3][col-11]:col===9?4:col===10?5:col;
 let w=32,h=32,out='';
 function box(x,y,a,b,c){out+='<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" fill="'+palette[c]+'"/>';}
 function pair(x,y,a,b,c){box(x,y,a,b,c);box(w-x-a,y,a,b,c);}
 function strip(y,a,b,c){box((w-a)/2,y,a,b,c);}
 function jewel(y){for(let i=-4;i<=4;i++){let d=5-Math.abs(i);strip(y+i,2*d,1,0);if(d>1)strip(y+i,2*d-2,1,4);if(d>2)strip(y+i,2*d-4,1,i<0?8:7);}strip(y-1,2,2,9);}
 if(k===0){
  strip(6,14,22,0);strip(9,22,16,0);strip(12,26,8,1);strip(7,12,8,3);strip(10,20,7,2);
  pair(1,3,3,10,0);pair(2,7,5,10,0);pair(2,5,1,7,5);pair(3,10,3,4,4);
  pair(5,15,5,12,0);pair(6,16,3,9,3);pair(6,16,1,7,5);pair(8,24,3,5,0);
  strip(13,20,3,4);strip(13,18,1,5);strip(16,14,3,6);
  if(col===11){strip(18,12,7,10);strip(24,8,3,10);pair(11,19,3,4,0);pair(12,19,1,2,8);strip(24,4,1,2);}
  else{pair(10,18,4,2,8);strip(21,8,5,2);pair(13,22,1,4,0);}
  strip(1,4,9,0);strip(2,2,8,4);jewel(11);
 }else if(k===1){
  for(let i=0;i<22;i++){let a=22-2*Math.floor(i/6);strip(6+i,a,1,0);strip(6+i,a-4,1,i<6?2:i<15?6:1);}
  for(let i=0;i<5;i++){pair(4+i*2,8+i,3,4,4);pair(4+i*2,8+i,3,1,5);pair(6+i*2,16+i,3,2,3);}
  pair(1,6,9,10,0);pair(2,5,6,8,3);pair(2,5,6,2,5);pair(2,9,5,2,4);pair(3,12,4,2,7);
  strip(24,16,3,3);strip(24,16,1,5);strip(24,6,4,0);strip(25,4,2,8);jewel(15);
 }else if(k===2||k===3){
  if(k===2){strip(4,22,10,0);strip(5,20,3,3);strip(5,18,1,5);jewel(9);}
  for(let i=0;i<17;i++){let x=k===2?6-Math.floor(i/6):4;pair(x,10+i,10,1,0);pair(x+1,10+i,8,1,i<5?2:i<10?6:1);pair(x+1,10+i,2,1,3);}
  pair(5,15,7,5,3);pair(5,15,7,1,5);pair(7,16,3,3,8);
  if(k===3){pair(1,22,13,7,0);pair(2,23,11,4,3);pair(3,23,8,1,5);pair(2,26,11,1,7);}
  else pair(5,23,7,2,4);
 }else if(k===4||k===5){
  w=16;h=40;const heavy=k===5;
  strip(25,4,15,0);strip(26,2,13,3);strip(36,6,3,0);strip(36,4,2,8);
  for(let i=0;i<25;i++){let a=Math.min(heavy?6:4,1+Math.floor(i/2));strip(i,a*2,1,0);if(a>1)strip(i,a*2-2,1,4);if(a>2)strip(i,a*2-4,1,6);if(a>3)strip(i,2,1,i%6===0?9:8);if(a>2)box(9-a,i,1,1,5);}
  strip(24,16,4,0);strip(25,14,2,4);pair(0,21,3,5,3);jewel(26);
 }else if(k===6){
  for(let i=0;i<28;i++){let a=14-Math.max(0,5-i,Math.floor((i-14)*.9));strip(i+2,2*a,1,0);strip(i+2,2*a-2,1,3);strip(i+2,2*a-4,1,i<8?5:4);if(a>4)strip(i+2,2*a-8,1,6);}
  strip(5,2,21,4);strip(13,24,2,4);jewel(14);
 }else{
  for(let y=2;y<30;y++)for(let x=2;x<30;x++){let d=Math.hypot(x-15.5,y-15.5);if(d<13&&d>(k===7?7:10))box(x,y,1,1,d>12?0:y<15?5:3);}
  jewel(k===7?6:24);
 }
 ancientArt.set(col,`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="${col>=9?'none':'xMidYMid meet'}" shape-rendering="crispEdges">${out}</svg>`);
 }
 return `<span aria-hidden="true" class="gearPixel forged ${cls}" style="${style}">${ancientArt.get(col)}</span>`;
}
