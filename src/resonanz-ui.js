/* ==========================================================================
   OBERFLÄCHE ZU RESONANCE (ab Ascension 8): Mine Reforge, Erzvarianten, besondere Geoden, Companions, Unique Runes, Reinforcement, Dao Challenges, Logbuch.
   Steht vor ui.js: hier nur Definitionen, ausgeführt wird erst beim Rendern. Regeln in resonanz.js, companions.js, dao-challenges.js und ausbau.js.
   ========================================================================== */
/* ---- Bilder ----
   Companions und Eggs: linke Hälfte als Raster, acht Zeichen je Zeile, gespiegelt an der rechten Kante. 1 dunkel, 2 Grundfarbe, 3 hell, 4 Akzent, 5 weiß, 6 Auge.
   Der dunkle Rand entsteht von selbst. Neue Tiere brauchen nur einen Eintrag: [Farben dunkel, Grund, hell, Akzent], Raster. */
const PIX={
 slime:['1f6b4a 3cb878 8df0b4 d6ffd9','......33/....3322/...33222/..332222/..322622/.3222622/.3222222/.2222244/.1222222/11112222'],
 bat:['34285e 6a55a8 a28be0 ff9ab5','1....2.2/12..2222/122.2322/12222262/12222222/.1222245/..12.224/...1..22/......1.'],
 beetle:['5b6577 9aa8bb dfe8f2 6fd0ff','.....4../......42/....2222/...32261/..322221/1.322221/.1322221/1.222221/..122221/1..12221/.....111'],
 mole:['4d3a30 846553 b9947c ffb0a0','....2222/...32222/..322262/..322222/..222244/.2222254/42222222/44222222/42222222/..122222/..44.111'],
 wolf:['4a5266 808ba3 c3cddd e79aa8','..2...../..22..../..242.../..222222/..322222/.3226222/.3222233/..222333/..122366/...12333/....1233/......11'],
 moth:['6a4f8c c9a7f0 f5e6ff ffe07a','4...1.../.4...1../2222..22/23322.32/22432262/22222233/.2222233/..222223/.2243.22/.222...2/..1.....'],
 hare:['7a5a3d b98f62 e6c79a ffb3b3','...22.../..242.../..242.../..242.../..2422../...22222/..322222/..326222/..322244/..222255/...12225/.....122'],
 crab:['7a3038 c9525a ff9489 cfd8e4','44..2.../.44.26../44...6../.4..2222/..222222/..232222/1.222222/.1222222/1.122221/.1.1..1.'],
 golem:['4b4f5f 838a9c c2cad8 5fe3d0','....2222/....2332/....2622/.4..2222/2222..22/23222222/22.23244/22.22244/44.22222/44.12222/...222../...222../...111..'],
 fox:['2b6f8f 4fc3e8 b8f1ff ffffff','.2....../.22...../.242..../.2422222/.2222222/.3226222/..322222/..552225/...55556/....5555/......55'],
 drake:['5a3a24 a8693a e0a566 ffd36b','..4...../..44..../...42222/..222222/..326222/..222222/4.222332/44.23332/44423333/.4422333/..222.33/..1.1..1'],
 magpie:['20283c 46546e e6edf7 5fd0ff','.....222/....2222/....2622/....2244/..22.244/.2332555/22332555/2233.555/223..555/.2....55/......44/......4.'],
 raven:['1d1830 443a66 7768a8 c79bff','.....222/....2222/...22622/...22244/.2.22244/22222.24/23222222/23322222/2332.222/2.32..22/..2...22/.....4..'],
 stag:['4a3a26 87693f c7a268 8be06a','4..4..../4.44..../.44.4.../..44..../...4.222/.22.2222/..222622/...22222/...23322/....2332/....2366/.....233'],
 owl:['3c3566 6f66b8 b3acf0 ffd36b','.2....../.22...22/.2222222/.2555222/.2565522/.2555244/.2222244/22332222/23223322/22332233/.2222222/...4.4..'],
 salamander:['8a2d14 e0582a ffa45c ffe27a','.....222/....2222/...26222/...22222/4...2242/22.22422/.2222242/...22422/...22242/22222422/2..22242/4....222'],
 dragon:['6e1a22 c93a3a ff8a5c ffc64a','4......./44..4.../.4..44../2...4222/22..2222/222.2622/23222222/23322233/22322323/2.222332/...22333/...22.33/..14..1.'],
 koi:['8a4b2c f08a4b ffd0a0 f4f0ff','....22../..2222../.222544./.26244../.2222442/..222544/..244222/...22252/4..22544/44.2222./.4422.../..44....'],
 mammoth:['4f382a 8a6148 b98a6a f3e7cf','...22222/..222222/1.223222/11222222/11226222/11222222/1.222233/.4.22223/.4..2233/.44..223/..44..33/.......2'],
 griffin:['7a5a1e d6a53a ffe08a f4f0ff','......22/....2222/4...2262/44..2244/444..244/34442222/33442332/.3342332/..342222/....222./...22.2./...44.4.'],
 phoenix:['3c4fb0 6f8dff c3d3ff ffe27a','.......4/......42/4....222/42...262/442..224/34422222/33442332/.3342233/..332223/...3.222/....3.42/...3..4./..4...4.'],
 kraken:['3c1f66 7a45c0 b98cff ff8ad0','....2222/...22222/..223222/..222222/..226222/..226222/..222222/.2222222/2222.222/2..22.22/.2.2.2.2/22.2.2.2/4..4.4..'],
 lion:['8a5a1a e8b04a ffe3a0 ff8a3a','..44444./.4444444/44433222/44322222/44326222/44322233/44422336/44442333/.4444223/..444444/...44444/....44.4'],
 tortoise:['2c5a3c 4f9a5f a5dc9c c0914f','....2244/...24424/..244224/..422442/.2442444/.4224422/44444444/33333333/.3.33363/33..3333/3...3.33'],
 serpent:['1c1040 4a2f9a 8f6bff 7ffbe6','...22222/..222222/..226222/..222222/..122244/.1122333/.1422333/.1142333/..112333/...22333/..222233/.2222233/.1111111'],
 whale:['1d3a7a 3f73d6 9cc7ff fff2b0','.......4/.....4.4/......4./...22222/.2222222/22222222/22622222/22242222/25555555/.2555555/2.255555/22..2222'],
 leviathan:['0d4a56 1f93a0 7fe9e0 ffb35c','4......./.4..4.4./.44.4444/..422222/..222222/4.226622/44222222/.4222232/..223535/..222222/4.225353/44.22222/.4..1222'],
 guardian:['13454f 209b96 70f3cc cb7844','....4444/...42222/..422222/..426622/..442222/...44244/.3344444/33424422/32.44255/32.44225/3..42222/...44.44/...22.22/..444.44']};
