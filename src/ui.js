
/* ==========================================================================
   OBERFLÄCHE. render() baut alle 120 ms HTML und gleicht es mit put()/morph() ab,
   Einzelne Eingaben melden sich mit renderBald(), dann baut die Spielschleife im nächsten Bild einmal neu.
   live() bewegt pro Bild Leisten (data-bar) und Zahlen (data-num).
   Klicks laufen über data-a und das Objekt ACT, Tooltips über data-tip und TIPP.
   ========================================================================== */
const $=q=>document.querySelector(q),KEY='findling-save';
/* key ist der gerade benutzte Speicherschlüssel: KEY im echten Spiel, DEV_CFG.key im Testmodus.
   Alles, was speichert, geht über key. Der Testmodus kann den echten Stand deshalb nicht überschreiben. */
let s,key=KEY,tab='steine',feed=[],lastT=Date.now(),lastGlyph='0_0',flash=0,dead=false,seenTab={};
let tempo=1; // Spielgeschwindigkeit, nur der Testmodus ändert sie

/* Einstellungen gelten für das Gerät und liegen getrennt vom Spielstand */
const OPT_KEY='findling-opt',OPT={yyHide:false,zahl:'kurz',ruhig:false,groupDmg:false,perf:false,mItem:'4',mRune:'selten',mChest:true,mEnch:true,bericht:true};
/* Meldungen: mItem Mindest-Rarity 0 bis 5, 'besser' oder 'aus'. mRune: neue Runen und Packs. */
const MITEM=[['0','Alle'],...[2,3,4].map(r=>[String(r),`Ab ${DRAR[r].n}`]),['besser','Nur Verbesserungen'],['5','Nur Mythic und Divine'],['aus','Aus']],MRUNE=[['alle','Alle neuen'],['selten','Nur seltene'],['aus','Aus']];
function ladeOpt(){try{const o=JSON.parse(localStorage.getItem(OPT_KEY))||{};if(ZAHLFORMAT.some(z=>z[0]===o.zahl))OPT.zahl=o.zahl;OPT.yyHide=o.yyHide===true;OPT.groupDmg=o.groupDmg===true;OPT.ruhig=o.ruhig===true;OPT.perf=o.perf==='auto'?'auto':o.perf===true;if(MITEM.some(x=>x[0]===o.mItem))OPT.mItem=o.mItem;if(MRUNE.some(x=>x[0]===o.mRune))OPT.mRune=o.mRune;OPT.mChest=o.mChest!==false;OPT.mEnch=o.mEnch!==false;}catch(e){}optKlassen();}
/* Performance Mode spart nur an der Anzeige: weniger Aufbauten, keine Schatten und Bewegungen, Schaden zusammengefasst. Gerechnet wird immer jedes Bild gleich genau. */
function optKlassen(){const c=document.documentElement.classList;c.toggle('ruhig',ruhig());c.toggle('perf',perfAn());}
const TAKT=()=>perfAn()?300:120,buendeln=()=>OPT.groupDmg||perfAn();
/* Automatisch: Bilder in Fenstern von zwei Sekunden messen. Drei zähe Fenster nacheinander schalten ein, aus geht es erst nach einer ruhigen Zeit,
   die sich nach jedem neuen Einschalten verdoppelt. Bringt das Einschalten nichts, liegt es am Bildschirm oder Energiesparen und nicht am Spiel:
   Dann geht es wieder aus und dieses Tempo gilt als normal. Hintergrund, Pausen und die Offline-Rechnung zählen nicht mit. */
const PERFA={fenster:2000,zaeh:25,lang:.1,ein:3,ruhe:30,ruheMax:600,ruckler:50,gewinn:.9,pause:1000};
const perfNeu=()=>({an:false,sum:0,n:0,lang:0,zaeh:0,gut:0,ruhe:PERFA.ruhe,normal:0,vor:0,warte:0});
let perfM=perfNeu();
const perfAn=()=>OPT.perf===true||OPT.perf==='auto'&&perfM.an;
function perfBild(ms,zaehlt){const m=perfM;if(OPT.perf!=='auto')return;
 if(!zaehlt||ms>PERFA.pause){m.sum=m.n=m.lang=0;m.warte=PERFA.pause;return;} // frisch zurück: erst eine Sekunde beruhigen
 if(m.warte>0){m.warte-=ms;return;}
 m.sum+=ms;m.n++;if(ms>PERFA.ruckler)m.lang++;if(m.sum<PERFA.fenster)return;
 const mittel=m.sum/m.n,zaeh=mittel>Math.max(PERFA.zaeh,m.normal*1.4)||m.lang/m.n>PERFA.lang&&mittel>m.normal*1.1;m.sum=m.n=m.lang=0;
 if(!m.an){m.zaeh=zaeh?m.zaeh+1:0;if(zaeh)m.vor=Math.max(m.vor*(m.zaeh>1),mittel);if(m.zaeh>=PERFA.ein){m.an=true;m.zaeh=m.gut=m.probe=m.best=0;optKlassen();}return;}
 if(m.probe<PERFA.ein){m.best=m.probe++?Math.min(m.best,mittel):mittel;if(m.probe===PERFA.ein&&m.best>m.vor*PERFA.gewinn){m.normal=m.best;m.an=false;m.vor=0;optKlassen();}return;}
 m.gut=zaeh?0:m.gut+PERFA.fenster/1000;if(m.gut>=m.ruhe){m.an=false;m.vor=0;m.ruhe=Math.min(PERFA.ruheMax,m.ruhe*2);optKlassen();}}
function setzeOpt(k,v){OPT[k]=v;if(k==='perf')perfM=perfNeu();try{localStorage.setItem(OPT_KEY,JSON.stringify(OPT));}catch(e){}optKlassen();}
const wenigBewegung=matchMedia('(prefers-reduced-motion:reduce)'),ruhig=()=>OPT.ruhig||perfAn()||wenigBewegung.matches;

