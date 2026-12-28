/* ==========================================================================
   DUNGEON-OBERFLÄCHE. Liest nur s.dg und ruft die Funktionen aus dungeon.js auf, rechnet selbst nichts Spielrelevantes.
   Wird vor ui.js geladen: Hier stehen nur Definitionen, ausgeführt wird erst beim Rendern.
   dungeonArt() liefert Icons für den Atlas ART, figurSvg()/feindSvg() die Figuren. Beides lässt sich austauschen, ohne den Kampf anzufassen.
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
 marks.push('M12 3L18 11L15 28L6 24L8 12ZM8 12L18 11M15 28L11 17','M4 27V9L12 4L20 9V27M8 27V14H16V27M4 9H20','M12 3V29M5 10H19M8 3H16M6 29H18','M12 3L21 12L12 29L3 12ZM3 12H21M12 3L8 12L12 29L16 12','M12 29Q3 22 8 14Q12 9 10 3Q20 9 18 17Q17 25 12 29M12 24Q9 20 12 16Q15 20 12 24','M5 28V12Q5 4 12 4Q19 4 19 12V28L15 24L12 28L9 24ZM9 13V15M15 13V15','M16 5Q6 7 6 16Q6 25 16 27Q10 22 10 16Q10 10 16 5M19 11L20 14L23 15L20 16L19 19','M12 8V28M12 12Q4 3 2 8Q2 16 12 18M12 12Q20 3 22 8Q22 16 12 18M9 4H15','M12 16Q7 9 3 13Q1 16 3 19Q7 23 12 16Q17 9 21 13Q23 16 21 19Q17 23 12 16ZM12 4V8M12 24V28','M7 9Q7 3 13 4Q19 6 15 12Q12 15 12 20M12 25V28M3 20L6 23M21 20L18 23','M12 3L14 12L22 16L14 19L12 29L10 19L2 16L10 12ZM5 5L8 9M19 5L16 9M5 27L8 23M19 27L16 23');
 DRALLE.forEach((r,i)=>art['dr_'+r.id]=stone(47+i,glyph(marks[i]),i>7&&i<12||i>17));
 art.drpack_relic=pos(art.dr_relic,20,22,.8)+pos(art.dr_origin,36,34,.6);
 art.drpack_dungeon=pos(art['menu-Dungeon'],21,21,.9)+pos(art.dr_monarch,35,35,.6);
}
const DRUNEFARBE=['c9d2e6','6fe08a','8fa9cc','7fe9ff','ffc64a','a06bff','ff5b4d','ffdd66','ffa03a','58f0c8','ff3f86','e9b0ff',
 'b8c4dc','c9a06a','fff0a8','e58bff','8affec','8f9bff','7fd0ff','ffb3d1','a4ff7a','ff7a5c','fff6d0'];
const DGSIGN={dmg:'sw1',hp:'d_hp',def:'schild',as:'blitz',cc:'klee',cd:'power',coin:'dcoin',chest:'chest2',gear:'brust',rs:'uhr',gem:'dgem',hits:'sw2',kills:'challenge',stage:'asc',speed:'blitz',luck:'klee',bulk:'steine'};

/* ---- Figuren ----
   Ebenen von hinten nach vorn: Körper, Boots, Chestplate, Helmet, dann Schild und Schwert oder Zweihänder.
   Jede Ebene ist eine Funktion von der Farbe ihrer Rarity. Ring und Amulet haben keine Ebene. */
const FIG=(()=>{const P=(d,f,o='')=>`<path d="${d}" fill="${f}"${o}/>`,R=' stroke="#100f21" stroke-width="2" stroke-linejoin="round"',H='#ffffff4d',D='#0c0a2255';
 const arm={eins:P('M78 50L88 58L93 74L86 78L76 63Z','#565a8c',R)+P('M86 70L94 72L93 80L85 79Z','#e9b48f',R),
  zwei:P('M42 50L36 60L56 80L62 73L48 60Z','#4a4d78',R)+P('M78 50L82 62L68 82L62 74L72 60Z','#565a8c',R)+P('M55 72L69 72L68 83L56 83Z','#e9b48f',R)};
 return{
  basis:zwei=>P('M47 86L59 90L57 126L44 126Z','#3a3c61',R)+P('M61 90L73 86L76 126L63 126Z','#34365a',R)+P('M43 124H58V132H39Z','#5b3f35',R)+P('M63 124H77L81 132H62Z','#5b3f35',R)
   +(zwei?'':P('M42 50L33 57L30 76L38 79L45 62Z','#4a4d78',R)+P('M30 72L38 74L37 82L29 80Z','#e9b48f',R))
   +P('M42 48L60 43L78 48L74 88L60 94L46 88Z','#565a8c',R)+P('M42 48L60 43V94L46 88Z',H)
   +P('M47 18L60 11L73 18L74 34L60 45L46 34Z','#f0bf9a',R)+P('M60 11L73 18L74 34L60 45Z','#c9865e55')+P('M45 22L47 13L60 6L74 13L75 22L66 18L56 20Z','#6b4030',R)+P('M53 26H57V31H53ZM64 26H68V31H64Z','#1a1430'),
  stiefel:c=>P('M42 106L58 107L58 132H37L42 124Z',c,R)+P('M62 107L77 106L78 124L83 132H62Z',c,R)+P('M42 106L49 106V132H37L42 124Z',H)+P('M62 107L68 107V132H62Z',H)+P('M37 128H58V132H37ZM62 128H83V132H62Z',D),
  brust:c=>P('M36 48L50 42L60 50L70 42L84 48L79 63L75 87L60 93L45 87L41 63Z',c,R)+P('M36 48L50 42L60 50V93L45 87L41 63Z',H)+P('M46 78L60 83L74 78L75 87L60 93L45 87Z',D)+P('M60 57L66 64L60 72L54 64Z','#fff6c8',R),
  helm:c=>P('M43 36L44 17L60 5L76 17L77 36L70 40L70 27L60 24L50 27V40Z',c,R)+P('M43 36L44 17L60 5V24L50 27V40Z',H)+P('M57 1H63L62 18H58Z','#ffd873',R),
  schild:c=>`<g transform="translate(-2 4)">${P('M15 54L34 48L52 54L50 77L34 93L17 77Z',c,R)+P('M34 48V93L17 77L15 54Z',H)+P('M34 58L42 67L34 79L26 67Z','#1d1836',' stroke="#fff8" stroke-width="1.5"')}</g>`,
  sw1:c=>`<g transform="rotate(24 90 76)">${P('M85 72V34L90 20L95 34V72Z',c,R)+P('M90 20V72H85V34Z','#ffffff80')+P('M78 72H102V78H78Z','#ffd873',R)+P('M87 78H93V90H87Z','#6b4030',R)}</g>`,
  sw2:c=>`<g transform="rotate(36 62 78)">${P('M53 72L50 12L62 -6L74 12L71 72Z',c,R)+P('M62 -6V72H53L50 12Z','#ffffff73')+P('M62 8V64','none',' stroke="#1d1836" stroke-width="2.4"')+P('M40 72H84L78 80H46Z','#ffd873',R)+P('M58 80H66V100H58Z','#6b4030',R)}</g>`,
  arm};})();