// Zweifache Auflösung für Lichtkanten, Schatten und Augenreflexe.
function pixelArt(farben,raster){
 const [dark,base,light,accent]=farben.split(' '),mix=hexMix;
 const palette=['100d1c',dark,base,light,accent,'fffdf3','161222',mix(base,dark,.48),mix(light,base,.48),mix(accent,dark,.42),mix(light,'ffffff',.68)];
 const rows=raster.split('/').map(l=>{l=l.padEnd(8,'.').slice(0,8);return l+[...l].reverse().join('')});
 const h=rows.length*2,grid=Array.from({length:h+4},()=>Array(36).fill(null));
 for(let y=0;y<h;y++)for(let x=0;x<32;x++){
  const i=x>>1,j=y>>1,v=+rows[j][i];if(!v)continue;
  const edge=(dx,dy)=>!+rows[j+dy]?.[i+dx];
  let color=v;
  if(v===2)color=(x%2&&edge(1,0)||y%2&&edge(0,1)||x>22)?7:(!(y%2)&&edge(0,-1)||x<9)?8:2;
  if(v===3)color=x>17?8:(!(y%2)&&edge(0,-1))?10:3;
  if(v===4&&(y%2||x>23))color=9;

  grid[y+2][x+2]=color;
 }
 const paths={};
 // Augen behalten auch in der kleinen Slotansicht einen Lichtpunkt.
 rows.forEach((row,j)=>[...row].forEach((v,i)=>{
  if(v!=='6'||i===7||i===8||row[i-1]==='6'||rows[j-1]?.[i]==='6')return;
  const x=2+i*2,y=2+j*2;
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)grid[y+b][x+a-(i>8?1:0)]=a===0&&b===0?5:6;
 }));
 grid.forEach((row,y)=>row.forEach((v,x)=>{
  if(v===null){
   if(![[-1,0],[1,0],[0,1],[0,-1],[-1,-1],[1,1],[1,-1],[-1,1],[0,-2]].some(([a,b])=>grid[y+b]?.[x+a]>0))return;
   v=0;
  }
  row[x]=v;
 }));
 grid.forEach((row,y)=>{
  for(let x=0;x<row.length;){
   const v=row[x],start=x++;
   while(x<row.length&&row[x]===v)x++;
   if(v!==null)paths[v]=(paths[v]||'')+'M'+start+' '+y+'h'+(x-start)+'v1H'+start+'Z';
  }
 });
 return '<g shape-rendering="crispEdges" transform="translate(2 '+(46-(h+4)*1.25)+') scale(1.25)">'+Object.entries(paths).map(([v,d])=>'<path fill="#'+palette[v]+'" d="'+d+'"/>').join('')+'</g>';
}
const EGGPIX=[
 '......33/.....332/....3522/...35222/...32211/..322211/..322222/..322222/..324422/..122422/...12222/....1111',
 '.....3../.....33./......23/....3322/....3522/...35222/...32222/..322422/..322244/..342224/..324422/..122244/...12222/....1111',
 '......33/.....352/....3522/...35222/...32224/..322244/..322442/.3424422/.3244224/..322244/..122442/...14422/....1111',
 '.......4/......45/.....442/..4..322/..44.352/..243222/..123224/.4122245/.4422452/..142245/..124224/...12442/....1111',
 '.......4/....4.45/....4452/....1444/...35222/...32222/4.322224/54322245/45422452/.4542245/..144224/...14444/....1111',
 '.......4/....4.44/....4542/...44222/.4.42352/.4433522/..442224/4.322245/44322452/24422412/.2442242/..124424/...12444/....1111',
 '.....444/....4.../.....444/......../......33/.....352/4...3522/54..3224/55432245/45542451/.4554245/..454224/...14222/....1444'
];
const hexMix=(a,b,t)=>[0,2,4].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/* Unique Runes: gleiche Fassung für alle, eigenes Motiv je Rune */
const UNIBILD={excavation:'M10 16Q24 6 38 16L34 19Q24 13 14 19ZM22 15H26V38H22Z',eternity:'M24 24C14 10 6 20 12 28S22 30 24 24 34 14 38 21 34 34 24 24',dominion:'M9 17L16 24 24 11 32 24 39 17 35 35H13Z',fortune:'M24 23Q14 21 17 12 24 9 24 23 24 9 31 12 34 21 24 23 34 25 31 34 24 37 24 23 24 37 17 34 14 25 24 23',incubation:'M24 9Q37 21 33 32 24 42 15 32 11 21 24 9M16 25L21 21 25 27 32 22',prosperity:'M24 9L29 19 40 20 32 28 34 39 24 33 14 39 16 28 8 20 19 19Z',equilibrium:'M24 9V36M12 17H36M12 17L7 28H17ZM36 17L31 28H41ZM17 38H31',salvage:'M13 12L20 12 24 18 28 12 35 12 30 24 35 36 28 36 24 30 20 36 13 36 18 24Z',resonance:'M24 20V28M18 14V34M30 14V34M12 19V29M36 19V29',reliquary:'M14 20H34V37H14ZM12 20Q24 6 36 20ZM22 25H26V31H22Z',ascendant:'M24 8L36 22H29V30H19V22H12ZM17 34H31M20 39H28'};
function resArt(art,{path,pen,grad,ink,gold,violet,shine}){
 for(const id in PIX)art['c_'+id]=pixelArt(...PIX[id]);
 EGG.forEach((e,i)=>{const c=e.c.slice(1);art['egg'+i]=pixelArt([hexMix(c,'10081c',.5),c,hexMix(c,'ffffff',.55),['746077','ccff92','dbfcff','ffd6fd','fff4a8','ffc55a','ffdc83'][i]].join(' '),EGGPIX[i]);});
 for(const u of UNI){const c=u.c.slice(1),p=grad('uni'+u.id,'ffffff '+c+' '+hexMix(c,'10081c',.6)),linie=['eternity','equilibrium','resonance','incubation'].includes(u.id);
  art['u_'+u.id]=path('M24 1L35 5 45 15 47 27 40 40 24 47 8 40 1 27 3 15 13 5Z',p,ink,2)+path('M3 15L14 12L24 1L20 13L1 27ZM24 47L29 37L45 15L40 40Z','#17132c88')+
   path('M13 5L24 1L14 13L3 15ZM24 47L40 40L35 35Z','#fff9')+
   path('M24 6L37 12L42 25L36 37L24 42L12 37L6 25L11 12Z',grad('core'+u.id,hexMix(c,'171028',.56)+' 110e20'),ink,1.7)+
   '<g transform="translate(24 24) scale(.86) translate(-24 -24)">'+
   (linie?pen(UNIBILD[u.id],ink,6)+pen(UNIBILD[u.id],p,3.4):path(UNIBILD[u.id],p,ink,1.6))+"</g>"+shine(37,9,4);}
 GEO.forEach((g,i)=>{
  const c=g.c.slice(1),lit='#'+hexMix(c,'ffffff',.68),shade='#'+hexMix(c,'170f29',.66);
  const shard=(x,y,r,k)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+
   path('M0 0L-6 -5V-20L0 -29L6 -20V-5Z',g.c,ink,2)+path('M0 -28L5 -20L0 -17L-5 -20Z',lit)+
   path('M0 -17L5 -20V-6L0 -2Z',shade)+path('M-5 -19L-3 -18V-8L-5 -6Z','#ffffff')+'</g>';
  const clusters=[[[23,36,-25,.85],[23,36,21,1.05]],[[22,36,-41,.87],[26,36,41,.87],[24,35,0,1.12]],[[21,36,-53,.69],[29,36,53,.69],[20,35,-24,.98],[30,35,24,.98],[25,34,0,1.09]]];
  art['geo_'+g.id]=path('M3 32L9 16L25 10L40 17L46 33L37 43L20 47L7 41Z',shade,ink,2)+clusters[i].map(a=>shard(...a)).join('')+
   path('M3 30L13 26L21 34L31 31L40 24L46 32L37 43L20 47L7 41Z','#302c44',ink,2)+
   path('M4 31L13 27L21 35L13 34L8 40ZM22 35L31 32L40 25L37 35L29 37L21 45Z','#736e89')+
   pen('M14 28L21 35L31 32L39 26',lit,2)+shine(36,12,4);
 });
 art.reforge=path('M8 30H40L36 36H30V41H36V46H12V41H18V36H12Z',grad('amb','dfe8f2 8b97ab 3b4358'),ink,2)+path('M24 3L29 14 25 13 27 24H21L23 13 19 14Z',gold,ink,1.6)+shine(37,14,4);
 art.companion=art.c_fox;
}

