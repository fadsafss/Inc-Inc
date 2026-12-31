/* Übersichten: alle Automationen, Spielzeiten und der Bericht nach einer Abwesenheit. Nur Anzeige, gerechnet wird in den Spieldateien. */

/* ---- Automation: ein Schalter je freigeschalteter Automatik ----
   da: freigeschaltet, an: läuft, a und v: dieselbe Aktion wie im jeweiligen Menü, damit alle Abfragen dort weiter gelten. z: Zusatz statt An */
let verkMerk=null,fautoMerk=.25; // zuletzt benutzte Auswahl, damit Aus und wieder An nichts vergisst
const AUTOLISTE=()=>{const g=s.dg,y=s.yy,dg=U.dungeon(s),yy=s.asc>=YIN.ab,k=s.komfort;return[
 {gr:ETERNITY.n,n:'Auto Fill',b:'balken',da:ewM(s,'fill'),an:k.fill,a:'ko',v:'fill'},
 {gr:ETERNITY.n,n:'Auto Eternity',b:'ewig',da:ewM(s,'auto'),an:k.ewig,a:'ko',v:'ewig',z:'Ab +'+k.min},
 {gr:ETERNITY.n,n:'Auto Fuse All',b:'fuse',da:ewM(s,'fuse'),an:k.fuse,a:'ko',v:'fuse'},
 {gr:ETERNITY.n,n:'Auto Condense',b:'dust',da:ewM(s,'cond'),an:k.cond,a:'ko',v:'cond',z:`Ab +${k.cmin} %`},
 {gr:'Mine',n:'Auto Reforge',b:'reforge',da:ewM(s,'aref'),an:k.ref,a:'ko',v:'ref'},
 {gr:'Dungeon',n:'Auto Ancient Level',b:'brust_2',da:ewM(s,'aanc'),an:k.anc,a:'ko',v:'anc'},
 {gr:'Dungeon',n:'Auto Reinforcement',b:'ench',da:ewM(s,'arf'),an:k.rf,a:'ko',v:'rf'},
 {gr:'Mine',n:'Auto Drill',b:'bohrer',da:s.mine.up.drill>0,an:!s.autoAus.drill,a:'autoD'},
 {gr:'Mine',n:'Ore-Index-Ziele',b:'index',da:mi(s,'midx'),an:s.mineAuto.idx,a:'mIdx'},
 {gr:'Mine',n:'Erz farmen',b:'orex',da:mi(s,'mfarm')&&!!s.mineAuto.ziel,an:1,a:'mFarm',v:s.mineAuto.ziel,z:s.mineAuto.ziel&&indexName(s.mineAuto.ziel)},
 {gr:'Dungeon',n:'Auto Equip',b:'brust_2',da:dg&&mi(s,'ae'),an:g.ae.an,a:'aeAn',v:g.ae.an?'':'1'},
 {gr:'Dungeon',n:'Auto Sell: Filter',b:'cash',da:dg&&mi(s,'verk'),an:g.verk.some(x=>x),a:'autoV',z:g.farmSell?'Pausiert':''},
 {gr:'Dungeon',n:'Auto Sell: Farm-Modus',b:'cash',da:dg&&mi(s,'verk'),an:g.farmSell,a:'farmSell',v:g.farmSell?'':'1'},
 {gr:'Dungeon',n:'Auto Open',b:'chest2',da:dg&&mi(s,'auf'),an:g.auf.some(x=>x),a:'dgAuf',v:g.auf.some(x=>x)?'':'alle'},
 {gr:'Dungeon',n:'Loadout-Wechsel für die Arena',b:'krone',da:dg&&mi(s,'loar'),an:g.loAr,a:'loAr',v:g.loAr?'':'1'},
 {gr:'Dungeon',n:'Auto Upgrade',b:'power',da:dg&&s.asc>=DAUTO.ab,an:g.au.an,a:'auAn',v:g.au.an?'':'1'},
 {gr:'Dungeon',n:'Auto Level',b:'evo',da:dg&&s.asc>=DAUTO.ab,an:g.al.an,a:'alAn',v:g.al.an?'':'1'},
 {gr:'Dungeon',n:'Auto Enchant',b:'fuse',da:s.asc>=6&&g.ea.an,an:1,a:'eAuto'},
 {gr:'Dungeon',n:'Auto Enchant All',b:'ench',da:eaaDa(s),an:g.eaa.an,a:'eaaAn',v:g.eaa.an?'':'1'},
 {gr:'Dungeon',n:'Auto Arena',b:'menu-Achievements',da:aaDa(s),an:g.aa.an,a:'aaAn',v:g.aa.an?'':'1',z:g.aa.takt+' min'},
 {gr:'Dungeon',n:'Auto Hatch',b:'egg2',da:resDa(s)&&mi(s,'chA'),an:g.comp.auto,a:'chAuto',v:g.comp.auto?'':'1'},
 {gr:'Dungeon',n:'Auto Dungeon Rebirth',b:'rebirth',da:dg&&autoRbFrei(g),an:g.autoRb,a:'dgAutoRb',v:g.autoRb?'':'1'},
 ...['Produktion','Empowerment','Runen-Upgrades'].map((n,i)=>({gr:'Yin & Yang',n,b:['balken','power','blitz'][i],da:yy&&y.rang>=YIN.voll,an:yy&&y.auto[i],a:'yy',v:'auto:'+i})),
 {gr:'Yin & Yang',n:'Pack wechseln',b:'wind',da:yy&&!!dtBoni(y).auto.pack,an:yy&&y.wechsel,a:'yy',v:'wechsel'},
 {gr:'Yin & Yang',n:'Auto Fill',b:'fluss',da:yy&&y.rang>=HARMONY.ab,an:yy&&y.fluss.auto,a:'yy',v:'fauto:'+(yy&&y.fluss.auto?0:fautoMerk),z:yy&&y.fluss.auto?prozent(y.fluss.auto):''}
].filter(x=>x.da);};
const autoKachel=x=>`<button class="pane autoTile" data-a="${x.a}" data-v="${x.v??''}" aria-pressed="${!!x.an}">${sym(x.b)}<span>${x.n}</span><small>${x.an?x.z||'An':'Aus'}</small><i></i></button>`;
function vAutos(){
 const ids=AUTOS.filter(id=>s.tree[id]),l=AUTOLISTE(),alle=[...ids.map(id=>autoAn(s,id)),...l.map(x=>!!x.an)];if(s.asc>=YIN.ab&&s.yy.fluss.auto)fautoMerk=s.yy.fluss.auto;
 return `<section class="autos"><div class="fuseTitle"><h3>${sym('automation','mini')}Automation</h3><span>${alle.filter(x=>x).length} / ${alle.length} an</span>${ids.length?'<button class="klein" data-a="autoAlle" data-v="1">Alle an</button><button class="klein" data-a="autoAlle" data-v="">Alle aus</button>':''}</div>
 ${regel(s).autos&&alle.length?'<p class="muted">Während der Challenge pausiert</p>':''}
 <div class="autoList">${ids.map(id=>autoKachel({a:'autoU',v:id,an:autoAn(s,id),b:BAUMBILD[id],n:TREE.find(n=>n.id===id).n})).join('')}</div>${alle.length?'':'<p class="muted">Noch keine Automation gekauft.</p>'}
 ${[...new Set(l.map(x=>x.gr))].map(gr=>`<h3>${gr}</h3><div class="autoList">${l.filter(x=>x.gr===gr).map(autoKachel).join('')}</div>${gr===ETERNITY.n?`${ewM(s,'auto')?koWahl('Auto Eternity mindestens','min',EWMIN,x=>'+'+x):''}`:''}`).join('')}${vReserven()}</section>`;
}
const UEBERACT={
 autoD(){if(s.autoAus.drill)delete s.autoAus.drill;else s.autoAus.drill=1;E=compute(s);},
 // Filter merken und leeren, beim Einschalten dieselben zurückholen. Ohne gemerkte Filter geht es zur Auswahl, dort fragt das Spiel bei wertvollen Rarities nach.
 autoV(){const g=s.dg;if(g.verk.some(x=>x)){verkMerk={g,v:[...g.verk]};g.verk.fill(0);}else if(verkMerk&&verkMerk.g===g)g.verk=[...verkMerk.v];else{gSicht='auto';dgSeite='gear';if(tab!=='dungeon')ACT.tab({v:'dungeon'});}}
};

