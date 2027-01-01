/* ==========================================================================
   OBERFLÄCHE FÜR DAO TREE, HARMONY RIVER, ETERNITY UND DIE NEUEN SELTENEN RUNEN.
   Steht vor ui.js: hier nur Definitionen, ausgeführt wird erst beim Rendern. Regeln und Zahlen stehen in dao-tree.js, eternity.js und ausbau.js.
   ========================================================================== */
/* Späte Runen: geschliffener Rand, dunkle Fassung und ein eigenes Motiv pro Fund. */
function spaetArt(art,{path,pen,oval,pos,spin,grad,ink,gold,teal,violet,star,shine}){
 const motifs=[
 ['0_8','b6f26b','M10 15L19 21 24 10 29 21 38 15 34 31 14 31ZM15 34H33','M21 25L24 21 27 25 24 29Z'],
 ['0_9','4fd18a','M11 23L18 16 15 16 24 8 33 16 30 16 37 23 32 27 26 26 26 31 34 36 24 34 14 36 22 31 22 26 16 27Z','M24 28V15M24 23L17 20M24 21L30 17'],
 ['1_8','479cf9','M38 17C22 0 3 21 17 30Q25 34 29 26C18 30 17 14 38 17M10 31C26 48 45 27 31 18Q23 14 19 22C30 18 31 34 10 31','M21 24L24 21 27 24 24 27Z'],
 ['1_9','39d5e8','M24 8L29 16H26V25Q33 24 33 19H30L35 13 38 20H36Q36 27 26 29V38H22V29Q12 27 12 20H10L13 13 18 19H15Q15 24 22 25V16H19Z','M20 32H28'],
 ['2_8','ffa94d','M10 20H30L38 17Q37 25 28 26L26 30 33 34H14L21 30 19 27Q11 27 10 20','M17 17L15 12M23 15L25 9M30 16L33 13'],
 ['2_9','ff5541','M10 34L19 16 24 20 29 13 39 34 29 30 25 35 17 31Z','M26 8L20 23H26L22 38 32 20H26L31 8'],
 ['3_8','ff9df0','M24 8L28 19 37 15 32 23 40 27 29 29 27 39 22 30 12 34 17 25 8 20 20 20Z','M20 24L24 18 28 24 24 30Z'],
 ['3_9','8fb6ff','M9 29Q24 1 39 29Q24 14 9 29M10 32Q24 26 38 32L24 36Z','M24 7V16M19 12H29'],
 ['4_8','b04dff','M22 10A14 14 0 0 0 19 37L24 28 17 23ZM28 11L23 22 30 26 24 38A14 14 0 0 0 28 11','M10 13L14 17M33 31L38 36'],
 ['4_9','c9c4dc','M32 13A14 14 0 1 0 32 35A11 11 0 1 1 32 13','M26 24H36M33 17L36 18M33 31L36 30'],
 ['dr_warlord','f58649','M11 27L13 15 23 10 35 15 37 27 29 36 31 24 26 26V35H22V26L17 24 19 36Z','M24 11V20M14 19L20 21M34 19L28 21'],
 ['dr_godslayer','f05279','M24 7L29 14 26 28 33 26 33 30 26 31 26 38H22V31L15 30 15 26 22 28 19 14Z','M10 15L15 24 18 22M38 15L33 24 30 22'],
 ['dr_samsara','47dcbc','M12 25A12 12 0 0 1 32 15L35 11V23L24 19 29 17Q18 13 12 25M36 23A12 12 0 0 1 16 33L13 37V25L24 29 19 31Q30 35 36 23','M21 24L24 21 27 24 24 27Z'],
 ['dr_akasha','cca4ff','M10 15L22 19V35L10 30ZM38 15L26 19V35L38 30Z','M24 7L26 12 31 13 24 16 17 13 22 12Z'],
 ['y0_9','739dff','M29 10A14 14 0 1 0 38 28A12 12 0 1 1 29 10','M30 15L32 20 37 22 32 24 30 29 28 24 23 22 28 20Z'],
 ['y0_10','cf8eff','M24 10A14 14 0 0 0 24 38A7 7 0 0 0 24 24A7 7 0 0 1 24 10','M24 10A14 14 0 0 1 24 38M22 17H26M22 31H26'],
 ['y1_9','ff9350','M10 21L18 25 24 16 30 25 38 21 33 33H15Z','M24 7V12M13 13L16 17M35 13L32 17M18 36H30'],
 ['y1_10','ffda63','M24 7L29 19 41 24 29 29 24 41 19 29 7 24 19 19Z','M15 15L17 17M33 15L31 17M15 33L17 31M33 33L31 31']
 ];
 motifs.forEach(([id,c,d,e],i)=>{
  const tint='#'+c,pearl=grad('pearl'+id,'ffffff fff7dc '+c),rim=grad('rim'+id,'ffffff '+c+' 494268 171624');
  const border=i%2?'M24 1L41 9 47 26 36 43 24 47 10 42 2 25 8 9Z':'M17 3L34 4 46 18 43 34 30 46 13 43 2 29 5 14Z';
  art[id]=path(border,rim,ink,2)+path('M6 17L17 4 29 5 17 11Z','#ffffff92')+path('M5 29L15 38 28 44 14 42Z',tint)+path('M35 10L45 20 39 31Z','#ffffff65')+
   pos(path(border,'#17162b',tint,1.3)+path(border,tint+'38'),24,24,.76)+
   pos(path(d,pearl,ink,1.5)+pen(e,ink,3.8)+pen(e,i%2?'#ffde91':'#efffff',2.2),24,24,.9)+shine(36,8,i%2?4:2.5);
 });
 const perle=grad('perle','ffffff fff4cf f0c987 9b7bb8');
 const loop='M24 24C10 1 -3 35 13 34C22 34 26 14 35 14C51 13 40 47 24 24';
 /* Goldenes Kennzeichen: nur durch bezahlte Rolls erhältlich */
 art.bezahlt=path('M24 2L40 9 46 25 38 40 24 46 10 40 2 25 8 9Z',gold,ink,2)+path('M8 9L24 2 40 9 30 14H18Z','#fff6c4b0')+path('M10 40L18 34H30L38 40 24 46Z','#8d3a1088')+path('M24 11L34 24 24 37 14 24Z',gold,ink,2)+path('M24 11V37L14 24Z','#fff3b0a6')+shine(35,11,5);
 /* Eternal Flow: Strömung in zwei Farben */
 art.flow=path('M24 2L41 9 47 26 36 43 24 47 10 42 2 25 8 9Z','#1d2340',violet,2)+pen('M8 20Q16 10 24 18T41 17',ink,8)+pen('M8 20Q16 10 24 18T41 17',violet,5)+pen('M8 32Q16 22 24 30T41 29',ink,8)+pen('M8 32Q16 22 24 30T41 29',gold,5)+path('M34 10L44 16 35 23Z',violet,ink)+path('M34 22L44 28 35 35Z',gold,ink)+shine(13,13,4);
 art.ewig=path('M24 1L34 12 45 24 34 36 24 47 14 36 3 24 14 12Z','#322546',perle,2)+pen(loop,ink,9)+pen(loop,perle,5.8)+pen('M15 33C23 29 25 16 33 15','#fffceb',2)+shine(24,7,5)+shine(24,40,4);
 // Siegel: dunkles Emaille, nach Abschluss mit vergoldeter Fassung.
 const motive={
  forge:'M10 19H38L33 25H28V31L33 35H16L21 31V25Q14 25 10 19ZM18 15H30',
  balance:'M24 13V34M18 35H30M13 18H35M15 18L10 28H20ZM33 18L28 28H38Z',
  conquest:'M15 34L32 17M28 15L36 12L33 21M13 25L22 34M14 14L32 33M27 34L35 26',
  river:'M12 19Q18 13 24 19T36 19M11 25Q17 19 24 25T37 25M14 31Q18 26 24 31T34 31',
  companion:'M15 30Q24 14 33 30Q35 36 24 33Q13 36 15 30ZM13 21V23M20 15V18M28 15V18M35 21V23',
  ancient:'M11 18L18 13Q24 22 30 13L37 18L33 24L31 23V32L24 36L17 32V23L15 24ZM24 23V29',
  constellation:'M13 28L19 15L34 21L29 34L13 28L34 21M18 15H20M12 28H14M33 21H35M28 34H30'
 };
 for(const z of SIEGEL){
  const tone=grad('zs'+z.id,'ffffff '+z.c.slice(1)+' 342840');
  for(const won of [0,1]){
   const edge=won?gold:tone;
   art['seal_'+z.id+won]=path('M24 1L39 6L47 20L43 36L24 47L5 36L1 20L9 6Z',edge,ink,2)+
    path('M24 6L37 10L42 21L39 33L24 41L9 33L6 21L11 10Z','#1b192f',ink,2)+
    oval(24,23,16,16,z.c+'32',z.c,1)+pen(motive[z.id],ink,5.6)+pen(motive[z.id],won?'#fff5cf':z.c,3)+
    (won?shine(38,9,6)+path('M18 41L24 36L30 41L24 46Z',gold,ink,1.3):'');
  }
 }
 // Dieselben Kennfarben wie die Zweige im Spiel, je ein eigenständiges Piktogramm.
 const zenMotive=[
  ['76e1cc','M7 32L24 41L41 32M7 24L24 33L41 24M7 16L24 6L41 16L24 25Z'],
  ['d597ff','M6 17L16 23L24 8L32 23L42 17L37 34H11ZM13 40H35'],
  ['ffbd51','M8 32L11 16L27 7L42 23L36 38L17 41ZM27 8L21 21L29 26L17 40'],
  ['ff7986','M24 6L39 12V24Q39 35 24 42Q9 35 9 24V12ZM16 23H32M24 15V31'],
  ['b397ff','M9 29C1 39 15 40 29 31S47 10 36 14M12 26A13 13 0 1 1 24 37M20 24L24 19L28 24L24 29Z'],
  ['5edbcc','M7 18Q15 6 24 17T41 17M7 27Q15 15 24 26T41 26M17 33L24 40L31 33'],
  ['ffcd82','M13 29Q13 17 24 7Q35 17 35 29Q24 36 13 29ZM5 28L12 37L24 41L36 37L43 28'],
  ['ce90ff','M6 8L17 19M7 19H17V9M42 8L31 19M41 19H31V9M24 22L33 31L24 42L15 31Z'],
  ['72cfff','M6 26L13 35L24 41L36 36L42 25M15 25L17 13L24 6L32 14L33 24L24 34ZM24 7V33'],
  ['67ead4','M5 15H17M3 23H12M6 31H15M31 7L17 27H28L22 41L42 19H30Z'],
  ['8adeff','M10 36L24 22L38 36M10 24L24 10L38 24M24 27V42'],
  ['ff9668','M6 19H42M10 20L15 39H33L38 20M24 6V12M12 9L15 13M36 9L33 13M21 27L24 31L27 27'],
  ['f5d875','M5 31L11 20L18 31L11 40ZM19 19L26 6L34 19L26 29ZM29 32L36 22L43 32L36 41Z'],
  ['e0acff','M6 23C6 5 19 14 24 23S42 41 42 23S29 5 24 23S6 41 6 23ZM16 41H32'],
  ['80baff','M8 27V34Q24 46 40 34V27M8 27Q24 15 40 27Q24 39 8 27ZM15 15L24 6L33 15M24 8V23'],
  ['ffd77b','M24 4L29 18L43 24L29 29L24 44L19 29L5 24L19 18ZM9 9L12 12M39 9L36 12M9 39L12 36M39 39L36 36']
 ];
 zenMotive.forEach(([c,d],i)=>{
  const gem=grad('zt'+i,'ffffff '+c+' '+hexMix(c,'271733',.32));
  art['zen'+(i+1)]=pen(d,ink,8)+pen(d,gem,4.3);
 });
 art.zenTrial=path('M3 11L16 19L24 3L32 19L45 11L36 35L24 45L12 35Z',gold,ink,2)+
  path('M24 13L33 25L24 39L15 25Z',violet,ink,2)+shine(24,25,6);
 art.siegel=path('M24 2L31 8 40 8 41 17 46 24 41 31 40 40 31 41 24 46 17 41 8 40 7 31 2 24 7 17 8 8 17 8Z',gold,ink,2)+oval(24,24,13,13,'#2b2145',ink,2)+path('M24 13L27 21 35 24 27 27 24 35 21 27 13 24 21 21Z',perle,ink,1.4)+shine(14,13,4);
 art.dao=path('M9 43L20 32 19 24 6 16 19 19 24 5 29 19 42 16 29 26 28 32 39 43 25 38 24 46 21 38Z',perle,ink)+[0,1,2].map(i=>pos(path('M24 8Q5 23 24 36Q43 23 24 8Z',[teal,violet,gold][i],ink,2),[10,24,38][i],[20,12,20][i],.73)).join('')+shine(24,24,5);
 art.yin=oval(24,24,20,20,violet,ink,2)+path('M29 9A16 16 0 1 0 39 29A13 13 0 0 1 29 9Z','#efe4ff',ink,1.4);
 art.yang=Array.from({length:8},(_,i)=>spin(pen('M24 3V9','#ffd76b',4),45*i)).join('')+oval(24,24,12.5,12.5,gold,ink,2)+shine(20,20,3);
 art.fluss=path('M2 28L24 32 46 28 38 40 24 46 10 40Z',violet,ink)+oval(24,28,21,6,teal,perle,2)+path('M24 2C21 9 8 20 18 26Q24 31 30 26C39 19 27 9 24 2Z',teal,ink)+shine(21,19,3);
}