function figurSvg(eq){const f=t=>eq[t]&&DRAR[eq[t].r].c,zwei=eq.haupt?.t==='sw2';
 return`<svg class="figur" viewBox="0 -12 124 150" aria-hidden="true">${FIG.basis(zwei)}${f('stiefel')?FIG.stiefel(f('stiefel')):''}${f('brust')?FIG.brust(f('brust')):''}${f('helm')?FIG.helm(f('helm')):''}${zwei?FIG.sw2(f('haupt'))+FIG.arm.zwei:(eq.haupt?FIG.sw1(f('haupt')):'')+FIG.arm.eins+(f('neben')?FIG.schild(f('neben')):'')}</svg>`;}
/* Gegner: vier Bauarten im Wechsel, die Farbe ändert sich alle 10 Stufen, Bosse haben eine eigene Form */
const FEINDFARBE=['#5fc9a0','#7f9bff','#d77bff','#ff8a5c','#ffcb52','#ff5f86','#58d8f5','#b9c2d6'],FEINDNAME=['Slime','Golem','Bat','Shardling'],BOSSNAME=['Warden','Cave King','Gatekeeper','Crystal Lord'];
const feindName=st=>istBoss(st)?BOSSNAME[(st/10-1)%4]:FEINDNAME[(st-1)%4];
function feindSvg(st,arena){const P=(d,f,o='')=>`<path d="${d}" fill="${f}"${o}/>`,R=' stroke="#100f21" stroke-width="2" stroke-linejoin="round"',H='#ffffff4d',D='#0c0a2266',c=arena?'#c9b6ff':FEINDFARBE[Math.floor((st-1)/10)%FEINDFARBE.length],auge=(x,y,z=5)=>P(`M${x} ${y}L${x+z} ${y+z*.6}L${x} ${y+z*1.2}L${x-z} ${y+z*.6}Z`,'#fff4b8',R);
 const arten=[()=>P('M16 132L22 98L42 76L74 72L98 94L106 132Z',c,R)+P('M22 98L42 76L52 104L34 132H16Z',H)+P('M74 72L98 94L106 132H78L70 104Z',D)+auge(48,98)+auge(74,98)+P('M50 116H74L62 123Z','#1a1430'),
  ()=>P('M32 132V104H52V132ZM70 132V104H90V132Z',c,R)+P('M26 60L46 46H78L96 60L90 106H32Z',c,R)+P('M26 60L46 46L52 106H32Z',H)+P('M10 66L26 58L28 100L12 106ZM96 58L112 66L110 106L94 100Z',c,R)+P('M44 26L62 18L80 26V46H44Z',c,R)+P('M62 18L80 26V46H62Z',D)+auge(54,31,4)+auge(70,31,4)+P('M61 62L72 76L61 92L50 76Z','#fff4b8',R),
  ()=>P('M46 62L8 34L16 74L4 92L44 88ZM78 62L116 34L108 74L120 92L80 88Z',c,R)+P('M46 62L8 34L16 74Z',H)+P('M116 34L108 74L78 62Z',D)+P('M42 60L50 42L56 52H68L74 42L82 60L78 96L62 112L46 96Z',c,R)+P('M50 42L56 52L62 112L46 96L42 60Z',H)+auge(54,66)+auge(72,66)+P('M54 84L58 92L62 84L66 92L70 84Z','#fff'),
  ()=>P('M62 18L84 58L78 104L62 128L44 104L38 58Z',c,R)+P('M62 18V128L44 104L38 58Z',H)+P('M22 74L34 62L36 90L24 98ZM102 74L88 62L88 90L100 98Z',c,R)+auge(52,64)+auge(74,64)+P('M62 84L70 92L62 102L54 92Z',D)],
  boss=()=>P('M28 132L34 108H54V132ZM70 132V108H90L96 132Z',c,R)+P('M14 58L40 40H84L110 58L100 112H24Z',c,R)+P('M14 58L40 40L48 112H24Z',H)+P('M84 40L110 58L100 112H80Z',D)+P('M0 70L16 54L22 104L6 116ZM124 70L108 54L102 104L118 116Z',c,R)+P('M36 24L18 -8L44 8ZM88 24L106 -8L80 8Z','#fff4d6',R)+P('M36 14L62 2L88 14L84 44L62 54L40 44Z',c,R)+P('M36 14L62 2V54L40 44Z',H)+auge(50,22,6)+auge(74,22,6)+P('M48 40L54 34L62 40L70 34L76 40L62 48Z','#1a1430')+P('M62 62L78 80L62 100L46 80Z','#ff5f86',R);
 return`<svg class="figur" viewBox="0 -12 124 150" aria-hidden="true">${arena||istBoss(st)?boss():arten[(st-1)%4]()}</svg>`;}