/* ---- Mine Reforge ---- */
function vReforge(){const n=s.res.ref,max=refMax(s),R=n<max?REF[n]:null;
 return`<div class="lateCols res"><section class="pane"><div class="hero">${sym('reforge')}<span>Mine Reforge<strong>${n} / ${max}</strong></span></div>
 ${R?`${bar('ref')}<button class="gross" data-a="reforge"${refGeht(s)?'':' disabled'}>Reforge · ${kurz(R.c)} MC</button><p class="muted">Setzt nichts zurück</p>`:'<p class="mint">Alle Stufen erreicht</p>'}
 ${n>=GEO[0].ref?`<h3>Besondere Geoden</h3><div class="geoRow">${GEO.map((g,i)=>n<g.ref?'':`<div>${sym('geo_'+g.id)}<b>${kurz(s.res.geo[i])}</b><small style="color:${g.c}">${g.n}</small></div>`).join('')}</div>`:''}</section>
 <section class="pane">${REF.slice(0,max).map((r,i)=>i>n?`<div class="milestone">${sym('schloss')}<span>???<small>${kurz(r.c)} MC</small></span></div>`:`<div class="milestone ${i<n?'hit':'next'}">${sym(i<n?'ok':'reforge')}<span>${r.t.join('<br>')}<small>Reforge ${i+1}</small></span></div>`).join('')}</section></div>`;}

/* ---- Erzvarianten im Ore Index ---- */
const variMarken=['M10 1L17 9L10 19L3 9Z','M10 0L13 7L20 10L13 13L10 20L7 13L0 10L7 7Z','M12 1L2 12H8L6 19L18 7H12Z','M3 4L10 1L17 4V12L10 19L3 12ZM7 7V11L10 14L13 11V7Z'];
const variBild=(k,i,cls='')=>`<span class="vbild v${i} ${cls}">${erz(k)}<svg aria-hidden="true" viewBox="-2 -2 24 24" style="position:absolute;bottom:0;right:0;width:42%;height:42%;pointer-events:none"><path d="${variMarken[i]}" fill="${VARI[i].c}" fill-rule="evenodd" stroke="#120e20" stroke-width="2"/></svg></span>`;
const variDa=s=>resDa(s)&&s.res.ref>=VARI[0].ref;
/* Vier kleine Felder je Karte, noch nicht freigeschaltete Varianten fehlen */
function variLeiste(k){if(k==='s'||!variDa(s))return'';return`<div class="vleiste">${VARI.map((v,i)=>{const n=s.res.erz[i][k];return s.res.ref<v.ref&&!n?'':`<span class="${n?'':'leer'}" title="${v.n}${n?'':': noch nicht gefunden'}">${variBild(k,i)}<small style="color:${n?v.c:''}">${n?kurz(n):v.n}</small></span>`;}).join('')}</div>`;}
function variKopf(){if(!variDa(s))return'';const max=ORES.filter(o=>(o.asc||0)<=s.asc).length;
 return`<div class="vkopf">${VARI.map((v,i)=>s.res.ref<v.ref?'':`<div class="pane"><b style="color:${v.c}">${v.n}</b><span>${variArten(s,i)} / ${max}</span><small>${KEYTXT[v.key]} ×${mal(1+v.je*variArten(s,i))}</small><small class="muted">1 / ${kurz(1/variChance(s,i))} je Erz</small></div>`).join('')}</div>`;}