/* ---- Neue seltene Runen: Entdeckungsstand ---- */
function vNeueRunen(){const da=neuZahl(s),packs=new Map();for(const r of NEUE){const p=packs.get(r.pack)||{hat:0,soll:0};p.soll++;if(s.neu[r.id])p.hat++;packs.set(r.pack,p);}
 return`<section class="neurunen"><h3>Neue Runen: ${da} / ${NEUE.length} entdeckt</h3><div>${[...packs].map(([n,p])=>`<span class="${p.hat===p.soll?'mint':''}">${n}<b>${p.hat} / ${p.soll}</b></span>`).join('')}</div></section>`;}

/* ---- Dao Tree (Reiter unter Yin & Yang) ---- */
const DTBILD={w:'dao',p1:'fluss',p2:'yin',p3:'yang',p4:'balken',p5:'orex',p6:'welle',p7:'evo',r1:'wind',r2:'klee',r3:'blitz',r4:'steine',r5:'dust',r6:'index',r7:'power',h1:'krone',h2:'cash',h3:'rich',h4:'zwei',h5:'rebirth',h6:'trans',h7:'evolved',a1:'automation',a2:'automation',a3:'uhr',a4:'schloss',a5:'automation',a6:'challenge',a7:'schloss'};
const DTZWEIG=['','Production','Rune Knowledge','Prosperity','Automation'];
/* Boni von Knoten und Becken als Text. Schlüssel aus KEYTXT, sonst hier */
const DTTXT={yin:'Yin Production',yang:'Yang Production',beide:'Yin & Yang Production',yl:'Yin & Yang Rune Luck',ys:'Yin & Yang Rune Speed',yb:'Yin & Yang Rune Bulk',geff:'Global Rune Effect'};
const dtBonus=m=>Object.entries(m).flatMap(([k,v])=>k==='dg'?Object.entries(v).map(([d,x])=>`Dungeon ${BD_DGN[d].replace(/^Dungeon /,'')} ×${mal(x)}`):k==='pure'?`Pure Essence +${prozent(v)}`:k==='reso'?`Resonance +${prozent(v)} je Level`:k==='aff'?`Dao Affinity +${prozent(v)} je Level`:k==='lv'?`+${v} Level für Essence I bis VI`:k==='rang'?`Yin & Yang Production +${prozent(v)} je Dao-Rang`:k==='runp'?`Produktionsboni der Yin- und Yang-Runen +${prozent(v)}`:k==='preis'?`Rollkosten für Yin und Yang Rune ×${mal(v)}`:k==='behalt'?[]:k==='jeDao'?`${KEYTXT[v[0]]} ×${mal(v[1])} je Dao-Rang, jetzt ×${mal(v[1]**s.yy.rang)}`:k==='jeRune'?`${KEYTXT[v[0]]} ×${mal(v[1])} je entdeckter Rune, jetzt ×${mal(v[1]**runenEntdeckt(s))}`:`${DTTXT[k]||KEYTXT[k]} ×${mal(v)}`);
const dtPreis=(k,geld)=>k.map((v,j)=>`<i class="side${j}${geld&&geld[j]<v?' fehlt':''}">${kurz(v)}</i>`).join('');
/* Zeilen stehen weiter auseinander als im Prestige Tree, weil jeder Knoten zwei Preise zeigt */
const DTY=y=>(y-160)*1.3+76,DTH=DTY(700)+76;
function dtAst(p,n,cls){const[x,y0]=DAOTI[p].ort,[a,b0]=n.ort,y=DTY(y0),b=DTY(b0),auf=b<y?-1:1,v=y+38*auf,z=b-40*auf,m=(v+z)/2;
 return`<g class="ast ${cls}"><path d="${x===a?`M${x} ${v}V${z-5*auf}`:`M${x} ${v}V${m}H${a}V${z-5*auf}`}"/><path class="sp" d="M${a-6} ${z-7*auf}H${a+6}L${a} ${z}Z"/></g>`;}