/* ---- Spielzeiten ---- */
const zUnb='<i class="muted">nicht erfasst</i>';
function vZeiten(seite="zeit"){const z=s.zeit,alt=z.ab>0,akt=Math.max(0,s.t-z.ab-z.off),g=s.dg,li=a=>`<dl class="fliste zeiten">${a.map(([n,v])=>`<div><dt>${n}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
 if(seite==="rolls")return vRolls(li);
 if(seite==="anc")return vAncZahlen(li)+`<section class="pane"><dl class="fliste">${dgZeile('Chance je Loot-Roll','1 / '+kurz(1/ANC.chance))}${dgZeile('Loot-Rolls je Sieg',kommaZ(ancVersuche(s)))}${dgZeile('Slots',ANC.slots.map(([n,p])=>`${n}: ${prozent(p)}`).join(' · '))}</dl></section>`;
 const asc=[];for(let i=1;i<=s.asc;i++)asc.push([`Ascension ${i}`,z.asc[i]?dur(z.asc[i]):zUnb]);
 return`<div class="lateCols"><section class="pane"><h3>${sym('uhr','mini')}Spielzeit</h3>${li([['Gesamt',dur(s.t)],['Aktiv',dur(akt)],['Offline',dur(z.off)],...alt?[['Davor, ohne Aufteilung',dur(z.ab)]]:[]])}</section>
 ${U.asc(s)?`<section class="pane"><h3>${sym('krone','mini')}Ascension</h3>${li([['Aktuell',dur(s.ascT)],...asc])}</section>`:''}
 ${g.rb||z.rbN?`<section class="pane"><h3>${sym('rebirth','mini')}Dungeon Rebirth</h3>${li([['Aktuell',z.rbAb===null?zUnb:dur(s.t-z.rbAb)],['Letzter',z.rbN?dur(z.rbLetzt):zUnb],['Schnellster',z.rbN?dur(z.rbMin):zUnb],['Durchschnitt',z.rbN?dur(z.rbSum/z.rbN):zUnb],['Erfasst',`${z.rbN} von ${Math.max(g.rb,z.rbN)}`]])}</section>`:''}</div>`;}
