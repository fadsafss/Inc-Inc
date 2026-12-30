/* ==========================================================================
   MINE-OBERFLÄCHE: Ansicht, Felder und Eingabe. Die Regeln (hit, Respawn, Lohn) stehen in logic.js.
   Ablauf: Eine Eingabe schlägt sofort zu (minenSchlag), die Anzeige folgt gesammelt einmal pro Bild (minenBild).
   ========================================================================== */
/* ---- Ansicht ---- */
const wartet=new WeakMap();
const ringStand=t=>{if(!wartet.has(t))wartet.set(t,Math.max(t.re,.01));return Math.max(0,Math.min(100,Math.round(100*(1-t.re/wartet.get(t)))));};
const RING='<svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="14"/><circle class="r1" cx="18" cy="18" r="14" pathLength="100"/></svg>';
const FORGEBILD={pick:'menu-Mine',drill:'bohrer',wire:'cash',can:'balken',thread:'klee',clock:'blitz',lens:'krone',anvil:'super'};

let msicht='mine';
const handTiefe=d=>{if(tiefeHand(s,d))toast('Automatisches Ziel ist aus');};
/* Was die Mine gerade tut */
const mineModus=()=>{const k=mineAutoZiel(s),m=s.mine;return m.up.drill&&regel(s).autos?'Challenge: Auto Drill pausiert':m.up.drill&&s.autoAus.drill?'Auto Drill ausgeschaltet':k!==null?`${s.mineAuto.idx?'Index-Ziel':'Farmt'}: ${indexName(k)}`:s.mineAuto.idx?'Index-Ziel: keins offen':m.at<m.d?`Bleibt in Tiefe ${m.at}`:m.d>=tiefeMax(s)?'Tiefste Ebene':'Gräbt tiefer';};
function vGrube(){if(msicht==='up')return vMineUps();if(msicht==='index')return vIndex();if(msicht==='ref'&&resDa(s))return vReforge();const m=s.mine,front=m.at===m.d,qz=quota(m.d),ende=m.d>=tiefeMax(s);let h=`<div class="grube"><div><div class="kopf"><h3>Tiefe ${m.at}</h3><button class="klein" data-a="tiefe" data-v="${m.at-10}"${m.at<=1?' disabled':''} aria-label="10 Ebenen hoch">−10</button><button class="klein" data-a="tiefe" data-v="${m.at-1}"${m.at<=1?' disabled':''}>Hoch</button><button class="klein" data-a="tiefe" data-v="${m.at+1}"${front?' disabled':''}>Runter</button><button class="klein" data-a="tiefe" data-v="${m.at+10}"${front?' disabled':''} aria-label="10 Ebenen runter">+10</button>${front?'':`<button class="klein" data-a="tiefe" data-v="${m.d}">Ganz runter (${m.d})</button>`}${mi(s,'mtief')?`<input type="number" min="1" max="${m.d}" value="${m.at}" data-c="mTief" aria-label="Tiefe wählen">`:''}<small class="modus">${mineModus()}</small></div><div class="wand" id="wand" data-eigen="wand"></div>`;
 if(front)h+=ende&&m.q>=qz?`<p class="hin">Tiefste Ebene${ASC[s.asc]?' bis zur nächsten Ascension':''}</p>`:`<p style="margin-bottom:6px">${Math.floor(m.q)} / ${qz} bis Tiefe ${m.d+1}</p>${bar('q')}`;
 h+=`<p class="hin" style="margin-top:12px"><span tabindex="0" ${tip('dmg')}>Damage ${mal(E.dmg)}</span>${E.drill?`, Auto ${mal(E.drill)}/s`:''}, Respawn ${komma(E.respawn.toFixed(2))} s${OVERKILL.an&&front&&!(ende&&m.q>=qz)?`, <span tabindex="0" ${tip('over')}>Overkill ×${mal(overkill(tileHP(m.at)))}</span>`:''}</p></div>
<div class="mtab"><table class="erzt"><thead><tr><th>Tiefe ${m.at}</th><th>Chance</th><th>Credits</th><th>Abgebaut</th></tr></thead><tbody>${tileChancen(s,m.at).map(([k,p])=>{const isOre=typeof k==='number';return`<tr><td style="color:${feldFarbe(k)}">${erz(k)} ${isOre?ORES[k].n:FELDNAME[k]}</td><td>${pz(p)}</td><td>${isOre?'+'+mal(ORES[k].wert*E.credit):k==='x'?'+'+mal(erzSchnitt(s,m.at)*CFG.kristallWert*E.credit):k==='g'?'Runen'+(geodeUeber()>1?' ×'+mal(geodeUeber()):''):'Cash'}</td><td>${isOre||k==='s'?kurz(s.index[k]||0):''}</td></tr>`;}).join('')}</tbody></table></div></div>`;return h;}
function vMineUps(){const m=s.mine;let h=`<div class="mups">${s.tree.k2?autoSchalter('k2'):''}${alleKnopf('alleMine',FORGE.some(u=>forgeKauf(s,u)))}<div class="ups">`;
 for(const u of FORGE){if(!forgeOffen(s,u))continue;const l=m.up[u.id]||0;h+=upKachel('forge',u,l,lvCost(u,l),'Credits',forgeKauf(s,u));}
 return h+'</div></div>';}
