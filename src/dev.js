
/* ==========================================================================
   TESTMODUS (F8). Abschalten: DEV_CFG.aktiv=false in logic.js.
   Spielt auf einem eigenen Speicherschlüssel (DEV_CFG.key). Beim Start wird der echte Stand
   gespeichert und beiseitegelegt, beim Verlassen genau so zurückgeholt. Ein Neuladen der Seite
   landet immer im echten Spiel.
   Neue Kategorie: Eintrag in KAT (Name, Ansicht), Knöpfe über knopf('aktion',wert) und D.aktion.
   ========================================================================== */
/* Echte Zwischenstände aus einem Bot-Lauf, erzeugt mit test/profile.mjs */
const PROFILE={
 'Early Game':{t:1150,st:[1000000,1650,44.9,0],max:[1000000,1650,44.9,0],presses:39,winters:0,fastWinter:1000000000,frost:0,frostTot:0,tree:{},runes:{'0_0':158,'0_1':53,'0_3':1,'0_2':7},pools:[0],rolls:486,mine:{d:1,at:1,ores:[0,0,0,0,0,0],up:{},geo:0,broken:0},wcaught:2,funde:{0:1}},
 'Mid Game':{t:4400,st:[0,0,0,0],max:[5760000000,34800000,7470,11.6],presses:2690,winters:47,fastWinter:20.4,frost:5,frostTot:145,tree:{f1:1,f2:1,f3:1,f4:1,f5:1,f6:1,f7:1},runes:{'0_0':200,'0_1':200,'0_3':49,'0_2':80,'0_4':4},pools:[0],rolls:3840,mine:{d:14,at:14,ores:[39.84,56.14,71.43,34.74,0,0],up:{pick:4,drill:3,wire:3,can:5,thread:5,clock:5},geo:2,broken:215},wcaught:7,funde:{0:1,1:1,2:1,3:1,6:1,7:1,8:1,9:1,10:1}},
 'Late Game':{t:6870,st:[0,0,0,0],max:[136000000000000000,897000000000,20300000,4220],presses:6350,winters:95,fastWinter:16.4,frost:1050,frostTot:93900,tree:{f1:1,f2:1,f3:1,f4:1,f5:1,f6:1,f7:1,f8:1,f16:2,f10:1,f9:1,f13:1,f11:1,f12:1},runes:{'0_0':200,'0_1':200,'0_3':80,'0_2':80,'0_4':10,'1_0':450,'1_1':200,'1_2':90,'1_3':7,'1_4':1,'0_5':1},pools:[0],rolls:9600,mine:{d:22,at:22,ores:[27.38,7.51,34.15,116,820,166],up:{pick:9,drill:4,wire:3,can:5,thread:7,clock:7,lens:8,anvil:6},geo:5,broken:338},wcaught:10,funde:{0:1,1:1,2:1,3:1,6:1,7:1,8:1,9:1,10:1,12:1,15:1}},
 'Endgame':{t:8870,st:[0,0,0,0],max:[4.17e+24,58700000000000000,242000000000,6110000],presses:6470,winters:101,fastWinter:16.4,frost:27300000,frostTot:104000000,tree:{f1:1,f2:1,f3:1,f4:1,f5:1,f6:1,f7:1,f8:1,f16:5,f10:1,f9:1,f13:5,f11:4,f12:1,f14:1,f15:1},runes:{'0_0':200,'0_1':200,'0_3':80,'0_2':80,'0_4':40,'1_0':450,'1_1':200,'1_2':90,'1_3':40,'1_4':19,'0_5':3},pools:[1],rolls:22700,mine:{d:25,at:25,ores:[5.8,7.51,678,590,128,1250],up:{pick:9,drill:5,wire:4,can:5,thread:7,clock:7,lens:9,anvil:8},geo:9,broken:382},wcaught:13,funde:{0:1,1:1,2:1,3:1,6:1,7:1,8:1,9:1,10:1,11:1,12:1,13:1,15:1}},
};
/* Liest 1500, 1,5e6, 1.5M, 2K. Wirft bei allem anderen. */
function leseZahl(text){
 const m=/^(\d*[.,]?\d+|\d+[.,])(e[+-]?\d+)?([a-z]*)$/i.exec(text.trim().replace(/\s+/g,'')),e=m&&SUF.findIndex(x=>x.toLowerCase()===m[3].toLowerCase());
 if(!m||e<0)throw Error(`„${text}“ ist keine Zahl. Möglich sind 1500, 1,5e6 oder 2M.`);
 return Math.min(ZMAX,parseFloat(m[1].replace(',','.')+(m[2]||''))*Math.pow(1000,e));
}
if(DEV_CFG.aktiv)DEV=(()=>{
 const TEMPI=[1,2,5,10,50,100],ZEITEN=[[60,'1 min'],[600,'10 min'],[3600,'1 h'],[43200,'12 h']],SCHNELL=[100,1e3,1e6,1e9,1e12];
 const ME={an:false,offen:false,render,bild,zu(){ME.offen=false;render();},auf(){ME.offen=true;render();}};
 let kat='werte',stat='0',echt=null,echtObj=null,echtTab=null;
 const alleRunen=()=>[...POOLS.flatMap((p,i)=>p.runes.map((_,j)=>rid(i,j))),'secret'];
 const panel=document.createElement('aside'),marke=document.createElement('button');
 panel.id='dev';panel.hidden=true;panel.setAttribute('aria-label','Testmodus');marke.id='devmarke';marke.hidden=true;marke.dataset.d='panel';
 document.body.append(panel,marke);

 /* ---- Bausteine ---- */
 const knopf=(name,akt,v='',an)=>`<button data-d="${akt}" data-v="${v}"${an===undefined?'':` aria-pressed="${!!an}"`}>${name}</button>`;
 const reihe=(...k)=>`<div class="dr">${k.join('')}</div>`;
 const feld=(id,name,wert)=>`<label>${name}<input id="dv-${id}" value="${wert}" autocomplete="off" spellcheck="false"></label>`;
 const teil=(name,...k)=>`<h4>${name}</h4>${k.join('')}`;
 const zeile=(name,wert,...k)=>`<div class="dz"><span>${name}</span><i>${wert}</i>${k.join('')}</div>`;
 const wert=id=>leseZahl($('#dv-'+id).value);

 /* ---- Eingriffe in den Teststand ---- */
 /* Werte außerhalb von STATS: [Schlüssel, Name] */
 const EXTRA=[['f','Prestige Points'],['ascPP','PP in dieser Ascension'],['dust','Rune Dust'],['credits','Mining Credits'],['trans','Transcendence'],['sing','Singularity'],['cond','Condensed Dust'],['ewig',ETERNITY.n]];
 const lies=k=>k==='f'?s.frost:k in s.st?s.st[k]:s[k];
 function setze(k,v){v=Math.min(ZMAX,Math.max(0,v));if(k==='ewig')v=Math.min(ewGrenze(),Math.floor(v));if(k==='f'){s.frost=v;s.frostTot=Math.max(s.frostTot,v);}
  else if(!(k in s.st)){if(v>s[k]&&k in s.life)s.life[k]=plus(s.life[k],v-s[k]);s[k]=v;}else{s.st[k]=v;s.max[k]=Math.max(s.max[k],v);}}
 const knoten=id=>TREE.find(n=>n.id===id);
 function gibTree(id,l=1){const n=knoten(id);if(n.r&&!s.tree[n.r])gibTree(n.r);s.tree[id]=Math.max(1,Math.min(n.max||1,l));}
 function nimmTree(id){delete s.tree[id];for(const n of TREE)if(n.r===id&&s.tree[n.id])nimmTree(n.id);s.pools=s.pools.filter(p=>U.pool(s,p)).slice(0,U.hands(s));if(!s.pools.length)s.pools=[0];}
 function setzeFaktor(k,v){const m={...TEST.mul};if(v===1)delete m[k];else m[k]=v;TEST.mul=Object.keys(m).length?m:null;}
 const frei=u=>(u.asc||0)<=s.asc; // Einträge späterer Ascensions auslassen
 const baumMax=()=>{for(const n of TREE)if(frei(n))s.tree[n.id]=n.max||1;};
 const runeVoll=id=>{s.runes[id]=Math.max(s.runes[id]||0,runeCap(s,id));s.disc[id]=1;neuFund(s,id);s.life.maxed=Math.max(s.life.maxed,cappedCount(s));};
 const runenMax=()=>{for(const id of alleRunen())runeVoll(id);};
 const mineMax=()=>{for(const u of FORGE)if(frei(u))s.mine.up[u.id]=u.max;};
 const dustMax=()=>{for(const u of DUSTUP)if(frei(u))s.dustUp[u.id]=u.max;};
 /* Yin & Yang samt Dao Tree und Harmony River. an=false leert wieder */
 const neuAlle=an=>{s.neu={};if(an)for(const r of NEUE)neuFund(s,r.id);};
 function setzeDao(v){const y=s.yy;y.rang=Math.max(0,Math.min(YIN.ziel.length,Math.floor(v)));if(s.asc<YIN.ab)setzeAsc(YIN.ab);}
 function daoBaum(an){s.yy.tree=an?Object.fromEntries(DAO_TREE.map(n=>[n.id,1])):{};if(an)setzeDao(Math.max(s.yy.rang,20));}
 function fluss(an){const f=s.yy.fluss;f.b=HARMONY.becken.map(b=>an?[...b.k]:[0,0]);s.yy.fluss={...f};if(an)setzeDao(Math.max(s.yy.rang,HARMONY.ab));}
 const yyRunen=an=>{s.yy.kopien=[0,1].map(j=>an?YIN.cap.map((c,i)=>Math.max(c,s.yy.kopien[j][i]||0)):[]);if(an)for(const r of NEUE)if(/^y\d/.test(r.id))neuFund(s,r.id);};
 function yyVoll(){setzeDao(20);daoBaum(1);fluss(1);yyRunen(1);s.yy.geld=[1e40,1e40];}
 /* Dungeon: hohe Stufe, volle Ausrüstung, alle Upgrades und Funde */
 function dgVoll(){const g=s.dg;g.max=g.stufe=250;g.kampf=null;g.coins=1e15;g.gems=1e7;for(const u of DUPS)g.up[u.id]=Math.min(u.max,150);for(const u of DRUP)g.rup[u.id]=u.max;for(const x of DRUNE)g.runen[x.id]=x.cap*3;for(const p of PERM)g.perm[p.id]=CHEST.map(()=>1);g.chests=CHEST.map(()=>25);
  for(const t in DTYP)for(let i=0;i<3;i++)gibItem(s,dgItem(s,250,t,4+i));dgNeu();dgEquipBest(s);}
 const achAlle=()=>ACH.forEach(a=>{s.ach[a.id]=a.ziele.length;});
 /* Setzt den Wert hinter einer Reihe auf ihren nächsten Meilenstein. Nur Reihen mit feld, die anderen folgen aus dem Spielstand. */
 function achErfuellen(a){const z=achZiel(s,a);if(!a.feld||z===undefined)return;const p=a.feld.split('.'),k=p.pop(),o=p.reduce((o,k)=>o[k],s);o[k]=Math.max(o[k],z);}
 /* Einzelne Systeme zurücksetzen: [Name, Felder aus newState()] */
 const SYSTEME={baum:['Prestige Tree',['tree','frost','pools']],runen:['Runen',['runes','fusion']],disc:['Runen-Index',['disc']],dust:['Rune Dust',['dust','dustUp']],mine:['Mine',['mine','credits']],
  trans:['Transcendence',['trans','transAn']],sing:['Singularity und Fusion',['sing','fusion']],chal:['Challenges',['chal','chalDone']],ach:['Achievements',['ach']],index:['Ore Index',['index']],dungeon:['Dungeon',['dg']],yin:['Yin & Yang',['yy']],res:['Resonance',['res']],ewig:['Eternity',['ewig','komfort']],neu:['Neue Runen',['neu']],life:['Lebenszeit-Werte',['life','max','presses','rolls','wcaught']]};
 const setzeAsc=v=>{s.asc=Math.max(0,Math.min(ASC.length,Math.floor(v)));dgNeu();if(s.chal&&s.asc<2)s.chal=null;s.pools=s.pools.filter(p=>U.pool(s,p)).slice(0,U.hands(s));if(!s.pools.length)s.pools=[0];};
 const FREI=[
  ['runen','Runes',()=>U.runes(s),an=>{if(an)s.max[2]=Math.max(s.max[2],CFG.runeAt);else{s.max[2]=s.st[2]=0;s.winters=0;}}],
  ['prestige','Prestige',()=>U.winter(s),an=>{if(an)s.max[0]=Math.max(s.max[0],CFG.winterAt);else{s.max[0]=s.st[0]=0;s.winters=0;}}],
  ...[['f4','Super Rebirth'],['f6','Mine'],['f8','Abyss Rune'],['f15','Dual Runes'],['f2','Auto Multiplier'],['f7','Auto Rebirth'],['f12','Auto Super'],['h1','Auto Evolution'],['h2','Auto Dust'],['h4','Auto Tree'],['h3','Triple Runes'],['k1','Passive Prestige'],['k2','Auto Mine']].map(([id,n])=>[id,n,()=>!!s.tree[id],an=>an?gibTree(id):nimmTree(id)])
 ];
 function ladeProfil(name){
  let o={};
  if(name==='Everything Maxed')o={...PROFILE.Endgame};else if(name!=='Fresh Start')o=PROFILE[name];
  tab='steine';setzeStand(mergeState(JSON.parse(JSON.stringify({v:1,...o}))));
  if(name==='Everything Maxed'){s.asc=ASC.length;baumMax();dustMax();runenMax();mineMax();achAlle();for(const c of CHAL)s.chalDone[c.id]=c.ziel.length;s.frost=1e12;s.dust=s.credits=1e15;s.trans=1e10;s.sing=1e3;s.pools=[2,3,4];s.mine.d=s.mine.at=s.life.depth=600;for(const k of INDEXKEYS)s.index[k]=1e6;dgVoll();s.st=[1e30,1e20,1e15,1e9,1e4];s.max=[...s.st];E=compute(s);fillGrid(s);yyVoll();neuAlle(1);s.dg.rb=20;s.dg.rek=s.dg.max;s.ewig=10;dgNeu();E=compute(s);}
 }

 /* ---- Wechsel zwischen echtem Spiel und Test ---- */
 const leereTest=()=>{TEST.mul=null;TEST.drop=[];TEST.dauer=0;TEST.autosAus=false;TEST.pools=false;tempo=1;};
 function starten(wie){
  save();echt=JSON.stringify(s);echtObj=s;echtTab=tab;
  let n=null;if(wie==='weiter')try{n=JSON.parse(localStorage.getItem(DEV_CFG.key));}catch(e){}
  n=mergeState(wie==='kopie'?JSON.parse(echt):istStand(n)?n:newState());
  key=DEV_CFG.key;ME.an=true;ladeSicherungen();ladeBackups();setzeStand(n);save();
 }
 function verlassen(){
  save();leereTest();key=KEY;ME.an=false;ME.offen=false;
  // Unverändert: genau das alte Objekt. Hat ein anderer Tab inzwischen weitergespielt, gilt dessen Stand.
  let roh=null;try{roh=localStorage.getItem(KEY);}catch(e){}
  let n=echtObj;if(roh&&roh!==echt)try{const o=JSON.parse(roh);if(istStand(o))n=mergeState(o);}catch(e){}
  tab=echtTab;ladeSicherungen();ladeBackups();setzeStand(n);save();echt=echtObj=null;
  toast('Zurück in deinem echten Spielstand');
 }

 /* ---- Messwerte ---- */
 let fps=60,langsam=0,mess=null,rate={st:STATS.map(()=>0),frost:0,rolls:0,t:0};
 function bild(ms){
  if(!ME.an||ms<=0||ms>1000)return;fps+=(1000/ms-fps)*.05;
  // Hohe Geschwindigkeiten nur, solange das Spiel flüssig bleibt
  langsam=tempo>10&&fps<25?langsam+ms:0;if(langsam>2000){langsam=0;fps=40;tempo=TEMPI[TEMPI.indexOf(tempo)-1]||10;toast(`Zu langsam, weiter mit ×${tempo}`);}
  const now=performance.now();if(!mess)mess={now,s,st:[...s.st],frost:s.frost,rolls:s.rolls,t:s.t};
  else if(now-mess.now>=1000){const d=(now-mess.now)/1000;if(mess.s===s)rate={st:s.st.map((x,i)=>(x-mess.st[i])/d),frost:(s.frost-mess.frost)/d,rolls:(s.rolls-mess.rolls)/d,t:(s.t-mess.t)/d};mess=null;}
 }
 /* Pfade aller Zahlen im Spielstand, die NaN, unendlich oder negativ sind */
 function kaputteWerte(o,pfad=''){let l=[];for(const k in o){const v=o[k];if(typeof v==='number'){if(!(v>=0&&v<Infinity)&&!['re','hp','f'].includes(k))l.push(pfad+k);}else if(v&&typeof v==='object')l=l.concat(kaputteWerte(v,pfad+k+'.'));}return l;}
 const proSek=x=>(x<0?'−':'+')+fmt(Math.abs(x))+'/s';

 /* ---- Ansichten ---- */
 const KAT={
  werte:['Werte',()=>{const l=[...STATS.map((x,i)=>[String(i),x.n]),...EXTRA];
   return l.map(([k,n])=>`<button class="dz wahlz" data-d="stat" data-v="${k}" aria-pressed="${stat===k}"><span>${n}</span><i>${fmt(lies(k))}</i></button>`).join('')
    +teil(l.find(x=>x[0]===stat)[1],reihe(...SCHNELL.map(x=>knopf('+'+kurz(x),'plus',x))),feld('wert','Wert, auch 1,5e9 oder 2M','1e6'),reihe(knopf('Setzen','setzen'),knopf('Addieren','addieren'),knopf('Mal','malnehmen'),knopf('Auf 0','null')))
    +teil('Alle',reihe(knopf('Alle Werte auf 0','alleNull')));}],
  frei:['Frei',()=>reihe(knopf('Alle Menüs','alleMenues'),knopf('Alle Runen-Pools','pools','',TEST.pools))
   +teil('Einzeln',FREI.map(([id,n,ist])=>zeile(n,ist()?'frei':'zu',knopf(ist()?'Zurücksetzen':'Freischalten','frei',id))).join(''),'<p>Zurücksetzen nimmt im Baum alles mit, was davon abhängt.</p>')
   +teil('Automatisierungen',reihe(knopf('Alle an','autosAn'),knopf('Alle aus','autosAus',''),`<i>${TEST.autosAus?'angehalten':'laufen, wenn gekauft'}</i>`))],
  runen:['Runen',()=>`<label>Rune<select id="dv-rune">${alleRunen().map(id=>`<option value="${id}">${runeDef(id).n} (${id==='secret'?'geheim':'1/'+kurz(runeDef(id).x)})</option>`).join('')}</select></label>`
   +feld('anzahl','Anzahl','1')+reihe(knopf('Hinzufügen','runeGib'),knopf('Voll','runeVoll'),knopf('Zurücksetzen','runeWeg'),knopf('Beim nächsten Roll','drop'))
   +(TEST.drop.length?`<p>Wartet auf den nächsten Roll: ${TEST.drop.map(id=>runeDef(id).n).join(', ')}</p>`:'')
   +teil('Alle Runen',reihe(knopf('Je 1','runenJe1'),knopf('Alle voll','runenVoll'),knopf('Alle weg','runenWeg')))
   +teil('Seltener Drop, als wäre es der erste',reihe(...alleRunen().filter(id=>runeDef(id).x>=1e5).map(id=>knopf(runeDef(id).n,'selten',id))))
   +teil('Zusatzfaktoren',feld('luck','Luck ×','1'),feld('speed','Speed ×','1'),feld('bulk','Bulk ×','1'),reihe(knopf('Anwenden','faktoren'),knopf('Aufheben','faktorenWeg')),`<p>Aktuell Luck ×${mal(E.luck)}, Speed ${mal(E.speed)}/s, Bulk ×${mal(E.bulk)}</p>`)
   +teil('Sofort rollen',feld('rolls','Rolls','1e6'),reihe(knopf('Rollen','rollen')))
   +teil('Rune Upgrades',reihe(knopf('Alle MAX','dustMax'),knopf('Dust und Upgrades weg','sysWeg','dust')),DUSTUP.map(u=>zeile(u.n,`${s.dustUp[u.id]||0}/${u.max}`,knopf('−','dustMinus',u.id),knopf('+','dustPlus',u.id))).join(''))],
  asc:['Ascension',()=>`<p>Ascension ${s.asc}, ${ascBereit(s)?'Voraussetzungen erfüllt':'Voraussetzungen offen'}</p>`+teil('Level setzen, ohne Reset',reihe(...[0,...ASC.map((_,i)=>i+1)].map(i=>knopf(String(i),'ascLevel',i,s.asc===i))))
   +teil('Reset',reihe(knopf('Voraussetzungen erfüllen','ascFrei'),knopf('Ascension ausführen','ascGeht'),knopf('Nur Reset, gleiches Level','ascReset')))
   +teil('Rune Retention',reihe(knopf('Testrunen geben und zurücksetzen','retTest')),`<p>${s.asc>=RETENTION.ab?'Bleiben beim nächsten Reset: '+(Object.keys(s.runes).filter(id=>bleibt(s,id)).map(id=>runeDef(id).n).join(', ')||'keine'):'Aktiv ab Ascension '+RETENTION.ab+'. Der Test setzt das Level darauf.'}</p>`)
   +teil('Challenges',CHAL.map(c=>zeile(c.n,`${s.chalDone[c.id]||0}/${c.ziel.length}`,knopf('−','chalMinus',c.id),knopf('+','chalPlus',c.id))).join(''))
   +teil('Einzelne Systeme zurücksetzen',reihe(...Object.keys(SYSTEME).map(k=>knopf(SYSTEME[k][0],'sysWeg',k))))],
  ach:['Erfolge',()=>reihe(knopf('Alle nächsten erfüllen','achAlleErf'),knopf('Alles abgeholt','achAlle'),knopf('Zurücksetzen','sysWeg','ach'))
   +ACH.map(a=>zeile(a.n,`${s.ach[a.id]||0}/${a.ziele.length}${achFertig(s,a)?' bereit':''}`,a.feld?knopf('Erfüllen','achErf',a.id):'',knopf('Abholen','achHol',a.id))).join('')],
  prestige:['Prestige',()=>reihe(knopf('Baum freischalten','baumFrei'),knopf('Alles MAX','baumMax'),knopf('Baum zurücksetzen','baumWeg'))
   +teil('Prestige simulieren',feld('pcash','Cash davor','1e9'),reihe(knopf('Prestige ausführen','prestige'),`<i>${s.winters} bisher</i>`))
   +teil('Upgrades',TREE.map(n=>zeile(n.n,`${s.tree[n.id]||0}/${n.max||1}`,knopf('−','treeMinus',n.id),knopf('+','treePlus',n.id))).join(''))],
  mine:['Mine',()=>`${U.mine(s)?'':reihe('<i>Mine ist noch zu</i>',knopf('Freischalten','frei','f6'))}`
   +teil('Tiefe '+s.mine.d,feld('tiefe','Neue Tiefe','10'),reihe(knopf('Setzen','tiefe'),knopf('Neue Wand','wand'),knopf('3 Geoden','geoden')))
   +teil(`Mining Credits ${fmt(s.credits)}`,feld('erzn','Menge','1K'),reihe(knopf('Hinzufügen','credPlus'),knopf('Entfernen','credMinus')))
   +teil('Verteilung prüfen',reihe(knopf('100.000 Felder würfeln','verteilung')),verteilt||'<p>Vergleicht gewürfelte Felder dieser Tiefe mit der Anzeige.</p>')
   +teil('Mining Damage',feld('dmg','Damage ×','1'),reihe(knopf('Anwenden','dmg'),`<i>${mal(E.dmg)}</i>`))
   +teil('Mining Expansion',reihe(knopf('Ascension 4, Tiefe 350','mineAusbau')))
   +teil('Ore Index',reihe(knopf('Alle +1 Meilenstein','idxAlle'),knopf('Alle auf 1M','idxVoll'),knopf('Leeren','sysWeg','index')),INDEXKEYS.map(k=>zeile(indexName(k),`${kurz(s.index[k]||0)}, ×${mal(indexBonus(s,k))}`,knopf('−','idxMinus',k),knopf('+','idxPlus',k))).join(''))
   +teil('Upgrades',reihe(knopf('Alle MAX','mineMax'),knopf('Alle weg','mineWeg')),FORGE.map(u=>zeile(u.n,`${s.mine.up[u.id]||0}/${u.max}`,knopf('−','forgeMinus',u.id),knopf('+','forgePlus',u.id))).join(''))],
  dungeon:['Dungeon',()=>{const g=s.dg,opt=(id,name,l)=>`<label>${name}<select id="dv-${id}">${l.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`;
   return(U.dungeon(s)?'':reihe('<i>Dungeon ist noch zu</i>',knopf('Ascension 5 setzen','ascLevel',5)))
   +teil(`Stage ${g.stufe}, höchste ${g.max}`,feld('dgst','Stage','50'),reihe(knopf('Setzen','dgStage'),knopf('Gegner besiegen','dgSieg'),knopf('Niederlage','dgNieder')))
   +teil(`Dungeon Coins ${kurz(g.coins)}, Gems ${kurz(g.gems)}`,feld('dgmenge','Menge','1M'),reihe(knopf('Coins','dgCoins'),knopf('Gems','dgGems')))
   +teil('Equipment',opt('dgtyp','Typ',[['','Zufall'],...Object.keys(DTYP).map(t=>[t,DTYP[t].n])]),opt('dgrar','Rarity',[['','Zufall'],...DRAR.map((x,i)=>[i,x.n])]),feld('dglv','Level','50'),feld('dganz','Anzahl','1'),reihe(knopf('Erzeugen','dgItems'),knopf('Inventar leeren','dgLeer')))
   +teil(`Milestones, ${kurz(g.life.kills)} Kills, ${kurz(s.life.ores)} Ores`,feld('mkills','Anzahl','100K'),reihe(knopf('Kills setzen','dgKills'),knopf('Ores setzen','mOres')))
   +teil(`Rebirth ${g.rb}, Stones ${kurz(g.tok)}`,feld('rbn','Anzahl','1000'),reihe(knopf('Stones dazu','dgTok'),knopf('Rebirths setzen','dgRb'),knopf('Rebirth möglich','dgRbReif'),knopf('Bestiary füllen','dgBesti'),knopf('Storage füllen','dgSto')))
   +teil('Enchantments',opt('dgench','Rarity',[[0,'Keins'],...EDR.map((x,i)=>[i+1,x.n])]),reihe(knopf('Auf getragenes Equipment','dgEnchGib')),feld('dgenchn','Rolls ohne Stones','10M'),reihe(knopf('Chancen prüfen','dgEnchProbe')),vertE||'')
   +teil('Chests',feld('dgch','Anzahl','10'),reihe(...CHEST.map((c,i)=>knopf(`${c.n.split(' ')[0]} (${kurz(g.chests[i])})`,'dgChest',i))))
   +teil('Permanente Upgrades',PERM.map(p=>zeile(p.n,`${permZahl(g,p.id)}/5`,knopf('−','dgPermMinus',p.id),knopf('+','dgPermPlus',p.id))).join(''))
   +teil('Dungeon Runes',opt('dgrune','Rune',DRALLE.map(x=>[x.id,x.n])),feld('dgrn','Anzahl','10'),reihe(knopf('Hinzufügen','dgRuneGib'),knopf('Alle voll','dgRunenVoll'),knopf('Alle weg','dgRunenWeg')),feld('dgrolls','Rolls ohne Gems','10K'),reihe(knopf('Rollen','dgRolls')),vertDR||'')
   +teil(`Arena, Highscore ${kurz(g.arena.best)}`,feld('dgscore','Highscore','1M'),reihe(knopf('Setzen','dgScore')),feld('dgdiff','Difficulty','100'),reihe(knopf('Arena sofort','dgArenaNun')))
   +teil('Alles',reihe(knopf('Dungeon voll','dgVoll'),knopf('Dungeon zurücksetzen','sysWeg','dungeon')));}],
  ancient:['Ancient',()=>{const g=s.dg,S=g.ancS,opt=(id,name,l)=>`<label>${name}<select id="dv-${id}">${l.map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label>`,x=g.anc[g.anc.length-1],w=ancWahl&&g.anc.find(i=>i.id===ancWahl)||x;
   return teil(`Rebirth ${g.rb}, ${g.anc.length} Items, Scrap ${kurz(g.scrap)}`,reihe(knopf('Rebirth 19','ancRb',19),knopf('Rebirth 20 freischalten','ancRb',20),knopf('Nächster Rebirth','ancRbNun')),feld('ancscrap','Scrap','1B'),reihe(knopf('Scrap dazu','ancScrapGib')))
   +teil('Erzeugen',opt('anctyp','Typ',[['','Zufall'],...Object.keys(DTYP).map(t=>[t,DTYP[t].n])]),opt('ancslots','Slots',[['','Zufall'],...ANC.slots.map(([n])=>[n,n])]),feld('anclv','Level','1'),feld('ancn','Anzahl','1'),reihe(knopf('Erzeugen','ancGib'),knopf('Einmal jeder Typ','ancAlle'),knopf('Alle weg','ancLeer')))
   +teil(w?`${itemName(w)}, Level ${w.al}, ${w.s.length} Slots`:'Kein Item',w?reihe(knopf('Level 1','ancLevelAuf',1),...ANC.meil.map(m=>knopf(m[0],'ancLevelAuf',m[0])))+w.s.map((z,i)=>zeile(DSTAT[z[0]].n,pz(z[1]),knopf('Reroll','ancRollFrei',i))).join(''):'')
   +teil(`Drops: ${kurz(S.v)} Loot-Rolls, ${S.n} Items`,feld('ancprobe','Loot-Rolls','100M'),reihe(knopf('Chancen prüfen','ancProbe')),vertA||'');}],
  yin:['Yin & Yang',()=>{const y=s.yy,f=flussBoni(y);
   return teil(`Dao ${y.rang}`,feld('dao','Dao','20'),reihe(knopf('Setzen','yyRang')))
   +teil(`Yin ${kurz(y.geld[0])}, Yang ${kurz(y.geld[1])}`,feld('yymenge','Menge','1e35'),reihe(knopf('Yin','yyGeld',0),knopf('Yang','yyGeld',1),knopf('Beide','yyGeld',2)))
   +teil(`Dao Tree ${Object.keys(y.tree).length}/${DAO_TREE.length}`,reihe(knopf('Alles kaufen','daoAlle',1),knopf('Leeren','daoAlle')),DAO_TREE.map(n=>zeile(n.n,y.tree[n.id]?'gekauft':n.dao?'Dao '+n.dao:'',knopf(y.tree[n.id]?'−':'+','daoKnoten',n.id))).join(''))
   +teil(`Harmony River ${f.n}/${HARMONY.becken.length}`,reihe(knopf('Alle füllen','fluss',1),knopf('Stufe 2 füllen','fluss2',1),knopf('Leeren','fluss')),HARMONY.becken.map((b,i)=>zeile(b.n,beckenVoll(y,i)?'voll':'',knopf(beckenVoll(y,i)?'−':'+','becken',i))).join(''))
   +teil('Yin- und Yang-Runen',reihe(knopf('Alle voll','yyRunen',1),knopf('Alle weg','yyRunen')))
   +teil(`Neue Runen ${neuZahl(s)}/${NEUE.length}`,reihe(knopf('Alle entdeckt','neuAlle',1),knopf('Keine','neuAlle')))
   +teil(`Eternity ${s.ewig}`,feld('ewign','Einheiten','10'),reihe(knopf('Setzen','ewigSetzen'),knopf('Nächste bezahlbar','ewigReif'),...EWM.map(x=>knopf(x[0],'ewigStufe',x[0]))),EWM.map(x=>zeile(x[2],ewM(s,x[1])?'an':'Eternity '+x[0])).join(''))
   +teil(`Overcap und Condense, Stärke ${ocStaerke(s)}`,feld('ocx','Kopien als Vielfaches vom Cap','1M'),reihe(knopf('Runen setzen','ocSetzen'),knopf('Condense','ocCond'),knopf('Tree-Erweiterung','ewBaum')))
   +reihe(knopf('Yin & Yang voll','yyVoll'),knopf('Zurücksetzen','sysWeg','yin'));}],
  zen:['Zenith',()=>(zenDa(s)?'':reihe('<i>Ab Ascension 9</i>',knopf('Ascension 9 setzen','ascLevel',9)))
   +teil(`Siegel ${siegelZahl(s)}/${SIEGEL.length}, Eternity-Cap ${ewCap(s)}`,reihe(knopf('Alle','siegelAlle',1),knopf('Keine','siegelAlle'),knopf('Voraussetzungen für Ascension 10','zen10')),SIEGEL.map(z=>zeile(z.n,siegelHat(s,z.id)?'erreicht':siegelStand(s,z).map(x=>kurz(Math.floor(x[1]))+' / '+kurz(x[2])).join(' · '),knopf('Bedingung','siegelReif',z.id),knopf(siegelHat(s,z.id)?'−':'+','siegel',z.id))).join(''))
   +teil('Zenith Challenges '+s.res.dao.m,reihe(...[0,1,2,3,4,5].map(i=>knopf(String(i),'zenDao',i,s.res.dao.m===i))))],
  res:['Resonance',()=>{const r=s.res,C=s.dg.comp,d=r.dao;
   return(resDa(s)?'':reihe('<i>Ab Ascension 8</i>',knopf('Ascension 8 setzen','ascLevel',8)))
   +teil(`Mine Reforge ${r.ref}`,reihe(...[0,...REF.map((_,i)=>i+1)].map(i=>knopf(String(i),'resRef',i,r.ref===i))))
   +teil('Erzvarianten',VARI.map((v,i)=>zeile(v.n,`${variArten(s,i)}/${ORES.length}`,knopf('−','resVari',i+':0'),knopf('+1','resVari',i+':1'),knopf('Alle','resVari',i+':2'))).join(''))
   +teil('Besondere Geoden',reihe(...GEO.map((g,i)=>knopf(`${g.n} (${kurz(r.geo[i])})`,'resGeo',i))))
   +teil(`Unique Runes ${uniZahl(s)}/${UNI.length}`,reihe(knopf('Alle','resUniAlle',1),knopf('Keine','resUniAlle')),UNI.map(u=>zeile(u.n,r.uni.hat[u.id]?'gefunden':'1/'+kurz(u.x0),knopf(r.uni.hat[u.id]?'−':'+','resUni',u.id))).join(''))
   +teil(`Eggs, Hatch-Slots ${hatchSlots(s)}`,reihe(...EGG.map((e,i)=>knopf(`${e.n} (${C.egg[i]})`,'resEgg',i))),reihe(knopf('Alles ausbrüten','resHatch')))
   +teil(`Companions ${compZahl(s.dg)}/${COMP.length}, XP ${kurz(C.xp)}`,reihe(knopf('Alle','resCompAlle',1),knopf('Keine','resCompAlle'),knopf('+10.000 XP','resXP')),COMP.map(c=>zeile(c.n,C.hat[c.id]?'Lv. '+C.hat[c.id].lv:'',knopf('+1','resComp',c.id),knopf('Lv. +5','resCompLv',c.id))).join(''))
   +teil('Reinforcement, getragenes Equipment',reihe(...[0,1,2,3,4,5].map(i=>knopf(String(i),'resRf',i))))
   +teil(`Dao ${daoRang(s)}`,reihe(...[0,...DAOCH.map((_,i)=>i+1)].map(i=>knopf('Dao '+(20+i),'resDao',i,d.n===i))),reihe(...DAOCH.map((c,i)=>knopf(c.n+' starten','resDaoLos',i))))
   +teil('Dungeon Rebirth',reihe(knopf('Rückkehr ab Rebirth 30','resRueck',30),knopf('Rebirth 40','resRueck',40)))
   +reihe(knopf('Alle Milestones','resMiles'),knopf('Ascension 9 möglich','res9'),knopf('Zurücksetzen','sysWeg','res'));}],
  events:['Events',()=>WEATHER.map(w=>zeile(w.n,s.wth&&s.wth.id===w.id?Math.ceil(s.wth.left)+' s':'',knopf('Starten','event',w.id))).join('')
   +reihe(knopf('Event beenden','eventEnde'))
   +teil('Dauer',feld('dauer','Sekunden',CFG.weatherDur),reihe(knopf('Anwenden','dauer'),knopf('Standard','dauerWeg'),`<i>${TEST.dauer||CFG.weatherDur} s</i>`))
   +`<p>${s.wth?'Danach':'Nächstes Event in'} ${dur(s.wNext)}${s.wth?' Pause':''}</p>`],
  sim:['Zeit',()=>teil('Geschwindigkeit',reihe(...TEMPI.map(t=>knopf('×'+t,'tempo',t,tempo===t)),knopf('Pause','tempo',0,tempo===0)),`<p>${Math.round(fps)} FPS. Ab ×50 wird automatisch gedrosselt, wenn es ruckelt.</p>`)
   +teil('Zeit vorspulen',reihe(...ZEITEN.map(([t,n])=>knopf(n,'vor',t))),`<p>Läuft im aktuellen Modus: ${rollt()?'Runen rollen':'Cash und Autos laufen'}.</p>`)
   +teil('Offline testen',reihe(...ZEITEN.map(([t,n])=>knopf(n,'weg',t)),knopf('24 h','weg',86400)),`<p>Wie nach dem Schließen, höchstens ${CFG.offlineMax/3600} h.</p>`)],
  profile:['Profile',()=>['Fresh Start',...Object.keys(PROFILE),'Everything Maxed'].map(n=>`<button class="dz wahlz" data-d="profil" data-v="${n}"><span>${n}</span><i>${PROFILE[n]?dur(PROFILE[n].t)+' Spielzeit':''}</i></button>`).join('')+'<p>Ersetzt den Teststand. Dein echtes Spiel bleibt unberührt.</p>'],
  debug:['Debug',()=>{
   const q=[];for(const k in KEYTXT){const l=quellen(s,k);if(l.length)q.push(`<details${k==='all'?' open':''}><summary>${KEYTXT[k]}<i>×${mal(l.reduce((a,x)=>a*x[1],1))}</i></summary>${l.map(([n,f])=>zeile(n,faktor(f))).join('')}</details>`);}
   return zeile('FPS',Math.round(fps))+zeile('Spielzeit',dur(s.t))+zeile('Zeit pro Sekunde','×'+mal(rate.t))+zeile('Runen pro Sekunde',`${mal(E.rps)} (gemessen ${fmt(rate.rolls)})`)+zeile('Prestiges',fmt(s.winters,1))+zeile('Event',s.wth?`${WEATHER.find(w=>w.id===s.wth.id).n}, ${Math.ceil(s.wth.left)} s`:'keins')
    +teil('Zuwachs pro Sekunde',STATS.map((x,i)=>zeile(x.n,proSek(rate.st[i]))).join(''),zeile('Prestige Points',proSek(rate.frost)))
    +teil('Ungültige Werte',(l=>l.length?`<p class="fehler">${l.join(', ')}</p>`:'<p>keine</p>')(kaputteWerte(s)))
    +teil('Softcaps',STATS.map((x,i)=>i?zeile(x.n+' ab '+kurz(x.soft),softMul(s,i)<1?`aktiv, Ertrag ${faktor(softMul(s,i))}`:'nicht aktiv'):'').join(''))
    +teil('Multiplikatoren und Herkunft',q.join(''));}]
 };
 function vStart(){let da=false;try{da=!!localStorage.getItem(DEV_CFG.key);}catch(e){}
  return`<p>Der Testmodus benutzt einen eigenen Spielstand. Dein echter Stand wird vorher gespeichert und beim Verlassen genau so wiederhergestellt.</p>${reihe(knopf('Kopie meines Spielstands','start','kopie'))}${da?reihe(knopf('Letzten Teststand fortsetzen','start','weiter')):''}${reihe(knopf('Leerer Teststand','start','neu'))}`;}
 function render(){
  if(ME.an)s.dev=1;
  marke.hidden=!ME.an||ME.offen;put(marke,`Testmodus${tempo!==1?tempo?` ×${tempo}`:', Pause':''}`);
  panel.hidden=!ME.offen;if(!ME.offen)return;
  put(panel,`<header><h2>Testmodus</h2><button class="x" data-d="panel" aria-label="Schließen"><svg viewBox="0 0 16 16"><path d="M2 2l12 12M14 2L2 14"/></svg></button></header>`
   +(ME.an?`<div class="dk">${Object.keys(KAT).map(k=>knopf(KAT[k][0],'kat',k,k===kat)).join('')}</div><div class="di" data-kat="${kat}">${KAT[kat][1]()}</div><footer>${knopf('Testmodus verlassen','verlassen')}</footer>`:`<div class="di">${vStart()}</div>`));
 }

 /* ---- Aktionen (data-d) ---- */
 let verteilt='',vertDR='',vertE='',vertA='';
 const runeAus=()=>$('#dv-rune').value,melde=out=>events(out);
 const D={
  panel(){ME.offen=!ME.offen;},start:starten,verlassen,kat(v){kat=v;panel.innerHTML='';panel._h=null;}, // leeren, damit getippte Werte nicht in fremde Felder rutschen
  stat(v){stat=v;},plus(v){setze(stat,plus(lies(stat),+v));},setzen(){setze(stat,wert('wert'));},addieren(){setze(stat,plus(lies(stat),wert('wert')));},malnehmen(){setze(stat,lies(stat)*wert('wert'));},null(){setze(stat,0);},alleNull(){for(const k of[...STATS.keys(),...EXTRA.map(x=>x[0])])setze(k,0);},
  alleMenues(){for(const f of FREI.slice(0,2))f[3](true);gibTree('f6');gibTree('f10');s.presses=Math.max(s.presses,10);},
  pools(){TEST.pools=!TEST.pools;s.pools=s.pools.filter(p=>U.pool(s,p));if(!s.pools.length)s.pools=[0];},
  ascLevel(v){setzeAsc(+v);},ascFrei(){const a=ASC[s.asc];if(!a)throw Error('Höchste Ascension erreicht.');gibTree('f6');if(a.siegel)return D.zen10();if(a.ewig)return D.res9();if(a.stage){s.dg.max=Math.max(s.dg.max,a.stage);if(a.dao)s.yy.rang=Math.max(s.yy.rang,a.dao);s.ascPP=Math.max(s.ascPP,a.pp);return;}
   if(a.rb){s.dg.rb=Math.max(s.dg.rb,a.rb);dgNeu();setzeDao(Math.max(s.yy.rang,a.dao));neuAlle(1);s.ascPP=Math.max(s.ascPP,a.pp);return;}s.ascPP=Math.max(s.ascPP,a.pp);s.mine.d=Math.max(s.mine.d,a.tiefe);},
  ascGeht(){if(!ascend(s))throw Error('Die Voraussetzungen fehlen noch.');setzeStand(s);toast(`Ascension ${s.asc}`);},ascReset(){ascReset(s);setzeStand(s);},
  retTest(){s.asc=Math.max(s.asc,RETENTION.ab);const probe=['0_0','0_6','2_6','4_6'],vor=s.dust;for(const id of probe)s.runes[id]=runeCap(s,id)+5;const soll=probe.filter(id=>bleibt(s,id));ascReset(s);setzeStand(s);
   const ok=probe.every(id=>!!s.runes[id]===soll.includes(id))&&s.dust===0;toast(`${ok?'OK':'FEHLER'}: behalten ${soll.map(id=>runeDef(id).n).join(', ')}; Dust ${kurz(vor)} zu ${kurz(s.dust)}`);},
  chalPlus(id){s.chalDone[id]=Math.min(CHAL.find(c=>c.id===id).ziel.length,(s.chalDone[id]||0)+1);if(s.chal&&s.chal.id===id)s.chal=null;},chalMinus(id){if((s.chalDone[id]||0)>1)s.chalDone[id]--;else delete s.chalDone[id];},
  sysWeg(k){const n=newState();for(const f of SYSTEME[k][1])s[f]=n[f];E=compute(s);},
  achErf(id){achErfuellen(ACH.find(a=>a.id===id));},achHol(id){if(!achHol(s,id))throw Error('Meilenstein noch nicht erreicht.');},achAlleErf(){ACH.forEach(achErfuellen);},achAlle,
  dustMax,dustPlus(id){s.dustUp[id]=Math.min(DUP[id].max,(s.dustUp[id]||0)+1);},dustMinus(id){if((s.dustUp[id]||0)>1)s.dustUp[id]--;else delete s.dustUp[id];},frei(id){const f=FREI.find(f=>f[0]===id);f[3](!f[2]());},
  autosAn(){for(const x of STATS)if(x.auto)gibTree(x.auto);TEST.autosAus=false;},autosAus(){TEST.autosAus=true;},
  runeGib(){const id=runeAus(),n=Math.floor(wert('anzahl')),out=[],d=s.dust;gibRune(s,id,n,out);melde(out);toast(`${runeDef(id).n}: ${kurz(s.runes[id]||0)} Kopien, ${kurz(Math.min(s.runes[id]||0,runeCap(s,id)))} / ${kurz(runeCap(s,id))} effektiv, +${kurz(s.dust-d)} Dust`);},
  runeVoll(){runeVoll(runeAus());},runeWeg(){delete s.runes[runeAus()];},
  drop(){TEST.drop.push(runeAus());},selten(id){delete s.runes[id];delete s.disc[id];const out=[];gibRune(s,id,1,out);melde(out);},
  runenJe1(){const out=[];for(const id of alleRunen())gibRune(s,id,1,out);feed=[];},runenVoll:runenMax,runenWeg(){s.runes={};s.fusion={};feed=[];},
  faktoren(){for(const k of['luck','speed','bulk'])setzeFaktor(k,wert(k));},faktorenWeg(){for(const k of['luck','speed','bulk']){setzeFaktor(k,1);$('#dv-'+k).value='1';}},
  rollen(){const out=[],n=Math.floor(wert('rolls'));rollRunes(s,n,E.luck,out);melde(out);toast(`${fmt(n,1)} Rolls, ${out.length} Runen mit Zuwachs`);},
  baumFrei(){for(const n of TREE)if(frei(n))gibTree(n.id,s.tree[n.id]||1);resGeaendert(s);dgNeu();},baumMax(){baumMax();resGeaendert(s);dgNeu();},baumWeg(){nimmTree('f1');resGeaendert(s);dgNeu();},
  treePlus(id){gibTree(id,(s.tree[id]||0)+1);resGeaendert(s);dgNeu();},treeMinus(id){if((s.tree[id]||0)>1)s.tree[id]--;else nimmTree(id);resGeaendert(s);dgNeu();},
  prestige(){setze('0',wert('pcash'));const g=winter(s);toast(g?`+${fmt(g,1)} Prestige Points`:`Prestige geht erst ab ${kurz(CFG.winterAt)} Cash`);},
  tiefe(){const m=s.mine;m.d=m.at=Math.max(1,Math.min(CFG.tiefeMax[CFG.tiefeMax.length-1],Math.floor(wert('tiefe'))));m.q=0;fillGrid(s);},wand(){fillGrid(s);},
  mineAusbau(){s.asc=Math.max(4,s.asc);gibTree('f6');s.mine.d=s.mine.at=350;s.mine.q=0;fillGrid(s);},
  idxPlus(k){const z=indexZiele(k)[indexStufe(s,k)];if(z)s.index[k]=z;},idxMinus(k){const l=indexStufe(s,k);if(l>1)s.index[k]=indexZiele(k)[l-2];else delete s.index[k];},
  idxAlle(){INDEXKEYS.forEach(D.idxPlus);},idxVoll(){for(const k of INDEXKEYS)s.index[k]=1e6;},
  dgStage(){const g=s.dg;g.max=Math.max(1,Math.min(stCap(),Math.floor(wert('dgst'))));g.sieg=g.paid=g.rolls=0;g.ein=1;g.stufe=g.max;g.kampf=null;},
  dgSieg(){const g=s.dg,out=[];if(!g.kampf)g.kampf=neuKampf(s);dgKill(s,out);melde(out);},dgNieder(){if(!s.dg.kampf)s.dg.kampf=neuKampf(s);dgTod(s);},
  dgCoins(){s.dg.coins=plus(s.dg.coins,wert('dgmenge'));},dgGems(){s.dg.gems=plus(s.dg.gems,wert('dgmenge'));},
  dgItems(){const n=Math.min(200,Math.floor(wert('dganz'))),t=$('#dv-dgtyp').value,r=$('#dv-dgrar').value,out=[];for(let i=0;i<n;i++)gibItem(s,dgItem(s,Math.max(1,wert('dglv')),t,r===''?-1:+r),n<4?out:null);melde(out);},
  ancRb(v){if(s.asc<RB.asc)setzeAsc(RB.asc);s.dg.rb=+v;dgNeu();},ancRbNun(){const g=s.dg;if(s.asc<RB.asc)setzeAsc(RB.asc);g.max=Math.max(g.max,rbStage(g));toast(dgRebirth(s)?`Dungeon Rebirth ${g.rb}`:'Rebirth geht gerade nicht');},ancScrapGib(){s.dg.scrap=plus(s.dg.scrap,wert('ancscrap'));},
  ancGib(){const t=$('#dv-anctyp').value,n=+$('#dv-ancslots').value,out=[];for(let i=Math.min(200,Math.floor(wert('ancn')));i>0;i--){const it=ancItem(s,t,n);it.al=Math.max(1,Math.min(ancMax(),Math.floor(wert('anclv'))));gibAncient(s,it,out);ancWahl=it.id;}melde(out.slice(0,3));},
  ancAlle(){for(const t in DTYP){const it=ancItem(s,t);it.al=Math.max(1,Math.min(ancMax(),Math.floor(wert('anclv'))));gibAncient(s,it,null);}},ancLeer(){const g=s.dg,weg=new Set(g.anc.map(i=>i.id));for(const k in g.eq)if(weg.has(g.eq[k]))delete g.eq[k];for(const l of g.lo)for(const k in l.eq)if(weg.has(l.eq[k]))delete l.eq[k];g.anc=[];ancWahl=null;},
  ancLevelAuf(v){const g=s.dg,w=ancWahl&&g.anc.find(i=>i.id===ancWahl)||g.anc[g.anc.length-1];if(w)w.al=+v;},ancRollFrei(i){const g=s.dg,w=ancWahl&&g.anc.find(x=>x.id===ancWahl)||g.anc[g.anc.length-1];if(w){g.scrap=plus(g.scrap,ANC.roll);ancReroll(s,w.id,+i);}},
  ancProbe(){const n=Math.floor(wert('ancprobe')),k=sample(n,ANC.chance),z={},e={};for(let i=0;i<2e4;i++){const it=ancItem(s);s.dg.nid--;z[it.s.length]=(z[it.s.length]||0)+1;e[it.t]=(e[it.t]||0)+1;}vertA=`<p>${kurz(k)} Drops, erwartet ${kurz(n*ANC.chance)}</p>`+ANC.slots.map(([x,p])=>zeile(x+' Slots',`${pz((z[x]||0)/2e4)} / ${pz(p)}`)).join('')+Object.keys(DTYP).map(t=>zeile(DTYP[t].n,pz((e[t]||0)/2e4))).join('');},
  ewigStufe(v){if(s.asc<ETERNITY.ab)setzeAsc(ETERNITY.ab);setze('ewig',+v);},ocSetzen(){const x=wert('ocx');for(const d of RUNEN)if(s.disc[d.id])s.runes[d.id]=Math.min(ZMAX,Math.floor(runeCap(s,d.id)*x));},ocCond(){const g=condense(s);toast(g?`+${kurz(g)} Condensed Dust`:'Kein Gewinn');},ewBaum(){for(const n of TREE)if(n.ew&&n.ew<=s.ewig)gibTree(n.id,n.max||1);},
  resRef(v){s.res.ref=+v;s.res.refT=s.res.refT.slice(0,+v);resGeaendert(s);},resVari(v){const[i,n]=v.split(':').map(Number),l=s.res.erz[i];if(!n)l.fill(0);else if(n===2)l.forEach((x,k)=>{l[k]=Math.max(1,x);});else{const k=l.indexOf(0);if(k>=0)l[k]=1;}resGeaendert(s);},
  resGeo(i){const out=[];geoOeffnen(s,+i,1,out);melde(out);},resUni(id){const u=s.res.uni;if(u.hat[id]){delete u.hat[id];u.eq=u.eq.filter(x=>x!==id);}else u.hat[id]=Math.max(1,Math.round(s.t));resGeaendert(s);},resUniAlle(v){const u=s.res.uni;u.hat={};if(v)for(const x of UNI)u.hat[x.id]=Math.max(1,Math.round(s.t));else u.eq=[];resGeaendert(s);},
  resEgg(i){const C=s.dg.comp;C.egg[+i]++;C.eN[+i]++;},resHatch(){const C=s.dg.comp,out=[];C.slot.forEach((x,i)=>{if(x){C.slot[i]=0;schluepfe(s,x.r,out);}});C.egg.forEach((n,r)=>{for(let k=Math.min(n,500);k>0;k--){C.egg[r]--;schluepfe(s,r,out);}});melde(out);resGeaendert(s);},
  resComp(id){const out=[];gibComp(s,id,out);melde(out);resGeaendert(s);},resCompLv(id){const x=s.dg.comp.hat[id];if(x){x.lv=Math.min(compMax(),x.lv+5);resGeaendert(s);}},resCompAlle(v){const C=s.dg.comp;if(v)for(const c of COMP){if(!C.hat[c.id])gibComp(s,c.id,null);}else{C.hat={};C.eq=[];}resGeaendert(s);},resXP(){s.dg.comp.xp+=1e4;s.dg.comp.xpG+=1e4;},
  resRf(v){for(const id of Object.values(s.dg.eq)){const it=dgHat(s,id);if(it&&behaeltE(it))eSetz(it,it.e,+v);}dgNeu();},resDao(v){if(+v)setzeDao(20);s.res.dao.n=+v;resGeaendert(s);},
  zenDao(v){setzeDao(20);s.res.dao.n=5;s.res.dao.m=+v;resGeaendert(s);},resDaoLos(i){setzeDao(20);s.res.dao.n=Math.max(s.res.dao.n,+i);resGeaendert(s);tab='yin';yyPage=6;RESACT.dcStart({v:+i});ME.offen=false;},
  resRueck(v){const g=s.dg;g.rb=+v-1;g.max=g.stufe=Math.max(g.max,rbStage(g));g.farm=0;g.ar=null;dgNeu();dgRebirth(s);toast(`Dungeon Rebirth ${g.rb}, Bestmarke ${dgRek(g)}`);},
  resMiles(){s.dg.life.kills=1e15;s.life.ores=1e15;s.dg.rb=Math.max(s.dg.rb,41);D.resRef(10);for(const i of[0,1,2,3])D.resVari(i+':2');s.res.geo=s.res.geo.map(()=>1e6);D.resUniAlle(1);D.resCompAlle(1);const C=s.dg.comp;for(const id in C.hat)C.hat[id].lv=compMax();C.hN=C.hN.map(()=>1e6);s.res.uni.rolls=1e60;s.dg.ancS.n=1e6;s.dg.rfS.n=40;dgNeu();resGeaendert(s);},
  res9(){if(s.asc!==8)setzeAsc(8);const a=ASC[8];s.ewig=Math.max(s.ewig,a.ewig);s.dg.rb=Math.max(s.dg.rb,a.rb);s.res.ref=Math.max(s.res.ref,a.ref);setzeDao(20);s.res.dao.n=Math.max(s.res.dao.n,a.dao-20);s.ascPP=Math.max(s.ascPP,a.pp);dgNeu();resGeaendert(s);},
  dgLeer(){s.dg.inv=[];s.dg.eq={};s.dg.voll=0;},dgChest(i){s.dg.chests[i]+=Math.floor(wert('dgch'));},
  dgPermPlus(id){const l=s.dg.perm[id]||(s.dg.perm[id]=CHEST.map(()=>0)),i=l.indexOf(0);if(i>=0)l[i]=1;},dgPermMinus(id){const l=s.dg.perm[id],i=l?l.lastIndexOf(1):-1;if(i>=0)l[i]=0;},
  yyRang(){setzeDao(wert('dao'));},yyGeld(v){const m=wert('yymenge');s.yy.geld=s.yy.geld.map((x,j)=>+v===j||+v===2?plus(x,m):x);},daoAlle(v){daoBaum(!!v);},daoKnoten(id){const t={...s.yy.tree};if(t[id])delete t[id];else t[id]=1;s.yy.tree=t;},
  fluss(v){fluss(!!v);},fluss2(){fluss(1);const f=s.yy.fluss;f.t=1;f.d=HARMONY.becken.map((_,i)=>[...beckenKosten(s.yy,i)]);s.yy.fluss={...f};},
  siegel(id){if(s.zen.sig[id])delete s.zen.sig[id];else s.zen.sig[id]=Math.max(1,Math.round(s.t));resGeaendert(s);dgNeu();},siegelReif(id){D['zen_'+id]();dgNeu();resGeaendert(s);},siegelAlle(v){s.zen.sig=v?Object.fromEntries(SIEGEL.map(z=>[z.id,Math.max(1,Math.round(s.t))])):{};resGeaendert(s);dgNeu();},
  zen_forge(){s.res.ref=11;},zen_balance(){setzeDao(20);s.res.dao.n=5;s.res.dao.m=5;D.fluss2();},zen_conquest(){const g=s.dg;g.rb=41;g.max=g.stufe=g.rek=DCFG.stEnde;g.kampf=null;},zen_river(){D.fluss2();},zen_companion(){const C=s.dg.comp;for(const c of COMP){if(!C.hat[c.id])gibComp(s,c.id,null);if(C.hat[c.id])C.hat[c.id].lv=compMax();}},
  zen_ancient(){D.zenAnc();},zen_constellation(){for(const d of RUNEN)if(!d.all)s.fusion[d.id]=Math.max(s.fusion[d.id]||0,60);s.cond=Math.max(s.cond,1e44);},
  zenAnc(){const g=s.dg;for(const t of['helm','brust','hose','stiefel','amulett','sw1','schild','ring'].filter(t=>DTYP[t])){const it=ancItem(s,t,6);it.al=ancMax();gibAncient(s,it,null);dgEquip(s,it.id);eSetz(it,9,RF.max);}},
  zen10(){if(s.asc!==9)setzeAsc(9);const a=ASC[9];D.zen_forge();D.zen_balance();D.zen_conquest();s.ewig=Math.max(s.ewig,a.ewig);for(const z of SIEGEL.slice(0,a.siegel))s.zen.sig[z.id]=Math.max(1,Math.round(s.t));dgNeu();resGeaendert(s);},becken(i){const f=s.yy.fluss,b=HARMONY.becken[+i],voll=beckenVoll(s.yy,+i);s.yy.fluss={...f,b:f.b.map((x,j)=>j===+i?voll?[0,0]:[...b.k]:x)};},yyRunen(v){yyRunen(!!v);},neuAlle(v){neuAlle(!!v);},yyVoll,
  ewigSetzen(){setze('ewig',wert('ewign'));},ewigReif(){if(s.asc<ETERNITY.ab)setzeAsc(ETERNITY.ab);for(const w of ETERNITY.werte)setze(w.k,Math.max(ewHat(s,w.k),ewPreis(w,s.ewig)));},
  dgRuneGib(){const id=$('#dv-dgrune').value;if(NEUIDS.has('d:'+id))neuFund(s,'d:'+id);s.dg.runen[id]=plus(s.dg.runen[id]||0,Math.floor(wert('dgrn')));},dgRunenVoll(){for(const x of DRALLE)if(NEUIDS.has('d:'+x.id))neuFund(s,'d:'+x.id);for(const x of DRALLE)s.dg.runen[x.id]=Math.max(x.cap,s.dg.runen[x.id]||0);},dgRunenWeg(){s.dg.runen={};},
  dgRolls(){const v={...s.dg.runen},n=Math.floor(wert('dgrolls')),p=drChancen(s.dg),vor=s.dg.life.rolls;drRoll(s,n);const g=s.dg.life.rolls-vor;vertDR='<p>Gewürfelt / angezeigt</p>'+dgPack(s.dg).runen.map((x,i)=>zeile(x.n,`${pz(((s.dg.runen[x.id]||0)-(v[x.id]||0))/g)} / ${pz(p[i])}`)).join('');},
  dgTok(){s.dg.tok=plus(s.dg.tok,wert('rbn'));},dgRb(){const g=s.dg;g.rb=Math.min(RB.max,Math.floor(wert('rbn')));g.rek=Math.max(g.rek,g.max);dgNeu();},dgRbReif(){if(s.asc<RB.asc)setzeAsc(RB.asc);s.dg.max=Math.max(s.dg.max,rbStage(s.dg));dgNeu();},
  dgBesti(){const b=s.dg.best;b.c=b.c.map((n,i)=>Math.max(n,i%6===5?250:1e4));b.v=b.v.map((n,i)=>i?Math.max(n,1e3):0);bestRechne(b);dgNeu();},dgSto(){for(const t in ENCH)for(const r of[5,6,7,8,9])eLager(s.dg,t,r);},
  dgEnchGib(){const e=+$('#dv-dgench').value;for(const id of Object.values(s.dg.eq)){const it=dgHat(s,id);if(it)it.e=e;}dgNeu();},
  dgEnchProbe(){const n=Math.floor(wert('dgenchn')),p=eCh(s),z=p.map(()=>0);verteile(n,p,(i,c)=>{z[i]+=c;});vertE='<p>Gewürfelt / angezeigt</p>'+p.map((x,i)=>zeile(EDR[i].n,`${kurz(z[i])} / ${kurz(n*x)}`)).join('');},
  dgKills(){s.dg.life.kills=wert('mkills');},mOres(){s.life.ores=wert('mkills');},
  dgScore(){s.dg.arena.best=wert('dgscore');},dgArenaNun(){const out=[];if(s.dg.ar)arenaEnde(s,out);arenaStart(s,wert('dgdiff'));arenaStep(s,31,out);melde(out);},dgVoll,
  geoden(){const m=s.mine;if(m.grid.length!==CFG.felder)fillGrid(s);for(let i=0;i<3;i++)m.grid[Math.floor(Math.random()*CFG.felder)]=mkGeode(m.at);},
  credPlus(){setze('credits',plus(s.credits,wert('erzn')));},credMinus(){setze('credits',s.credits-wert('erzn'));},
  verteilung(){const d=s.mine.at,n=1e5,z={};for(let i=0;i<n;i++){const k=mkTile(s,d).k;z[k]=(z[k]||0)+1;}
   verteilt=`<p>Tiefe ${d}: gewürfelt / angezeigt</p>`+tileChancen(s,d).map(([k,p])=>zeile(typeof k==='number'?ORES[k].n:FELDNAME[k],`${pz((z[k]||0)/n)} / ${pz(p)}`)).join('');},
  dmg(){setzeFaktor('dmg',wert('dmg'));},mineMax,mineWeg(){s.mine.up={};},
  forgePlus(id){s.mine.up[id]=Math.min(FORGE.find(u=>u.id===id).max,(s.mine.up[id]||0)+1);},forgeMinus(id){if((s.mine.up[id]||0)>1)s.mine.up[id]--;else delete s.mine.up[id];},
  event(id){startEvent(s,id);},eventEnde(){s.wth=null;},dauer(){TEST.dauer=Math.max(1,wert('dauer'));if(s.wth)s.wth.left=TEST.dauer;},dauerWeg(){TEST.dauer=0;},
  tempo(v){tempo=+v;},vor(v){const out=[],t=performance.now();advance(s,+v,out);melde(out.filter(e=>e.k==='rune'));toast(`${dur(+v)} vorgespult in ${Math.round(performance.now()-t)} ms`);},weg(v){offline(+v);},
  profil:ladeProfil
 };
 document.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b||dead)return;
  if(!ME.an&&!['panel','start'].includes(b.dataset.d))return;
  try{D[b.dataset.d](b.dataset.v);}catch(f){toast(f.message);}
  dgNeu();E=compute(s);if(ME.an)save();modus();globalThis.render();});
 document.addEventListener('keydown',e=>{if(e.key!==DEV_CFG.taste||e.repeat||dead||offen)return;e.preventDefault();D.panel();globalThis.render();});
 return ME;
})();