/* ---- Unique Runes ---- */
let uniWahl=null;const slotReihe=n=>[0,1,2,3].slice(0,Math.max(3,n));
const XTXT={hits:'Treffer je Angriff',kills:'Multi-Kill',skip:'Multi-Stage',index:'Ore Index',egg:'Egg Drop Rate',hatch:'Hatch Speed',cxp:'Companion XP',anc:'Ancient Drop Rate',scrap:'Scrap',tok:'Enchant Stones',vari:'Erzvarianten',geode:'Besondere Geoden',yin:'Yin',yang:'Yang',yl:'Yin- und Yang-Luck',ys:'Yin- und Yang-Speed',cond:'Condensed Dust',oc:'Overcap',alv:'Ancient Level MAX',clv:'Companion Level MAX',stage:'Stage MAX'};
/* [Schlüssel, Name, Wert] aller Boni einer Quelle {m, d, x} */
function resZeilen(b){const l=[];for(const k in b.m||{})l.push([k,KEYTXT[k],'×'+mal(b.m[k])]);for(const k in b.d||{})l.push([k,k in BD_DGN?(BD_DGN[k].startsWith('Dungeon')?'':'Dungeon ')+BD_DGN[k]:k,'×'+mal(b.d[k])]);
 for(const k in b.x||{})if(k!=='tief'&&b.x[k]!==1||XPLUS.includes(k))l.push([k,XTXT[k]||k,k==='index'?'+'+prozent(b.x[k]):XPLUS.includes(k)?'+'+b.x[k]:'×'+mal(b.x[k])]);return l;}
const resListe=b=>`<ul class="rboni">${resZeilen(b).map(([k,n,w])=>`<li class="c${BONUSFARBE[k]??'f'}"><b>${n}</b><span>${w}</span><small></small></li>`).join('')}</ul>`;
/* Bezahlte Rolls je Sekunde, wie bei den Runes: nur solange die ausgewählten Packs rollen */
const uniZeit=u=>E.rps>0&&s.pools.some(i=>packGeld(s,i)>=POOLS[i].preis[1])?u.x0/E.rps:null;
function vUnique(){const u=s.res.uni,sl=uniSlots(s);if(!uniWahl)uniWahl=u.eq[0]||UNI[0].id;const w=UNII[uniWahl],hat=!!u.hat[uniWahl],an=u.eq.includes(uniWahl);
 return`<div class="uni"><div class="uniSlots${sl>3?' vier':''}">${slotReihe(sl).map(i=>{const id=u.eq[i];return i>=sl?`<div class="uslot zu">${sym('schloss')}</div>`:id?`<button class="uslot" style="--c:${UNII[id].c}" data-a="uniWahl" data-v="${id}">${sym('u_'+id)}<b>${UNII[id].n}</b></button>`:'<div class="uslot">Frei</div>';}).join('')}</div>
 <div class="unimain"><div class="rgitter">${UNI.map(r=>`<button class="rune${u.hat[r.id]?'':' zu'}" style="--c:${r.c}" data-a="uniWahl" data-v="${r.id}" aria-pressed="${uniWahl===r.id}">${u.hat[r.id]?sym('u_'+r.id,'gem'):sym('frage','gem')}<b>${u.hat[r.id]?r.n:'???'}</b>${u.eq.includes(r.id)?sym('ok','uok'):''}</button>`).join('')}</div>
 <div class="rdetail" style="--c:${w.c}">${hat?sym('u_'+w.id,'gem'):sym('frage','gem')}<h3>${hat?w.n:'???'}</h3><dl>${dz('Aktuelle Chance','1 / '+kurz(w.x0))}${hat?'':dz(`<span tabindex="0" ${tip('eta')}>Ø Zeit bis Drop</span>`,etaZeit(uniZeit(w)),'eta')}</dl>${hat?resListe(w)+`<button class="gross pp" data-a="uniAn" data-v="${w.id}">${an?'Herausnehmen':'Einsetzen'}</button>`:''}</div></div></div>`;}

/* ---- Companions ---- */
let compWahl=null,compSicht='brut';
const cBild=(id,cls='')=>sym('c_'+id,'pix '+cls),eBild=(r,cls='')=>sym('egg'+r,'pix '+cls);
/* Siege samt Multi-Kill je Sekunde auf der jetzigen Stage */
function dgRate(s){const g=s.dg;if(g.ar)return 0;const f=farmSumme(g);return f.kills>0?f.kills*(dgW(s).kills||1):0;}
function vComp(){const g=s.dg,C=g.comp,sl=compSlots(s),hs=hatchSlots(s);if(!compWahl||!C.hat[compWahl])compWahl=C.eq[0]||Object.keys(C.hat)[0]||null;
 const eggs=C.egg.some(n=>n)||C.slot.some(x=>x)||C.eN.some(n=>n);
 return`<div class="dgkampf gleich comp"><section class="pane"><div class="cteam${sl>3?' vier':''}">${slotReihe(sl).map(i=>{const id=C.eq[i];return i>=sl?`<div class="cslot zu">${sym('schloss')}</div>`:id?`<button class="cslot" style="--r:${EGG[COMPI[id].r].c}" data-a="compWahl" data-v="${id}">${cBild(id)}<small>Lv. ${C.hat[id].lv}</small></button>`:'<div class="cslot">Frei</div>';}).join('')}</div>
 <h3>Eggs</h3>${eggs?`<div class="ceggs">${EGG.map((e,r)=>C.eN[r]||C.egg[r]?`<button class="ditem" style="--r:${e.c}" data-a="eggLegen" data-v="${r}"${C.egg[r]&&C.slot.slice(0,hs).some(x=>!x)?'':' disabled'} aria-label="${e.n} Egg ausbrüten">${eBild(r)}<small>${kurz(C.egg[r])}</small></button>`:'').join('')}</div>`:`<div class="cleer">${eBild(0)}<p class="muted">Eggs fallen im Dungeon</p></div>`}
 <div class="cbrut">${[0,1,2].map(i=>{const x=C.slot[i];if(i>=hs)return`<div class="cbz zu">${sym('schloss','mini')}<small>Hatch-Slot ${i+1}</small></div>`;return x?`<div class="cbz" style="--r:${EGG[x.r].c}">${eBild(x.r,x.k/eggKills(x.r)>.75?'wackel':'')}<div>${breit('hatch:'+i,`${kurz(Math.min(x.k,eggKills(x.r)))} / ${kurz(eggKills(x.r))} Siege`)}</div><button class="klein" data-a="eggRaus" data-v="${i}" aria-label="Egg herausnehmen, der Fortschritt geht verloren">✕</button></div>`:'<div class="cbz leer"><small>Leer</small></div>';}).join('')}</div>
 ${mi(s,'chA')?`<div class="fuseTitle"><h3>Auto Hatch</h3>${wk('chAuto',C.auto?'':'1',C.auto?'An':'Aus',C.auto,' class="klein"')}</div>${mi(s,'chW')?`<div class="wahl">${EGG.map((e,r)=>`<button style="color:${e.c}" data-a="chArt" data-v="${r}" aria-pressed="${!!C.an[r]}">${e.n}</button>`).join('')}</div><div class="wahl"><small>Zuerst</small>${wk('chFolge',1,'Seltenste',C.folge)}${wk('chFolge',0,'Häufigste',!C.folge)}</div>`:''}`:''}</section>
 <section class="pane"><div class="fuseTitle"><h3>Sammlung</h3><span>${compZahl(g)} / ${COMP.length}</span></div><div class="cgrid">${COMP.map(c=>{const x=C.hat[c.id];return x?`<button class="ditem" style="--r:${EGG[c.r].c}" data-a="compWahl" data-v="${c.id}" aria-pressed="${compWahl===c.id}" aria-label="${c.n}">${cBild(c.id)}<small>Lv. ${x.lv}${x.n?` · +${kurz(x.n)}`:''}</small>${C.eq.includes(c.id)?sym('ok','dlock'):x.f?sym('schloss','dlock'):''}</button>`:`<div class="ditem leer" style="--r:${EGG[c.r].c}">${cBild(c.id)}</div>`;}).join('')}</div>
 ${compWahl?compDetail(compWahl):''}
 <dl class="fliste dgwerte">${dgZeile('Companion XP',kurz(C.xp))}</dl><div class="wahl"><button data-a="compAlle"${COMP.some(c=>C.hat[c.id]&&C.hat[c.id].n&&!C.hat[c.id].f&&!c.u)?'':' disabled'}>Alle Duplikate in XP</button></div>
 ${mi(s,'cav')?`<div class="wahl"><small>Duplikate von selbst in XP bis</small>${wk('compAv',0,'Aus',!C.av)}${EGG.map((e,r)=>`<button style="color:${e.c}" data-a="compAv" data-v="${r+1}" aria-pressed="${C.av===r+1}">${e.n}</button>`).join('')}</div>`:''}</section></div>`;}
