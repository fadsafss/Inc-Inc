/* ==========================================================================
   OBERFLÄCHE FÜR DAO TREE, HARMONY RIVER, ETERNITY UND DIE NEUEN SELTENEN RUNEN.
   Steht vor ui.js: hier nur Definitionen, ausgeführt wird erst beim Rendern. Regeln und Zahlen stehen in dao-tree.js, eternity.js und ausbau.js.
   ========================================================================== */
/* ---- Vorläufige Symbole ----
   Alles in diesem Block ist Platzhalter und darf durch fertige Grafiken ersetzt werden, sonst muss dafür nichts geändert werden.
   NEUSYM: Linien im Raster 24 × 32 wie SYM in ui.js, NEUFARBE: Farbe des Steins (auch in yin.css als .ru0_8 und so weiter). */
const NEUSYM={
 '0_8':'M3 24V10L8 16L12 6L16 16L21 10V24ZM12 21V15M3 28H21','0_9':'M12 29V14M12 23L6 18M12 21L18 16M12 14Q3 15 4 8Q7 2 12 4Q17 2 20 8Q21 15 12 14M6 29Q12 25 18 29',
 '1_8':'M12 16Q16 14 16 18Q14 23 8 20Q3 14 10 9Q20 6 22 17Q20 29 8 28','1_9':'M12 4V29M4 6V12Q4 17 12 17Q20 17 20 12V6M8 23H16',
 '2_8':'M3 11H17Q17 15 22 15Q19 20 14 20V24H18V28H6V24H10V20Q4 19 3 11ZM10 4V7M5 5L6 8M16 4L15 8','2_9':'M12 3L15 12L22 16L15 20L12 29L9 20L2 16L9 12ZM13 10L10 16H14L11 22',
 '3_8':'M12 12A4 4 0 1 0 12 20A4 4 0 1 0 12 12M12 2V8M12 24V30M1 16H5M19 16H23M4 7L8 11M20 7L16 11M4 25L8 21M20 25L16 21','3_9':'M2 24Q12 2 22 24M6 24Q12 11 18 24M1 28H23M12 8V5M4 9h.1M20 9h.1',
 '4_8':'M12 7A9 9 0 1 0 12 25A9 9 0 1 0 12 7M12 7L9 13L14 17L10 25M3 5L6 8M21 27L18 24','4_9':'M12 4A12 12 0 1 0 12 28M16 6h.1M20 10h.1M21 16h.1M20 22h.1M16 26h.1M8 16H14'};
const NEUFARBE={'0_8':'b6f26b','0_9':'4fd18a','1_8':'2f7bd8','1_9':'39d5e8','2_8':'ffa94d','2_9':'ff4f3a','3_8':'ff9df0','3_9':'8fb6ff','4_8':'b04dff','4_9':'c9c4dc'};
/* Yin- und Yang-Runen 10 und 11, Raster 50 × 50 */
const YYSYM=[['M31 10A16 16 0 1 0 31 40A12 12 0 1 1 31 10M20 25h.1','M25 8A17 17 0 1 0 25 42A17 17 0 1 0 25 8M25 8A8.5 8.5 0 0 0 25 25A8.5 8.5 0 0 1 25 42M25 16h.1'],
 ['M10 36V16L18 25L25 10L32 25L40 16V36ZM10 41H40','M25 17A8 8 0 1 0 25 33A8 8 0 1 0 25 17M25 7V12M25 38V43M7 25H12M38 25H43M12 12L16 16M38 12L34 16M12 38L16 34M38 38L34 34']],YYHUE=[[214,286],[18,50]];