/* ---- Bausteine ---- */
let dgSeite='battle',dgAuswahl=null,dgSort='score',dgFilter='alle',dgLetzteTruhe=null,drSicht='samm',drWahl=null;
const DGSEITEN=[['battle','Battle','challenge'],['gear','Equipment','brust_2'],['up','Upgrades','balken'],['chests','Chests','chest2'],['runes','Runes','dr_monarch'],['arena','Arena','menu-Achievements'],['ench','Enchant','ench']];
const prozent=(x,n=1)=>komma((x*100).toFixed(n).replace(/\.0+$/,''))+' %',kommaZ=(x,n=2)=>x<1000?ohneNullen(komma(x.toFixed(n))):kurz(x);
const dgZeile=(a,b,c='')=>`<div><dt>${a}</dt><dd>${b}${c}</dd></div>`;
/* Teure Listen nur neu bauen, wenn sich ihr Schlüssel ändert */
const dgMemo={};function merke(k,schl,fn){const m=dgMemo[k];if(m&&m.schl===schl)return m.h;const h=fn();dgMemo[k]={schl,h};return h;}
const dgEqItems=()=>Object.fromEntries(SLOTS.map(([k])=>[k,s.dg.eq[k]&&dgHat(s,s.dg.eq[k])]));
const itemName=it=>`${DRAR[it.r].n} ${DTYP[it.t].n}`;
const statText=(k,v)=>DSTAT[k].p?'+'+prozent(v):'+'+(k==='as'?kommaZ(v)+'/s':kurz(v));
const dgKauf=()=>DUPS.some(u=>dgUpKauf(s,u));
/* Werte für Leisten, gerufen aus barVal() */
function dgBar(a){const g=s.dg,k=g.kampf,A=g.ar;switch(a[1]){case'strike':{const t=dgSeite==='arena'?A:!A?k:null;if(!t||t.re)return 0;const speed=A?A.w.as:dgW(s).as;return speed>=4?1:1-t.tS*speed}case'p':return k?k.hp/dgW(s).hp:1;case'e':return k?(k.re>0?0:k.f/k.fx):1;case's':return g.stufe===g.max?g.sieg/siegeSoll(g,g.max):1;
 case'ap':return A?A.hp/A.w.hp:0;case'at':return A?1-A.t/ARENA.dauer:0;case'am':{const n=ARENA.lohn.find(l=>l.bei>g.arena.best);return n?Math.log10(1+g.arena.best)/Math.log10(1+n.bei):1;}case'r':return g.rollt?(drSpeed(g)>6?1:g.racc%1):0;}return 0;}

/* ---- Battle ---- */
function dgBattle(){const g=s.dg,w=dgW(s),k=g.kampf||{hp:w.hp,f:1,fx:1,re:0},f=feind(g.stufe),red=schutz(w.def,f.kraft),boss=istBoss(g.stufe),q=yieldsFor(s,g.stufe);
 return`<div class="dgkampf"><section class="pane"><div class="kopf dgstufe"><button class="klein pf" data-a="dgStufe" data-v="${g.stufe-10}"${g.stufe<=1?' disabled':''} aria-label="10 Stufen zurück">«</button><button class="klein pf" data-a="dgStufe" data-v="${g.stufe-1}"${g.stufe<=1?' disabled':''} aria-label="Stufe zurück">‹</button><h3>Stage ${g.stufe}${boss?' · Boss':''}</h3><button class="klein pf" data-a="dgStufe" data-v="${g.stufe+1}"${g.stufe>=g.max?' disabled':''} aria-label="Stufe vor">›</button><button class="klein pf" data-a="dgStufe" data-v="${g.stufe+10}"${g.stufe>=g.max?' disabled':''} aria-label="10 Stufen vor">»</button><small>Höchste ${g.max}</small>
 <div class="wahl"><button data-a="dgFarm" data-v="" aria-pressed="${!g.farm}">Auto Progress</button><button data-a="dgFarm" data-v="1" aria-pressed="${!!g.farm}">Farm Stage</button></div>
</div>
 ${pixelRoom(g,w)}
 <div class="dgloot gruen">HP ${breit('dg:p',kurz(Math.max(0,k.hp))+' / '+kurz(w.hp))}
 <div class="dglohn"><span>${sym('dcoin','mini')}+${kurz(q.coins)}</span><span>${sym('brust_2','mini')}${prozent(q.gear)}</span><span>${sym('chest0','mini')}${prozent(q.chest)}</span><span>×${kommaZ(q.n)} Loot</span></div></div>
 ${g.ar?'<p>Pausiert während der Arena</p>':dgZiel(g)}</section>
 <section class="pane"><div class="wahl dgstats"><button data-a="dgStats" data-v="stats" aria-pressed="${!farmView}">Stats</button><button data-a="dgStats" data-v="farm" aria-pressed="${farmView}">Farm · 60 s</button></div>${farmView?farmStats(g):`<dl class="fliste dgwerte">${dgZeile('DPS',kurz(w.dps))+dgZeile('Damage',kurz(w.dmg))+dgZeile('Attack Speed',kommaZ(w.as)+'/s')+dgZeile('Crit Chance',prozent(w.cc))+dgZeile('Crit Damage','×'+kommaZ(w.cd))+dgZeile('Health',kurz(w.hp))+dgZeile('Defense',kurz(w.def))+dgZeile('Weniger Schaden',prozent(red))+dgZeile('Gegner greift an mit',kurz(f.sd*(1-red)))+dgZeile('Enemy Respawn',kommaZ(w.respawn)+' s')+dgZeile('Dungeon Coins','×'+kommaZ(w.coin))+dgZeile('Gear Drop Rate','×'+kommaZ(w.gear))+dgZeile('Chest Drop Rate','×'+kommaZ(w.chest))+dgZeile('Treffer je Angriff',w.hits)+dgZeile('Loot-Rolls je Sieg',kommaZ(q.n))+dgZeile('Multi-Stage','+'+w.skip)+dgZeile('Gear Score',kurz(gearScore(s)))}</dl>`}</section></div>`;}