/* Ore Index: jede Karte hängt nur an s.index und der aktuellen Tiefe. Erze späterer Ascensions tauchen nicht auf. */
function vIndex(){const ch=Object.fromEntries(tileChancen(s,s.mine.at)),opt=mi(s,'mopt')?besteTiefen(s):{},a=s.mineAuto;
 return`${mi(s,'midx')?`<div class="wahl"><button data-a="mIdx" aria-pressed="${!!a.idx}">Nächster Meilenstein automatisch</button></div>`:''}${variKopf()}<div class="oindex">${INDEXKEYS.filter(k=>k==='s'||(ORES[k].asc||0)<=s.asc||s.index[k]).map(k=>{const n=s.index[k]||0,l=indexStufe(s,k),z=indexZiele(k),o=ORES[k],r=DRAR[INDEX.rar[k]],key=INDEX.erz[k][0],p=ch[k];
  return`<div class="pane${n?'':' leer'}">${k==='s'?sym('ores'):erz(k)}<section><h3>${n?indexName(k):'???'}</h3><small style="color:${r.c}">${r.n}</small><b class="mint">${l?`${KEYTXT[key]} ×${mal(indexBonus(s,k))}`:''}</b>
  <p>${n?kurz(n)+' abgebaut':'Noch nicht gefunden'}</p><p class="muted">${k==='s'?`Tiefe 1 bis ${CFG.steinBis-1}`:`Ab Tiefe ${o.ab}`}${p?`, hier ${pz(p)}`:''}${n&&o&&o.d?`<br>${o.d}`:''}</p></section>
  <footer>${breit('ix:'+k,l<z.length?`${kurz(n)} / ${kurz(z[l])}`:kurz(n))}${l<z.length&&n?`<small>Dann ×${mal(indexWert(s,l+1))}</small>`:''}</footer>${n?variLeiste(k):''}${n&&opt[k]?`<div class="wahl"><small>Beste Tiefe ${opt[k].d}</small>${mi(s,'mhin')?`<button data-a="mHin" data-v="${k}"${s.mine.at===opt[k].d?' disabled':''}>Hin</button>`:''}${mi(s,'mfarm')?`<button data-a="mFarm" data-v="${k}" aria-pressed="${a.ziel===k&&!a.idx}">Farmen</button>`:''}</div>`:''}</div>`;}).join('')}</div>`;}
/* Schreibt nur geänderte Felder. put() lässt #wand wegen data-eigen in Ruhe, die Felder bleiben also dieselben Elemente. */
function wandBild(){
 const w=tab==='grube'&&msicht==='mine'?$('#wand'):null;if(!w)return;const g=s.mine.grid,feld=haltFeld();
 if(w.childElementCount!==g.length){w.replaceChildren(...g.map((_,i)=>{const e=document.createElement('div');e.dataset.t=i;return e;}));domNeu();}
 for(let i=0;i<g.length;i++){const t=g[i],e=w.children[i],leer=t.hp<=0,art=leer?'leer':t.k+(t.hp<t.mx?'~':'');
  if(e._art!==art){e._art=art;e._ring=-1;e.innerHTML=leer?RING:erz(t.k)+(t.hp<t.mx?bar('t:'+i):'');domNeu();}
  if(leer){const v=ringStand(t);if(e._ring!==v){e._ring=v;e.lastChild.lastChild.setAttribute('stroke-dasharray',v+' 100');}}
  const c=leer?'leer':i===feld?'h':'';if(e.className!==c)e.className=c;}}