function yyTree(){const y=s.yy;let aeste='',kn='';
 for(const n of DAO_TREE){const hat=!!y.tree[n.id],offen=dtOffen(y,n),kann=dtKann(y,n),art=hat?'hab':kann?'kauf':offen?'teuer':'zu';if(n.r)aeste+=dtAst(n.r,n,art);
  kn+=`<button class="kn dkn z${n.z} ${art}" data-a="dao" data-v="${n.id}" ${tip('dao:'+n.id)} aria-disabled="${!kann}" style="left:${(n.ort[0]-80)/16}rem;top:${(DTY(n.ort[1])-38)/16}rem">${sym(DTBILD[n.id])}<span><b>${n.n}</b>${hat?'<em class="sr">Gekauft</em>':y.rang<(n.dao||DAO_TREE_AB)?`<em>Ab Dao ${n.dao}</em>`:`<em>${dtPreis(n.k,y.geld)}</em>`}</span>${hat?sym('ok','ok'):''}</button>`;}
 return`<div class="dtkopf">${sym("dao","mini")}<span class="side0">Yin <b>${kurz(y.geld[0])}</b></span><span class="side1">Yang <b>${kurz(y.geld[1])}</b></span><span class="dtzahl">${Object.keys(y.tree).length} / ${DAO_TREE.length}</span></div>
 <div class="baumrahmen dtrahmen"><div class="baumw"><div class="baum" style="height:${DTH/16}rem"><svg class="aeste" style="height:${DTH/16}rem" viewBox="0 0 1060 ${DTH}" aria-hidden="true">${aeste}</svg>${[1,2,3,4].map(z=>`<i class="dtz z${z}" style="left:${z%2?0:33.1}rem;top:${z<3?.3:DTH/16-1.9}rem">${DTZWEIG[z]}</i>`).join('')}${kn}</div></div>
 <div class="zoom"><button data-a="zoom" data-v="-" aria-label="Verkleinern">−</button><button data-a="zoom" data-v="+" aria-label="Vergrößern">+</button>${baumZoom!==1?'<button data-a="zoom" data-v="0" aria-label="Zoom zurücksetzen">1:1</button>':''}</div></div>`;}