function spaetArt(art,{path,pen,oval,pos,spin,grad,ink,gold,teal,violet,star,shine,stone,glyph}){
 Object.keys(NEUSYM).forEach((id,i)=>art[id]=stone(47+DRUNEFARBE.length+i,glyph(NEUSYM[id])));
 const perle=grad('perle','ffffff fff4cf f0c987 9b7bb8');
 art.ewig=oval(24,24,21,21,perle,ink,2)+oval(24,24,15.5,15.5,'#2b2340','#ffe9b0',1.6)+pen('M24 24C19 16 11 17 11 24S19 32 24 24S37 17 37 24S29 32 24 24Z',ink,6)+pen('M24 24C19 16 11 17 11 24S19 32 24 24S37 17 37 24S29 32 24 24Z','#ffeab4',3.2)+shine(36,9,4);
 art.dao=pen('M24 45V25M24 34L13 27M24 31L35 24','#c99b5f',4.5)+oval(24,15,13,12,violet,ink)+path('M24 3A6 6 0 0 1 24 15A6 6 0 0 0 24 27A12 12 0 0 1 24 3Z','#fff1c9')+oval(12,26,6,5,teal,ink)+oval(36,23,6,5,gold,ink);
 art.yin=oval(24,24,20,20,violet,ink,2)+path('M29 9A16 16 0 1 0 39 29A13 13 0 0 1 29 9Z','#efe4ff',ink,1.4);
 art.yang=Array.from({length:8},(_,i)=>spin(pen('M24 3V9','#ffd76b',4),45*i)).join('')+oval(24,24,12.5,12.5,gold,ink,2)+shine(20,20,3);
 art.fluss=path('M4 30Q12 23 20 30T36 30T46 27V43H4Z',teal,ink)+pen('M8 36Q14 32 20 36T34 36','#d9ffff',2)+path('M24 3Q35 17 32 23Q24 31 16 23Q13 17 24 3Z',violet,ink)+pen('M20 20Q19 16 23 11','#fff',2);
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
 return`<div class="dtkopf"><span class="side0">Yin <b>${kurz(y.geld[0])}</b></span><span class="side1">Yang <b>${kurz(y.geld[1])}</b></span><span>${Object.keys(y.tree).length} / ${DAO_TREE.length}</span></div>
 <div class="baumrahmen dtrahmen"><div class="baumw"><div class="baum" style="height:${DTH/16}rem"><svg class="aeste" style="height:${DTH/16}rem" viewBox="0 0 1060 ${DTH}" aria-hidden="true">${aeste}</svg>${[1,2,3,4].map(z=>`<i class="dtz z${z}" style="left:${z%2?0:33.1}rem;top:${z<3?.3:DTH/16-1.9}rem">${DTZWEIG[z]}</i>`).join('')}${kn}</div></div>
 <div class="zoom"><button data-a="zoom" data-v="-" aria-label="Verkleinern">−</button><button data-a="zoom" data-v="+" aria-label="Vergrößern">+</button>${baumZoom!==1?'<button data-a="zoom" data-v="0" aria-label="Zoom zurücksetzen">1:1</button>':''}</div></div>`;}
function tippDao(id){const n=DAOTI[id],y=s.yy,hat=!!y.tree[id];
 return`<b>${n.n}</b>${[...dtBonus(n.m),...(n.d?[n.d]:[])].map(t=>`<p>${t}</p>`).join('')}${hat?'':`<span>Yin<i>${kurz(n.k[0])}</i></span><span>Yang<i>${kurz(n.k[1])}</i></span>`}${!hat&&n.r&&!y.tree[n.r]?`<span>Braucht ${DAOTI[n.r].n}</span>`:''}${!hat&&n.dao>y.rang?`<span>Ab Dao ${n.dao}</span>`:''}${tippAn&&tippAn.touch&&dtKann(y,n)?'<span>Nochmal tippen zum Kaufen</span>':''}`;}