function compDetail(id){const C=s.dg.comp,c=COMPI[id],x=C.hat[id],voll=x.lv>=compMax(),j=compWerte(c,x.lv),n=compWerte(c,Math.min(compMax(),x.lv+1)),p=voll?0:compPreis(id,x.lv),an=C.eq.includes(id),a=resZeilen(j),b=resZeilen(n);
 return`<div class="cdetail dgdetail" style="--r:${EGG[c.r].c}"><div class="ditemkopf">${cBild(id)}<div><h3>${c.n}</h3><p>${EGG[c.r].n}${c.u?', Unique':''}, Level ${x.lv} / ${compMax()}</p></div></div>
 <dl class="fliste dgwerte">${a.map(([k,t,w],i)=>dgZeile(t,w,!voll&&b[i][2]!==w?` <i class="mint">→ ${b[i][2]}</i>`:'')).join('')}</dl>
 <div class="wahl"><button data-a="compAn" data-v="${id}">${an?'Ablegen':'Mitnehmen'}</button><button data-a="compLv" data-v="${id}"${!voll&&C.xp>=p?'':' disabled'}>${voll?'Level MAX':`Level auf <small>${kurz(p)} XP</small>`}</button>${c.u?'':`<button data-a="compXP" data-v="${id}"${x.n&&!x.f?'':' disabled'}>Duplikate in XP${x.n?` <small>+${kurz(Math.round(compXPWert(id)*x.n))}</small>`:''}</button><button data-a="compFest" data-v="${id}" aria-pressed="${!!x.f}">${x.f?'Geschützt':'Schützen'}</button>`}</div></div>`;}

/* ---- Reinforcement ---- */
const rfText=rf=>rf?` <em class="rf">${RF.n[rf]}</em>`:'';
function vReinforce(it){if(!rfDa(s)||!behaeltE(it))return'';const r=it.rf||0,voll=r>=RF.max;if(voll)return'<h3>Reinforcement</h3><p class="mint">V · MAX</p>';
 const a=[eWirkt(it.t,it.e,r),...eMain(it.t,it.e,r)],b=[eWirkt(it.t,it.e,r+1),...eMain(it.t,it.e,r+1)];
 return`<h3>Reinforcement</h3><dl class="fliste dgwerte">${dgZeile('Stufe',`${RF.n[r]||'–'} → ${RF.n[r+1]}`)}${a.map((t,i)=>{const p=t.lastIndexOf(' ');return dgZeile(t.slice(0,p),`${t.slice(p+1)} → <i class="mint">${b[i].slice(b[i].lastIndexOf(' ')+1)}</i>`);}).join('')}</dl><button class="gross" data-a="rfAuf"${rfGeht(s,it)&&!s.dg.ea.an?'':' disabled'}>Reinforce <b>${kurz(rfPreis(it))}</b> ${sym('dtok','mini')}</button>`;}

/* ---- Dao Challenges (Reiter in Yin & Yang) ----
   dcLauf ist der laufende Versuch und lebt nur hier. Er steht still, solange die Ansicht nicht offen ist. */