/* ---- Equipment ---- */
const itemKachel=(it,an,mark='')=>`<button class="ditem" style="--r:${DRAR[it.r].c}" data-a="dgItem" data-v="${it.id}" aria-pressed="${an}" aria-label="${itemName(it)}, Score ${kurz(iScore(it))}">${gearIcon(it)}<b>${kurz(iScore(it))}</b><small>Lv. ${iLevel(it)}</small>${ePunkt(it)}${it.lock||imLoadout(s.dg,it.id)?sym(it.lock?'schloss':'ok','dlock'):''}${mark}</button>`;
function dgListe(){const g=s.dg,sort={score:(a,b)=>iScore(b)-iScore(a),rar:(a,b)=>b.r-a.r||iScore(b)-iScore(a),lv:(a,b)=>iLevel(b)-iLevel(a)||iScore(b)-iScore(a)}[dgSort];
 return g.inv.filter(i=>!dgTraegt(s,i.id)&&(dgFilter==='alle'||i.t===dgFilter)).sort(sort);}
function dgDetail(){const it=dgAuswahl&&dgHat(s,dgAuswahl);if(!it)return'<p class="muted">Tippe ein Item an.</p>';
 const g=s.dg,an=dgTraegt(s,it.id),sl=DTYP[it.t].slot,alt=!an&&g.eq[sl]&&dgHat(s,g.eq[sl]),w=dgW(s),neuEq=an?null:mitItem(s,g.eq,it),n=neuEq&&dgWerte(s,neuEq),sc=iScore(it),raus=neuEq?SLOTS.filter(([k])=>g.eq[k]&&!neuEq[k]).map(([k])=>dgHat(s,g.eq[k])):[],altSc=[alt,...raus].filter(Boolean).reduce((a,x)=>a+iScore(x),0),voll=it.u>=iMax(it);
 const diff=(name,a,b,f)=>Math.abs(a-b)<=1e-9*Math.max(a,b)?'':dgZeile(name,`${f(a)} → ${f(b)} `,`<i class="${b>a?'mint':'dgrot'}">${b>a?'+':'−'}${f(Math.abs(b-a))}</i>`);
 return`<div class="ditemkopf" style="--r:${DRAR[it.r].c}">${gearIcon(it)}<div><h3>${itemName(it)}</h3><p>Level ${iLevel(it)}${it.u?` (Drop ${it.l0})`:''}, Upgrades ${it.u} / ${iMax(it)}</p><p>Score <b>${kurz(sc)}</b>${an?'':` <i class="${sc>=altSc?'mint':'dgrot'}">${sc>=altSc?'+':'−'}${kurz(Math.abs(sc-altSc))}</i>`}, Qualität ${prozent(iQual(it))}</p></div></div>
 <table class="erzt"><tbody>${it.s.map(([k,q],i)=>{const[a,b]=iSpanne(it,k);return`<tr><td>${DSTAT[k].n}${DSTAT[k].p&&['md','mf','mh','am'].includes(k)?' %':''}</td><td><b>${statText(k,iWert(it,i))}</b></td><td class="matt">${statText(k,a).slice(1)} bis ${statText(k,b).slice(1)}</td><td>${prozent(q)}</td></tr>`;}).join('')}</tbody></table>
 ${it.e?`<p class="eztext"><b>${eName(it.t,it.e)}</b><br>${[eWirkt(it.t,it.e),...eMain(it.t,it.e)].join('<br>')}</p>`:''}
 ${n?`<h3>Wenn ausgerüstet</h3><dl class="fliste dgwerte">${diff('DPS',w.dps,n.dps,kurz)+diff('Damage',w.dmg,n.dmg,kurz)+diff('Attack Speed',w.as,n.as,kommaZ)+diff('Crit Chance',w.cc,n.cc,prozent)+diff('Crit Damage',w.cd,n.cd,prozent)+diff('Health',w.hp,n.hp,kurz)+diff('Defense',w.def,n.def,kurz)+diff('Respawn Speed',w.rs,n.rs,prozent)+diff('Dungeon Coins',w.coin,n.coin,prozent)+(()=>{const a=hauptMap(g.eq),b=hauptMap(neuEq);return Object.keys({...a,...b}).map(k=>diff(KEYTXT[k],a[k]||1,b[k]||1,faktor)).join('');})()||'<div>Kein Unterschied</div>'}</dl>${raus.length?`<p class="muted">Legt ab: ${raus.map(itemName).join(', ')}</p>`:''}`:''}
 <div class="wahl"><button data-a="${an?'dgAb':'dgAn'}" data-v="${an?sl:it.id}"${g.ar?' disabled':''}>${an?'Ablegen':'Ausrüsten'}</button><button data-a="dgItemUp" data-v="${it.id}"${dgItemUp(s,it)?'':' disabled'}>${voll?'Upgrade MAX':`Upgrade ${kurz(iPreis(it))} Coins`}</button><button data-a="dgLock" data-v="${it.id}" aria-pressed="${!!it.lock}">${it.lock?'Entsperren':'Sperren'}</button>${s.asc>=6?`<button data-a="dgEnch" data-v="${it.id}">Enchant</button>`:''}${an?'':`<button data-a="dgSell" data-v="${it.id}"${darfWeg(s,it)?'':' disabled'}>Verkaufen +${kurz(iVerkauf(it))}</button>`}</div>${g.ar?'<p class="muted">Während der Arena gesperrt</p>':''}`;}