function tippDao(id){const n=DAOTI[id],y=s.yy,hat=!!y.tree[id];
 return`<b>${n.n}</b>${[...dtBonus(n.m),...(n.d?[n.d]:[])].map(t=>`<p>${t}</p>`).join('')}${hat?'':`<span>Yin<i>${kurz(n.k[0])}</i></span><span>Yang<i>${kurz(n.k[1])}</i></span>`}${!hat&&n.r&&!y.tree[n.r]?`<span>Braucht ${DAOTI[n.r].n}</span>`:''}${!hat&&n.dao>y.rang?`<span>Ab Dao ${n.dao}</span>`:''}${tippAn&&tippAn.touch&&dtKann(y,n)?'<span>Nochmal tippen zum Kaufen</span>':''}`;}

/* ---- Harmony River (Reiter unter Yin & Yang) ---- */
let beckenWahl=null;
const beckenAnteil=(y,i,j)=>Math.min(1,beckenStand(y,i)[j]/beckenKosten(y,i)[j]);
function flussBild(y,i){
 const a=beckenAnteil(y,i,0),b=beckenAnteil(y,i,1);
 return `<svg class="bassin" viewBox="0 0 170 86" aria-hidden="true">
 <path fill="#101321" d="M12 47L35 25H135L158 47 142 72 85 85 28 72Z"/>
 <path fill="#47536b" d="M13 46L85 55 157 46 139 70 85 81 31 70Z"/>
 <path fill="#293049" d="M32 53L85 62 138 53 130 69 85 81 40 69Z"/>
 <ellipse cx="85" cy="43" rx="72" ry="20" fill="#141624" stroke="#92a1bb" stroke-width="4"/>
 <ellipse cx="85" cy="43" rx="66" ry="16" fill="#244758"/>
 <path fill="#a089fc" d="M85 27A66 16 0 0 0 85 59Q60 51 85 43T85 27" opacity="${.14+a*.86}"/>
 <path fill="#f3c874" d="M85 27A66 16 0 0 1 85 59Q60 51 85 43T85 27" opacity="${.14+b*.86}"/>
 <path d="M28 42Q37 34 61 34M110 52Q134 51 141 44" fill="none" stroke="#dcf8ff" stroke-width="2.4" stroke-linecap="round"/>
 <path d="M85 3L97 23 85 43 73 23Z" fill="#58dcca" stroke="#171629" stroke-width="2"/>
 <path d="M85 5V24L75 23Z" fill="#eaffff"/><path d="M85 40V24L95 23Z" fill="#267888"/>
 <path d="M85 57L94 65 85 76 76 65Z" fill="${a===1&&b===1?'#70fbd5':'#b8c2db'}" stroke="#191d31" stroke-width="2"/>
 ${flussTief(y)?`<g stroke="${a===1&&b===1?'#ffdf95':'#83cbd5'}" fill="none" stroke-width="3">
 <path d="M12 47L29 69L64 77M158 47L141 69L106 77M19 54L39 66L61 70M151 54L131 66L109 70"/>
 <path d="M68 64L76 56L85 65L94 56L102 64L85 81Z" fill="#211935"/>
 ${a===1&&b===1?'<path fill="#fff1bc" d="M85 62L90 68L85 75L80 68ZM53 11L56 20L65 23L56 26L53 35L50 26L41 23L50 20ZM117 11L120 20L129 23L120 26L117 35L114 26L105 23L114 20Z"/>':''}</g>`:''}
 </svg>`;
}
function yyFluss(){const y=s.yy,v=flussBoni(y),L=HARMONY.becken,tief=flussTief(y),ist=tief?v.tief:v.voll,zahl=tief?v.nt:v.n;let w=beckenWahl;if(!L[w])w=L.findIndex((_,i)=>!ist[i]);if(w<0)w=0;
 const B=L[w],offen=beckenOffen(y,w),voll=ist[w],f=y.fluss,fuell=(i,gross)=>[0,1].map(j=>`<span class="fuell side${j}"><i style="transform:scaleX(${beckenAnteil(y,i,j).toFixed(4)})"></i>${gross?`<em>${yyNames[j]} ${kurz(beckenStand(y,i)[j])} / ${kurz(beckenKosten(y,i)[j])}</em>`:''}</span>`).join('');
 return`<div class="yy fluss"><div class="flusskopf"><svg viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q100 8 200 32T400 32T600 32T800 28V60H0Z"/><path class="z" d="M0 46Q100 24 200 44T400 44T600 44T800 40V60H0Z"/></svg><b>${tief?'Stufe 2 · ':''}${zahl} / ${L.length} voll</b><span class="side0">Yin ${kurz(y.geld[0])}</span><span class="side1">Yang ${kurz(y.geld[1])}</span></div>
 <div class="yygrid flussg"><section class="becken">${L.map((b,i)=>{const o=beckenOffen(y,i),x=ist[i];return`<button class="klein${x?' voll':o?'':' zu'}" data-a="yy" data-v="becken:${i}" aria-pressed="${w===i}"><b>${x?sym('ok','mini'):o?sym(['yin','yang','klee','blitz','dust','menu-Mine','dcoin','dr_warlord','sing','trans','steine','dao','power','fluss'][i],'mini'):sym('schloss','mini')}${b.n}</b><small>${dtBonus(b.m).join('<br>')}</small>${o||x?fuell(i):`<small class="ab">Ab ${b.ab} vollen</small>`}</button>`;}).join('')}</section>
 <section class="yycard beckend">${flussBild(y,w)}<h2>${B.n}</h2><strong>${dtBonus(B.m).join('<br>')}</strong>${fuell(w,true)}
 ${voll?'<b class="mint">Voll, Bonus aktiv</b>':offen?`<div class="wahl"><small>Einzahlen</small>${HARMONY.teile.map(t=>yyBtn('zahl:'+t,t===1?'Alles':prozent(t),false,![0,1].some(j=>y.geld[j]>0&&beckenStand(y,w)[j]<beckenKosten(y,w)[j]))).join('')}</div>`:`<p class="muted">Ab ${B.ab} vollen Becken, noch ${B.ab-zahl}</p>`}
 <hr><div class="wahl fauto"><small>Auto Fill, Anteil der Produktion</small>${HARMONY.auto.map(a=>yyBtn('fauto:'+a,a?prozent(a):'Aus',f.auto===a)).join('')}</div>${f.auto?`<small>${zahl<L.length?`Füllt ${L[f.wahl].n}: +${kurz(flussRate(y,0))} Yin/s, +${kurz(flussRate(y,1))} Yang/s`:'Alles voll'}</small>`:''}</section></div></div>`;}