const vAncZahlen=li=>{const a=s.dg.ancS;return`<section class="pane"><h3>${sym('brust_2','mini')}Ancient Equipment</h3>${li([['Ancient Drops',kurz(a.n)],...Object.keys(DTYP).filter(t=>a.je[t]).map(t=>[DTYP[t].n,kurz(a.je[t])]),['Meiste Slots',a.slot||'–'],['Höchstes Level',a.lv||'–'],['Rerolls',kurz(a.re)],['Scrap erhalten',kurz(Math.floor(a.scrap))],['Scrap ausgegeben',kurz(a.aus)],['Verschrottete Items',kurz(a.weg)]])}</section>`;};

/* ---- Bericht nach einer Abwesenheit ----
   ABW: [Name, sichtbar, Bestand, insgesamt verdient]. Verdient zählt das Spiel selbst mit, ausgegeben ist die Differenz zum Bestand.
   Ohne Lebenszeit-Zähler (Cash, Yin, Yang) zeigt der Bericht nur vorher und nachher. */
const ABW=[
 ['Cash',()=>true,s=>s.st[0]],['Prestige Points',s=>U.winter(s),s=>s.frost,s=>s.frostTot],['Rune Dust',s=>s.life.dust>0,s=>s.dust,s=>s.life.dust],
 ['Mining Credits',s=>U.mine(s),s=>s.credits,s=>s.life.credits],['Dungeon Coins',s=>U.dungeon(s),s=>s.dg.coins,s=>s.dg.life.coins],['Gems',s=>U.dungeon(s),s=>s.dg.gems,s=>s.dg.life.gems],['Scrap',s=>ancDa(s.dg),s=>s.dg.scrap,s=>s.dg.ancS.scrap],
 ['Enchant Stones',s=>s.asc>=6,s=>s.dg.tok,s=>s.dg.tokG],['Yin',s=>s.asc>=YIN.ab,s=>s.yy.geld[0]],['Yang',s=>s.asc>=YIN.ab,s=>s.yy.geld[1]]];