function dgGear(){if(gSicht==='lo')return dgLoadouts();if(gSicht==='auto')return dgAutomation();const g=s.dg,eq=dgEqItems();
 const knopf=(a,v,n,an)=>`<button data-a="${a}" data-v="${v}" aria-pressed="${an}">${n}</button>`;
 return`<div class="dggear"><section class="pane"><div class="dgpuppe">${SLOTS.map(([k,n])=>`<div class="dgslot s-${k}">${eq[k]?itemKachel(eq[k],dgAuswahl===eq[k].id):`<div class="ditem leer">${gearIcon({t:({haupt:'sw1',neben:'schild'}[k]||k),r:0})}</div>`}<small>${n}</small></div>`).join('')}<div class="dgfig">${pixelHero(eq)}</div></div>
 <div class="fuseTitle"><h3>Gear Score ${kurz(gearScore(s))}</h3><button class="klein" data-a="dgBest"${g.ar||!g.inv.length?' disabled':''}>Equip Best</button></div><div class="wahl">${Object.entries(DPRIO).map(([k,v])=>knopf('dgPrio',k,v[0],g.prio===k)).join('')}</div></section>
 <section class="pane"><div class="fuseTitle"><h3>Inventar ${dgPlatz(g)} / ${g.platz}</h3><button class="klein" data-a="dgSellAll"${dgFreie(s).length?'':' disabled'}>Alle verkaufen</button></div>${g.voll?'<p class="fehler">Inventar voll: Es fällt kein Equipment mehr. Verkauf oder entsperr etwas.</p>':''}
 <div class="dgtools"><label>Sortieren<select data-c="dgSort">${[['score','Score'],['rar','Rarity'],['lv','Level']].map(([v,n])=>`<option value="${v}"${dgSort===v?' selected':''}>${n}</option>`).join('')}</select></label><label>Typ<select data-c="dgFilter"><option value="alle">Alle</option>${Object.keys(DTYP).map(t=>`<option value="${t}"${dgFilter===t?' selected':''}>${DTYP[t].n}</option>`).join('')}</select></label></div>
 <div class="ditems">${merke('inv',[dgVer,dgSort,dgFilter,dgAuswahl,OPT.zahl].join(),()=>dgListe().map(i=>itemKachel(i,dgAuswahl===i.id)).join('')||'<p class="muted">Leer</p>')}</div>
 <details><summary>Limit</summary><div class="wahl"><small>Plätze</small>${DCFG.platz.map(p=>knopf('dgPlatz',p,p,g.platz===p)).join('')}</div><p class="muted">Ist alles voll, wird das schwächste ungesperrte Item unter ${DRAR[DCFG.wertvoll].n} verkauft.</p></details></section>
 <section class="pane dgdetail">${dgDetail()}</section></div>`;}

/* ---- Upgrades ---- */
const dgKachel=(a,u,l,c,unit,can,max)=>`<div class="up">${sym(DGSIGN[u.id])}<div><b>${u.n}</b><em>Lv. ${l}</em><small>${u.d}</small></div><button data-a="${a}" data-v="${u.id}"${can?'':' disabled'}>${max?'MAX':kurz(c)+' '+unit}</button></div>`;
const dgUps=()=>`<div class="dgups">${DUPS.map(u=>{const l=s.dg.up[u.id]||0;return dgKachel('dgUp',u,l,lvCost(u,l),'Coins',dgUpKauf(s,u),dgVollUp(s,u));}).join('')}</div>`;

/* ---- Chests ---- */
const permName=id=>PERM.find(p=>p.id===id).n;
/* Beute zusammengefasst: Summe, dann je Art, wenn es mehrere waren */
function truhenBeute(x){const l=x.arten.map((n,i)=>n?`${kurz(n)} ${CHEST[i].n.split(' ')[0]}`:'').filter(Boolean);
 return`<div class="pane truhenneu" role="status"><b>${kurz(x.n)} ${x.n===1?'Chest':'Chests'}</b><span>+${kurz(x.gems)} ${sym('dgem','mini')}</span>${x.tok?`<span>+${kurz(x.tok)} ${sym('dtok','mini')}</span>`:''}${l.length>1?`<small>${l.join(', ')}</small>`:''}${x.neu.map(([id,i])=>`<b class="mint">${permName(id)} aus ${CHEST[i].n}</b>`).join('')}</div>`;}
function dgChests(){const g=s.dg,x=dgLetzteTruhe,tw=mischung(CHESTW,g.stufe),f=tokMal(g),mult=gemMal(g),auf=mi(s,'auf'),ench=s.asc>=6;
 return`<div class="fuseTitle truhenkopf"><div class="wahl"><button class="pp" data-a="dgOpenAlle"${g.chests.some(n=>n)?'':' disabled'}>Alle öffnen</button>${mult>1?`<small>Gems ${faktor(mult)}</small>`:''}${ench&&f>1?`<small>Enchant Stones ${faktor(f)}</small>`:''}</div>${auf?`<div class="wahl"><small>Auto Open</small>${wk('dgAuf','alle','Alle an',g.auf.every(x=>x))}${wk('dgAuf','','Alle aus',!g.auf.some(x=>x))}</div>`:mileZu('auf')}</div>
 ${x?truhenBeute(x):''}
 <div class="dgtruhen">${CHEST.map((c,i)=>{const n=g.chests[i],[a,b]=chestGems(s,i),p=PERM.filter(p=>g.perm[p.id]&&g.perm[p.id][i]).length;return`<section class="pane${n?'':' leer'}">${sym('chest'+i)}<h3>${c.n}</h3><b>${kurz(n)}</b><p>${kurz(a)} bis ${kurz(b)} ${sym('dgem','mini')}</p>${ench?`<p title="Grundchance ${prozent(TOK[i][0])}">Ø ${kommaZ(tokWirklich(s,i),3)} ${sym('dtok','mini')}</p>`:''}<div class="wahl">${[['1','1'],['10','10'],['alle','Alle']].map(([v,t])=>`<button data-a="dgOpen" data-k="${i}" data-v="${v}"${n>=(v==='10'?10:1)?'':' disabled'}>${t}</button>`).join('')}${auf?wk('dgAuf',i,'Auto',g.auf[i]):''}</div><dl class="fliste">${dgZeile('Geöffnet',kurz(g.chN[i]))}${dgZeile('Permanent',p===PERM.length?`<span class="mint">${p} / ${PERM.length}</span>`:`${p} / ${PERM.length}`)}${dgZeile(`Stage ${g.stufe}`,prozent(tw[i]))}${ench?dgZeile('Stone-Chance',prozent(TOK[i][0])):''}</dl></section>`;}).join('')}</div>
 <div class="dgscroll"><table class="erzt dgmatrix"><thead><tr><th>Permanent</th><th>Aktuell</th>${CHEST.map((c,i)=>`<th>${sym('chest'+i,'mini')}</th>`).join('')}</tr></thead><tbody>${PERM.map(p=>{const z=permZahl(g,p.id),e=permWert(g,p.id);return`<tr><td>${sym(DGSIGN[p.id],'mini')} ${p.n}</td><td>${z?(p.w>=1?'+'+e:'+'+prozent(e)):'–'}</td>${CHEST.map((_,i)=>`<td>${g.perm[p.id]&&g.perm[p.id][i]?sym('ok','mini'):`<span class="matt">1 / ${kurz(1/p.p)}</span>`}</td>`).join('')}</tr>`;}).join('')}</tbody></table></div>`;}