/* ---- Eternity (unter den Buttons) ---- */
const ewBild=k=>typeof k==='number'?STATBILD(k):k;
function vEwig(){if(s.asc<ETERNITY.ab)return'';const n=s.ewig,m=ewMenge(s),ende=ewVoll(s),best=ewBezahlbar(s),dran=ende?null:ewFehlt(s),mehr=ende&&zenDa(s)&&n<ZEN.cap[ZEN.cap.length-1];
 return`<section class="ewig c7"><div class="ewkopf">${sym('ewig')}<div><h3>${ETERNITY.n} <b>${kurz(n)}</b>${n===ewCap(s)?' <em class="ewmax">MAX</em>':''}</h3><p>Gewinn der 7 Werte ×${mal(ewFaktor(n))}${ende?'':` <span>→ ×${mal(ewFaktor(n+Math.max(1,m)))}</span>`}</p></div>
 <button class="gross" data-a="ewig"${m?'':' disabled'}>${ende?'MAX':`+${kurz(Math.max(1,m))} ${ETERNITY.n}`}</button></div>
 <div class="ewliste">${ETERNITY.werte.map((w,i)=>{const p=ewPreis(w,n),ok=ewHat(s,w.k)>=p*(1-1e-9);return`<div class="${ok?'ok':w===dran?'dran':''}">${sym(ewBild(w.k),'mini')}<span>${ewName(w.k)}</span><b>${kurz(ewHat(s,w.k))} / ${ende?'–':kurz(p)}</b>${w.weg===true?'':`<small>${w.weg?'nur Preis':'bleibt'}</small>`}${bar('ew:'+i)}</div>`;}).join('')}</div>
 <p class="ewbulk"><b>${ETERNITY.werte.filter(w=>ewHat(s,w.k)>=ewPreis(w,n)*(1-1e-9)).length} / ${ETERNITY.werte.length} erfüllt</b> · ${mehr?`Bis ${ETERNITY.n} ${ZEN.cap[Math.min(ZEN.cap.length-1,siegelZahl(s)+1)]} mit dem nächsten Siegel`:ende?`${ETERNITY.n} MAX${n>ewCap(s)?`, ${kurz(n)} / ${ewCap(s)} bleibt erhalten`:''}`:dran?`Es fehlt ${ewName(dran.k)}`:n<ETERNITY.bulkAb?`Bulk ab ${ETERNITY.bulkAb} ${ETERNITY.n}`:`Bezahlbar ${kurz(best)}, Bulk gibt ${kurz(m)}`}</p>${vEwMeil()}</section>`;}