/* ---- Eingabe ----
   Antippen oder Klicken schlägt immer sofort. Ziehen schlägt jedes neu berührte Feld sofort, auch mehrere pro Bild.
   Halten auf demselben Feld wiederholt alle HALTEN ms. Zurück auf ein gerade geschlagenes Feld zählt als Halten,
   Zittern an einer Kante bringt also nichts. Bei mehreren Fingern zieht und hält der zuletzt aufgesetzte. */
const HALTEN=195,finger=new Map(); // pointerId -> {feld, t: letzter Schlag, zuletzt: Feld -> Zeit}
let schlagNeu=false;
const fuehrt=()=>{let f=null;for(f of finger.values());return f;};
const haltFeld=()=>{const f=fuehrt();return f?f.feld:null;};
const minenStopp=()=>finger.clear();
const mineFrei=()=>!dead&&!offen&&!document.hidden&&tab==='grube'&&msicht==='mine'&&U.mine(s);
/* Feld unter dem Zeiger, 'luecke' zwischen den Feldern, null außerhalb der Wand */
function feldBei(e){const x=document.elementFromPoint(e.clientX,e.clientY),t=x&&x.closest('#wand [data-t]');return t?+t.dataset.t:x&&x.id==='wand'?'luecke':null;}
function minenSchlag(f,now){const t=s.mine.grid[f.feld];if(!t||t.hp<=0)return;f.t=now;f.zuletzt.set(f.feld,now);const out=[];hit(s,f.feld,E.dmg,true,out);if(out.length)events(out);schlagNeu=true;}
function zieheAuf(f,feld,now){if(feld==='luecke'||feld===f.feld)return;f.feld=feld;schlagNeu=true;
 if(feld!==null&&now-(f.zuletzt.get(feld)??-1e9)>=HALTEN)minenSchlag(f,now);}
/* Aus der Spielschleife: Halten wiederholen */
function minenHalten(now){const f=fuehrt();if(!f)return;if(!mineFrei()){minenStopp();return;}if(f.feld!==null&&now-f.t>=HALTEN){f.t=now;minenSchlag(f,now);}}
/* Aus der Spielschleife: höchstens einmal pro Bild zeigen, was die Eingaben geändert haben */
function minenBild(){if(schlagNeu){schlagNeu=false;wandBild();}}
document.addEventListener('pointerdown',e=>{const w=e.target.closest('#wand');if(!w||e.button||!mineFrei())return;e.preventDefault();
 const f={feld:feldBei(e),t:0,zuletzt:new Map()};if(typeof f.feld!=='number')f.feld=null;finger.delete(e.pointerId);finger.set(e.pointerId,f);
 try{w.setPointerCapture(e.pointerId);}catch(x){} // meldet auch das Loslassen außerhalb des Fensters
 schlagNeu=true;if(f.feld!==null){const now=Date.now();f.t=now;minenSchlag(f,now);}});
document.addEventListener('pointermove',e=>{const f=finger.get(e.pointerId);if(!f)return;
 if(!mineFrei()||e.pointerType==='mouse'&&!(e.buttons&1)){finger.delete(e.pointerId);schlagNeu=true;return;}
 if(f!==fuehrt())return;const now=Date.now(),l=e.getCoalescedEvents?e.getCoalescedEvents():[];
 for(const x of l)zieheAuf(f,feldBei(x),now);zieheAuf(f,feldBei(e),now);}); // l enthält auch die Punkte zwischen zwei Bildern
for(const n of['pointerup','pointercancel','lostpointercapture'])document.addEventListener(n,e=>{if(finger.delete(e.pointerId))schlagNeu=true;});
addEventListener('blur',()=>{if(finger.size){minenStopp();schlagNeu=true;}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)minenStopp();});