/* ---- Dungeon Runes ---- */
const DRKEY={dmg:'Damage',hp:'Health',def:'Defense',as:'Attack Speed',coin:'Dungeon Coins',cc:'Crit Chance',cd:'Crit Damage',chest:'Chest Drop Rate',gem:'Gems',tok:'Enchant Stones',gear:'Gear Drop Rate',ench:'Enchantment Luck'};
const drBonus=(r,e)=>r.k?`${DRKEY[r.k]||KEYTXT[r.k]} +${prozent(relikWert(r,e)-1,2)}`:Object.entries(r.b).map(([k,b])=>k==='cc'||k==='cd'?`${DRKEY[k]} +${prozent(b*e)}`:`${DRKEY[k]} ×${mal(1+b*e)}`).join('<br>');
const drFarbe=r=>`style="--c:#${DRUNEFARBE[DRALLE.indexOf(r)]}"`;
function dgRunes(){const g=s.dg,P=dgPack(g),R=P.runen;
 if(drSicht==='up')return`<div class="dgups">${DRUP.map(u=>{const l=g.rup[u.id]||0;return dgKachel('dgRup',u,l,lvCost(u,l),'Gems',dgRupKauf(s,u),l>=u.max);}).join('')}</div>`;
 const p=drChancen(g),basis=drChancen(g,1),z=(a,b)=>`<div><dt>${a}</dt><dd>${b}</dd></div>`,drops=drOwner===g?drDrops:[];
 let i=R.findIndex(r=>r.id===drWahl);if(i<0)i=Math.max(0,R.reduce((a,r,j)=>g.runen[r.id]?j:a,0));
 const r=R[i],n=g.runen[r.id]||0,e=runeWirkt(g,r);
 return`<div class="rsicht"><div class="packs"><h3>Rune-Packs</h3>${DPACK.filter(q=>!q.rb||s.asc>=6).map(q=>{const j=DPACK.indexOf(q);if(!packDa(g,j))return`<button class="pack" style="--c:#77809c;--pf:#2a2f45" disabled>${sym('schloss','gem')}<span>Ab Dungeon Rebirth ${q.rb}</span></button>`;return`<button class="pack${q===P?' offen':''}" style="--c:${q.c};--pf:${j?'#33214f':'#4a2c17'}" data-a="drPack" data-v="${j}" aria-pressed="${q===P}">${sym('drpack_'+q.id,'gem')}<span>${q.n}</span><small>${q.runen.filter(r=>g.runen[r.id]).length} / ${q.runen.length}</small>${q===P&&g.rollt?'<small>Aktiv</small>':''}</button>`;}).join('')}<div class="drletzte"><h3>Letzte Drops</h3><ul>${drops.slice(0,6).map(d=>{const x=DRALLE.find(y=>y.id===d.id);return`<li ${drFarbe(x)}>${sym('dr_'+d.id,'mini')}<b>${x.n}</b><small>+${kurz(d.n)}</small></li>`;}).join('')}</ul></div></div>
 <div class="rrechts"><div class="werte"><span>Luck<b class="c0">×${mal(drWert(g,'luck'))}</b></span><span>Speed<b class="c1">${mal(drSpeed(g))}/s</b></span><span>Bulk<b class="c0">×${mal(drWert(g,'bulk'))}</b></span></div>
 <div class="rgitter">${R.map((x,j)=>{const k=g.runen[x.id]||0;return`<button class="rune${k?'':' zu'}" ${drFarbe(x)} data-a="drRune" data-v="${x.id}" aria-pressed="${i===j}">${k?sym('dr_'+x.id,'gem'):sym('frage','gem')}<b>${k?x.n:'???'}</b></button>`;}).join('')}</div></div>
 <div class="rdetail${n?'':' zu'}" ${drFarbe(r)}>${n?sym('dr_'+r.id,'gem'):sym('frage','gem')}<h3>${n?r.n:'???'}</h3><dl>${z('Basis-Chance','1 / '+mal(1/basis[i]))+z('Aktuelle Chance','1 / '+mal(1/p[i]))+z('Kopien gesamt',kurz(n))+z('Aktiv',`${kurz(e)} / ${kurz(r.cap)}${n>=r.cap?' ✓':''}`)+z('Buff',n?drBonus(r,e):'???')+(r.k&&n&&n<r.cap?z('Mit allen Kopien',drBonus(r,r.cap)):'')}</dl></div>
 <div class="drroll">${bar('dg:r')}<button class="violett" data-a="dgRoll"${g.gems<P.kosten&&!g.rollt?' disabled':''}>${g.rollt?'Rollen stoppen':`Rollen (${kurz(P.kosten)} ${P.kosten>1?'Gems':'Gem'} je Roll)`}</button></div></div>`;}