let dcLauf=null,dcNr=0,dcZeiger=false,dcVor=null;
const DCTXT={balance:['Halte den Punkt im hellen Feld',['Yin','Yang']],flow:['Führe den Punkt ins Ziel und halte ihn dort',['Yin','Halten','Yang']],mirror:['Merken und wiederholen',['Yin','Yang']],control:['Sei beim Ablauf im Ziel',['Yin','Yang']]};
const dcOffenTab=()=>tab==='yin'&&yyPage===6&&!offen&&!document.hidden;
const daoName=i=>i<DAOCH.length?'Dao '+(YIN.ziel.length+1+i):'Zenith '+(i-DAOCH.length+1),daoWas=i=>DAOCH[i%DAOCH.length];
function vDaoCh(){const d=s.res.dao,r=dcLauf;if(r&&!r.ende){const[t,k]=DCTXT[r.art];
  return`<div class="yy"><div class="yycard dcspiel"><h2>${r.i>=DAOCH.length?sym("zenTrial","mini"):""}${daoName(r.i)} · ${daoWas(r.i).n}</h2><p>${t}</p><div class="dcfeld" data-eigen="dc${dcNr}-${r.k}"></div>
  <div class="dcknopf n${k.length}">${k.map((n,j)=>{const a=k.length===3?[0,2,1][j]:j;return`<button class="gross s${a}" data-a="dcT" data-dc="${a}" data-v="${a}">${n}</button>`;}).join('')}</div><button class="klein" data-a="dcAb">Abbrechen</button></div></div>`;}
 return`<div class="yy">${r?`<div class="yycard dcende"><h2>${r.ende===1?`${daoName(r.i)} geschafft`:'Nicht geschafft'}</h2>${r.ende===1?'':`<button class="klein" data-a="dcStart" data-v="${r.i}">Nochmal</button>`}</div>`:''}
 <div class="dcliste">${DAOCH.map((c,i)=>{const hat=i<d.n,frei=daoFrei(s,i);return`<section class="yycard${hat?' hat':frei?' jetzt':' zu'}"><h2>${daoName(i)}${hat||frei?` <span>${c.n}</span>`:''}</h2>${hat||frei?`<div class="dcboni">${resZeilen(c).map(([,n,w])=>`<div><span>${n}</span><strong>${w}</strong></div>`).join('')}</div>`:sym('schloss')}
 ${hat?`<small>Beste Zeit ${dur(d.b[i])}</small>`:d.v[i]?`<small>${d.v[i]} ${d.v[i]===1?'Versuch':'Versuche'}</small>`:''}${hat||frei?`<button class="klein" data-a="dcStart" data-v="${i}">${hat?'Nochmal':'Starten'}</button>`:''}</section>`;}).join('')}</div>${zenDa(s)&&d.n>=DAOCH.length?`<h3 class="dcz">${sym("zenTrial","mini")} Zenith Challenges <span>${d.m} / ${DAOCH.length}</span></h3><div class="dcliste">${DAOCH.map((c,j)=>{const i=j+DAOCH.length,hat=j<d.m,frei=daoFrei(s,i);return`<section class="yycard${hat?' hat':frei?' jetzt':' zu'}"><h2>${c.n}</h2>${hat||frei?'':sym('schloss')}${hat?`<small>Beste Zeit ${dur(d.b[i])}</small>`:d.v[i]?`<small>${d.v[i]} ${d.v[i]===1?'Versuch':'Versuche'}</small>`:''}${hat||frei?`<button class="klein" data-a="dcStart" data-v="${i}">${hat?'Nochmal':'Starten'}</button>`:''}</section>`;}).join('')}</div>`:''}</div>`;}
/* Anzeige des Versuchs, einmal je Bild. Baut das Feld neu, wenn render() es geleert hat. */
function dcBild(ms){const r=dcLauf;if(!r||r.ende)return;if(!dcOffenTab()){r.pause=.8;return;}
 // Nach einer Pause und zu Beginn läuft kurz nichts, damit niemand überrascht wird
 if(r.pause>0)r.pause-=ms/1000;else{const k=r.k;dcTick(s,r,ms/1000);dcNach(r,k);if(r.ende)return;}
 const w=$('.dcfeld');if(!w)return;const p=r.p,put1=(q,t)=>{const e=w.querySelector(q);if(e&&e._t!==t){e._t=t;e.textContent=t;}},st=(q,t)=>{const e=w.querySelector(q);if(e&&e._s!==t){e._s=t;e.setAttribute('style',t);}};
 if(!w.firstChild)w.innerHTML=`<div class="dckopf"><span class="dcl"></span><span class="dcp"></span><span class="dcz"></span></div><span class="dcbar"><i></i></span>`+(r.art==='mirror'?'<div class="dcart"></div><div class="dcfolge"></div>':'<div class="dcbahn"><u></u><b></b></div><span class="dcbar klein2"><i></i></span><div class="dcinfo"></div>');
 w.classList.toggle('fehler',r.fehler>0);put1('.dcl','♥'.repeat(Math.max(0,r.leben+1)));put1('.dcz',dur(r.t));put1('.dcp',r.art==='balance'?`${Math.floor(p.ist)} / ${p.soll} s`:`${p.ist} / ${p.soll}`);
 st('.dcbar i',`width:${Math.min(100,100*(r.art==='flow'?(p.ist+p.h/p.hs):p.ist)/p.soll).toFixed(1)}%`);
 if(r.art==='mirror'){put1('.dcart',['Gleich','Yin und Yang vertauscht','Rückwärts'][p.art]);const z=p.zeigt,h=(z>=0?p.f.map((a,i)=>`<i class="${i===z&&p.zt<.6?'s'+a+' an':''}"></i>`):p.f.map((_,i)=>`<i class="${i<p.ein.length?'s'+p.ein[i]+' an':i===p.ein.length?'dran':''}"></i>`)).join('');const e=w.querySelector('.dcfolge');if(e._t!==h){e._t=h;e.innerHTML=h;}return;}
 const auf=x=>r.art==='flow'?x*100:(x+1)*50,mitte=r.art==='balance'?p.m:p.z,br=r.art==='flow'?p.w*200:p.w*100,drin=r.art==='balance'?Math.abs(p.x-p.m)<=p.w:Math.abs(p.x-p.z)<=p.w;
 st('.dcbahn u',`left:${(auf(mitte)-br/2).toFixed(2)}%;width:${br.toFixed(2)}%`);st('.dcbahn b',`left:${auf(p.x).toFixed(2)}%`);w.classList.toggle('drin',drin);
 st('.klein2 i',`width:${(r.art==='flow'?100*p.h/p.hs:r.art==='control'?100*p.t/p.takt:0).toFixed(1)}%`);
 put1('.dcinfo',r.art==='control'?`${Math.ceil(p.t)} s · ${p.n} ${p.n===1?'Wechsel':'Wechsel'} übrig`:r.art==='flow'?`${Math.ceil(p.rest)} s für dieses Ziel`:'');
 for(const b of document.querySelectorAll('[data-dc]')){const an=String(+b.dataset.dc===p.a);if(b.getAttribute('aria-pressed')!==an)b.setAttribute('aria-pressed',an);}}