/* Zahlen. fmt: kurz und gerundet, kurz: ohne Nullen am Ende, mal: bis zu zwei Kommastellen genau */
const ZAHLFORMAT=[['kurz','Kurz','150M'],['wiss','Wissenschaftlich','1,5e8'],['tech','Technisch','150e6']];
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
const komma=x=>String(x).replace('.',',');
/* x als Zahl mal Zehnerpotenz; schritt 3 lässt nur e3, e6, e9 ... zu */
function potenz(x,schritt){let e=Math.floor(Math.log10(x)/schritt+1e-10)*schritt,v=Math.round(x/Math.pow(10,e)*100)/100;if(v>=Math.pow(10,schritt)){v/=Math.pow(10,schritt);e+=schritt;}return komma(v.toFixed(2))+'e'+e;}
const alsPotenz=x=>OPT.zahl==='wiss'?potenz(x,1):OPT.zahl==='tech'?potenz(x,3):'';
function fmt(x,int){
 if(x!==x)return'?';if(!isFinite(x))return'∞';
 if(x<1000)return komma(int||x>=100?Math.floor(x+1e-9):x.toFixed(x<10&&x%1>.005?(x<2?2:1):x%1>.05?1:0));
 if(OPT.zahl!=='kurz')return alsPotenz(x);
 let e=Math.floor(Math.log10(x)/3+1e-10),v=x/Math.pow(1000,e);
 if(v>=999.5){v/=1000;e++;} // sonst stünde bei 999.999 "1000K" statt "1,00M"
 return e>=SUF.length?potenz(x,1):komma(v.toFixed(v<9.995?2:v<99.95?1:0))+SUF[e];
}
const ohneNullen=t=>t.replace(/,(\d*?)0+(?=e|\D*$)/,(m,d)=>d?','+d:'');
const kurz=x=>ohneNullen(fmt(x));
function mal(x){
 if(x!==x)return'?';if(!isFinite(x))return'∞';
 if(x>=1000&&OPT.zahl!=='kurz')return ohneNullen(alsPotenz(x));
 let e=0,v=x;while(e<SUF.length-1&&Math.round(v*100)/100>=1000){v/=1000;e++;}
 v=Math.round(v*100)/100;return v>=1000?ohneNullen(potenz(x,1)):komma(v)+SUF[e];
}
const dur=t=>t<60?Math.min(59,Math.ceil(t))+' s':t<3600?Math.floor(t/60)+' min':Math.floor(t/3600)+' h '+Math.floor(t%3600/60)+' min';
// Jede Rune hat ihre eigene Farbe, siehe .u… im CSS
const rar=id=>'u'+id;
const feldFarbe=k=>k==='s'?'#70747b':k==='g'?'#b98af0':k==='x'?'#7df0ff':ORES[k].f;
const FELDNAME={s:'Stein',g:'Geode',x:'Kristall'};
const pz=p=>komma((p*100).toFixed(p>=.1?1:p>=.001?2:4))+' %';
const menuBild=n=>n==='Yin & Yang'?yyDisc('ic img'):sym(n==='Ascension'?'asc':'menu-'+n,'img');
const kreis=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0`;
const SYM={
 '1_0':kreis(10,19,7)+kreis(18,8,3.5)+'M6 18Q7 15 10 15',
 '1_1':'M12 29V12M12 22L5 16V9M12 19L19 14V7M12 12L9 5M12 12L15 4M5 13L2 10',
 '1_2':kreis(12,14,4.5)+'M2 14Q3 25 12 26Q21 25 22 14M2 14L7 17M22 14L17 17',
 '1_3':'M3 24Q7 9 18 5Q14 14 20 24ZM1 28Q4 25 7 28T13 28T19 28T23 27',
 '1_4':'M4 18Q9 10 17 15L22 11V25L17 21Q9 27 4 18ZM8 13Q7 5 2 7'+kreis(2,8.5,1.5)+'M5 20L8 18L10 21L12 18',
 '1_5':'M7 14Q7 4 12 4Q17 4 17 14ZM8 14Q8 22 3 23Q1 26 4 28M12 14V28M16 14Q16 22 21 23Q23 26 20 28M10 10h.1M14 10h.1',
 '1_6':'M3 27Q3 17 9 17Q15 17 15 22Q15 27 19 25Q23 22 20 14Q18 7 12 7L9 4V9L5 12L12 13',
 '1_7':'M3 11L12 4L21 11ZM5 11V24M10 11V24M14 11V24M19 11V24M2 24H22M1 29Q4 26 7 29T13 29T19 29T23 28',
 '2_0':'M12 5Q19 13 17 20Q15 27 12 27Q8 27 7 20Q7 15 10 13Q11 16 12 17Q13 11 12 5Z',
 '2_1':'M4 10H20M2 16H22M5 22H19'+kreis(12,27,1),
 '2_2':'M12 4L20 9V22L12 28L4 22V9ZM4 9L12 14L20 9M12 14V28',
 '2_3':'M3 27L9 11H15L21 27ZM9 11L12 17L15 11M12 17V27',
 '2_4':'M6 28Q2 21 9 18Q19 15 15 8Q12 4 8 7M9 18L4 15M14 15L20 18M8 23L14 26',
 '2_5':'M12 28V12M12 12Q4 12 5 4M12 12Q20 12 19 4M12 12V3M5 28H19',
 '2_6':'M12 28Q10 20 2 8Q11 10 12 17Q13 10 22 8Q14 20 12 28M12 17V7'+kreis(12,5,2),
 '2_7':'M2 25L8 12Q12 16 16 12L22 25ZM9 8V4M12 9V3M15 8V4',
 '3_0':'M12 6L13 15L21 16L13 17L12 26L11 17L3 16L11 15ZM19 6h.1M5 25h.1',
 '3_1':kreis(16,20,4)+'M12 17L3 6M15 16L9 5M11 21L2 14',
 '3_2':'M4 20Q2 13 9 13Q11 6 17 10Q23 12 20 18Q22 25 14 24Q8 28 4 20ZM10 18h.1M15 16h.1',
 '3_3':kreis(12,16,8)+'M15 9Q8 16 15 23M12 3V5M12 27V29',
 '3_4':kreis(12,16,3)+'M12 3V12M12 20V29M4 11Q12 6 20 11M4 21Q12 26 20 21',
 '3_5':kreis(12,16,3.5)+'M2 20Q12 9 22 12M2 20Q12 27 22 12M12 3V8M12 24V29',
 '3_6':'M4 7L11 11L9 19L17 23L21 15L11 11'+kreis(4,7,1)+kreis(21,15,1)+kreis(17,23,1),
 '3_7':'M12 3L14 12L21 7L17 15L23 18L16 19L18 27L12 21L6 27L8 19L1 18L7 15L3 7L10 12Z',
 '4_0':'M5 28V14Q5 5 12 5Q19 5 19 14V28L15 24L12 28L9 24ZM9 14h.1M15 14h.1',
 '4_1':'M13 3L8 12L14 16L8 21L12 29M4 9L6 13M20 20L17 24',
 '4_2':kreis(12,16,2)+'M7 11Q3 16 7 21M17 11Q21 16 17 21M4 7Q-1 16 4 25M20 7Q25 16 20 25',
 '4_3':'M2 18H22M5 18Q5 10 12 10Q19 10 19 18M6 23H18M9 27H15',
 '4_4':kreis(12,16,9)+'M5 23L19 9',
 '4_5':'M3 6Q12 14 21 6M5 12Q12 19 19 12M7 18Q12 23 17 18M10 24Q12 26 14 24',
 '4_6':'M5 5H19L5 27H19ZM12 16h.1',
 '4_7':'M12 16Q7 9 3 13Q1 16 3 19Q7 23 12 16Q17 9 21 13Q23 16 21 19Q17 23 12 16Z',
 secret:'M4 7H14V12H20V17H10V22H17V27M4 17H7M4 22H6M17 7H20'
};
/* Gemeinsamer Vektoratlas. Geometrie und Farbverläufe einmal definieren,
   in Menü, Tooltip und Spielbrett nur die kleinen Verweise austauschen. */
const ART=(()=>{
 const art={},defs=[],ink='#100f21';
 const path=(d,f,s='none',w=1.6)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const pen=(d,s,w=2.7)=>path(d,'none',s,w);
 const oval=(x,y,r,h,f,s='none',w=1.6)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const group=(t,v)=>`<g transform="${t}">${v}</g>`,spin=(v,a)=>group('rotate('+a+' 24 24)',v);
 const pos=(v,x,y,z)=>group(`translate(${x} ${y}) scale(${z}) translate(-24 -24)`,v);
 const grad=(k,colors)=>{defs.push(`<linearGradient id="br-${k}" x1=".26" x2=".64" y2="1">${colors.split(' ').map((v,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`);return 'url(#br-'+k+')'};
 const gold=grad('gold','fffcac ffd342 ff9115 b84a10'),silver=grad('steel','ffffff cde5ff 829dc8 41547c'),pink=grad('rose','fff2fa ff87d5 e64399 a01978'),rose=grad('coral','ffe4dc ff8584 f44466 9e194a'),blue=grad('blue','d4ffff 61d3ff 2572e4 243d9c'),violet=grad('violet','f4dbff cd8eff 9740e9 51229e'),teal=grad('teal','ddffff 56ffed 0cc4cb 147797'),green=grad('green','f4ff92 8cea48 2ac174 08724d');
 const star=(f=gold)=>path('M24 2L30 17L46 24L30 30L24 46L18 30L2 24L18 17Z',f,ink)+path('M24 3V24L18 18ZM3 24H24L18 29ZM24 24L30 30L24 45Z','#fff7ca99')+path('M24 24L30 17L45 24Z','#ffffff92');
 const shine=(x,y,r=3)=>pos(star('#fff'),x,y,r/22);
 const stone=(i,mark,pack=false)=>{
 const cols=['64df8a','24c9fa','ff782e','ffe788','a774ff','b286ff','70dc49','d48756','93e248','fa569e','28c991','c47cf9','23aeff','ffc852','57cefc','ff694e','ffdcbb','4094ef','cf69ed','fc4b80','16dcba','ffbc57','ff6826','a69bbb','7191c2','ff342c','ffac29','55c6fb','ff515f','ee446e','ffdb73','76d9ff','ef78ba','c69aff','20dbd5','f17938','97b4ff','ffe9ac','9272ec','de37f2','56adff','e84783','b2c0d7','6245b7','23e4bc','ebddff','60ffd5',...DRUNEFARBE];
 const h=cols[i],c='#'+h;
 const mix=(v,w=0)=>h.match(/../g).map(a=>Math.round(parseInt(a,16)*v+255*w).toString(16).padStart(2,'0')).join('');
 const a='#'+mix(.42,.58),dark='#'+mix(.29),light=grad('cut'+i,[mix(.34,.66),h,mix(.68),mix(.29)].join(' ')),face=grad('face'+i,[mix(.48,.04),mix(.25,.03),mix(.12,.02),mix(.3,.02)].join(' '));
 const outline=['M4 28L9 13L20 4L33 3L43 17L44 31L34 43L16 46L7 39Z','M4 25L14 7L31 3L44 20L40 37L24 46L9 39Z','M6 17L18 4L33 5L43 21L40 36L29 45L12 42L4 31Z'][i%3];
 return path(outline,light,ink,2.1)+path('M6 25L14 12L27 6L20 14L11 21Z','#ffffff68')+path('M10 37L18 41L32 39L25 44L15 43Z',c)+path('M35 10L42 20L39 29L36 24Z',a)+path('M10 25L16 13L29 9L38 20L36 33L26 40L14 37Z',face,dark,1)+path('M11 25L16 14L29 10L22 18Z','#ffffff15')+pen('M12 14L18 9L26 7',a,1.3)+pen('M37 34L32 39',c,1.2)+mark(a,c)+(pack?shine(35,8,4)+shine(9,32,2.4):'');
 };
 const glyph=d=>(a,c)=>group('translate(13.45 10.1) scale(.88)',pen(d,ink,4)+pen(d,a,2.65));
 const leaf=(a,c)=>path('M16 33C6 19 29 19 32 12C38 34 25 36 20 33L30 20L18 31L15 36L13 35Z',a)+path('M16 30L22 24L14 27Z',c);
 const wave=(a,c)=>pen('M14 22Q18 17 24 21T34 20M14 28Q18 23 24 27T34 26',a,3.3);
 const marks=[leaf,wave,(a,c)=>path('M15 33L21 19H27L35 33L27 30L23 24L21 31Z',a)+pen('M23 15L21 12M28 15L30 12',c,2),a=>pos(star(a),24,24,.55),(a,c)=>oval(24,24,7,9,ink,a,2.3)+spin(oval(24,24,12,3,'none',c,2),-27),glyph('M12 3L22 16L12 29L2 16ZM12 10V22')];
 marks.forEach((v,i)=>art['pack'+i]=stone(i,v,true));
 const forest=[(a,c)=>path('M14 29Q15 23 21 25Q25 23 29 25Q34 25 35 32H14Z',c)+path('M18 22Q23 11 30 22Z',a),glyph('M12 4V14L4 20L2 26M12 14L20 20L22 25M12 14V27M8 19L7 26M16 18L18 24'),leaf,(a,c)=>Array.from({length:5},(_,i)=>spin(oval(24,18,3.7,5.1,a),72*i)).join('')+oval(24,24,3,3,c,ink,1),glyph('M10 29Q22 20 10 16T13 6Q19 8 15 11M13 21Q19 14 22 17M10 25L3 20'),glyph('M12 29V11M12 19L4 13L3 8M12 24L20 17L22 10M12 14L8 6M12 13L17 4'),glyph('M4 27Q25 18 17 9Q9 2 6 11Q5 17 11 15Q14 13 11 11'),glyph('M12 4L21 23H3ZM12 12L8 25L12 29L16 25Z')];
 forest.forEach((fn,i)=>art['0_'+i]=stone(i+6,fn));
 for(let p=1;p<5;p++)for(let j=0;j<8;j++){const id=p+'_'+j;art[id]=stone(6+p*8+j,glyph(SYM[id]))}
 art.secret=stone(46,(a,c)=>group('translate(1 1)',glyph(SYM.secret)('#ff42aa',c))+glyph(SYM.secret)(a,c))+path('M6 17H17V19H5ZM29 30H45V33H29Z','#63fff2')+path('M36 13H46V15H36ZM3 35H13V37H3Z','#ff439f');
 art.steine=pos(spin(art.pack1,-19),11,27,.56)+pos(spin(art.pack0,17),37,27,.56)+pos(art.pack5,24,22,.75);
 art.zwei=pos(art.pack1,15,20,.68)+pos(art.pack0,31,28,.68);
 art['menu-Runes']=art.pack5;
 art.asc=star()+path('M24 12L35 24L24 35L13 24Z',violet,'#fff5b4',1.5)+path('M24 14L24 24H15Z','#fff9');
 art.super=star(pink)+shine(24,23,7);
 art.evo=path('M23 41L16 31L6 27L2 9L17 16L24 24L31 16L46 9L42 27L32 31Z',green,ink)+path('M4 12L18 20L22 28L9 20ZM44 12L31 20L26 28L39 20Z','#dcffb8')+path('M24 7L31 20L24 34L17 20Z',teal,ink)+pen('M24 12L21 20','#edffff',2);
 art.trans=path('M24 2L38 23L24 46L10 23Z',teal,ink)+path('M24 4L23 25L12 23Z','#e7ffffaa')+spin(oval(24,24,23,6,'none','#0f283e',5)+oval(24,24,23,6,'none','#ffdf84',2.4),-25)+shine(33,8,4);
 art.sing=oval(24,24,17,17,violet,ink)+oval(24,24,12,12,ink,'#ecd3ff',2)+spin(pen('M10 20C-10 21 4 33 25 29S55 19 38 19','#d3acff',3),-24)+shine(36,9,4);
 art.cash=group('rotate(-23 24 24)',path('M5 10H43V37H5Z','#12654a',ink)+path('M5 9H43V30H5Z',green,ink)+pen('M8 33H40','#6ede82',1.6)+oval(24,19,8,8,'#16885a')+path('M19 9H28V37H19Z',gold)+pen('M9 16V13H14M34 26H39V23','#f1ffb5',1.8));
 const arrow=path('M24 2L44 23L33 23V44H15V23H4Z',blue,ink,2)+path('M24 4V21L8 21Z','#fff7')+pen('M18 26V38','#caefff',2);
 art.mult=pos(arrow,13,30,.7)+pos(arrow,32,20,.8);
 const arc=path('M4 21C7 6 22 0 35 9L40 4L44 20L27 18L31 14Q20 7 12 23Z',rose,ink)+pen('M9 16Q17 5 28 9','#ffddda',1.7);
 art.rebirth=arc+spin(arc,180);
 art.krone=path('M4 12L15 21L24 5L33 21L44 12L39 38H9Z',violet,ink)+path('M7 16L14 31H34L42 16L38 35H10Z','#561490')+path('M9 35H39V41H9Z',violet,ink)+path('M24 17L30 25L24 32L18 25Z',gold,ink)+shine(24,6,4);
 art['menu-Prestige']=art.krone;
 art['menu-Buttons']=oval(24,31,22,12,silver,ink,2)+oval(24,26,21,11,silver,ink)+oval(24,24,17,10,ink)+path('M9 16V24C9 35 39 35 39 24V16Z',blue,ink)+oval(24,16,15,10,blue,ink)+pen('M14 15Q17 10 24 10','#e5ffff',2.7);
 art['menu-Mine']=spin(path('M20 6H28V44H20Z',gold,ink,2)+pen('M22 18V40','#ffe38b',1.5)+path('M1 22Q7 6 24 6Q40 6 47 22Q26 10 1 22Z',teal,ink)+path('M19 5H29V16H19Z',silver,ink)+pen('M7 16L16 11','#f5ffff',1.8),39);
 art['menu-Achievements']=pen('M13 9H4Q3 25 18 25M35 9H44Q44 25 30 25',gold,5)+path('M10 5H38Q38 25 28 28L27 35L35 38V43H13V38L21 35L20 28Q10 25 10 5Z',gold,ink)+pen('M14 9L16 18','#fff8b6',2.5)+pos(star('#ad550d'),24,16,.39);
 art['menu-Settings']=Array.from({length:8},(_,i)=>spin(path('M18 12L20 2H28L30 12Z',silver,ink),45*i)).join('')+oval(24,24,17,17,silver)+oval(24,24,9,9,ink,'#f0f8ff',2)+oval(24,24,6,6,'#37405c');
 art.blitz=path('M24 2H41L28 18H43L12 46L20 27H5Z',gold,ink,2)+path('M25 4H36L12 22Z','#fffbc0');
 art.klee=pen('M24 21Q29 36 16 44','#6ada52',4)+[0,90,180,270].map(x=>spin(path('M24 23C4 19 12 -3 24 6C37 -2 43 20 24 23Z',green,ink,1.1)+pen('M16 11Q16 7 20 9','#edffba',2),x)).join('')+oval(24,23,3,3,'#daff80');
 art.credit=oval(24,26,20,20,'#a95715',ink)+oval(24,23,20,20,gold,ink)+oval(24,23,15,15,'#cb6711','#fff19a',1.7)+pen('M15 30V16L24 24L33 16V30','#ffe78c',4)+shine(11,10,4);
 art.schloss=pen('M12 22V15A12 12 0 0 1 36 15V22',silver,6)+path('M6 20H42V43H6Z',gold,ink)+oval(24,29,4,4,ink)+pen('M24 30V35',ink,4);
 art.uhr=oval(24,24,21,21,teal,ink)+oval(24,24,15,15,silver,ink)+pen('M24 13V25L33 29',ink,4)+path('M31 6L43 3L41 17Z',teal,ink);
 art.bohrer=spin(path('M15 3H33V13H15Z',gold,ink)+path('M11 13H37L24 46Z',silver,ink)+pen('M12 20L34 16M16 27L31 24M20 34L28 32','#485a7d',3)+path('M9 9H39V16H9Z',blue,ink),43);
 art.balken=[0,1,2].map((j)=>path('M'+(4+14*j)+' 43v-'+(15+j*11)+'h11V43Z',[teal,blue,violet][j],ink)).join('');
 art.spross=pos(art.pack0,24,24,.94);
 art.wind=pen('M4 18H31Q44 17 39 9Q34 3 28 10M6 25H37Q46 25 42 32M3 32H22Q32 37 22 42',teal,5);
 art.welle=art.pack1;
 art.ok=pen('M6 25L18 37L42 10','#68ffbc',7);
 art.frage=oval(24,24,19,19,silver,ink)+pen('M16 18Q16 11 24 11C35 11 34 22 27 24L24 27M24 34V35',ink,4);
 art.cap=path('M14 5L24 9L34 5L30 16Q55 43 24 44Q-7 43 18 16Z',violet,ink)+pen('M16 16H32',gold,4)+pos(art.pack5,24,30,.48);
 art.challenge=spin(path('M24 2L30 9L27 32H21L18 9Z',silver,ink)+pen('M15 31H33M24 34V43',gold,5),43);
 art.challenge+=spin(art.challenge,-86);
 art.fuse=pos(art.pack1,12,27,.56)+pos(art.pack5,36,27,.56)+pos(art.asc,24,20,.75);
 art.save=path('M6 5H34L42 13V43H6Z',blue,ink)+path('M13 6H32V18H13ZM13 26H35V42H13Z',silver,ink)+pen('M26 10V14M18 32H30M18 37H30',ink,2);
 art.display=path('M3 6H45V35H3Z',silver,ink)+path('M7 10H41V30H7Z',blue)+pen('M24 36V42M14 43H34',silver,4)+pen('M12 21L20 14M17 25L23 20','#fff9',2);
 art.keys=path('M2 9H46V39H2Z',silver,ink)+[0,1].map(y=>[0,1,2,3,4].map(x=>path('M'+(7+x*7)+' '+(14+y*7)+'h5v5h-5Z','#344868')).join('')).join('')+pen('M14 32H34','#344868',4);
 const gemCut=(f)=>path('M24 2L39 13L38 34L24 46L10 35L8 15Z',f,ink,2)+path('M10 15L24 4L21 16L14 32Z','#fff7')+path('M24 43L21 16L37 14L31 32Z','#15103044')+path('M23 16L25 5L37 13Z','#ffffff77')+pen('M13 15L21 8','#fff9',1.7);
 const colors=['e38a4a','79a6e2','d8eeff','ffbf17','42ecff','27e995','fb305e','9972c8','ffdc65','ff6924','9054ff','ecebff','93b4cf','b95cff','35e0c0','86b4ff','ff86c6','ffd27a'];
 colors.forEach((c,j)=>{
 const paint=grad('ore'+j,'ffffff '+c+' '+c+' 312344'),shard=gemCut(paint);
 const cluster=pos(spin(shard,-40),12,31,.64)+pos(spin(shard,38),36,30,.63)+pos(shard,24,21,.87);
 let v=cluster;
 if(j<2||j===9){const rock=group('translate(-6 5) scale(1.25 .82)',shard);v=pos(rock,24,16,.76)+pos(rock,13,32,.65)+pos(rock,33,32,.64)}
 if(j===4)v=path('M3 17L13 6H35L45 17L24 43Z',paint,ink)+path('M4 17H44L24 42L14 17L24 7L34 17L24 42Z','#225b8780')+pen('M6 16H41M14 16L24 7L34 16','#caffff',2);
 if([5,6,7,10,11].includes(j))v=pos(shard,24,24,.99)+pos([art.steine,art.asc,art.sing,art.trans,star()][[5,6,7,10,11].indexOf(j)],24,24,.43);
 if(j===8)v=star(paint)+shine(24,24,10);
 if(j===12)v=path('M4 34L12 20H36L44 34L38 43H10Z',paint,ink,2)+path('M12 20L20 7H36L44 20V34L36 20Z',paint,ink,1.6)+path('M12 20L20 7H36L30 20Z','#ffffff80')+pen('M12 34H36','#1c284090',2);
 if(j===14)v=path('M24 2L42 14V34L24 46L6 34V14Z',paint,ink,2)+path('M24 2V24L6 14ZM24 24L42 34L24 46Z','#ffffff55')+path('M24 13L34 24L24 35L14 24Z','#0c4a52','#c9fff4',1.6);
 if(j===15)v=pos(star(paint),24,24,1)+oval(24,24,8,8,'#fff','#4a6fd0',2);
 if(j===16)v=oval(24,24,15,15,paint,ink)+path('M24 9L33 24L24 39L15 24Z','#ffffff66')+spin(oval(24,24,23,7,'none',ink,5)+oval(24,24,23,7,'none','#ffe0f2',2.4),-28);
 if(j===17)v=pos(shard,24,28,.86)+path('M7 14L15 20L24 5L33 20L41 14L37 28H11Z',gold,ink,1.8);
 art['ore'+j]=v+(j>=3?shine(34,10,3.7):'');
 });
 art.ores=group('scale(1 .82) translate(0 7)',gemCut(silver));
 art.orex=gemCut(teal)+shine(28,16,6);
 art.oreg=path('M3 35L8 15L23 3L41 17L45 37L34 44H12Z',silver,ink)+path('M9 34L15 17L23 12L36 20L39 35L25 39Z','#44275c')+pos(art.ore10,23,26,.6);
 art.geode=art.oreg;
 art.dust=pos(art.ore10,23,18,.66)+pos(art.ore10,12,31,.54)+pos(art.ore10,34,32,.58)+pos(art.ore11,22,32,.46)+shine(37,13,4);
 art.automation=art['menu-Settings']+pos(art.blitz,25,24,.6);
 const badge=(a,b)=>pos(a,21,21,.87)+pos(b,36,35,.52);
 Object.assign(art,{power:badge(art.pack5,art.blitz),raff:badge(art.dust,art.asc),sift:badge(art.dust,art.bohrer),finder:badge(art.oreg,art.klee),grav:badge(art['menu-Mine'],art.sing),star:badge(art.bohrer,art.asc),minepower:badge(art['menu-Mine'],art.blitz),fortune:badge(art.klee,art.asc),events:badge(art.uhr,art.blitz),rich:badge(art.ore3,art.credit),evolved:badge(art.cash,art.evo),maxed:badge(art.pack0,art.ok)});
 for(const [id,k] of Object.entries({f2:'mult',f7:'rebirth',f12:'super',h1:'evo',h2:'dust',h4:'spross',k1:'krone',k2:'menu-Mine'}))art[id]=badge(art[k],art['menu-Settings']);
 ['menu-Buttons','menu-Runes','cash','menu-Mine','spross','sing'].forEach((k,i)=>art['c'+(i+1)]=badge(art[k],art.challenge));
 dungeonArt({art,path,pen,oval,pos,spin,grad,ink,stone,glyph,gemCut,shine,gold,silver});
 spaetArt(art,{path,pen,oval,pos,spin,grad,ink,gold,teal,violet,star,shine,stone,glyph});
 resArt(art,{path,pen,grad,ink,gold,violet,shine});
 art.d_hp=path('M24 45C2 30 1 8 14 6Q21 5 24 13Q27 5 34 6C47 8 46 30 24 45Z',rose,ink,2)+path('M24 13V45C8 34 4 18 10 9Q19 6 24 13Z','#ffffff40');
 art.oreluck=badge(art.ore3,art.klee);art.doppelt=badge(art.ore1,art.ore0);art.orekrit=badge(art['menu-Mine'],star());art.magnet=badge(art.credit,art.asc);art.index=badge(art.ore4,art.balken);
 const holder=document.createElementNS('http://www.w3.org/2000/svg','svg');
 holder.setAttribute('width','0');holder.setAttribute('height','0');holder.style.position='absolute';holder.setAttribute('aria-hidden','true');
 holder.innerHTML='<defs>'+defs.join('')+Object.entries(art).map(([k,v])=>`<symbol id="brI-${k}" viewBox="-1 -1 50 50">${v}</symbol>`).join('')+'</defs>';
 document.body.appendChild(holder);
 return art;
})();
const ICON=ART;
function sym(n,cls=''){return `<svg class="ic jewel ${cls}" viewBox="0 0 50 50" aria-hidden="true"><use href="#brI-${ART[n]?n:'frage'}" width="50" height="50"/></svg>`;}
const gem=(id,cls='')=>sym(id,'gem r'+rar(id)+' '+cls),packBild=(i,cls='')=>sym('pack'+i,'gem '+cls),erz=(k,cls='')=>sym('ore'+k,cls);
const STATBILD=i=>['cash','mult','rebirth','super','evo'][i]||'evo';
const signs={speed:'blitz',luck:'klee',bulk:'steine',frost:'krone',dmg:'menu-Mine',evo:'evo',mine:'minepower',pp:'krone',resp:'uhr',value:'credit',power:'power',cap:'cap',raff:'raff',star:'star',sift:'sift',finder:'finder',grav:'grav',anvil:'balken',oluck:'oreluck',oreluck:'oreluck',multi:'steine',dbl:'doppelt',krit:'orekrit',magnet:'magnet',index:'index',runeeff:'power',geo:'geode',auto:'bohrer'};

/* DOM abgleichen statt ersetzen, damit Klicks und Fokus nie verloren gehen */
function gleicheAn(o,n){
 const leiste=n.hasAttribute('data-bar'); // deren style gehört live()
 for(let i=o.attributes.length-1;i>=0;i--){const t=o.attributes[i].name;if(!n.hasAttribute(t)&&!(t==='open'&&o.nodeName==='DETAILS')&&!(t==='style'&&leiste))o.removeAttribute(t);}
 for(const t of n.attributes)if(o.getAttribute(t.name)!==t.value)o.setAttribute(t.name,t.value);}
/* Diese Teile füllt jemand anders: data-pop die Kampfanimation, data-num live(), data-eigen eine eigene Funktion wie wandBild() */
const fremd=(o,n)=>n.hasAttribute('data-pop')&&o.hasAttribute('data-pop')||['data-num','data-eigen'].some(k=>n.hasAttribute(k)&&o.getAttribute(k)===n.getAttribute(k));
function morph(a,b){let o=a.firstChild,n=b.firstChild;
 while(n){const n2=n.nextSibling;if(!o){a.appendChild(n);n=n2;continue;}const o2=o.nextSibling;
  if(o.nodeType!==n.nodeType||o.nodeName!==n.nodeName)a.replaceChild(n,o);
  else if(n.nodeType===3){if(o.data!==n.data)o.data=n.data;}
  else if(n.nodeType===1&&!fremd(o,n)){gleicheAn(o,n);if(o.nodeName==='INPUT'&&o.dataset.c&&o!==document.activeElement)o.value=n.getAttribute('value');if(o.nodeName!=='TEXTAREA')morph(o,n);}
  o=o2;n=n2;}
 while(o){const o2=o.nextSibling;o.remove();o=o2;}}
function put(el,h){if(el._h===h)return;el._h=h;const t=document.createElement('template');t.innerHTML=h;morph(el,t.content);domNeu();}
function toast(t){const d=document.createElement('div');d.textContent=t;$('#toast').appendChild(d);while($('#toast').children.length>3)$('#toast').firstChild.remove();setTimeout(()=>d.remove(),4200);}
/* Sammelt gleichartige Funde kurz und zeigt sie als eine Meldung: der beste mit Namen, der Rest als Zahl. wert: höher ist besser */
const sammel={};
function toastSammel(art,text,wert){const m=sammel[art]||(sammel[art]={n:0,wert:-1});m.n++;if(wert>m.wert){m.wert=wert;m.text=text;}if(m.n===1)setTimeout(()=>{delete sammel[art];toast(m.text+(m.n>1?` und ${kurz(m.n-1)} ${m.n>2?'weitere':'weiteres'}`:''));},art==='sofort'?0:900);}

/* ---- Dialoge ----
   dialog({titel, text, ja, tat, gefahr}) fragt nach, nur tat() führt etwas aus. text darf eine Funktion sein, dann bleibt er aktuell.
   Solange ein Dialog offen ist, ist alles dahinter gesperrt. Eine Rückfrage kann also nie vorgemerkt bleiben. */
const SPERRE=400; // Millisekunden: Der zweite Klick eines Doppelklicks bestätigt nichts
const HINTEN=['#top','nav','main','#drops','#dev'];
let offen=null;
function dialog(d){offen={...d,seit:Date.now(),vorher:offen?offen.vorher:document.activeElement};gehalten.clear();minenStopp();tippWeg();zeigeDialog();
 const b=$('#decke [autofocus]')||$('#decke button');if(b)b.focus();}
const modal=(html,fest)=>dialog({html,fest});
function zeigeDialog(){const d=offen,decke=$('#decke');decke.hidden=!d;for(const q of HINTEN){const e=$(q);if(e)e.inert=!!d;}
 if(!d){put(decke,'');return;}
 const innen=d.html||`<h2>${d.titel}</h2>${typeof d.text==='function'?d.text():d.text}<div class="dwahl"><button class="gross${d.gefahr?' rot':' pp'}" data-a="ja"${d.gefahr?'':' autofocus'}>${d.ja}</button><button class="gross grau" data-a="zu"${d.gefahr?' autofocus':''}>Abbrechen</button>${d.mehr||''}</div>`;
 put(decke,`<div role="dialog" aria-modal="true" aria-label="${d.titel||'Hinweis'}">${innen}</div>`);}
function dialogZu(){const v=offen&&offen.vorher;offen=null;zeigeDialog();if(v&&v.isConnected&&v!==document.body)v.focus();}

/* ---- Tooltips ----
   Ein einziges Element für alle, immer im sichtbaren Bereich. Zeigt bei Maus, Tastaturfokus und Antippen.
   data-tip="art:wert" ruft TIPP.art(wert) auf; leerer Text zeigt nichts. */
let tippAn=null;
const faktor=f=>f>0&&f<.001?'÷'+mal(1/f):'×'+mal(f<1?Math.round(f*1000)/1000:f);
const liste=(titel,q)=>`<b>${titel}</b>`+(q.length?q.slice(0,12).map(([n,f])=>`<span>${n}<i>${faktor(f)}</i></span>`).join(''):'<span>Noch keine Boni</span>');
const TIPP={
 stat:i=>liste(STATS[i].n+(+i?' je Button':' pro Sekunde'),statQuellen(s,+i)),
 pp:()=>liste('Prestige Points',quellen(s,'frost')),
 luck:()=>liste('Rune Luck',quellen(s,'luck')),
 speed:()=>liste('Rune Speed',[...quellen(s,'speed')]),
 bulk:()=>liste('Rune Bulk',quellen(s,'bulk')),
 dmg:()=>liste('Mining Damage',quellen(s,'dmg')),
 over:()=>{const d=s.mine.at,m={},norm=mal(overkill(tileHP(d)));for(const[k]of tileChancen(s,d)){const v=mal(overkill(feldHP(k,d)));if(v!==norm)(m[v]=m[v]||[]).push(FELDNAME[k]||ORES[k].n);}
  return`<b>Overkill Mining</b><p>Überschüssiger Mining Damage erhöht deinen Tiefenfortschritt. Je stärker du ein Erz mit einem Schlag zerstörst, desto mehr Fortschritt erhältst du.</p>`+[[Object.keys(m).length?'Erze':'Alle Felder',norm],...Object.entries(m).map(([v,n])=>[n.join(', '),v])].map(([n,v])=>`<span>${n}<i>×${v}</i></span>`).join('');},
 credit:()=>liste('Mining Credits',quellen(s,'credit')),
 dust:()=>liste('Rune Dust',quellen(s,'dust')),
 trans:()=>liste('Transcendence',quellen(s,'trans')),
 sing:()=>liste('Singularity',quellen(s,'sing')),
 tree:id=>{const n=TREE.find(n=>n.id===id),l=s.tree[id]||0,lv=n.lv&&l?Object.values(n.lv)[0]:0;
  return[n.d,lv?`<span>Aktuell<i>${faktor(Math.pow(lv,l))}</i></span>`:'',tippAn&&tippAn.touch&&treeKaufbar(n)?'<span>Nochmal tippen zum Kaufen</span>':''].filter(Boolean).join('');},
 eta:()=>ETAHIN,dao19:()=>'Bei deiner Produktion jetzt, ohne weitere Käufe.',dao:tippDao,ewig:()=>`<b>${ETERNITY.n}</b><span>Alle Werte davor<i>×${mal(ewFaktor(s.ewig))}</i></span>`,
 zu:id=>'Braucht '+TREE.find(n=>n.id===TREE.find(n=>n.id===id).r).n
};
function tippWeg(){tippAn=null;$('#tipp').hidden=true;}
function tippZeig(el,touch=false){tippAn={el,touch};zeigeTipp();}
function zeigeTipp(){if(!tippAn)return;const t=$('#tipp'),el=tippAn.el,ref=el.dataset&&el.dataset.tip;
 if(!ref||!el.isConnected||offen){tippWeg();return;}
 const[art,wert]=ref.split(':'),html=TIPP[art](wert);if(!html){t.hidden=true;return;}
 put(t,html);t.hidden=false;
 const a=el.getBoundingClientRect(),b=t.getBoundingClientRect(),rand=8;
 const x=Math.max(rand,Math.min(innerWidth-b.width-rand,a.left+a.width/2-b.width/2));
 const oben=a.top-b.height-4,unten=a.bottom+6,y=oben>=rand?oben:Math.min(unten,innerHeight-b.height-rand);
 t.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;}
let zeiger='mouse'; // letzte Eingabeart: beim Antippen zeigt der erste Druck den Tooltip, erst der zweite kauft
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest('[data-tip]');if(el)tippZeig(el);else if(tippAn&&!tippAn.touch)tippWeg();});
document.addEventListener('pointerdown',e=>{zeiger=e.pointerType;if(zeiger!=='touch')return;const el=e.target.closest('[data-tip]');if(!el)tippWeg();else if(!['tree','dao'].includes(el.dataset.a)&&(!tippAn||tippAn.el!==el))tippZeig(el,true);},true);
document.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;const el=e.target.closest('[data-tip]');if(el)tippZeig(el);else tippWeg();});
document.addEventListener('focusout',e=>{if(tippAn&&tippAn.el===e.target&&!tippAn.touch)tippWeg();});

/* Yin & Yang: nur die Ansicht ist lokal, laufende Produktion und Rollen stehen im Save. */
let yyPage=0,yyPreview=0,yyPack=0,yyPick=0;
const yyNames=['Yin','Yang'],yyTabs=['Balance','Dao','Empowerment','Runes','Dao Tree','Harmony River','Challenges'],yyTabAb=[0,0,3,YIN.packs,DAO_TREE_AB,HARMONY.ab,20],yyZeig=[0,0,0,0,YIN.voll,DAO_TREE_AB,20];
const yyTabDa=i=>yyZeig[i]<=s.yy.rang&&(i<6||resDa(s));
const yyLabel=k=>({yl:'Yin & Yang Luck',ys:'Yin & Yang Speed',yb:'Yin & Yang Bulk',cond:'Condensed Dust',yin:'Yin',yang:'Yang',beide:'Yin & Yang'}[k]||KEYTXT[k]);
const yyNum=x=>x<100?String(+x.toFixed(3)).replace('.',','):kurz(x);
const yyIcon=k=>sym(({yl:'klee',ys:'blitz',yb:'steine',cond:'dust'})[k]||signs[k]||k);
const yyBtn=(v,html,active=false,off=false,c='')=>`<button data-a="yy" data-v="${v}" class="klein ${c}" ${active?'aria-pressed="true"':''} ${off?'disabled':''}>${html}</button>`;
function yyDisc(cls=''){
 return `<svg class="yyDisc ${cls}" viewBox="0 0 200 200" aria-hidden="true">
 <circle cx="100" cy="100" r="98" fill="#946033" stroke="#291d29" stroke-width="2"/>
 <circle cx="100" cy="100" r="94" fill="#352b45" stroke="#ffda87" stroke-width="5"/>
 <circle cx="100" cy="100" r="89" fill="#ffebba"/>
 <path d="M100 11a89 89 0 0 0 0 178a44.5 44.5 0 0 1 0-89a44.5 44.5 0 0 0 0-89" fill="#504982"/>
 <path d="M15 76L57 73 32 112 71 109 57 73 93 98 131 86 136 42 100 11 57 73 41 34Z" fill="#fff" opacity=".14"/>
 <path d="M185 116L146 102 139 145 99 189 129 164 152 165Z M11 100L32 112 72 109 57 144 99 189 56 175Z" fill="#241737" opacity=".23"/>
 <circle cx="100" cy="55" r="14" fill="#fff0ca" stroke="#302448" stroke-width="2"/>
 <circle cx="100" cy="145" r="14" fill="#353056" stroke="#302448" stroke-width="2"/></svg>`;
}
const yyDefs=[
'M32 11Q16 30 40 33Q26 46 15 33T32 11Z','M9 19H31Q44 19 37 10M8 26H37M14 33H29Q40 33 33 40','M12 25A13 13 0 1 0 38 25A13 13 0 1 0 12 25M8 38L42 12',
'M25 39Q8 36 9 21L19 26 25 10 31 26 41 21Q42 36 25 39Z M19 26L25 39 31 26','M10 38L17 14 25 9 33 14 40 38 25 32Z M18 22L22 24M32 22L28 24','M30 10Q15 31 40 30Q28 46 15 33T30 10ZM32 15V23M28 19H36',
'M25 25Q30 19 32 26Q34 34 22 34Q8 32 13 19Q21 4 35 15Q46 29 32 41','M25 25C8 3 2 44 25 25C48 3 42 44 25 25Z','M25 7L30 20 43 25 30 30 25 43 20 30 7 25 20 20Z M25 15V35',
'M18 25A7 7 0 1 0 32 25A7 7 0 1 0 18 25M25 9V14M25 36V41M9 25H14M36 25H41M14 14L17 17M33 33L36 36M14 36L17 33M33 17L36 14',
'M30 8L13 28H23L20 42 37 21H27Z','M25 8L29 21 41 25 29 29 25 42 21 29 9 25 21 21Z','M9 31H41M15 31A10 10 0 0 1 35 31M25 11V16M10 16L15 21M40 16L35 21M15 37H35',
'M25 8Q39 23 35 32Q28 43 17 35Q8 29 16 17L21 23Z M24 36L28 27','M10 30L25 13 40 30M10 37L25 20 40 37','M25 8L38 19 33 36 17 36 12 19Z M12 19L25 30 38 19M25 30V8','M11 25Q25 6 39 25Q25 44 11 25Z M20 25A5 5 0 1 0 30 25A5 5 0 1 0 20 25','M25 8L30 17 40 17 35 26 40 35 30 35 25 43 20 35 10 35 15 26 10 17 20 17Z'];
function yyStone(j,i,hidden=false){
 if(!hidden&&i>=9)return sym('y'+j+'_'+i,'yyStone');
 const h=hidden?230:(j?[39,25,48,32,12,43,22,45,34]:[265,228,248,255,271,194,204,233,269])[i],c=l=>'hsl('+h+' '+(hidden?12:65)+'% '+l+'%)';
 return `<svg viewBox="0 0 50 50" class="yyStone" aria-hidden="true"><path fill="${c(33)}" stroke="#100f20" stroke-width="2" d="M4 28L10 11 26 3 40 10 47 28 37 43 19 47 7 40Z"/><path fill="${c(65)}" d="M4 28L10 11 26 3 40 10 47 28 33 16 18 17 7 40Z"/><path fill="${c(83)}" d="M10 11L26 3 18 17Z M33 16L40 10 47 28Z"/><path fill="${c(51)}" d="M7 40L14 34 36 34 47 28 37 43 19 47Z"/><path fill="${c(23)}" d="M14 34L18 17 33 16 39 31 28 40Z"/>${hidden?'<text x="25" y="34" fill="#cccada" text-anchor="middle" font-size="26">?</text>':`<path d="${yyDefs[j*9+i]}" stroke="${j?'#fff4c4':'#f1eaff'}" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.8" fill="none"/>`}</svg>`;
}
const yyHead=()=>`<div class="reiter yytabs">${yyTabs.map((t,i)=>!yyTabDa(i)?'':yyBtn('page:'+i,t,yyPage===i)).join('')}</div>`;
const yyHide=()=>yyBtn('hide',OPT.yyHide?'Alle anzeigen':'Max. ausblenden',OPT.yyHide);
function yyRow(typ,j,i){
 const y=s.yy,q=yyAngebot(y,typ,j,i);
 if(q.ab>y.rang||OPT.yyHide&&q.l>=q.cap)return '';
 let title,info,icon;
 if(typ==='up'){const u=YIN.lokal[i];title=u[0];info=yyMalUp(i)?'×'+yyNum(u[5]):u[5];icon=i===9?sym('flow'):yyStone(j,i);}
 if(typ==='emp'){const [k,v]=YIN.emp[j][i];title=yyLabel(k);info='×'+yyNum(v);icon=yyIcon(k);}
 if(typ==='skill'){const a=YIN.skills[i];title=a[0];info=a[3];icon=yyIcon(['luck','speed','bulk','menu-Settings'][i]);}
 return `<div class="yyrow">${icon}<div>${title}<small>Lv. ${q.l} / ${q.cap} · ${info}</small></div>${yyBtn('buy:'+typ+':'+j+':'+i,q.l===q.cap?'MAX':(typ==='skill'?'je ':'')+kurz(q.preis),false,!q.kann,'yybuy')}</div>`;
}
function yyBar(j,r){
 const v=s.yy.geld[j],q=YIN.ziel[r];
 return `<div class="yybar"><i style="width:${Math.min(100,v/q*100)}%"></i></div><small>${kurz(v)} / ${kurz(q)}</small>`;
}
function yyRise(){
 const y=s.yy;
 if(y.rang===20&&resDa(s))return yyBtn('page:6',s.res.dao.n<DAOCH.length?`Dao ${21+s.res.dao.n} · Challenge`:zenDa(s)&&s.res.dao.m<DAOCH.length?`Zenith ${s.res.dao.m+1} · Challenge`:'Dao 25 erreicht',false,false,'yyrise');
 return yyBtn('rise',y.rang===20?'Dao 20 erreicht':'Dao-Aufstieg',false,!yyBereit(y),'yyrise');
}
function yySide(j,emp){
 const y=s.yy,typ=emp?'emp':'up',ls=emp?YIN.emp[j]:YIN.lokal;
 return `<section class="yycard side${j}"><h2>${yyNames[j]} <span>${kurz(y.geld[j])}</span></h2>
 ${emp?'':`<div>+${kurz(yyRate(y,j)*yyAnteil(y,j))}/s</div>${y.rang<20?yyBar(j,y.rang):''}`}
 <div class="yyrows">${ls.map((_,i)=>emp?i:(i+9)%10).map(i=>yyRow(typ,j,i)).join('')||'<small>Alle verfügbaren Upgrades maximiert</small>'}</div>
 ${emp?'':yyBtn('all:'+j,'Alle kaufen',false,!ls.some((_,i)=>yyAngebot(y,typ,j,i).kann))}</section>`;
}
function yyBalance(){
 const y=s.yy;
 return `<div class="yygrid yybal">${yySide(0,false)}<section class="yycard yycenter">
 <h2>Dao ${daoRang(s)}</h2>${daoZeile(false)}<div class="yycircle">${yyDisc()}
 ${y.rang<YIN.voll?'<button aria-label="Yin produzieren" data-a="yy" data-v="mode:0"></button><button aria-label="Yang produzieren" data-a="yy" data-v="mode:1"></button>':''}</div>
 ${y.rang<YIN.voll?`<div class="yyselect">${yyBtn('mode:0','Yin',y.seite===0)}${yyBtn('mode:2','50 / 50',y.seite===2,y.rang<YIN.balance)}${yyBtn('mode:1','Yang',y.seite===1)}</div>
 <small>${y.rang<YIN.balance?'50 / 50 ab Dao 5':'Ab Dao 10 je 100 % und Auto Buy'}</small>`:
 `<b>Yin 100 % · Yang 100 %</b>
 <small>Auto Buy · Freischaltungen vor Dao 10</small>
 <div class="wahl">${['Produktion','Empowerment','Runen-Upgrades'].map((name,i)=>yyBtn('auto:'+i,name+' · '+(y.auto[i]?'An':'Aus'),y.auto[i])).join('')}</div>
 `}
 <b>${y.rang<20?'Dao '+(y.rang+1)+' · je '+kurz(YIN.ziel[y.rang]):'Höchster Rang'}</b>${yyRise()}</section>${yySide(1,false)}</div>`;
}
function yyRanks(){
 const y=s.yy,r=yyPreview||Math.min(20,y.rang+1),[f,b,extra]=YIN.rang[r-1],start=Math.min(14,Math.max(1,r-3));
 const roman=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
 const next=r===y.rang+1;
 return `<div class="yyranks">${yyBtn('rank:'+(r-1),'‹',false,r===1)}
 ${Array.from({length:7},(_,i)=>yyBtn('rank:'+(start+i),'Dao '+(start+i)+(start+i<=y.rang?' ✓':''),r===start+i,false,start+i<=y.rang?'yybuy':'')).join('')}
 ${yyBtn('rank:'+(r+1),'›',false,r===20)}</div>
 <div class="yygrid"><section class="yycard yycenter"><h2>${next?'Dao '+y.rang+' → ':''}Dao ${r}</h2>
 <div class="yybadge">${'X'.repeat(Math.floor(r/10))+roman[r%10]}<div>${yyStone(1,Math.floor((r-1)/3))}</div></div>
 ${r<=y.rang?'<b>Bereits erreicht</b>':[0,1].map(j=>`<div class="side${j} yyrankbar">${yyNames[j]}${yyBar(j,r-1)}</div>`).join('')}
 ${next?daoZeile(true)+yyRise():yyBtn('rank:0','Zum aktuellen Rang')}</section>
 <section class="yycard"><h2>Permanente Boni</h2>
 ${Object.entries({beide:f,...b}).map(([k,v])=>`<div class="yyrow">${k==='beide'?yyDisc():yyIcon(k)}${yyLabel(k)}<strong>×${yyNum(v)}</strong></div>`).join('')}
 ${extra?'<strong>'+extra+'</strong>':''}
 <hr><b>Beim Aufstieg</b><small>Yin, Yang und alle lokalen Upgrades werden zurückgesetzt.</small><strong>Runen-Kopien bleiben erhalten.</strong></section></div>`;
}
function yyRunes(){
 const y=s.yy,d=yyDaten(y),j=yyPack,id=yyPick,eq=etaYin(s,j,id),e=eta(eq),rr=YIN.runen[j],on=y.roll===j,n=y.kopien[j][id]||0;
 return `<div class="yygrid yyroll"><section class="yycard">
 <div class="yypacks">${yyNames.map((name,i)=>yyBtn('pack:'+i,yyStone(i,0)+'<div>'+name+' Rune</div><small>'+kurz(d.preis)+' '+name+(y.roll===i?y.geld[i]<d.preis?' · wartet':' · aktiv':'')+'</small>',i===j)).join('')}</div>
 <div class="yystats">Luck ×${yyNum(d.luck)} · Speed ${yyNum(d.speed)}/s · Bulk ×${yyNum(d.bulk)}</div>
 ${yyBtn('roll',on?'Rollen stoppen':y.roll>=0?'Zu '+yyNames[j]+' wechseln':'Rollen starten',on)}
 ${rollenBudget(y.geld[j],d.preis)}
 <div class="yyskills">${YIN.skills.map((_,i)=>yyRow('skill',0,i)).join('')}</div>
 <small>Upgrade-Preis jeweils in Yin und Yang</small>${dtBoni(y).auto.pack?yyBtn('wechsel','Pack wechseln alle 5 min · '+(y.wechsel?'An':'Aus'),!!y.wechsel):''}</section>
 <section class="yycard side${j}"><h2>${yyNames[j]} Rune <span>${kurz(y.geld[j])} ${yyNames[j]}</span></h2>
 <div class="yyrunen"><div class="yycollection">${rr.map(([name],i)=>({name,i})).sort((a,b)=>YIN.odds[a.i]-YIN.odds[b.i]).map(({name,i})=>i>=YIN.neu&&s.asc<NEUAB?'':yyBtn('pick:'+i,yyStone(j,i,!y.kopien[j][i])+'<div>'+name+'</div><small>×'+kurz(y.kopien[j][i]||0)+'</small>',id===i)).join('')}</div>
 <div class="yydetail">${yyStone(j,id,!n)}<h3>${n?rr[id][0]:'Unentdeckt'}</h3>
 <dl>${dz('Aktuelle Chance','1 / '+yyNum(1/yyChance(id,d.luck)))+etaZeilen(eq,e)}</dl>
 ${n?boniListe(rr[id][1].map(([k,,c],b)=>({k,t:'×'+yyNum(yyFaktor(y,j,id,b)),cap:c,voll:n>=c})),n,yyLabel):''}</div></div></section></div>`;
}
function yyView(){
 if(!yyTabDa(yyPage))yyPage=0;const y=s.yy,lock=yyTabAb[yyPage];
 if(y.rang<lock)return `<div class="yycard yycenter">${yyStone(yyPage===3?0:1,0)}<h2>${yyTabs[yyPage]} ab Dao ${lock}</h2>${yyBtn('rank:'+lock,'Rang ansehen')}</div>`;
 if(yyPage===4)return yyTree();if(yyPage===5)return yyFluss();if(yyPage===6)return vDaoCh();
 return '<div class="yy">'+(yyPage!==1?'<div class="yytools">'+yyHide()+'</div>':'')+
 [yyBalance,yyRanks,()=>'<div class="yygrid">'+yySide(0,true)+yySide(1,true)+'</div>'+(y.rang<15?'<div class="yynote">Weitere Upgrades ab Dao '+YIN.empAb.find(a=>a>y.rang)+'</div>':''),yyRunes][yyPage]()+'</div>';
}
function yyClick(d){
 if(s.asc<YIN.ab)return;
 const [a,v,j,i]=d.v.split(':'),y=s.yy,k=+v;
 if(a==='page'||a==='rank'){yyPage=a==='rank'?1:k;baumNeu=true;yyPreview=a==='rank'?k:0;$('#inhalt').scrollTop=0;}
 if(a==='mode'&&y.rang<YIN.voll&&(k!==2||y.rang>=YIN.balance))y.seite=k;
 if(a==='auto'&&y.rang>=YIN.voll&&[0,1,2].includes(k))y.auto[k]=!y.auto[k];
 if(a==='all')yyAlle(y,k);
 if(a==='buy')yyKauf(y,v,+j,+i);
 if(a==='hide')setzeOpt('yyHide',!OPT.yyHide);
 if(a==='pack'){yyPack=k;yyPick=0;}
 if(a==='pick')yyPick=k;
 if(a==='wechsel'&&dtBoni(y).auto.pack){y.wechsel=y.wechsel?0:1;y.wZeit=0;}
 if(a==='becken'){beckenWahl=k;if(y.fluss.auto&&beckenOffen(y,k)&&!beckenVoll(y,k))y.fluss.wahl=k;}
 if(a==='zahl'&&HARMONY.teile.includes(k)){const L=HARMONY.becken,w=L[beckenWahl]?beckenWahl:L.findIndex((_,i)=>!beckenVoll(y,i));if(w>=0){beckenWahl=w;beckenZahle(s,w,k);if(beckenVoll(y,w)){beckenWahl=null;toast(L[w].n+' ist voll');}}}
 if(a==='fauto'&&HARMONY.auto.includes(k))y.fluss.auto=k;
 if(a==='roll'&&y.rang>=YIN.packs){y.roll=y.roll===yyPack?-1:yyPack;y.rest=0;}
 if(a==='rise'&&yyBereit(y))dialog({titel:'Aufstieg zu Dao '+(y.rang+1),ja:'Aufsteigen',text:'Yin, Yang und alle Upgrades in diesem Tab werden zurückgesetzt. Runen-Kopien und Dao-Boni bleiben erhalten.',tat(){if(s.yy===y&&yyRang(s)){yyPreview=0;toast('Dao '+s.yy.rang+' erreicht');}}});
 E=compute(s);
}

const TABS=[['steine','Buttons',()=>true,'c1'],['runen','Runes',()=>U.runes(s),'cf'],['winter','Prestige',()=>U.winter(s),'cf'],['grube','Mine',()=>U.mine(s),'cf'],['asc','Ascension',()=>U.asc(s),'cf','E'],['dungeon','Dungeon',()=>U.dungeon(s),'cf'],['yin','Yin & Yang',()=>s.asc>=YIN.ab,'cf','Y'],['funde','Achievements',()=>s.presses>=10||Object.keys(s.ach).length>0,'cf'],['opt','Settings',()=>true,'cf']];
const tabTaste=t=>t[4]||t[1][0]; // fünfter Eintrag: eigene Taste, weil A schon Achievements öffnet
function hint(){if(!U.runes(s))return s.max[1]<1?'Hol dir erst Multiplier':`Ab ${CFG.runeAt} Rebirth`;if(!U.winter(s))return`Ab ${kurz(CFG.winterAt)} Cash`;if(!U.mine(s))return'Steckt im Prestige Tree';return'';}
const treeKaufbar=n=>treeKauf(s,n);
const canTree=()=>TREE.some(treeKaufbar);
/* Punkt im Menü: Hier gibt es etwas zu tun */
const PUNKT={steine:()=>ewMenge(s)>0,yin:()=>yyBereit(s.yy)||dtFrei(s)&&DAO_TREE.some(n=>dtKann(s.yy,n)),winter:canTree,grube:()=>FORGE.some(u=>forgeKauf(s,u)),runen:()=>DUSTUP.some(u=>dustKauf(s,u))||fusBereit(),funde:()=>ACH.some(a=>achFertig(s,a)),asc:()=>ascBereit(s),dungeon:dgKauf};
function vNav(){const h=hint();return TABS.filter(t=>t[2]()).map(t=>{const dot=!['steine','opt'].includes(t[0])&&!seenTab[t[0]]||!!PUNKT[t[0]]&&PUNKT[t[0]]();return`<button class="${t[3]}" data-a="tab" data-v="${t[0]}" aria-expanded="${tab===t[0]}">${menuBild(t[1])}<span>${t[1]}</span>${dot?'<i title="Hier gibt es etwas zu tun"></i>':''}</button>`;}).join('')+(h?`<div class="zu">???<small>${h}</small></div>`:'');}
const num=(k,v)=>`<b data-num="${k}">${v}</b>`,bar=k=>`<span class="bar"><i data-bar="${k}"></i></span>`;
const tip=ref=>`data-tip="${ref}" aria-describedby="tipp"`;
const karte=(c,n,k,ref,extra='')=>`<div class="w ${c}" tabindex="0" ${tip(ref)}>${sym(({f:'krone',trans:'trans',sing:'sing',ewig:'ewig',4:'evo'})[k]||STATBILD(+k))}<small>${n}</small>${num(k,'')}${extra}</div>`;
function vTop(){let h=karte('c0','Cash','0','stat:0',`<em>+${mal(cashRate(s))}/s</em>`);for(let i=1;i<STATS.length;i++){if(!U.stat(s,i)||(i>1&&s.max[i]<=0&&s.max[i-1]<=0))continue;h+=karte('c'+i,STATS[i].n,i,'stat:'+i);}if(U.winter(s))h+=karte('cf','Prestige Points','f','pp');if(s.asc>=TRANS.ab)h+=karte('c5','Transcendence','trans','trans');if(s.asc>=FUSION.ab)h+=karte('c6','Singularity','sing','sing');if(s.asc>=ETERNITY.ab)h+=karte('c7',ETERNITY.n,'ewig','ewig');return h+vWeather();}
function vWeather(){if(!s.wth)return'';const w=WEATHER.find(w=>w.id===s.wth.id);return`<button class="w event${s.wth.hit?' hit':''}" data-a="wetter"${s.wth.hit?' disabled':''}><small>${sym(({rain:'balken',stars:'klee',quake:'menu-Mine',cold:'krone'})[w.id])}${w.n}</small><b>×${Object.values(s.wth.hit?w.h:w.m)[0]}</b><em>${Math.ceil(s.wth.left)} s</em></button>`;}
function vSteine(){let h='';
 for(let i=1;i<STATS.length;i++){if(!U.stat(s,i)||(i===2&&s.max[1]<20&&!s.winters))continue;const k=tierMax(s,i),au=U.auto(s,i);
  h+=`<section class="reihe kompakt c${i}"><div class="kopf">${sym(STATBILD(i))}<h3>${STATS[i].n}</h3><small class="preisart">Kosten in ${STATS[i-1].n}</small>${au&&k>=0?`<small>+${mal(autoRate(s)*btnGain(s,i,k))}/s</small>`:''}${softMul(s,i)<1?'<small class="soft">Softcap</small>':''}</div><div class="platten">`;
  {const j=Math.max(k,0),ok=k>=0;h+=`<button class="pl${ok?' an':''}${j===k?' best':''}${ok?'':' aus'}" data-a="press" aria-label="${STATS[i].n} +${mal(btnGain(s,i,j))} für ${kurz(btnCost(i,j))} ${STATS[i-1].n}" data-i="${i}" data-k="${j}" aria-disabled="${!ok}">${(t=>`<b style="--n:${t.length}">${t}</b>`)('+'+mal(btnGain(s,i,j)))}${(t=>`<small style="--n:${t.length}">${t}</small>`)(kurz(btnCost(i,j)))}${bar(`p:${i}:${j}`)}</button>`;}
  h+='</div></section>';}
 return h+vEwig();}
/* Runes: links Sammlung, rechts die ausgewählte Rune. Auswahl ändert nur die Ansicht, nie das Rollen. */
let sicht=0,rsicht='samm';const gewaehlt={};
/* Kachel für Rune Upgrades und Mine Upgrades */
const coreDust=['speed','luck','bulk','dust'];
function upKachel(a,u,l,c,unit,can){if(OPT.yyHide&&l>=u.max)return '';
 const icon=sym(signs[u.id]||FORGEBILD[u.id]|| (ICON[u.id]?u.id:'super'));
 const price=l>=u.max?'MAX':kurz(c)+' '+(unit==='Credits'?'MC':unit);
 const btn=cls=>`<button class="${cls}" data-a="${a}" data-v="${u.id}" aria-label="${u.n} · ${price}" ${can?'':'disabled'}>${price}</button>`;
 if(a==='dustUp'&&coreDust.includes(u.id)){
 const locked=!dustOffen(s,u);
 return `<div class="rup${locked?' zu':''}">${icon}<div><h3>${u.n}</h3><p class="lv">Lv. ${l}</p><p>${u.d}</p></div>${locked?`<button class="violett" disabled>Ab ${kurz(u.ab)} Dust insgesamt</button>`:btn('violett')}</div>`;}
 return `<div class="up">${icon}<div><b>${u.n}</b><em>Lv. ${l}</em><small>${u.d}</small></div>${btn('')}</div>`;
}
const autoSchalter=id=>`<div class="wahl"><small>${sym(BAUMBILD[id],'mini')}${TREE.find(n=>n.id===id).n}</small><button data-a="autoU" data-v="${id}" aria-pressed="${!s.autoAus[id]}">${s.autoAus[id]?'Aus':'An'}</button></div>`;
const alleKnopf=(a,geht)=>`<div class="wahl"><button data-a="${a}"${geht?'':' disabled'}>Alle kaufen</button></div>`;
function vDustUps(){
 const tile=u=>{const l=s.dustUp[u.id]||0;return upKachel('dustUp',u,l,lvCost(u,l),'Dust',dustKauf(s,u))};
 const more=DUSTUP.filter(u=>!coreDust.includes(u.id)&&dustOffen(s,u));
 const next=DUSTUP.filter(u=>(u.asc||0)<=s.asc&&!dustOffen(s,u)).sort((a,b)=>a.ab-b.ab)[0];
 return (s.tree.h2?autoSchalter('h2'):'')+alleKnopf('alleDust',DUSTUP.some(u=>dustKauf(s,u)))+
 `<div class="rups">${coreDust.map(k=>tile(DUSTUP.find(u=>u.id===k))).join('')}</div>`+
 (more.length?`<details class="extra"><summary>Weitere Upgrades · ${more.length}</summary>${more.map(tile).join('')}</details>`:'')+
 (next?`<p class="hin">Dust insgesamt: ${kurz(s.life.dust)} · Nächste Freischaltung: ${kurz(next.ab)}</p>`:'');}

/* Boni einer Rune untereinander, für alle Packs gleich. l: [{k, t = Wert als Text, cap, voll}], n: Kopien */
const BONUSFARBE={cash:0,mult:1,rebirth:2,super:3,evo:4,luck:0,bulk:0,speed:1,dmg:2,cd:2,hp:0,def:1,as:4,cc:5,coin:5,credit:5,gem:1,yang:5,yin:6};
const boniListe=(l,n,name)=>`<ul class="rboni">${l.map(b=>`<li class="c${BONUSFARBE[b.k]??'f'}${b.voll?' voll':''}"><b>${name(b.k)}</b><span>${b.t}</span><small>${b.voll?'MAX':''}</small></li>`).join('')}</ul>`;
/* Der Dungeon bezahlt ganze Bulks, die anderen Packs einzelne Rollen. */
const rollenBudget=(geld,preis,bulk=1)=>`<div class="rkosten">Öffnbar <b>${kurz(Math.floor(Math.floor(geld/preis)*bulk))}</b></div>`;
/* Alle Angaben zu einer Rune. Chancen stehen immer da, Namen und Buffs erst nach der Entdeckung. */
function runeDaten(id){const q=etaHaupt(s,id),e=eta(q),r=runeDef(id),kennt=!!s.disc[id],n=s.runes[id]||0,cap=runeCap(s,id),fest=id==='secret',weg=r.ex&&r.ex.weg,z=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`;
 return '<dl>'+(weg?z('Fundort',weg):z('Aktuelle Chance',`1 / ${mal(Math.max(1,fest?r.x:r.x/E.luck))}`))+etaZeilen(q,e)
+'</dl>'
  +(kennt?boniListe(runeBoni(s,id).map((b,i)=>({k:b.k,t:'×'+mal(b.f),cap:capMal(s,r,r.b[i].cap),voll:b.voll})),n,k=>KEYTXT[k]):'<p class="rboni zu">???</p>')+(kennt&&s.asc>=FUSION.ab&&!r.all?vFusion(id):'');}
function vFusion(id){const l=s.fusion[id]||0,voll=l>=fusMax(s);
 return`<div class="fusion"><button class="gross pp" data-a="fusion" data-v="${id}"${fusGeht(s,id)?'':' disabled'}>${sym('fuse','mini')}${voll?'Fusion MAX':`Fusion ${l+1}: +${mal(fusGewinn(s,id))} Singularity`}</button>${voll?'':`<p class="hin">${kurz(fusUeber(s,id))} / ${kurz(fusKosten(s,id))} Kopien über dem Cap. Buff danach +${Math.round(fusPer(s)*(l+1)*100)} %</p>`}</div>`;}
function vRunen(){if(!s.pools.includes(sicht))sicht=s.pools[0];const p=POOLS[sicht];
 const ids=p.runes.filter(r=>!(r.ex.asc>s.asc)).sort((a,b)=>a.x-b.x).map(r=>r.id);ids.push('secret');ids.sort((a,b)=>runeDef(a).x-runeDef(b).x);
 const da=ids.filter(id=>s.disc[id]);if(!ids.includes(gewaehlt[sicht]))gewaehlt[sicht]=da.filter(id=>id!=='secret').pop()||ids[0];
 if(rsicht==='up')return vDustUps();if(rsicht==='cond'&&s.asc>=COND.ab)return vCond();if(rsicht==='uni'&&resDa(s))return vUnique();
 let h='<div class="rsicht"><div class="packs"><h3>Rune-Packs</h3>'+POOLS.map((q,i)=>U.pool(s,i)?`<button class="pack p${i}${sicht===i?' offen':''}" data-a="pool" data-v="${i}" aria-pressed="${s.pools.includes(i)}">${packBild(i)}<span>${q.name}</span><i>${kurz(q.preis[1])} ${packWaehrung(i)}</i>${s.pools.includes(i)?`<small${packWartet(s,i)?' class="wartet">Wartet':'>Aktiv'}</small>`:''}</button>`:'').join('')+`</div><div class="rrechts"><div class="werte"><span tabindex="0" ${tip('luck')}>Luck<b class="c0">×${mal(E.luck)}</b></span><span tabindex="0" ${tip('speed')}>Speed<b class="c1">${mal(E.speed)}/s</b></span><span tabindex="0" ${tip('bulk')}>Bulk<b class="c0">×${mal(E.bulk)}</b></span></div>${rollenBudget(packGeld(s,sicht),p.preis[1])}<div class="rgitter">`;
 for(const id of ids){const n=s.disc[id]||0;h+=`<button class="rune r${rar(id)}${n?'':' zu'}" data-a="rune" data-v="${id}" aria-pressed="${gewaehlt[sicht]===id}">${n?gem(id):sym('frage','gem')}<b>${n?runeDef(id).n.replace(/ Rune$/,''):'???'}</b><small>×${kurz(s.runes[id]||0)}</small>${bezahltMarke(runeDef(id))}</button>`;}

 const id=gewaehlt[sicht],kennt=s.disc[id];
 return h+`</div></div><div class="rdetail r${rar(id)}${kennt?'':' zu'}">${kennt?gem(id):sym('frage','gem')}<h3>${kennt?runeDef(id).n:'???'}</h3>${runeDaten(id)}</div><button class="violett rstop" data-a="tab" data-v="x">Rollen stoppen</button></div>`;}
/* Prestige Tree: Mittelpunkte im Fenster (1100 x 700), f… aus design/tree-layout.json, g/h/k = Ascension 1/2/3 darunter.
   Die Fläche wächst mit dem untersten sichtbaren Knoten, neue Reihen brauchen nur einen Eintrag hier. */
const ORT={"f1":[551,32],"f2":[262,118],"f3":[840,118],"f4":[262,204],"f5":[840,204],"f7":[105,290],"f6":[420,290],"f8":[840,290],"f12":[105,376],"f16":[315,376],"f10":[525,376],"f11":[735,376],"f9":[945,376],"f13":[525,462],"f14":[945,462],g1:[945,634],g2:[735,720],g3:[945,720],g4:[315,462],h1:[945,806],h2:[735,806],h3:[525,806],k1:[945,892],h4:[735,892],k2:[315,548],
 /* Erweiterung ab Eternity 20 */
 u1:[105,892],u2:[105,978],u3:[105,1064],u4:[105,1150],q1:[525,892],q2:[315,978],q3:[525,978],q4:[315,1064],q5:[525,1064],v1:[735,978],v2:[735,1064],v3:[735,1150],w1:[945,978],w2:[945,1064],w3:[945,1150],w4:[945,1236],"f15":[945,548],
 /* Zenith ab Ascension 9 */
 n3:[105,1236],n9:[105,1322],n13:[105,1408],n1:[525,1150],n5:[525,1236],n8:[525,1322],n10:[525,1408],n14:[525,1494],n16:[525,1580],n2:[735,1236],n6:[735,1322],n11:[735,1408],n15:[735,1494],n4:[945,1322],n7:[945,1408],n12:[945,1494]};
const BAUMBILD={f1:'spross',f2:'f2',f3:'wind',f4:'super',f5:'klee',f6:'menu-Mine',f7:'f7',f8:'pack1',f9:'steine',f10:'krone',f11:'blitz',f12:'f12',f13:'balken',f14:'fortune',f15:'zwei',f16:'minepower',f17:'schloss',g1:'pack2',g2:'evolved',g3:'evo',g4:'rich',h1:'h1',h2:'h2',h3:'steine',k1:'k1',k2:'k2',h4:'h4',q1:'steine',q2:'dust',q3:'steine',q4:'fuse',q5:'maxed',u1:'credit',u2:'minepower',u3:'klee',u4:'power',v1:'balken',v2:'trans',v3:'ewig',w1:'menu-Achievements',w2:'ench',w3:'cash',w4:'automation',n1:'steine',n2:'krone',n3:'credit',n4:'dr_warlord',n5:'sing',n6:'dao',n7:'egg3',n8:'dust',n9:'geode',n10:'wind',n11:'trans',n12:'dtok',n13:'orex',n14:'maxed',n15:'balken',n16:'fuse'};
function ast(p,n,cls){const[x,y]=ORT[p],[a,b]=ORT[n],oben=y+29,ziel=b-31,m=(oben+ziel)/2-2;return`<g class="ast ${cls}"><path d="${x===a?`M${x} ${oben}V${ziel-6}`:`M${x} ${oben}V${m}H${a}V${ziel-6}`}"/><path class="sp" d="M${a-7} ${ziel-8}H${a+7}L${a} ${ziel}Z"/></g>`;}
let baumZoom=1,baumNeu=true;
function vWinter(){const nodes=TREE.filter(n=>treeDa(s,n)),height=Math.max(...nodes.map(n=>ORT[n.id][1]))+34;
 let h=`<div class="baumrahmen"><div class="baumw"><div class="baum" style="height:${height/16}rem">`,aeste='',kn='';
 for(const n of nodes){const l=s.tree[n.id]||0,mx=n.max||1,vis=!n.r||s.tree[n.r],c=lvCost(n,l),full=l>=mx,can=treeKaufbar(n),[x,y]=ORT[n.id],pos=`style="left:${(x-99)/16}rem;top:${(y-29)/16}rem"`,end=n.id==='f17'?' ziel17':'';
  if(!vis){const p=TREE.find(m=>m.id===n.r);if(!p.r||s.tree[p.r]){aeste+=ast(n.r,n.id,'zu');kn+=`<button class="kn zu${end}" aria-disabled="true" ${tip('zu:'+n.id)} ${pos}>${sym('schloss')}<span><b>${end?n.n:'???'}</b></span></button>`;}else kn+='<div hidden></div>';continue;}
  const art=can?'kauf':full?'hab':'teuer';if(n.r)aeste+=ast(n.r,n.id,l?'hab':art);
  kn+=`<button class="kn ${art}${l?' da':''}${end}" data-a="tree" data-v="${n.id}" ${tip('tree:'+n.id)} aria-disabled="${!can}" ${pos}>${sym(BAUMBILD[n.id]||'krone')}<span><b>${n.n}</b>${full?mx>1?`<em>MAX · Lv. ${l}</em>`:'<em class="sr">Gekauft</em>':`<em>${mx>1&&l?`Lv. ${l} · `:''}${kurz(c)} PP</em>`}</span>${full?sym('ok','ok'):''}</button>`;}
 return h+`<svg class="aeste" style="height:${height/16}rem" viewBox="0 0 1060 ${height}" aria-hidden="true">${aeste}</svg>${kn}</div></div><div class="zoom"><button data-a="zoom" data-v="-" aria-label="Verkleinern">−</button><button data-a="zoom" data-v="+" aria-label="Vergrößern">+</button>${baumZoom!==1?'<button data-a="zoom" data-v="0" aria-label="Zoom zurücksetzen">1:1</button>':''}</div></div>`;}
const fusBereit=()=>Object.keys(s.runes).some(id=>fusGeht(s,id));
/* Rechter Teil der Fensterkopfzeile, je Menü */
const KOPF={yin:yyHead,
 runen:()=>`<div class="reiter">${[['samm','Sammlung'],['up','Upgrades'],...(s.asc>=COND.ab?[['cond','Condense']]:[]),...(resDa(s)?[['uni','Unique']]:[])].map(([v,n])=>`<button data-a="rsicht" data-v="${v}" aria-pressed="${rsicht===v}">${n}</button>`).join('')}</div>${s.asc>=FUSION.ab&&rsicht!=='uni'?`<button class="klein" data-a="fuseAll"${fusBereit()?'':' disabled'}>${sym('fuse','mini')}Fuse All</button>`:''}<span class="guthaben">${sym('dust')} ${fmt(s.dust,1)} Dust</span>`,
 opt:()=>`<div class="reiter">${[['allg','Allgemein'],['auto','Automation'],['zeit','Logbuch']].map(([v,n])=>`<button data-a="osicht" data-v="${v}" aria-pressed="${osicht===v||v==='zeit'&&logSeiten().some(([k])=>k===osicht)}">${n}</button>`).join('')}</div>`,
 winter(){const g=frostGain(s),need=CFG.winterAt*Math.pow((g+1)/E.frost,1/CFG.winterExp);return`${s.winters?`<button class="klein" data-a="alleTree"${canTree()?'':' disabled'}>Alle kaufen</button>`:'<p class="matt">Setzt deine Stats zurück.</p>'}<button class="gross pp" data-a="winter"${g<1?' disabled':''}>${g<1?`Prestige ab ${kurz(Math.max(CFG.winterAt,need))} Cash`:`Prestige +${kurz(g)} PP`}</button>`;},
 dungeon:kopfDungeon,
 grube:()=>`<div class="reiter">${[['mine','Mine'],['up','Upgrades'],['index','Ore Index'],...(resDa(s)?[['ref','Reforge']]:[])].map(([v,n])=>`<button data-a="msicht" data-v="${v}" aria-pressed="${msicht===v}">${n}</button>`).join('')}</div><span class="guthaben" tabindex="0" ${tip('credit')}>${sym('credit')}${fmt(s.credits,1)} MC</span>`,
 funde:()=>`<div class="reiter">${[['ach','Achievements'],['miles','Milestones']].map(([v,n])=>`<button data-a="fSicht" data-v="${v}" aria-pressed="${fSicht===v}">${n}</button>`).join('')}</div>`+(fSicht==='miles'?'':`<span class="guthaben">${sym('ok')}${ACH.filter(a=>(!a.u||a.u(s)||s.ach[a.id])&&achFertig(s,a)).length} bereit</span>${ACH.some(a=>achFertig(s,a))?'<button class="gross pp" data-a="alleHolen">Alle abholen</button>':''}`),
 asc:()=>`<span class="guthaben">${(ASC[s.asc]||ASC[ASC.length-1]).n} · Stufe ${s.asc}${ASC[s.asc]?' → '+(s.asc+1):''}</span>`

};
/* Ascension, Transcendence, Challenges */
const boniText=m=>Object.entries(m).map(([k,f])=>`${KEYTXT[k]} ×${mal(f)}`).join(', ');
const dgBoniText=a=>a.dg?Object.entries(a.dg).map(([k,f])=>`${BD_DGN[k]} ×${mal(f)}`).join(', '):'',alleBoniText=a=>[boniText(a.boni),dgBoniText(a)].filter(Boolean).join(', ');
const ulist=l=>`<ul class="alist">${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
function ascText(){const a=ASC[s.asc],halt=Object.keys(s.runes).filter(id=>bleibt(s,id));
 return`${Object.keys(a.boni).length?`<h3>Dauerhafte Boni</h3><p>${alleBoniText(a)}</p>`:''}<h3>Neu</h3>${ulist(a.neu)}${a.dgReset?`<h3>Wird zurückgesetzt</h3><p class="matt">Dungeon: Stage, Dungeon Coins, Coin Upgrades und das ganze Equipment, auch gesperrte Items und Loadouts</p><h3>Bleibt</h3><p class="matt">Das ganze Hauptspiel. Im Dungeon: Runes und ihre Upgrades, Gems, Chests und ihre dauerhaften Funde, Bestiary, Arena, Milestones, Automation und Statistiken</p>`:a.weich?'<h3>Bleibt</h3><p class="matt">Alles. Nur der Zähler für die nächste Ascension beginnt bei 0.</p>':`<h3>Wird zurückgesetzt</h3><p class="matt">${STATS.filter((_,i)=>U.stat(s,i)).map(x=>x.n).join(', ')}, Prestige Points, Prestige Tree, Runen-Kopien und ihre Buffs, Rune Dust und Rune Upgrades, Mining Credits, Tiefe und Mine Upgrades${s.asc>=TRANS.ab?', Transcendence':''}${s.asc>=FUSION.ab?', Singularity und Fusionen':''}</p>
<h3>Bleibt</h3><p class="matt">Ascension und ihre Boni, Achievements und Belohnungen, ${s.asc>=2?'geschaffte Challenges, ':''}Statistiken, entdeckte Runen, Einstellungen</p>${s.asc>=RETENTION.ab?`<p>Rune Retention: ${halt.length?halt.map(id=>runeDef(id).n).join(', '):'noch keine seltene Rune'}</p>`:''}`}`;}
/* Nur Ansichtsstatus. Spielstände enthalten keine UI-Reiter. */
let ascPage='overview';
const displayName=k=>({frost:'Prestige',credit:'Credits',dmg:'Schaden',speed:'Speed',luck:'Luck',bulk:'Bulk',dust:'Dust'})[k]||KEYTXT[k];
const bonusTiles=m=>`<div class="bonuses">${Object.entries(m).map(([k,v])=>`<div>${sym(signs[k]||k)}<span>${displayName(k)}<strong>×${mal(v)}</strong></span></div>`).join('')}</div>`;
const dgBonusTiles=m=>m&&Object.keys(m).length?`<div class="bonuses">${Object.entries(m).map(([k,v])=>`<div>${sym(DGSIGN[k])}<span>${BD_DGN[k]}<strong>×${mal(v)}</strong></span></div>`).join('')}</div>`:'';
const scaleBoni=(table,n)=>bonusTiles(Object.fromEntries(Object.entries(table).map(([k,v])=>[k,1+v*Math.log10(1+n)])));
const currentAscBoni=()=>ASC.slice(0,s.asc).reduce((m,a)=>{for(const [k,v] of Object.entries(a.boni))m[k]=(m[k]||1)*v;return m},{});
const currentAscDg=()=>ASC.slice(0,s.asc).reduce((m,a)=>{for(const k in a.dg||{})m[k]=(m[k]||1)*a.dg[k];return m},{});
function ascOverview(){
 const a=ASC[s.asc],tiers=ASC.map((x,i)=>`<div class="${i<s.asc?'owned':i===s.asc?'upcoming':''}">${sym(['evo','trans','sing','index','menu-Dungeon','dr_overlord','rebirth','ewig','flow','siegel'][i])}<span>${i+1} · ${i<=s.asc?x.n:'???'}</span>${i<s.asc?sym('ok','mini'):''}</div>`).join('');
 const header=`<div class="ladder">${tiers}</div>`;
 if(!a)return header+`<div class="finalStage">${sym('asc')}<div><h3>Alle Ascensions erreicht</h3><p>Aktive permanente Boni</p></div></div>${bonusTiles(currentAscBoni())}${dgBonusTiles(currentAscDg())}`;
 const unlocks=[['evo','pack2','menu-Mine','krone','steine'],['trans','pack3','challenge','automation','menu-Mine'],['sing','pack4','challenge','k1','menu-Mine','maxed'],['ores','menu-Mine','index','ok'],['menu-Dungeon','brust_2','dr_monarch','menu-Achievements','ok'],['evo','ench','automation','blitz','dr_assassin','brust_2','ok'],['rebirth','dr_relic','3_8','ok'],['ewig','fuse','ok'],['companion','u_resonance','maxed','brust_2','siegel','krone','ok'],['maxed','brust_2','ok']][s.asc];
 return header+`<div class="requirements">${ascFordert(s).map((f,i,l)=>`<section${l.length<2?' style="grid-column:1/-1"':''}>${f.k} <strong>${kurz(f.hat)} / ${kurz(f.soll)} ${f.ok?'✓':''}</strong>${f.ok?'<div class="bar"><i style="transform:scaleX(1)"></i></div>':bar('a:'+i)}</section>`).join('')}</div>${s.asc>=NEUAB&&a.runen?vNeueRunen():''}
 <div class="ascbody">${Object.keys(a.boni).length?`<section><h3>Permanente Boni</h3>${bonusTiles(a.boni)}${dgBonusTiles(a.dg)}${a.x?resListe({x:a.x}):''}</section>`:''}
 <section><h3>Freischaltungen</h3>${a.neu.map((n,i)=>`<p>${sym(unlocks[i])}${n}</p>`).join('')}</section></div>
 <button class="gross" data-a="ascend" ${ascBereit(s)?'':'disabled'}>Ascension prüfen ›</button>
 <details><summary>${a.weich&&!a.dgReset?'Details':'Reset und bleibende Fortschritte'}</summary>${ascText()}</details>
 ${s.asc?`<details><summary>Bisherige Boni</summary>${bonusTiles(currentAscBoni())}${dgBonusTiles(currentAscDg())}</details>`:''}`;
}
function transPage(){
 const pct=x=>Math.round(x*100)+' %',t=s.transAn,tr=transSumme(s),next=TRANS.stufen.find(v=>v.bei>tr);
 return `<div class="lateCols"><section class="pane">
 <div class="hero">${sym('trans')}<span>Transcendence<strong>${mal(s.trans)}</strong></span></div>
 <h3>Anteil neuer Mining Credits</h3><div class="splitChoice">${TRANS.anteile.map(x=>`<button data-a="transAn" data-v="${x}" aria-pressed="${t===x}">${pct(x)}</button>`).join('')}</div>
 <div class="flowBar"><i style="width:${(1-t)*100}%"></i></div>
 <div class="splitLabels"><span>${sym('credit','mini')}${pct(1-t)} Credits</span><span>${sym('trans','mini')}${pct(t)} Umwandlung</span></div>
 <p class="muted">Je 1.000 MC · ${kurz(1000*(1-t))} MC + ${mal(1000*t*TRANS.kurs*E.trans)} Transcendence</p>
 <h3>Aktive Boni</h3>${scaleBoni(TRANS.wirkung,tr)}</section>
 <section class="pane"><h3>Meilensteine</h3>${TRANS.stufen.map(v=>{const k=Object.keys(v.m)[0],hit=tr>=v.bei;return `<div class="milestone ${hit?'hit':v===next?'next':''}">${sym(signs[k]||k)}<span>${boniText(v.m)}<small>Ab ${kurz(v.bei)}</small></span>${sym(hit?'ok':v===next?'trans':'schloss','mini')}</div>`}).join('')}
 ${next?`<div class="meter"><i style="width:${100*tr/next.bei}%"></i></div><p class="muted">Noch ${mal(next.bei-tr)} bis zum nächsten Bonus</p>`:'<p class="mint">Alle Boni aktiv</p>'}</section></div>`;
}
function challengePage(){
 return `<div class="challengeGrid">${CHAL.filter(c=>c.asc<=s.asc).map(c=>{
 const l=s.chalDone[c.id]||0,z=chalZiel(s,c),active=s.chal?.id===c.id;
 return `<section class="pane trial ${active?'running':!z?'complete':''}">
 <div class="trialTitle">${sym(c.id)}<h3>${c.n}</h3><span>${l} / ${c.ziel.length}</span></div>
 <div class="marks">${c.ziel.map((_,i)=>`<i class="${i<l?'hit':''}"></i>`).join('')}</div>
 <p>${c.d}</p><p class="mint">${boniText(c.lohn)} je Stufe</p>
 <footer><span>${z?(active?kurz(s.st[0])+' / ':'Ziel ')+kurz(z)+' Cash':'Abgeschlossen'}</span>${z?`<button class="klein" data-a="${active?'chalAb':'chalStart'}" data-v="${c.id}" ${!active&&s.chal?'disabled':''}>${active?'Abbrechen':'Starten'}</button>`:sym('ok','mini')}</footer>
 ${active?bar('c:'+c.id):''}</section>`}).join('')}</div>`;
}
function singularPage(){
 const ids=Object.keys(s.runes).filter(id=>s.runes[id]>0&&!runeDef(id).all).sort((a,b)=>Number(fusGeht(s,b))-Number(fusGeht(s,a))||runeDef(a).x-runeDef(b).x);
 const retained=Object.keys(s.runes).filter(id=>bleibt(s,id));
 return `<div class="singHead"><div class="hero">${sym('sing')}<span>Singularity<strong>${mal(s.sing)}</strong></span></div>${scaleBoni(FUSION.wirkung,s.sing)}</div>
 <div class="fuseTitle"><h3>Rune Fusion</h3><span class="muted">Nur Kopien über dem Cap</span><button class="klein" data-a="fuseAll" ${fusBereit()?'':'disabled'}>${sym('fuse','mini')}Fuse All</button></div>
 <div class="fuseList">${ids.map(id=>{const n=s.fusion[id]||0,ok=fusGeht(s,id),done=n>=fusMax(s);
 return `<section class="pane fusionRow ${ok?'running':''}">${gem(id)}<div><b>${runeDef(id).n} · Lv. ${n}</b><small>${done?'Abgeschlossen':kurz(fusUeber(s,id))+' / '+kurz(fusKosten(s,id))+' Kopien'}</small></div>
 ${done?sym('ok','mini'):`<button class="klein" data-a="fusion" data-v="${id}" ${ok?'':'disabled'} aria-label="${runeDef(id).n} fusionieren">${sym('sing','mini')}+${mal(fusGewinn(s,id))}</button>`}</section>`}).join('')||'<p class="muted">Noch keine passenden Runen.</p>'}</div>
 <details><summary>Rune Retention · ${retained.length}</summary><div class="keep">${retained.map(id=>`<span>${gem(id,'mini')}${runeDef(id).n}</span>`).join('')||'Noch keine seltenen Runen'}</div></details>`;
}
function vAsc(){
 const pages=[['overview','Übersicht','asc',ascOverview]];
 if(s.asc>=TRANS.ab)pages.push(['trans','Transcendence','trans',transPage],['trials','Challenges','challenge',challengePage]);
 if(s.asc>=FUSION.ab)pages.push(['sing','Singularity','sing',singularPage]);
 if(zenDa(s))pages.splice(1,0,['seals','Seals','siegel',sealPage]);
 const selected=pages.find(x=>x[0]===ascPage)||pages[0];
 return `<div class="akarte ascview">${pages.length>1?`<div class="asNav">${pages.map(([k,n,ic])=>`<button data-a="asPage" data-v="${k}" aria-pressed="${k===selected[0]}">${sym(ic,'mini')}${n}${k==='trials'&&s.chal?' •':''}</button>`).join('')}</div>`:''}${selected[3]()}</div>`;
}

/* Achievements: eine Karte je Reihe mit dem nächsten Meilenstein. Reihen zu verschlossenen Bereichen bleiben verborgen. */
const breit=(k,text)=>`<span class="bar breit"><i data-bar="${k}"></i><em>${text}</em></span>`;
const medals={presses:'menu-Buttons',rolls:'menu-Runes',copies:'steine',unique:'zwei',maxed:'maxed',depth:'menu-Mine',geo:'geode',credits:'credit',events:'events',chal:'challenge'};
function vFunde(){if(fSicht==='miles')return vMiles();return '<div class="fund">'+ACH.filter(a=>!a.u||a.u(s)||s.ach[a.id]).map(a=>{
 const l=s.ach[a.id]||0,z=achZiel(s,a),done=z===undefined,ok=!done&&achFertig(s,a),pr=Math.round(a.b*100);
 return `<div class="${done?'hab':ok?'ready':''}">${a.id==='ores'?erz(3):sym(medals[a.id]||a.id)}<section><h3>${a.n}</h3><b>+${pr*(done?l:1)} % ${KEYTXT[a.key]}</b><p>${done?'Alle Ziele erreicht':a.t.replace('{z}',kurz(z))}${l&&!done?' · Bisher +'+pr*l+' %':''}</p></section>
 ${done?'':`<footer>${breit('f:'+a.id,kurz(Math.floor(achWert(s,a)))+' / '+kurz(z))}${ok?`<button class="klein" data-a="claim" data-v="${a.id}">Claim</button>`:''}</footer>`}</div>`}).join('')+'</div>';}

const wahl=(k,v,name)=>`<button data-a="opt" data-k="${k}" data-v="${v}" aria-pressed="${String(OPT[k])===String(v)}">${name}</button>`;
let codeFehler='';
const wann=t=>new Date(t).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
const standText=o=>{const g=o.dg||{};return`${dur(o.t||0)} gespielt, ${o.asc?`Ascension ${o.asc}, `:''}${o.asc>=5?`Stage ${g.max||1}, `:''}${g.rb?`Dungeon Rebirth ${g.rb}, `:''}${fmt(o.winters||0,1)} Prestiges, ${fmt(o.frost||0,1)} PP`;};
let osicht='allg';
let letzterBericht="";
function logSeiten(){return [['zeit','Spielzeit'],['boni','Werte & Boni'],...(U.runes(s)?[['rolls','Runen']]:[]),...(U.dungeon(s)?[['kampf','Dungeon'],['truhen','Chests']]:[]),...(s.asc>=6?[['ench','Enchant']]:[]),...(ancDa(s.dg)?[['anc','Ancient']]:[]),...(resDa(s)?[['erze','Mine'],['comp','Companions'],['uni','Unique Runes'],['dao','Dao Challenges']]:[]),['offline','Offline']];}
function logCaps(){
 if(!ocStaerke(s))return '';
 const l=POOLS.flatMap(p=>p.runes.filter(r=>s.disc[r.id]&&!r.all).map(r=>`<tr><td>${r.n}</td><td>${kurz(s.runes[r.id]||0)}</td><td>${kurz(runeCap(s,r.id))}</td><td>${prozent(overcap(s,r)-1)}</td></tr>`));
 return `<section class="pane"><table class="erzt"><thead><tr><th>Rune</th><th>Kopien</th><th>Cap</th><th>Overcap</th></tr></thead><tbody>${l.join('')}</tbody></table></section>`;
}
function vLogbuch(){
 const seiten=logSeiten(),aktiv=seiten.some(([k])=>k===osicht)?osicht:'zeit';
 const nav=seiten.length>8?`<select data-c="logSeite" aria-label="Bereich im Logbuch">${seiten.map(([k,n])=>`<option value="${k}"${aktiv===k?' selected':''}>${n}</option>`).join('')}</select>`:seiten.map(([k,n])=>`<button data-a="osicht" data-v="${k}" aria-pressed="${aktiv===k}">${n}</button>`).join('');
 return `<nav class="logNav" aria-label="Logbuch">${nav}</nav>`+(aktiv==='boni'?vBoni():aktiv==='kampf'?logKampf()+logRueck():aktiv==='ench'?logEnchant()+logReinforce():aktiv==='erze'?logErze():aktiv==='comp'?logComp():aktiv==='uni'?logUni():aktiv==='dao'?logDao():aktiv==='truhen'?`<div class="dg">${dgChests(true)}</div>`:aktiv==='offline'?letzterBericht||'<p class="muted">Noch kein Bericht in dieser Sitzung.</p>':vZeiten(aktiv)+(aktiv==='rolls'?logCaps():''));
}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.c==='logSeite'){osicht=e.target.value;$('#inhalt').scrollTop=0;render();}});
/* Stat Breakdown: welche Gruppe wie viel zu einem Wert beiträgt */
let bdWahl='0';
function vBoni(){const l=BREAKDOWN.filter(k=>bdDa(s,k)),d=[...U.dungeon(s)?BD_DG.map(k=>'dg:'+k):[],...Object.keys(BD_MEHR).filter(k=>BD_MEHR[k].da(s)).map(k=>'mehr:'+k)],kn=(k,n)=>`<button data-a="bd" data-v="${k}" aria-pressed="${k===bdWahl}">${n}</button>`;if(![...l,...d].includes(bdWahl))bdWahl=l[0];
 const kopf=`<div class="bdw">${l.map(k=>kn(k,k in STATS?STATS[k].n:KEYTXT[k])).join('')}</div>${d.length?`<div class="bdw">${d.map(k=>kn(k,k.startsWith('mehr:')?BD_MEHR[k.slice(5)].n:(k==='dg:coin'?'':'Dungeon: ')+BD_DGN[k.slice(3)])).join('')}</div>`:''}`;
 if(bdWahl.startsWith('dg:'))return kopf+bdDungeon(dgBreakdown(s,bdWahl.slice(3)),bdWahl==='dg:cc');if(bdWahl.startsWith('mehr:'))return kopf+bdDungeon(mehrBreakdown(s,bdWahl.slice(5)));const b=breakdown(s,bdWahl);
 return`${kopf}
 <div class="bd"><div><span>Base</span><b>${mal(b.basis)}</b></div>${b.teile.map(x=>`<details><summary><span>${x.n}</span><b>${faktor(x.f)}</b></summary>${x.q.map(([n,f])=>`<p><span>${n}</span><span>${faktor(f)}</span></p>`).join('')}</details>`).join('')}
 <div class="bdend"><span>${b.n}</span><b>${(b.ende?'+':bdWahl==='speed'?'':'×')+mal(b.wert)+(bdWahl==='speed'?'/s':b.ende)}</b></div></div>`;}
function vOpt(){if(osicht==='auto')return vAutos();if(osicht!=='allg')return vLogbuch();const tasten=TABS.filter(t=>t[2]()).map(t=>`${tabTaste(t)} ${t[1]}`).join(', ');
 return`${speicherAnzeige()}<p>Spielzeit ${dur(s.t)}, ${fmt(s.rolls,1)} Runen gerollt, ${fmt(s.presses,1)} Buttons gedrückt.</p>
<div class="optGrid"><h3>${sym('display','mini')}Anzeige</h3><div class="wahl"><small>Zahlen</small>${ZAHLFORMAT.map(z=>wahl('zahl',z[0],`${z[1]} ${z[2]}`)).join('')}</div><div class="wahl"><small>Animationen</small>${wahl('ruhig',false,'An')}${wahl('ruhig',true,'Aus')}</div>
<div class="wahl"><small>Maximierte Upgrades ausblenden</small>${wahl('yyHide',true,'An')}${wahl('yyHide',false,'Aus')}</div><div class="wahl"><small>Schaden zusammenfassen</small>${wahl('groupDmg',true,'An')}${wahl('groupDmg',false,'Aus')}</div><div class="wahl"><small>Performance Mode</small>${wahl('perf',true,'An')}${wahl('perf',false,'Aus')}${wahl('perf','auto','Automatisch')}</div><div class="wahl"><small>Bericht nach Abwesenheit</small>${wahl('bericht',true,'An')}${wahl('bericht',false,'Aus')}</div>${U.dungeon(s)?`<h3>${sym('display','mini')}Meldungen</h3><div class="wahl"><small>Equipment</small>${MITEM.map(x=>wahl('mItem',x[0],x[1])).join('')}</div>`:''}${U.runes(s)?`<div class="wahl"><small>Neue Runen</small>${MRUNE.map(x=>wahl('mRune',x[0],x[1])).join('')}</div>`:''}${U.dungeon(s)?`<div class="wahl"><small>Permanente Chest-Funde</small>${wahl('mChest',true,'An')}${wahl('mChest',false,'Aus')}</div>${s.asc>=6?`<div class="wahl"><small>Enchantments</small>${wahl('mEnch',true,'An')}${wahl('mEnch',false,'Aus')}</div>`:''}`:''}</div><h3>${sym('save','mini')}Spielstand</h3><textarea id="code" aria-label="Code des Spielstands" spellcheck="false"></textarea><p class="fehler" role="alert">${codeFehler}</p><div class="wahl"><button data-a="export">Code kopieren</button><button data-a="import">Code laden</button><button data-a="reset">Neu anfangen</button></div><div class="wahl"><button data-a="datei">Datei speichern</button><button data-a="dateiLaden">Datei laden</button></div>
${alteStaende().map((x,i)=>`${i?'':`<h3>${sym('save','mini')}Frühere Fassungen</h3><div class="sich">`}<div><span>${x.n}${x.o.last>0?' · '+wann(x.o.last):''}<small>${standText(x.o)}</small></span><button data-a="altStand" data-v="${x.k}">Laden</button></div>`).join('')+(alteStaende().length?'</div>':'')}
${sicherungen.length?`<h3>${sym('uhr','mini')}Sicherungen</h3><div class="sich">${sicherungen.map((x,i)=>`<div><span>${wann(x.zeit)} · ${x.grund}<small>${standText(x.stand)}</small></span><button data-a="zurueck" data-v="${i}">Laden</button></div>`).join('')}</div>`:''}
${backups.length?`<h3>${sym('save','mini')}Automatische Backups</h3><div class="sich zwei">${backups.map(x=>`<div><span>${wann(x.zeit)}${x.grund?' · '+x.grund:''}<small>${standText(x.stand)}</small></span><button data-a="backup" data-v="${x.i}">Laden</button></div>`).join('')}</div>`:''}
${DEV?`<h3>${sym('uhr','mini')}Testmodus</h3><div class="wahl"><button data-a="dev">${DEV.an?'Testmenü öffnen':'Testmodus öffnen'}</button></div>`:''}
<h3>${sym('keys','mini')}Tasten</h3><p class="hin">1 bis ${STATS.length-1} Buttons, ${tasten}, Pfeile und Enter wählen, Esc schließt</p>`;}
const VIEW={yin:yyView,steine:vSteine,runen:vRunen,winter:vWinter,grube:vGrube,asc:vAsc,dungeon:vDungeon,funde:vFunde,opt:vOpt};
function vMitte(){return tab||!U.runes(s)?'':`<div class="mitte${s.pools.length>3?' viel':''}">${s.pools.map(p=>`<div class="p${p}">${packBild(p)}<p>${POOLS[p].name}</p></div>`).join('')}</div>`;}
/* Nächstes Ziel: der Reihe nach Runes, Prestige, dann der billigste Kauf im Tree */
function ziel(){if(!U.runes(s))return s.max[1]<1?['Multiplier',s.st[0],STATS[1].kosten,'Cash']:['???',s.st[2],CFG.runeAt,'Rebirth'];if(!U.winter(s))return['???',s.st[0],CFG.winterAt,'Cash'];
 let b=null;for(const n of TREE){const l=s.tree[n.id]||0;if(l>=(n.max||1)||!treeOffen(s,n))continue;const c=lvCost(n,l);if(!b||c<b[2])b=[n.n,s.frost+frostGain(s),c,'PP'];}
 if(!b&&ASC[s.asc]){const f=ascFordert(s),x=f.find(x=>!x.ok)||f[0];b=['Ascension '+(s.asc+1),x.hat,x.soll,x.k];}
 if(s.asc>=ETERNITY.ab&&(!b||b[1]<b[2]/1e6||s.asc>=RES.ab&&/^Ascension/.test(b[0])&&!ascBereit(s)&&(resZiel()||s.ewig<100||s.dg.rb<RB.neu||!s.dg.ancS.n)))b=spaetZiel()||b;return b;}
function vZiel(){const z=ziel();if(!z)return'';const frei=z[3]==='PP'&&s.frost>=z[2];return`<div class="ziel${frei?' frei':''}"><h3>Nächstes Ziel</h3><b>${z[0]}</b>${bar('ziel')}<p>${frei?`${kurz(z[2])} PP · Kaufbar`:`${kurz(Math.floor(z[1]))} / ${kurz(z[2])} ${z[3]}`}</p></div>`;}
function vRolle(){return`<div class="rolle${s.pools.length>3?' zwei drei vier':s.pools.length>2?' zwei drei':s.pools.length>1?' zwei':''}">${tab?`<div class="steine">${s.pools.map(p=>`<div class="p${p}">${packBild(p,flash>Date.now()?'neu':'')}<b>${POOLS[p].name}</b></div>`).join('')}</div>`:''}${bar('roll')}<p>${!rollt()?'Pausiert':s.pools.every(p=>packWartet(s,p))?'Wartet auf '+[...new Set(s.pools.map(packWaehrung))].join(', '):`${mal(E.rps)} Runen/s`}</p></div>`;}
function vDrops(){if(!U.runes(s))return vZiel();return vZiel()+vRolle()+`<div class="drops"><h3>Letzte Drops</h3><ul id="feed">${feed.slice(0,4).map(f=>`<li class="r${rar(f.id)}">${gem(f.id)}<b>${runeDef(f.id).n}</b><small>${f.t}</small></li>`).join('')}</ul></div>`;}
/* Läuft bei jedem Bild: Zahlen oben und alle Leisten. Die Liste der Elemente gilt, bis jemand domNeu() meldet:
   put() und wandBild() tun das selbst, wer sonst data-num oder data-bar einfügt, muss es auch. */
const shown=new WeakMap();let liveZiele=null;
const domNeu=()=>{liveZiele=null;};
function barVal(k,a=k.split(':')){if(a[0]==='dg')return dgBar(a);if(a[0]==='ew'){const w=ETERNITY.werte[a[1]];return ewHat(s,w.k)/ewPreis(w,s.ewig);}if(a[0]==='rb')return s.dg.max/(s.dg.rb>=RB.max?stCap():rbStage(s.dg));if(a[0]==='best'){const i=+a[1].slice(1),v=a[1][0]==='v';return bestBar(v?bestVar(i):bestArt(i),s.dg.best[a[1][0]][i]);}if(a[0]==='cond'){const b=COND.boni.find(b=>s.cond<b.ab);return b?s.cond/b.ab:1;}if(a[0]==='ref'){const r=REF[s.res.ref];return r?s.credits/r.c:1;}if(a[0]==='hatch'){const x=s.dg.comp.slot[+a[1]];return x?x.k/eggKills(x.r):0;}if(a[0]==='mile'){const m=MILES.find(m=>m.id===a[1]),n=m.l.find(x=>!mi(s,x[1]));return n?m.wert(s)/n[0]:1;}if(a[0]==='ix'){const z=indexZiele(a[1])[indexStufe(s,a[1])];return z?(s.index[a[1]]||0)/z:1;}if(a[0]==='p')return s.st[a[1]-1]/btnCost(+a[1],+a[2]);if(a[0]==='r')return(s.runes[a[1]]||0)/runeCap(s,a[1]);if(a[0]==='a'){const f=ascFordert(s)[a[1]];return f?f.hat/f.soll:1;}if(a[0]==='c'){const z=chalZiel(s,CHAL.find(c=>c.id===a[1]));return z?s.st[0]/z:1;}if(a[0]==='t'){const t=s.mine.grid[a[1]];return t?t.hp/t.mx:0;}if(a[0]==='q')return s.mine.q/quota(s.mine.d);if(a[0]==='sieg'){const x=siegelStand(s,SIEGELI[a[1]])[+a[2]];return siegelHat(s,a[1])?1:x[3];}if(k==='ziel'){const z=ziel();return z?z[1]/z[2]:0;}if(a[0]==='f'){const x=ACH.find(x=>x.id===a[1]),z=achZiel(s,x);return z?achWert(s,x)/z:1;}if(k==='roll')return!rollt()?0:E.rps>6?1:s.acc%1;return 0;}
/* Ändert den vorhandenen Textknoten. textContent würde ihn austauschen, und jede :has()-Regel im CSS müsste neu gerechnet werden. */
function schreibText(e,t){const f=e.firstChild;if(f&&f.nodeType===3&&!f.nextSibling)f.data=t;else e.textContent=t;}
const zahlText=k=>k==='f'?fmt(s.frost,1):k==='0'?fmt(s.st[0],1):k==='trans'||k==='sing'||k==='ewig'?mal(s[k]):mal(statZeig(s,+k));
function sammleZiele(){
 const num=[...document.querySelectorAll('[data-num]')].map(e=>({e,k:e.dataset.num,t:e.textContent,n:+e.style.getPropertyValue('--n')||0}));
 const bar=[...document.querySelectorAll('[data-bar]')].map(e=>{const k=e.dataset.bar;let o=shown.get(e);if(!o||o.k!==k||!e.style.transform){o={e,k,a:k.split(':'),v:null,t:''};shown.set(e,o);}return o;});
 return liveZiele={num,bar};}
function live(dt){const{num,bar}=liveZiele||sammleZiele(),still=ruhig();
 for(const o of num){const t=zahlText(o.k);if(o.t===t)continue;o.t=t;schreibText(o.e,t);if(o.n!==t.length){o.n=t.length;o.e.style.setProperty('--n',o.n);}}
 for(const o of bar){const z=Math.max(0,Math.min(1,barVal(o.k,o.a)));let v=o.k==='dg:strike'||still||o.v===null||(o.k==='roll'&&z<o.v)?z:o.v+(z-o.v)*Math.min(1,dt*16);
  if(Math.abs(v-z)<.0005)v=z;if(o.v===v)continue;o.v=v;const t=`scaleX(${v.toFixed(4)})`;if(o.t!==t){o.t=t;o.e.style.transform=t;}}}
const rollt=()=>s.mode==='runes';
function modus(){s.mode=tab==='runen'&&U.runes(s)?'runes':'stats';}
/* renderBald() sammelt mehrere Eingaben zu einem Aufbau im nächsten Bild */
let renderNeu=false;
const renderBald=()=>{renderNeu=true;};
function render(){renderNeu=false;if(document.hidden)return;document.body.classList.toggle('wideAsc',tab==='asc'||tab==='dungeon'||tab==='yin');put($('#top'),vTop());put($('nav'),vNav());put($('#ruhe'),vMitte());const T=TABS.find(t=>t[0]===tab);$('#fenster').hidden=!T;if(T){$('#fenster').className=T[3];put($('#tsym'),menuBild(T[1]));put($('#titel'),T[1]);put($('#kopf'),KOPF[tab]?KOPF[tab]():'');put($('#inhalt'),VIEW[tab]());wandBild();}put($('#drops'),vDrops());baumSkala();if(offen&&!offen.html)zeigeDialog();zeigeTipp();if(tab==='dungeon')dgBewegt();if(DEV)DEV.render();if(!liveZiele)live(0);}
/* Baum an schmale Fenster anpassen; unter 80 % bleibt er lesbar und wird verschiebbar. baumZoom kommt von den Knöpfen dazu,
   baumNeu stellt die Ansicht nach dem Öffnen und Zoomen in die Mitte. */
function baumSkala(){const w=$('.baumw');if(!w)return;const rem=parseFloat(getComputedStyle(document.documentElement).fontSize),z=String(Math.max(.8,Math.min(1,Math.floor(w.clientWidth/(66.25*rem)*1000)/1000))*baumZoom),f=$('#fenster').style;if(f.getPropertyValue('--z')!==z)f.setProperty('--z',z);
 if(baumNeu){baumNeu=false;w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;w.scrollTop=w.closest('.dtrahmen')?(w.scrollHeight-w.clientHeight)/2:0;}}
/* Mit der Maus ziehen verschiebt den Baum; Touch scrollt von selbst */
let zug=null;
document.addEventListener('pointerdown',e=>{const w=e.target.closest('.baumw');if(!w||e.button||e.pointerType==='touch'||e.target.closest('button'))return;zug={w,x:e.clientX+w.scrollLeft,y:e.clientY+w.scrollTop};});
document.addEventListener('pointermove',e=>{if(!zug)return;zug.w.scrollLeft=zug.x-e.clientX;zug.w.scrollTop=zug.y-e.clientY;});
for(const n of['pointerup','pointercancel','blur'])addEventListener(n,()=>{zug=null;});


function events(out){for(const e of out){
 if(dgEvent(e))continue;
 if(e.k==='rune'){const d=runeDef(e.id),hot=e.first||d.x/E.luck>HEISS;if(hot||!s.runes[lastGlyph]){lastGlyph=e.id;flash=Date.now()+500;}
  if(hot){feed.unshift({id:e.id,t:e.first?'NEU':kurz(s.runes[e.id])});feed.length=Math.min(feed.length,12);}
  if(e.first&&(OPT.mRune==='alle'||OPT.mRune==='selten'&&d.x>=600))toast(`Neue Rune: ${d.n}`);}
 // Nur von Hand geöffnete melden: Der Auto Drill würde sonst später im Sekundentakt Hinweise auslösen
 else if(e.k==='geo'){if(e.hand)toast(`Geode! ${fmt(e.n,1)} Runen mit ×${CFG.geodeLuck} Luck`);}
 else if(e.k==='kri'){if(e.hand)toast(`Kristall! +${kurz(e.g)} Mining Credits`);}
 else if(e.k==='chal')toast(`Challenge geschafft: ${CHAL.find(c=>c.id===e.id).n}`);
 else if(e.k==='wth')toast(`${WEATHER.find(w=>w.id===e.id).n} gestartet!`);}}
/* ---- Speichern und Sicherungen ---- */
let speicherFehler=false,sicherungen=[];
function schreibe(k,v){try{localStorage.setItem(k,v);speicherFehler=false;return true;}catch(e){if(!speicherFehler)toast('Speichern klappt gerade nicht. Kopier dir den Code in den Settings.');speicherFehler=true;return false;}}
function save(){if(dead)return;s.last=Date.now()-(abw?Math.round(abw.rest*1000):0);if(schreibe(key,JSON.stringify(s))&&key===KEY)zuletztLokal=Date.now();}
/* Sicherungen vor großen Eingriffen. Jeder Anlass hat eigene Plätze: Viele Condenses verdrängen also nie den Stand vor einer Ascension.
   Kennung: [Anlass, Plätze]. Speicherort ist key-sich-Kennung. */
const SICHER={asc:['vor Ascension',3],rb:['vor Dungeon Rebirth',3],cond:['vor Condense',2],imp:['vor Import',2],wieder:['vor Wiederherstellung',2],neu:['vor Neuanfang',2]};
const lesbar=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}};
/* Schreibt und liest zur Probe zurück */
function schreibeSicher(k,v){try{localStorage.setItem(k,v);return localStorage.getItem(k)===v;}catch(e){return false;}}
function ladeSicherungen(){
 const alt=lesbar(key+'-sicherungen'); // bis SV 3 eine gemeinsame Liste
 if(Array.isArray(alt)){let gut=true;for(const k in SICHER){const l=alt.filter(x=>x&&istStand(x.stand)&&(Object.keys(SICHER).find(k=>String(x.grund).startsWith(SICHER[k][0]))||'neu')===k).map(x=>({...x,kat:k}));
   if(l.length){const da=lesbar(key+'-sich-'+k);gut=schreibeSicher(key+'-sich-'+k,JSON.stringify([...(Array.isArray(da)?da:[]),...l].slice(0,SICHER[k][1])))&&gut;}}
  if(gut)try{localStorage.removeItem(key+'-sicherungen');}catch(e){}}
 sicherungen=[];for(const k in SICHER){const l=lesbar(key+'-sich-'+k);if(Array.isArray(l))sicherungen.push(...l.filter(x=>x&&istStand(x.stand)&&x.zeit>0).slice(0,SICHER[k][1]).map(x=>({...x,kat:k,grund:String(x.grund||SICHER[k][0]).replace(/[<>&"]/g,'')})));}
 sicherungen.sort((a,b)=>b.zeit-a.zeit);}
/* true nur, wenn die Sicherung nachweislich im Speicher liegt. Reicht der Platz nicht, weichen ältere desselben Anlasses. */
function sichere(kat,grund=SICHER[kat][0]){
 const l=[{zeit:Date.now(),kat,grund,stand:JSON.parse(JSON.stringify(s))},...sicherungen.filter(x=>x.kat===kat)];
 for(let n=SICHER[kat][1];n>0;n--)if(schreibeSicher(key+'-sich-'+kat,JSON.stringify(l.slice(0,n)))){ladeSicherungen();return sicherungen.some(x=>x.kat===kat&&x.zeit===l[0].zeit);}
 return false;}
/* Stände der gelöschten Dateien neu.html und overkill.html. Sie liegen auf derselben Adresse im Browser und werden nur gelesen, nie geändert. */
const ALTKEYS=[['button-runes-overkill-save','Overkill'],['button-runes-neu-save','Neu']],altCache={};
const alteStaende=()=>ALTKEYS.filter(x=>x[0]!==KEY).flatMap(([k,n])=>{let roh=null;try{roh=localStorage.getItem(k);}catch(e){}
 const c=altCache[k];if(!c||c.roh!==roh)altCache[k]={roh,o:lesbar(k)};const o=altCache[k].o;return istStand(o)?[{k,n,o}]:[];});
/* Führt einen großen Eingriff erst aus, wenn der Stand gesichert ist. Klappt das nicht, bleibt alles, wie es ist, bis der Spieler bewusst weitermacht. */
function gesichert(kat,grund,tat){
 if(sichere(kat,grund))return tat();
 dialog({titel:'Sicherung fehlgeschlagen',ja:'Ohne Sicherung weiter',gefahr:true,tat,mehr:'<button class="gross pp" data-a="datei">Datei speichern</button>',
  text:'<p>Der Browser konnte deinen Stand nicht sichern, wahrscheinlich ist sein Speicher voll. Es wurde nichts verändert.</p><p>Speicher ihn zuerst als Datei.</p>'});}
/* Automatische Backups: Platz i wird frühestens alle BACKUP[i] Sekunden überschrieben. So liegen immer ein frischer und mehrere ältere Stände bereit.
   Der letzte Platz gehört dem Stand vor einem Update des Spiels. Geschrieben wird höchstens alle 10 Minuten ein Platz. */
const BACKUP=[600,3600,6*3600,24*3600],backupKey=i=>key+'-auto'+i;let backups=[],backupZeit=0;
function ladeBackups(){backups=[];for(let i=0;i<=BACKUP.length;i++)try{const x=lesbar(backupKey(i));if(x&&istStand(x.stand)&&x.zeit>0)backups.push({...x,i,grund:String(x.grund||'').replace(/[<>&"]/g,'')});}catch(e){}backups.sort((a,b)=>b.zeit-a.zeit);}
function schreibeBackup(i,stand,grund=''){const ok=schreibeSicher(backupKey(i),JSON.stringify({zeit:Date.now(),grund,stand}));ladeBackups();return ok;}
function autoBackup(now=Date.now()){if(dead||s.t<60||now-backupZeit<30000)return;backupZeit=now;
 for(let i=BACKUP.length-1;i>=0;i--){const x=backups.find(b=>b.i===i);if(x&&now-x.zeit<BACKUP[i]*1000&&now>=x.zeit)continue;
  // Lange Plätze übernehmen den nächstkürzeren Stand, der kürzeste den jetzigen
  const v=i&&backups.find(b=>b.i===i-1);if(i&&!v)continue;schreibe(backupKey(i),JSON.stringify(v?{zeit:v.zeit,grund:'',stand:v.stand}:{zeit:now,grund:'',stand:s}));ladeBackups();}}
/* Einziger Weg, den laufenden Spielstand auszutauschen */
function setzeStand(n){letzterBericht="";dcLauf=uniWahl=compWahl=null;yyPage=yyPreview=yyPick=0;yyPack=n.yy?.roll===1?1:0;abw=null;ascPage="overview";dgAuswahl=dgLetzteTruhe=drWahl=null;dgZuletzt={};s=n;dgNeu();E=compute(s);seenTab=s.seen&&typeof s.seen==='object'?{...s.seen}:{};feed=[];sicht=0;for(const k in gewaehlt)delete gewaehlt[k];
 lastGlyph=Object.keys(s.runes).sort((a,b)=>runeDef(b).x-runeDef(a).x)[0]||'0_0';gehalten.clear();minenStopp();lastT=Date.now();
 if(tab&&!TABS.find(t=>t[0]===tab)[2]())tab='steine';modus();}
const verpacke=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o))));
/* Datei: {spiel, format, schema, zeit, stand}. Lesen lassen sich Datei, nackter Spielstand und Code. */
const SPIEL='button-runes';
const alsDatei=(o,t=new Date())=>JSON.stringify({spiel:SPIEL,format:FV,schema:SV,zeit:t.toISOString(),stand:o});
const dateiName=(t=new Date())=>{const z=x=>String(x).padStart(2,'0');return`ButtonRunes-Save-${t.getFullYear()}-${z(t.getMonth()+1)}-${z(t.getDate())}-${z(t.getHours())}-${z(t.getMinutes())}.json`;};
function herunter(text,name=dateiName()){const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);}
/* Wirft einen Error mit verständlicher Meldung. */
function entpacke(code){
 code=code.replace(/^\uFEFF/,'').trim();
 if(!code)throw Error('Füg zuerst einen Code in das Feld ein.');
 let text=code,o;
 if(code[0]!=='{')try{text=decodeURIComponent(escape(atob(code.replace(/\s+/g,''))));}catch(e){throw Error('Das ist kein Button-Runes-Spielstand, oder es fehlt ein Teil. Kopier ihn noch einmal komplett.');}
 try{o=JSON.parse(text);}catch(e){throw Error('Der Spielstand ist unvollständig. Kopier ihn noch einmal komplett.');}
 if(o&&o.spiel===SPIEL){if(o.format>FV||o.schema>SV)o={v:o.format,sv:o.schema};else o=o.stand;}
 if(zuNeu(o))throw Error('Der Spielstand stammt aus einer neueren Version des Spiels. Dein jetziger Stand bleibt unverändert.');
 if(!istStand(o))throw Error('Darin steckt kein Button-Runes-Spielstand.');
 return o;
}
/* Prüft einen fremden Stand vollständig und fragt dann nach. Bis zum Ja bleibt der laufende Stand unberührt. */
function importiere(text,zeit){let n;codeFehler='';try{n=mergeState(entpacke(text));compute(n);}catch(e){codeFehler=e.message;return;}
 const test=n.dev,weg=notizText();delete n.dev;
 dialog({titel:'Spielstand laden?',ja:'Laden',gefahr:true,text:`<p>Neu: ${standText(n)}</p><p>Jetzt: ${standText(s)}</p>${weg?`<p class="fehler">${weg}</p>`:''}${test&&!(DEV&&DEV.an)?'<p class="fehler">Dieser Stand stammt aus dem Testmodus.</p>':''}<p class="matt">Dein jetziger Stand kommt vorher in die Sicherungen.</p>`,
  tat(){gesichert('imp',undefined,()=>{setzeStand(n);save();const f=$('#code');if(f)f.value='';toast('Spielstand geladen');});}});}
const notizText=()=>pruefNotiz.length?`${pruefNotiz.length===1?'1 beschädigtes Item lässt':pruefNotiz.length+' beschädigte Items lassen'} sich nicht retten.`:'';
/* Lange Abwesenheit wird in Häppchen gerechnet, damit der Browser bedienbar bleibt. abw: {rest, ges, ...} solange das läuft.
   save() schreibt den Rest mit: Wer mittendrin neu lädt, bekommt genau den noch fehlenden Teil, nichts doppelt und nichts verloren. */
let abw=null;
function offline(sec){sec=Math.min(sec,CFG.offlineMax);
 if(abw){abw.rest=Math.min(CFG.offlineMax,abw.rest+sec);abw.ges=Math.max(abw.ges,abw.rest);return;}
 abw={rest:sec,ges:sec,out:[],b:abwStand(),extra:''};gehalten.clear();abwRechne(250);
 if(abw)modal('<h2>Deine Abwesenheit wird berechnet</h2><progress id="abw" max="1" value="0" aria-label="Fortschritt"></progress><p id="abwText"></p>',true);abwZeig();}
function abwRechne(ms){const a=abw,ende=performance.now()+ms;
 do{const d=weitStep(s,a.rest,a.out);a.rest-=d;s.zeit.off+=d;if(a.out.length>500)a.out=a.out.filter(e=>e.k==='rune').slice(-200);}while(a.rest>1e-6&&performance.now()<ende);
 if(a.rest<=1e-6){abw=null;abwEnde(a);}}
function abwZeig(){if(!abw)return;const p=$('#abw');if(p){p.value=1-abw.rest/abw.ges;$('#abwText').textContent=`${dur(abw.ges-abw.rest)} von ${dur(abw.ges)}`;}}
function abwEnde(a){s.last=lastT=Date.now();events(a.out.filter(e=>e.k==='rune'));$('#toast').innerHTML='';
 letzterBericht=`<section class="pane"><h3>${dur(a.ges)} offline</h3>${abwBericht(a.b)}</section>`;
 if(!OPT.bericht&&!a.extra){if(offen)dialogZu();toast(`${dur(a.ges)} offline nachgerechnet`);return;}
 modal(`${a.extra}<h2>Du warst ${dur(a.ges)} weg</h2><button class="gross" data-a="zu">Weiter</button>`);}
function druck(i,k){if(!press(s,i,k)||ruhig())return;const e=$(`[data-num="${i}"]`);if(e)e.animate([{transform:'scale(1.16)'},{transform:'none'}],170);}
const ACT={yy:yyClick,
 saveNow(){save();if(!speicherFehler)toast('Lokal gespeichert');},
 sendStand:wechselLink,cloudCheck(){cloudPruefen('laden');},
 cloudWrite(){if(cloudAktiv)cloudSchreiben(cloudVersion,true);else cloudPruefen('hoch');},
 cloudOff(){syncAus('Aus');},
 ...DGACT,...AUSBAUACT,...SPAETACT,...UEBERACT,...ANCACT,...RESACT,msicht(d){msicht=d.v;$('#inhalt').scrollTop=0;},
 asPage(d){ascPage=d.v;$('#inhalt').scrollTop=0;},
 
 zoom(d){baumZoom=d.v==='0'?1:Math.max(.64,Math.min(1.953125,baumZoom*(d.v==='+'?1.25:.8)));if(Math.abs(baumZoom-1)<.01)baumZoom=1;baumNeu=true;},
 tab(d){baumNeu=true;gehalten.delete('maus');minenStopp();codeFehler='';tippWeg();tab=d.v===tab&&d.v!=='x'?null:d.v==='x'?null:d.v;if(tab){seenTab[tab]=1;s.seen={...seenTab};$('#inhalt').scrollTop=0;}modus();},
 press(d){if(!mausDruck)druck(+d.i,+d.k);mausDruck=false;},wetter(){if(s.wth&&!s.wth.hit){s.wth.hit=true;s.wcaught++;}},// Pack antippen: rollen lassen und zeigen; läuft es schon, erst zeigen und beim zweiten Mal abwählen
 pool(d){const p=+d.v;if(s.pools.includes(p)&&sicht!==p){sicht=p;return;}togglePool(s,p);sicht=s.pools.includes(p)?p:s.pools[0];},
 rune(d){gewaehlt[sicht]=d.v;},
 winter(){if(frostGain(s)<1)return;
  dialog({titel:'Prestige',ja:'Prestige',tat(){const g=winter(s);if(g)toast(`+${fmt(g,1)} Prestige Points`);},
   text:()=>`<p class="cf dgross">+${kurz(frostGain(s))} PP</p><p>${STATS.filter((_,i)=>U.stat(s,i)).map(x=>x.n).join(', ').replace(/, ([^,]*)$/,' und $1')} starten bei 0.</p><p class="matt">${['Runen',U.mine(s)?'Mine':'',].filter(Boolean).join(', ')} und gekaufte Upgrades bleiben.</p>`});},
 tree(d,el){if(zeiger==='touch'&&(!tippAn||tippAn.el!==el||!tippAn.touch)){tippZeig(el,true);return;}
  buyTree(s,d.v);},
 rsicht(d){rsicht=d.v;$('#inhalt').scrollTop=0;},dustUp(d){buyDust(s,d.v);},autoU(d){if(s.autoAus[d.v])delete s.autoAus[d.v];else s.autoAus[d.v]=1;},
 autoAlle(d){for(const id of AUTOS)if(d.v)delete s.autoAus[id];else if(s.tree[id])s.autoAus[id]=1;},
 alleDust(){alleDust(s);},alleMine(){alleMine(s);},alleTree(){alleTree(s);},bd(d){bdWahl=d.v;},osicht(d){osicht=d.v;$('#inhalt').scrollTop=0;},
 alleHolen(){const f=ACH.filter(a=>achFertig(s,a));for(const a of f)while(achHol(s,a.id));if(f.length)toast(`${f.length} Achievements abgeholt`);},
 fuseAll(){const x=fusAlle(s);if(!x.runen.length)return;const sg=(v,k)=>mal(1+FUSION.wirkung[k]*Math.log10(1+v)),z=(n,a,b)=>`<div><dt>${n}</dt><dd>×${a} → ×${b}</dd></div>`;
  modal(`<h2>Fuse All</h2><p class="cf dgross">+${mal(x.nach-x.vor)} Singularity</p><dl class="fliste">${Object.keys(FUSION.wirkung).map(k=>z(KEYTXT[k],sg(x.vor,k),sg(x.nach,k))).join('')}${x.runen.map(r=>z(`${runeDef(r.id).n} +${r.bis-r.von}: ${KEYTXT[runeDef(r.id).b[0].k]}`,mal(r.buffVor),mal(r.buffNach))).join('')}</dl><button class="gross" data-a="zu" autofocus>Weiter</button>`);},
 fusion(d){const g=fusioniere(s,d.v);if(g)toast(`+${mal(g)} Singularity`);},
 claim(d){const a=ACH.find(a=>a.id===d.v);if(achHol(s,d.v))toast(`${a.n}: +${Math.round(a.b*100)} % ${KEYTXT[a.key]}`);},
 transAn(d){s.transAn=+d.v;},
 chalStart(d){const c=CHAL.find(c=>c.id===d.v);if(!c||s.chal)return;
  dialog({titel:c.n,ja:'Starten',text:`<p>${c.d}</p><p>Ziel: ${kurz(chalZiel(s,c))} Cash. Lohn: ${boniText(c.lohn)}</p><p class="matt">Deine Stats starten bei 0. Runen, Mine und Upgrades bleiben.</p>`,tat(){chalStart(s,c.id);}});},
 chalAb(){chalEnde(s);},
 ascend(){if(!ascBereit(s))return;const a=ASC[s.asc],n=s.asc+1;
  dialog({titel:`Ascension ${n} · ${a.n}`,ja:`Ascension ${n}`,gefahr:true,
   text:()=>`<p class="matt">Jetzt: Ascension ${s.asc}. Danach: Ascension ${n}</p>${ascFordert(s).map(f=>`<p class="c0 afarbe">${f.n}: ${kurz(Math.floor(f.hat))} / ${kurz(f.soll)}</p>`).join('')}${ascText()}<p class="matt">Dein jetziger Stand kommt vorher in die Sicherungen.</p>`,
   tat(){gesichert('asc',`vor Ascension ${n}`,()=>{if(!ascend(s))return;setzeStand(s);save();
    modal(`<h2>Ascension ${n} · ${a.n}</h2>${alleBoniText(a)?`<p>${alleBoniText(a)}</p>`:''}${ulist(a.neu)}<button class="gross" data-a="zu">Weiter</button>`);});}});},
 tiefe(d){handTiefe(+d.v);},forge(d){buyForge(s,d.v);},zu(){if(!offen||!offen.fest)dialogZu();},
 ja(){if(!offen||Date.now()-offen.seit<SPERRE)return;const t=offen.tat;dialogZu();t();},
 opt(d){setzeOpt(d.k,d.v==='true'?true:d.v==='false'?false:d.v);},
 dev(){if(DEV)DEV.auf();},
 export(){save();const c=verpacke(s),f=$('#code');f.value=c;f.select();codeFehler='';
  const alt=()=>{f.focus();f.select();toast(document.execCommand('copy')?'Code kopiert':'Code ist markiert: jetzt Strg+C drücken');};
  if(navigator.clipboard)navigator.clipboard.writeText(c).then(()=>toast('Code kopiert'),alt);else alt();},
 import(){importiere($('#code').value);},
 datei(){save();herunter(alsDatei(s));toast('Datei gespeichert');},
 dateiLaden:ladeFenster,
 /* Der gespeicherte Stand ist neuer als dieses Spiel (siehe start) */
 neuerDatei(){herunter(localStorage.getItem(KEY)||'');},
 neuerWeg(){if(!confirm('Der neuere Stand bleibt als Kopie im Browser. Hier neu anfangen?'))return;if(schreibeSicher(KEY+'-neuer',localStorage.getItem(KEY)||'')){localStorage.removeItem(KEY);location.reload();}},
 altStand(d){const x=alteStaende().find(x=>x.k===d.v);if(x)importiere(altCache[x.k].roh);},
 backup(d){ACT.zurueck(d,backups.find(b=>b.i===+d.v));},
 zurueck(d,x=sicherungen[+d.v]){if(!x||!istStand(x.stand))return;let n;try{n=mergeState(x.stand);compute(n);}catch(e){toast('Diese Sicherung ist beschädigt.');return;}
  dialog({titel:'Sicherung laden?',ja:'Laden',gefahr:true,text:`<p>${wann(x.zeit)}: ${standText(n)}</p><p>Jetzt: ${standText(s)}</p><p class="matt">Dein jetziger Stand kommt vorher in die Sicherungen.</p>`,
   tat(){gesichert('wieder',undefined,()=>{setzeStand(n);save();toast('Sicherung geladen');});}});},
 reset(){dialog({titel:'Neu anfangen?',ja:'Alles löschen',gefahr:true,text:`<p>Dein ganzer Fortschritt beginnt bei 0, auch Runen, Upgrades, Achievements und Ascensions.</p><p>${standText(s)}</p><p class="matt">Dein jetziger Stand kommt vorher in die Sicherungen.</p>`,
   tat(){gesichert('neu',undefined,()=>{tab='steine';setzeStand(newState());save();});}});}
};
/* Läuft im Testmodus; dev.js setzt das Objekt, wenn DEV_CFG.aktiv ist */
let DEV=null;
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||dead&&!('tot' in b.dataset))return;if(b.dataset.a==='press'&&e.detail===0)mausDruck=false;ACT[b.dataset.a](b.dataset,b);render();});
/* Gehaltenes Enter würde einen Button sonst etwa 30-mal pro Sekunde auslösen: Rückfragen bestätigen,
   mehrfach kaufen und das Haltetempo umgehen. Jede Auslösung braucht deshalb einen neuen Druck. */
document.addEventListener('keydown',e=>{if(e.repeat&&e.key==='Enter'&&e.target.closest('[data-a],[data-d]'))e.preventDefault();});
/* Tasten 1 bis 3: Tippen drückt sofort, Halten höchstens HALTRATE-mal pro Sekunde */
const HALTRATE=5,gehalten=new Map();
const taste=e=>{const m=/^(?:Digit|Numpad)([1-9])$/.exec(e.code)||/^([1-9])$/.exec(e.key);return m&&+m[1]<STATS.length?+m[1]:0;};
const tippt=()=>/^(TEXTAREA|INPUT|SELECT)$/.test(document.activeElement.nodeName);
const tasteFrei=()=>!dead&&!rollt()&&!offen&&!tippt();
function tastenDruck(i){if(!U.stat(s,i))return;const k=tierMax(s,i);if(k>=0)druck(i,k);}
function haltTick(now){if(!gehalten.size)return;if(!tasteFrei()){gehalten.clear();return;}let n=0;for(const h of gehalten.values())if(now>=h.t&&tierMax(s,h.i)>=h.ab){tastenDruck(h.i);const z=h.t+1000/HALTRATE;h.t=z<now?now+1000/HALTRATE:z;n++;}if(n)renderBald();}
const halte=(wer,i,ab)=>gehalten.set(wer,{i,ab,t:performance.now()+1000/HALTRATE});
/* Linke Maustaste: drückt sofort den Button darunter und dann wie die Taste weiter. Auf einem gesperrten Button wartet sie, bis er frei ist. */
let mausDruck=false;
document.addEventListener('pointerdown',e=>{mausDruck=false;const b=e.target.closest('[data-a=press]');if(!b||e.button||e.pointerType==='touch'||!tasteFrei())return;mausDruck=true;const i=+b.dataset.i,k=+b.dataset.k,frei=tierMax(s,i)>=k;if(frei)druck(i,k);halte('maus',i,frei?0:k);renderBald();});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{gehalten.delete('maus');setTimeout(()=>{mausDruck=false;});});
/* Escape schließt immer nur das Oberste: Dialog, Eingabefeld, Testmenü, Menü */
function escape_(){if(offen){if(!offen.fest)dialogZu();}else if(tippt())document.activeElement.blur();else if(DEV&&DEV.offen)DEV.zu();else if(tab){ACT.tab({v:'x'});}}
/* Pfeiltasten springen zum nächsten Button in dieser Richtung */
function pfeil(e){const a=document.activeElement;if(!a||a===document.body||tippt()||!a.closest('nav,#fenster,#decke'))return;
 const[dx,dy]={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key],mitte=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];},[x,y]=mitte(a);
 let best=null,weg=1e9;for(const el of document.querySelectorAll(offen?'#decke button':'nav button,#fenster button')){if(el===a||el.disabled||!el.offsetParent)continue;
  const[u,v]=mitte(el),vor=(u-x)*dx+(v-y)*dy,quer=Math.abs((u-x)*dy)+Math.abs((v-y)*dx);if(vor<4)continue;const w=vor+quer*2.5;if(w<weg){weg=w;best=el;}}
 if(best){e.preventDefault();best.focus();}}
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||dead)return;
 if(/^Arrow/.test(e.key))return pfeil(e);
 if(e.repeat)return;
 if(e.key==='Escape'){escape_();render();return;}
 if(offen||tippt())return;
 const t=TABS.find(t=>t[2]()&&tabTaste(t).toLowerCase()===e.key.toLowerCase());if(t){ACT.tab({v:t[0]});render();return;}
 const i=taste(e);if(i&&tasteFrei()){tastenDruck(i);halte(i,i,0);render();}});
document.addEventListener('keyup',e=>gehalten.delete(taste(e)));
addEventListener('blur',()=>gehalten.clear());
addEventListener('storage',e=>{if(e.key===key&&e.newValue&&!dead){dead=true;modal('<h2>Das Spiel läuft in einem anderen Tab</h2><p>Damit sich die Spielstände nicht überschreiben, steht dieser Tab still. Zum Weiterspielen hier neu laden und den anderen Tab schließen.</p>',true);}});
addEventListener('pagehide',save);
// Aus dem Zurück-Cache kommt ein veralteter Stand: frisch laden, statt den neueren zu überschreiben
addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){gehalten.clear();save();}else render();});
/* ---- Start und Spielschleife ---- */
function start(){
 ladeOpt();ladeSicherungen();ladeBackups();
 let roh=null,o=null,kaputt=false;
 try{roh=localStorage.getItem(KEY);o=JSON.parse(roh);}catch(e){kaputt=!!roh;}
 if(zuNeu(o)){dead=true;s=newState();setzeStand(s);render(); // nie anrühren: weder herunterstufen noch überschreiben
  modal('<h2>Neuerer Spielstand</h2><p>Dein Spielstand stammt aus einer neueren Version des Spiels. Diese Version verändert ihn nicht.</p><div class="dwahl"><button class="gross pp" data-a="neuerDatei" data-tot>Datei speichern</button><button class="gross grau" data-a="neuerWeg" data-tot>Neu anfangen</button></div>',true);return;}
 if(o&&!istStand(o)){kaputt=true;o=null;}
 try{s=o?mergeState(o):newState();E=compute(s);}catch(e){kaputt=true;o=null;s=newState();E=compute(s);}
 if(cloudSeite&&(!o||kaputt))syncAus('Aus');
 const notiz=notizText(),ungesichert=o&&!(o.sv>=SV)&&!schreibeBackup(BACKUP.length,o,'vor Update');
 if(kaputt||notiz)try{localStorage.setItem(KEY+'-defekt',roh);}catch(e){} // nie stillschweigend überschreiben
 const last=s.last;if(s.mode==='runes')tab='runen';setzeStand(s);
 const away=(Date.now()-last)/1000;if(o&&away>0){if(away>300)offline(away);else advance(s,away,null);}
 if(kaputt)modal(`<h2>Spielstand beschädigt</h2><p>Der gespeicherte Stand ließ sich nicht lesen. Das Spiel beginnt neu, der alte Text bleibt im Browser unter „${KEY}-defekt“ erhalten.</p>${sicherungen.length||backups.length?'<p>In den Settings liegen Sicherungen, die du laden kannst.</p>':''}<button class="gross" data-a="zu">Weiter</button>`);
 else if(notiz)toast(notiz);
 const warn='<h2>Sicherung fehlgeschlagen</h2><p>Dein Spielstand passt jetzt zur neuen Version, aber der Browser konnte die alte Fassung nicht sichern.</p><button class="gross pp" data-a="datei">Datei speichern</button>';if(ungesichert)if(abw)abw.extra=warn;else modal(warn+'<button class="gross grau" data-a="zu">Weiter</button>');
 save();render();
}
function tick(){
 if(dead)return;const now=Date.now(),dt=(now-lastT)/1000;lastT=now;if(dt<=0)return;
 if(abw){abw.rest=Math.min(CFG.offlineMax,abw.rest+dt);abwRechne(document.hidden?200:35);abwZeig();return;} // die Rechenzeit selbst zählt mit
 if(dt>300&&tempo){offline(dt);return;} // Rechner war im Ruhezustand
 if(tempo){const out=[];advance(s,dt*tempo,out);events(out);}
 minenHalten(now);
}
start();
if(!dead)wechselStart();
if(cloudSeite){
 setInterval(()=>{if(cloudAktiv&&!document.hidden)cloudSchreiben(cloudVersion);},30000);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&cloudAktiv)cloudSchreiben(cloudVersion);});
}
{let p=performance.now();
 // Das nächste Bild wird zuerst angemeldet: Ein einzelner Fehler hält das Spiel so nicht dauerhaft an
 const frame=t=>{requestAnimationFrame(frame);if(!dead){perfBild(t-p,!document.hidden&&!abw&&tempo===1);tick();haltTick(performance.now());if(renderNeu)render();minenBild();dcBild(t-p);live(Math.min(.1,(t-p)/1000));if(DEV)DEV.bild(t-p);}p=t;};requestAnimationFrame(frame);
 setInterval(()=>{if(document.hidden)tick();},250);{let r=0;setInterval(()=>{const n=performance.now();if(!dead&&!abw&&n-r>=TAKT()-20){r=n;render();}},60);}setInterval(()=>{save();autoBackup();},10000);}