/* Fortschritt: [Name, Wert, Art] mit Art 'zu' = vorher → nachher, 'plus' = Zuwachs */
const ABWF=[
 ['Runen gerollt',s=>s.rolls,'plus'],['Tiefe der Mine',s=>s.life.depth,'zu'],['Dungeon-Siege',s=>s.dg.life.kills,'plus'],['Höchste Stage',s=>dgRek(s.dg),'zu'],['Dungeon Rebirth',s=>s.dg.rb,'zu'],['Ancient Drops',s=>s.dg.ancS.n,'plus'],[ETERNITY.n,s=>s.ewig,'zu'],
 ['Chests gefunden',s=>s.dg.life.chests,'plus'],['Permanente Chest-Funde',s=>PERM.reduce((a,p)=>a+permZahl(s.dg,p.id),0),'plus'],['Dao',s=>s.asc>=YIN.ab?s.yy.rang:0,'zu'],['Volle '+HARMONY.name+'s',s=>s.asc>=YIN.ab&&s.yy.rang>=HARMONY.ab?flussBoni(s.yy).n+flussBoni(s.yy).nt:0,'plus'],['Zenith Seals',s=>siegelZahl(s),'zu'],
 ['Erzvarianten',s=>variSumme(s),'plus'],['Besondere Geoden',s=>s.res.geo.reduce((a,b)=>a+b,0),'plus'],['Eggs',s=>s.dg.comp.eN.reduce((a,b)=>a+b,0),'plus'],['Geschlüpft',s=>s.dg.comp.hN.reduce((a,b)=>a+b,0),'plus'],['Neue Companions',s=>compZahl(s.dg),'plus'],['Unique Runes',s=>uniZahl(s),'plus']];
const abwStand=()=>({w:ABW.map(x=>[x[2](s),x[3]?x[3](s):0]),f:ABWF.map(x=>x[1](s)),disc:{...s.disc},runes:{...s.runes}});
const ganz=x=>x<1e6?x.toLocaleString('de-DE'):kurz(x);
function abwBericht(b){const L=[],z=(n,t)=>L.push(`<div><dt>${n}</dt><dd>${t}</dd></div>`);
 ABW.forEach(([n,da,geld,tot],i)=>{if(!da(s))return;const jetzt=geld(s),[vor,totVor]=b.w[i];
  if(!tot){if(jetzt!==vor)z(n,`${kurz(vor)} → ${kurz(jetzt)}`);return;}
  const plus=tot(s)-totVor,aus=Math.max(0,plus-(jetzt-vor));if(plus<=0&&aus<=0)return;z(n,`<b class="mint">+${kurz(plus)}</b>${aus>plus*1e-6?`<small>${kurz(aus)} ausgegeben</small>`:''}`);});
 ABWF.forEach(([n,w,art],i)=>{const a=b.f[i],x=w(s);if(x>a)z(n,art==='zu'?`${ganz(a)} → ${ganz(x)}`:`+${kurz(x-a)}`);});
 const neu=Object.keys(s.disc).filter(id=>s.disc[id]&&!b.disc[id]);
 // Seltene Funde: bis zu sechs der seltensten Runen, von denen Kopien dazukamen
 const mehr=Object.keys(s.runes).filter(id=>runeDef(id)&&s.runes[id]>(b.runes[id]||0)&&runeSelten(id)).sort((a,b)=>runeDef(b).x-runeDef(a).x).slice(0,6);
 const zeig=[...new Set([...neu,...mehr])].slice(0,12);
 return`<dl class="fliste abwL">${L.join('')||'<div><dt>Nichts Neues</dt><dd></dd></div>'}</dl>${zeig.length?`<h3>Runen</h3><p class="abwR">${zeig.map(id=>`<span class="r${rar(id)}">${gem(id)}${runeDef(id).n}${neu.includes(id)?' <small>neu</small>':''}</span>`).join('')}</p>`:''}`;}