function dcNach(r,k){if(r.ende){if(r.ende===1){toast(`${daoName(r.i)} geschafft`);save();}renderBald();}else if(r.k!==k){r.pause=1;renderBald();}}
function dcEingabe(a){const r=dcLauf;if(!r||r.ende||r.pause>0||!dcOffenTab())return;const k=r.k;dcTipp(s,r,a);dcNach(r,k);}
document.addEventListener('pointerdown',e=>{dcZeiger=false;const b=e.target.closest('[data-dc]');if(!b||e.button)return;dcZeiger=true;dcEingabe(+b.dataset.dc);});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>setTimeout(()=>{dcZeiger=false;}));
document.addEventListener('keydown',e=>{const a={ArrowLeft:0,ArrowRight:1,ArrowDown:2,ArrowUp:2}[e.key];if(a===undefined||!dcLauf||dcLauf.ende||!dcOffenTab())return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dcEingabe(a);});

/* ---- Ziele, Marken, Meldungen ---- */
/* Nächstes Ziel ab Ascension 8. Vor Ascension 9 ihre am wenigsten erfüllte Bedingung, danach Siegel und Eternity im Wechsel, zuletzt reihum, was noch offen ist. */
/* Der Wert, der bei der nächsten Eternity am weitesten fehlt, gemessen in Größenordnungen */
function ewFehlt(s){let b=null,f=0;for(const w of ETERNITY.werte){const p=ewPreis(w,s.ewig),d=Math.log10(p/(1+ewHat(s,w.k)));if(d>f){f=d;b=w;}}return b;}
/* Das offene Siegel mit dem meisten Fortschritt samt seiner schwächsten Bedingung */
function siegelNah(s){let b=null,m=-1;for(const z of SIEGEL){if(siegelHat(s,z.id))continue;const x=siegelStand(s,z).sort((a,b)=>a[3]-b[3])[0];if(x[3]>m){m=x[3];b=[z.n,x[1],x[2],x[0]];}}return b;}
function resZiel(){if(!resDa(s))return null;const a=ASC[s.asc],n=s.res.ref;
 if(!n)return['Mine Reforge 1',s.credits,REF[0].c,'MC'];
 if(s.yy.rang>=YIN.ziel.length&&s.res.dao.n<DAOCH.length&&(!a||s.res.dao.n<3))return[daoName(s.res.dao.n),s.res.dao.n,DAOCH.length,'Dao Challenges'];
 if(zenDa(s)){const w=ewVoll(s)?null:ewFehlt(s);if(w)return[`${ETERNITY.n} ${s.ewig+1}: ${ewName(w.k)}`,ewHat(s,w.k),ewPreis(w,s.ewig),''];if(!a||siegelZahl(s)<a.siegel){const x=siegelNah(s);if(x)return x;}}
 if(a)return null;
 const l=[];if(n<refMax(s))l.push(['Mine Reforge '+(n+1),s.credits,REF[n].c,'MC']);if(s.dg.rb<RB.max)l.push(['Dungeon Rebirth '+(s.dg.rb+1),s.dg.max,rbStage(s.dg),'Stage']);
 const c=compZahl(s.dg),u=uniZahl(s),e=INDEXKEYS.length?VARI.reduce((x,_,i)=>x+variArten(s,i),0):0;if(u<UNI.length)l.push(['Unique Runes',u,UNI.length,'Runen']);if(c<COMP.length)l.push(['Companions',c,COMP.length,'Companions']);if(e<ORES.length*VARI.length)l.push(['Erzvarianten',e,ORES.length*VARI.length,'Funde']);
 const lv=compLevelSumme(s.dg);if(!l.length&&lv<COMP.length*compMax())l.push(['Companion Level',lv,COMP.length*compMax(),'Level']);return l[0]||null;}
function resEvent(e){
 if(e.k==='vari'){if(e.neu&&(e.i>1||s.mine.at===s.mine.d))toastSammel('vari',`${VARI[e.i].n} ${ORES[e.o].n} gefunden`,e.i);else if(e.i===3)toastSammel('vari',`${VARI[e.i].n} ${ORES[e.o].n}`,e.i);}
 else if(e.k==='geo2')toastSammel('geo2',`${GEO[e.i].n} geöffnet`,e.i);
 else if(e.k==='siegel')toast(`${SIEGELI[e.id].n} erreicht`);
 else if(e.k==='uni')toast(`Unique Rune: ${UNII[e.id].n}`);
 else if(e.k==='egg'){if(e.r>=3||s.dg.comp.eN.reduce((a,b)=>a+b,0)<4)toastSammel('egg',`${EGG[e.r].n} Egg gefunden`,e.r);}
 else if(e.k==='comp'){if(e.neu)toastSammel('comp',`${COMPI[e.id].n} ist geschlüpft`,COMPI[e.id].r);}
 else return false;return true;}

const RESACT={
 reforge(){const i=s.res.ref;if(reforge(s)){toast(`Mine Reforge ${i+1}`);save();}},
 uniWahl(d){uniWahl=d.v;},uniAn(d){uniSetzen(s,d.v);},
 compWahl(d){compWahl=d.v;if(innerWidth<=900)setTimeout(()=>$('.cdetail')?.scrollIntoView({block:'nearest'}));},
 eggLegen(d){const i=s.dg.comp.slot.findIndex((x,j)=>!x&&j<hatchSlots(s));if(i>=0)eggLegen(s,i,+d.v);},eggRaus(d){const x=s.dg.comp.slot[+d.v];if(!x)return;const tat=()=>eggRaus(s,+d.v);if(x.k<eggKills(x.r)*.1)return tat();dialog({titel:'Egg herausnehmen?',ja:'Herausnehmen',text:'<p>Der Hatch-Fortschritt geht verloren, das Egg bleibt.</p>',tat});},
 compAn(d){compSetzen(s,d.v);},compLv(d){compLevel(s,d.v);},compXP(d){const n=compXP(s,d.v);if(n)toast(`+${kurz(n)} Companion XP`);},compFest(d){compSchutz(s,d.v);},
 compAlle(){const n=compAlleXP(s);if(n)toast(`+${kurz(n)} Companion XP`);},compAv(d){s.dg.comp.av=+d.v;},
 chAuto(d){s.dg.comp.auto=d.v?1:0;},chArt(d){const a=s.dg.comp.an;a[+d.v]=a[+d.v]?0:1;},chFolge(d){s.dg.comp.folge=+d.v;},
 rfAuf(){const it=eWahl();if(it&&reinforce(s,it.id))toast(`${EDR[it.e-1].n} ${ENCH[it.t].n} ${RF.n[it.rf]}`);},
 rbBis(d){if(RBBIS.includes(+d.v))s.dg.rbBis=+d.v;},
 dcStart(d){const r=dcStart(s,+d.v);if(r){r.pause=1.2;dcLauf=r;dcNr++;$('#inhalt').scrollTop=0;}},dcAb(){if(dcLauf&&!dcLauf.ende){s.res.dao.z[dcLauf.i]=plus(s.res.dao.z[dcLauf.i],dcLauf.t);dcLauf=null;}},
 dcT(d){if(dcZeiger){dcZeiger=false;return;}dcEingabe(+d.v);}
};