/* ---- Harmony River (Reiter unter Yin & Yang) ---- */
let beckenWahl=null;
const beckenAnteil=(y,i,j)=>Math.min(1,y.fluss.b[i][j]/HARMONY.becken[i].k[j]);
function yyFluss(){const y=s.yy,v=flussBoni(y),L=HARMONY.becken;let w=beckenWahl;if(!L[w])w=L.findIndex((_,i)=>!v.voll[i]);if(w<0)w=0;
 const B=L[w],offen=beckenOffen(y,w),voll=v.voll[w],f=y.fluss,fuell=(i,gross)=>[0,1].map(j=>`<span class="fuell side${j}"><i style="transform:scaleX(${beckenAnteil(y,i,j).toFixed(4)})"></i>${gross?`<em>${yyNames[j]} ${kurz(f.b[i][j])} / ${kurz(L[i].k[j])}</em>`:''}</span>`).join('');
 return`<div class="yy fluss"><div class="flusskopf"><svg viewBox="0 0 800 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34Q100 8 200 32T400 32T600 32T800 28V60H0Z"/><path class="z" d="M0 46Q100 24 200 44T400 44T600 44T800 40V60H0Z"/></svg><b>${v.n} / ${L.length} voll</b><span class="side0">Yin ${kurz(y.geld[0])}</span><span class="side1">Yang ${kurz(y.geld[1])}</span></div>
 <div class="yygrid flussg"><section class="becken">${L.map((b,i)=>{const o=beckenOffen(y,i),x=v.voll[i];return`<button class="klein${x?' voll':o?'':' zu'}" data-a="yy" data-v="becken:${i}" aria-pressed="${w===i}"><b>${x?sym('ok','mini'):o?'':sym('schloss','mini')}${b.n}</b><small>${dtBonus(b.m).join('<br>')}</small>${o||x?fuell(i):`<small class="ab">Ab ${b.ab} vollen</small>`}</button>`;}).join('')}</section>
 <section class="yycard beckend"><h2>${B.n}</h2><strong>${dtBonus(B.m).join('<br>')}</strong>${fuell(w,true)}
 ${voll?'<b class="mint">Voll, Bonus aktiv</b>':offen?`<div class="wahl"><small>Einzahlen</small>${HARMONY.teile.map(t=>yyBtn('zahl:'+t,t===1?'Alles':prozent(t),false,![0,1].some(j=>y.geld[j]>0&&f.b[w][j]<B.k[j]))).join('')}</div>`:`<p class="muted">Ab ${B.ab} vollen Becken, noch ${B.ab-v.n}</p>`}
 <hr><div class="wahl fauto"><small>Auto Fill, Anteil der Produktion</small>${HARMONY.auto.map(a=>yyBtn('fauto:'+a,a?prozent(a):'Aus',f.auto===a)).join('')}</div>${f.auto?`<small>${v.n<L.length?`Füllt ${L[f.wahl].n}: +${kurz(flussRate(y,0))} Yin/s, +${kurz(flussRate(y,1))} Yang/s`:'Alles voll'}</small>`:''}</section></div></div>`;}

/* ---- Eternity (unter den Buttons) ---- */
const ewBild=k=>typeof k==='number'?STATBILD(k):k;
function vEwig(){if(s.asc<ETERNITY.ab)return'';const n=s.ewig,m=ewMenge(s),ende=n>=ewGrenze(),best=ewBezahlbar(s);
 return`<section class="ewig c7"><div class="ewkopf">${sym('ewig')}<div><h3>${ETERNITY.n} <b>${kurz(n)}</b></h3><p>Alle Werte davor ×${mal(ewFaktor(n))}${ende?'':` <span>→ ×${mal(ewFaktor(n+Math.max(1,m)))}</span>`}</p></div>
 <button class="gross" data-a="ewig"${m?'':' disabled'}>${ende?'MAX':`+${kurz(Math.max(1,m))} ${ETERNITY.n}`}</button></div>
 <div class="ewliste">${ETERNITY.werte.map((w,i)=>{const p=ewPreis(w,n),ok=ewHat(s,w.k)>=p*(1-1e-9);return`<div class="${ok?'ok':''}">${sym(ewBild(w.k),'mini')}<span>${ewName(w.k)}</span><b>${kurz(ewHat(s,w.k))} / ${ende?'–':kurz(p)}</b>${w.weg===true?'':`<small>${w.weg?'nur Preis':'bleibt'}</small>`}${bar('ew:'+i)}</div>`;}).join('')}</div>
 <p class="ewbulk">${ende?'Höchste Stufe, die das Spiel derzeit genau rechnen kann.':n<ETERNITY.bulkAb?`Bulk ab ${ETERNITY.bulkAb} ${ETERNITY.n}`:`Bezahlbar ${kurz(best)}, Bulk gibt ${kurz(m)}`}</p></section>`;}
const SPAETACT={
 dao(d,el){if(zeiger==='touch'&&(!tippAn||tippAn.el!==el||!tippAn.touch)){tippZeig(el,true);return;}if(dtKauf(s,d.v))toast(`${DAOTI[d.v].n} gekauft`);},
 ewig(){const m=ewKauf(s);if(m)toast(`+${kurz(m)} ${ETERNITY.n}: alle Werte davor ×${mal(ewFaktor(s.ewig))}`);},
 dgAutoRb(d){const g=s.dg;g.autoRb=d.v&&autoRbFrei(g)?1:0;},vfRes(d){const v=+d.v;if(!VFR.includes(v))return;s.dg.vf.res=v;}
};