/* ---- Arena ---- */
function dgArena(){const g=s.dg,a=g.ar,w=a?a.w:dgW(s),i=a?a.i:arenaWahl(g),b=g.arena.best,next=ARENA.lohn.find(l=>l.bei>b),L=g.letzte,M=arenaMax(g);
 const pf=(d,t,l)=>`<button class="klein pf" data-a="dgSchwer" data-v="${i+d}"${a||(d<0?i<=ARENA.schritt:i>=M)?' disabled':''} aria-label="${l}">${t}</button>`;
 return`<div class="dgkampf"><section class="pane"><div class="kopf dgstufe dgschwer">${pf(-50,'«','50 leichter')+pf(-5,'‹','5 leichter')}<h3>Difficulty ${i}</h3>${pf(5,'›','5 schwerer')+pf(50,'»','50 schwerer')}<small>Score ×${kurz(arenaMal(i))}</small></div>
 ${pixelRoom(g,w,i)}
 <div class="dgleben"><div class="gruen">${breit('dg:ap',a?`${kurz(a.hp)} / ${kurz(w.hp)}`:kurz(w.hp))}<small>Du</small></div><div class="gelb">${breit('dg:at',a?komma((ARENA.dauer-a.t).toFixed(1))+' s':ARENA.dauer+' s')}<small>Zeit</small></div></div>
 ${a?`<dl class="fliste dgwerte">${dgZeile('Score',kurz(arenaPunkte(a)))+dgZeile('Total Damage',kurz(a.dmg))+dgZeile('DPS',kurz(a.t?a.dmg/a.t:0))+dgZeile('Schaden je Treffer',kurz(arenaTreffer(a)))}</dl>`
 :`<button class="gross pp" data-a="dgArena">Starten</button>${L?`<dl class="fliste dgwerte">${dgZeile('Letzter Score',kurz(L.p),L.rekord?' <i class="mint">Rekord</i>':'')+dgZeile('Total Damage',kurz(L.dmg))+dgZeile('Überlebt',komma(L.t.toFixed(1))+' s')+dgZeile('Difficulty',L.i)}</dl>`:''}`}</section>
 <section class="pane"><div class="hero">${sym('menu-Achievements')}<span>Highscore<strong>${kurz(b)}</strong></span></div>${next?`${bar('dg:am')}<p class="muted">Nächster Bonus ab ${kurz(next.bei)}</p>`:''}
 ${ARENA.lohn.map(l=>{const hat=b>=l.bei;return`<div class="milestone ${hat?'hit':l===next?'next':''}">${sym(signs[l.key]||l.key)}<span>${hat||l===next?KEYTXT[l.key]:'???'}${hat||l===next?` ×${mal(arenaBonus(Math.max(b,l.bei),l))}`:''}<small>${hat&&!l.fest?`Bei ${kurz(b*10)}: ×${mal(arenaBonus(b*10,l))}`:'Ab '+kurz(l.bei)}</small></span>${sym(hat?'ok':'schloss','mini')}</div>`;}).join('')}</section></div>`;}
function vDungeon(){if(dgSeite==='ench'&&s.asc<6)dgSeite='battle';if(bSicht==='rb'&&s.asc<6)bSicht='kampf';const P={battle:bSicht==='best'?vBestiary:bSicht==='rb'?vRebirth:dgBattle,ench:vEnchant,gear:dgGear,up:dgUps,chests:dgChests,runes:dgRunes,arena:dgArena};
 return`<div class="akarte ascview dg"><div class="asNav dgnav">${DGSEITEN.filter(x=>x[0]!=='ench'||s.asc>=6).map(([k,n,ic])=>`<button data-a="dgPage" data-v="${k}" aria-pressed="${k===dgSeite}">${sym(ic,'mini')}${n}${k==='chests'&&s.dg.chests.some(x=>x)?' •':''}</button>`).join('')}</div>${P[dgSeite]()}</div>`;}