/* ---- Logbuch ---- */
const logListe=a=>`<dl class="fliste dgwerte">${a.map(([n,v])=>dgZeile(n,v)).join('')}</dl>`,wannT=t=>t?dur(t):'–';
function logErze(){const r=s.res,z=ORES.map((o,k)=>[o,k]).filter(([,k])=>VARI.some((_,i)=>r.erz[i][k]));
 return`<div class="lateCols"><section class="pane"><h3>Mine Reforge</h3>${logListe(REF.map((x,i)=>i<r.ref?[`Reforge ${i+1}`,wannT(r.refT[i])]:null).filter(Boolean))||''}<h3>Besondere Geoden</h3>${logListe(GEO.map((g,i)=>r.ref<g.ref?null:[`<span style="color:${g.c}">${g.n}</span>`,`${kurz(r.geo[i])} · 1 / ${kurz(1/geoChance(s,i))} je Geode`]).filter(Boolean))}${r.gfund?logListe([['Letzter Fund',`${GEO[r.gfund[0]].n}, ${dur(r.gfund[1])}`]]):''}
 ${r.ref>=GEO[0].ref?`<h3>Inhalt</h3>${logListe(GEO.map(g=>r.ref<g.ref?null:[g.n,`${g.zahl===1?'1 Rune':g.zahl+' Runen'} · ${g.art==='neu'?'neue seltene':'seltenste je Pack'} · ${g.min} min Rolls`]).filter(Boolean))}`:''}</section>
 <section class="pane"><h3>Erzvarianten</h3>${logListe(VARI.map((v,i)=>r.ref<v.ref?null:[`<span style="color:${v.c}">${v.n}</span>`,`${kurz(variMenge(s,i))} · 1 / ${kurz(1/variChance(s,i))}`]).filter(Boolean))}${r.fund?logListe([['Letzter besonderer Fund',`${VARI[r.fund[0]].n} ${ORES[r.fund[1]].n}, ${dur(r.fund[2])}`]]):''}
 ${z.length?`<div class="dgscroll"><table class="erzt"><thead><tr><th>Erz</th>${VARI.map(v=>`<th style="color:${v.c}">${v.n}</th>`).join('')}</tr></thead><tbody>${z.map(([o,k])=>`<tr><td>${o.n}</td>${VARI.map((_,i)=>`<td>${r.erz[i][k]?kurz(r.erz[i][k]):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}</section></div>`;}
function logComp(){const C=s.dg.comp;return`<div class="lateCols"><section class="pane"><div class="dgscroll"><table class="erzt"><thead><tr><th>Egg</th><th>Chance je Loot-Roll</th><th>Gefunden</th><th>Geschlüpft</th><th>Siege</th></tr></thead><tbody>${EGG.map((e,r)=>`<tr><td style="color:${e.c}">${e.n}</td><td>1 / ${kurz(1/eggChance(s,r))}</td><td>${kurz(C.eN[r])}</td><td>${kurz(C.hN[r])}</td><td>${kurz(eggKills(r))}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="pane">${logListe([['Stage',s.dg.stufe],['Loot-Rolls je Sieg',kommaZ(ancVersuche(s))],['Companions',`${compZahl(s.dg)} / ${COMP.length}`],['Level insgesamt',compLevelSumme(s.dg)],['Companion XP erhalten',kurz(C.xpG)],['Siege im Hatch',kurz(C.k)]])}</section></div>`;}
function logUni(){const u=s.res.uni;return`<section class="pane">${logListe([['Bezahlte Rolls',kurz(u.rolls)],['Je Sekunde beim Rollen',kurz(E.rps)],['Gefunden',`${uniZahl(s)} / ${UNI.length}`]])}<div class="dgscroll"><table class="erzt"><thead><tr><th>Rune</th><th>Chance</th><th>Ø Zeit bis Drop</th><th>Gefunden</th></tr></thead><tbody>${UNI.map(r=>`<tr><td style="color:${u.hat[r.id]?r.c:''}">${u.hat[r.id]?r.n:'???'}</td><td>1 / ${kurz(r.x0)}</td><td>${u.hat[r.id]?'–':etaZeit(uniZeit(r))}</td><td>${u.hat[r.id]?dur(u.hat[r.id]):'–'}</td></tr>`).join('')}</tbody></table></div><p class="muted">Rune Luck wirkt hier nicht. Mehrere offene Packs zählen einmal.</p></section>`;}
function logDao(){const d=s.res.dao;return`<section class="pane"><div class="dgscroll"><table class="erzt"><thead><tr><th>Dao</th><th>Versuche</th><th>Beste Zeit</th><th>Zeit insgesamt</th></tr></thead><tbody>${[...DAOCH,...DAOCH].map((c,i)=>(i<DAOCH.length?i>d.n:!d.v[i])?'':`<tr><td>${daoName(i)} · ${c.n}</td><td>${d.v[i]}</td><td>${d.b[i]?dur(d.b[i]):'–'}</td><td>${dur(d.z[i])}</td></tr>`).join('')}</tbody></table></div></section>`;}
const logReinforce=()=>rfDa(s)?`<section class="pane"><h3>Reinforcement</h3>${logListe([['Stufen gekauft',s.dg.rfS.n],['Enchant Stones ausgegeben',kurz(s.dg.rfS.tok)],['Getragen',`${rfSumme(s)} / ${SLOTS.length*RF.max}`]])}</section>`:'';
const logRueck=()=>s.res&&s.res.rueck.length?`<section class="pane"><h3>Rückkehr zur Bestmarke</h3>${logListe(s.res.rueck.slice(-10).reverse().map(([r,t])=>[`Rebirth ${r}`,dur(t)]))}</section>`:'';