/* ---- Zenith Seals (Reiter unter Ascension) ---- */
const sealBoni=z=>`<ul class="rboni">${resZeilen(z).map(([k,n,w])=>`<li><b>${n}</b><span>${w}</span><small></small></li>`).join('')}</ul>`;
function sealPage(){const n=siegelZahl(s);
 return`<div class="fuseTitle"><h3>Zenith Seals</h3><span>${n} / ${SIEGEL.length}</span></div>
 <div class="sealCap">${ZEN.cap.map((c,i)=>`<div class="${n>=i?'hit':''}"><b>${c}</b><small>${i?i+(i>1?' Seals':' Seal'):ETERNITY.n}</small></div>`).join('')}</div>
 <div class="seals">${SIEGEL.map(z=>{const hat=siegelHat(s,z.id);return`<section class="pane seal${hat?' hat':''}" style="--c:${z.c}"><div class="trialTitle">${sym('seal_'+z.id+Number(!!hat))}<h3>${z.n}</h3>${hat?sym('ok','mini'):''}</div>
 ${hat?'':siegelStand(s,z).map(([t,h,soll,q],i)=>`<p><span>${t}</span><b>${kurz(Math.floor(h))} / ${kurz(soll)}</b></p>${bar(`sieg:${z.id}:${i}`)}`).join('')}${sealBoni(z)}</section>`;}).join('')}</div>`;}
const SPAETACT={
 dao(d,el){if(zeiger==='touch'&&(!tippAn||tippAn.el!==el||!tippAn.touch)){tippZeig(el,true);return;}if(dtKauf(s,d.v))toast(`${DAOTI[d.v].n} gekauft`);},
 ewig(){const m=ewKauf(s);if(m)toast(`+${kurz(m)} ${ETERNITY.n}: alle Werte davor ×${mal(ewFaktor(s.ewig))}`);},
 dgAutoRb(d){const g=s.dg;g.autoRb=d.v&&autoRbFrei(g)?1:0;},vfRes(d){const v=+d.v;if(!VFR.includes(v))return;s.dg.vf.res=v;}
};