const reiter=(a,l,an)=>`<div class="reiter">${l.map(([v,n])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${an===v}">${n}</button>`).join('')}</div>`;
const kopfDungeon=()=>`${dgSeite==='battle'?reiter('bSicht',[['kampf','Battle'],['best','Bestiary'],...(s.asc>=6?[['rb','Rebirth']]:[])],bSicht):dgSeite==='ench'?reiter('eSicht',[['ench','Enchant'],['lager','Storage']],eSicht):''}${dgSeite==='gear'?`<div class="reiter">${GSICHT.map(([v,n])=>`<button data-a="gSicht" data-v="${v}" aria-pressed="${gSicht===v}">${n}</button>`).join('')}</div>`:''}${dgSeite==='runes'?`<div class="reiter">${[['samm','Sammlung'],['up','Upgrades']].map(([v,n])=>`<button data-a="drSicht" data-v="${v}" aria-pressed="${drSicht===v}">${n}</button>`).join('')}</div>`:''}<span class="guthaben">${sym('dcoin')}${kurz(Math.floor(s.dg.coins))}${sym('dgem')}${kurz(Math.floor(s.dg.gems))}${s.asc>=6?sym('dtok')+kurz(s.dg.tok):''}</span>`;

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
 const da=farm.g===g,t=Math.max(1,Math.min(60,da?farm.z:0)),sum=i=>da?farm.l.reduce((a,x)=>a+x[i],0):0,n=sum(1);
 return '<dl class="fliste dgwerte">'+dgZeile('Messzeit',Math.floor(t)+' / 60 s')+dgZeile('Kills / s',kommaZ(n/t))+dgZeile('Coins / s',kurz(sum(2)/t))+dgZeile('Gear / min',kommaZ(sum(3)*60/t))+dgZeile('Chests / min',kommaZ(sum(4)*60/t))+dgZeile('Zeit je Gegner',n?kommaZ(t/n)+' s':'–')+'</dl><p class="muted">Letzte 60 Sekunden · Besiegte Gegner ohne virtuelle Kills. Coins ohne Verkäufe.</p>'
}
/* Atlas: sieben Seltenheiten und Basisfigur in Zeilen. Spalten 0–8 für Inventar,
   9–10 aufgerichtete Klingen, 11–14 einzeln wechselbare Rüstungsebenen. */
const gearColumn={helm:0,brust:1,hose:2,stiefel:3,sw1:4,sw2:5,schild:6,ring:7,amulett:8};
function gearSprite(col,row,style='',cls=''){
 return `<span aria-hidden="true" class="gearPixel ${cls}" style="background-position:${col*100/14}% ${row*100/7}%;${style}"></span>`;
}
const gearIcon=it=>gearSprite(gearColumn[it.t],it.r,'','ic');
function pixelHero(eq){
 const rank=k=>eq[k]?.r??7, two=eq.haupt?.t==='sw2', color=['#876042','#656540','#7388a8','#775590','#bc894b','#634052','#cdd6dc','#bc825b'][rank('brust')];
 const part=(j,r,x,y,w,h,ang=0)=>gearSprite(j,r,`left:${x/5}%;top:${y/5}%;width:${w/5}%;height:${h/5}%;transform:rotate(${ang}deg)`);
 const plate=(j,k,...args)=>part(j,rank(k),...args);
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
  return `<div class="paperHero" aria-hidden="true">${legs}${sleeves}${body}${fore}${part(10,eq.haupt.r,264,16,138,369,27)}${grip}</div>`;
 }
 const sword=eq.haupt?part(9,eq.haupt.r,55,96,98,222,-12):layer('<path d="M120 310L112 230L94 173L106 166L125 229L134 308Z" fill="#985834"/>');
 return `<div class="paperHero" aria-hidden="true">${legs}${layer(arms)}${body}${layer(guards)}${sword}${layer(hand(122,283)+hand(378,293))}${eq.neben?part(6,eq.neben.r,305,203,163,167):''}</div>`;
}
/* Was gerade gespielt wird und warum es vom gewählten Ziel abweicht */
function dgZiel(g){const ziel=g.farm?g.ziel||g.stufe:g.max,weg=g.stufe<ziel,n=g.zurueck;
 return`${g.farm||weg?`<p class="dgziel">${g.farm?'Farm-Ziel':'Ziel'}: Stage ${ziel}${weg?`<br><b>Gerade Stage ${g.stufe} nach einer Niederlage</b>${g.farm&&!g.rueck?'':`<br>Zurück nach ${Math.max(1,n)} ${n>1?'Siegen':'Sieg'}`}`:''}</p>`:''}${g.farm?`<button class="klein" data-a="dgRueck" aria-pressed="${!!g.rueck}">Von selbst zurück: ${g.rueck?'an':'aus'}</button>`:''}`;}
/* Meldungen aus dem Kampf */
let vollZ=-1e9;
function dgEvent(e){if(e.k==='dgItem')toast(`${itemName(e.it)} gefunden!`);else if(e.k==='dgRune'){const r=DRALLE.find(x=>x.id===e.id);if(r.x>=50)toast(`Neue Dungeon Rune: ${r.n}`);}else if(e.k==='dgSkip');else if(e.k==='dgPerm')toast(`${permName(e.id)} aus ${CHEST[e.i].n}`);else if(e.k==='dgVoll'){if(performance.now()-vollZ>6e5){vollZ=performance.now();toast('Inventar voll: Es fällt kein Equipment mehr');}}else if(e.k==='dgEnch')toast(e.it&&(e.it.e||0)>=s.dg.ea.ziel?`${DRAR[e.it.e-1].n} ${ENCH[e.it.t].n} nach ${kurz(e.n)} Rolls`:`Auto Enchant beendet, ${kurz(e.n)} Rolls`);else if(e.k==='arena')toast(`Arena: ${kurz(e.p)}${e.rekord?', neuer Highscore!':''}`);else return false;return true;}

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
  dialog({titel:'Alle ungesperrten verkaufen?',ja:`${l.length} verkaufen`,gefahr:true,text:`<p>${n.map(x=>x[1]+' '+x[0]).join(', ')}</p>${teuer?'<p class="fehler">Darunter sind wertvolle Items.</p>':''}<p>+${kurz(l.reduce((a,x)=>a+iVerkauf(x),0))} Dungeon Coins</p><p class="matt">Ausgerüstete, gesperrte und Items in Loadouts bleiben.</p>`,
   tat(){let c=0;for(const x of l)c+=dgSell(s,x.id);toast(`+${kurz(c)} Dungeon Coins`);}});},
 dgBest(){toast(dgEquipBest(s)?'Bestes Equipment angelegt':'Du trägst schon das Beste');},dgPrio(d){if(DPRIO[d.v])s.dg.prio=d.v;},dgPlatz(d){s.dg.platz=+d.v;s.dg.voll=0;},
 dgVerk(d){const g=s.dg,i=+d.v;if(g.verk[i]){g.verk[i]=0;return;}if(i<DCFG.wertvoll){g.verk[i]=1;return;}
  dialog({titel:`${DRAR[i].n} von selbst verkaufen?`,ja:'Auto Sell an',gefahr:true,text:'<p>Neue Funde dieser Rarity landen dann nie im Inventar.</p>',tat(){g.verk[i]=1;}});},
 dgUp(d){dgBuy(s,d.v);},dgRup(d){dgBuyR(s,d.v);},drSicht(d){drSicht=d.v;$('#inhalt').scrollTop=0;},drRune(d){drWahl=d.v;},drPack(d){const i=+d.v;if(packDa(s.dg,i)&&s.dg.pack!==i){s.dg.pack=i;drWahl=null;}},dgRoll(){s.dg.rollt=s.dg.rollt?0:1;},
 dgOpen(d){const i=+d.k,r=dgOpen(s,i,d.v==='alle'?s.dg.chests[i]:+d.v);if(r)dgLetzteTruhe={...r,neu:r.neu.map(id=>[id,i]),arten:CHEST.map((_,j)=>j===i?r.n:0)};},
 dgOpenAlle(){const r=dgOpenAlle(s);if(r)dgLetzteTruhe=r;},dgAuf(d){const a=s.dg.auf;if(d.v===''||d.v==='alle')a.fill(d.v?1:0);else a[+d.v]=a[+d.v]?0:1;},
 dgSchwer(d){if(!s.dg.ar)s.dg.arena.wahl=arenaPass(s.dg,+d.v);},dgArena(){arenaStart(s,arenaWahl(s.dg));}
};
document.addEventListener('change',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c==='dgSort')dgSort=e.target.value;else if(c==='dgFilter')dgFilter=e.target.value;else return;render();});
