/* Anzeige von Dropzeit, Kosten, Rolls und Dao-Restzeit. Gerechnet wird in eta.js, eingebaut in die vorhandenen Detailkarten. */
/* Zeit in Worten. Gerundet wird zuerst, damit nie „60 s“ oder „24 h“ dasteht. */
function etaZeit(t){if(t===null||!(t>=0))return'–';if(t<1)return'&lt; 1 s';const S=Math.round(t);if(S<60)return S+' s';if(S<3600)return Math.floor(S/60)+' min'+(S%60?` ${S%60} s`:'');
 const m=Math.round(t/60);if(m<1440)return Math.floor(m/60)+' h'+(m%60?` ${m%60} min`:'');const h=Math.round(t/3600);if(h<8760)return Math.floor(h/24)+' d'+(h%24?` ${h%24} h`:'');
 const j=t/31557600;return(j<10?ohneNullen(komma(Math.max(1,j).toFixed(1))):j<1e6?kurz(j):potenz(j,1))+(j<1.05?' Jahr':' Jahre');}
const etaProzent=p=>p>=1?'100 %':p>.9999?'&gt; 99,99 %':p<=0?'0 %':p<.0001?'&lt; 0,01 %':prozent(p,p<.1?2:1);
const ETAHIN='Durchschnitt bei deinen aktuellen Werten. Zukünftige Verbesserungen sind nicht eingerechnet.';
const dz=(a,b,c='')=>`<div${c?` class="${c}"`:''}><dt>${a}</dt><dd>${b}</dd></div>`;
/* Zeilen für die Angaben einer Rune. Bei vollen Runen bleibt die Dropzeit nur stehen, wenn weitere Kopien noch Dust geben. */
function etaZeilen(q,e){if(!q)return'';if(!e)return dz('Ø Zeit bis Drop','–','eta');
 return(e.voll&&!q.dust?'':dz(`<span tabindex="0" ${tip('eta')}>Ø Zeit bis Drop</span>`,etaZeit(e.zeit),'eta')+(e.gebremst?dz('Mit deiner Produktion',etaZeit(e.gebremst),'eta'):''))+dz('Ø Zeit bis MAX',e.voll?'MAX':etaZeit(e.max),e.voll?'eta voll':'eta')
  +(e.kosten!==null&&!(e.voll&&!q.dust)?dz('Ø Kosten bis Drop',`${kurz(e.kosten)} ${q.w}`):'');}
/* Hinweis unter den Zeilen und aufklappbar der Rest. gratis: diese Rune fällt auch aus Geoden und Erzen */
function etaMehr(q,e,{gratis=false,parallel=false}={}){if(!q||!e||e.voll&&!q.dust)return'';const knapp=q.prod===null&&e.reicht!==null&&e.reicht!==undefined&&e.zeit!==null&&e.reicht<e.zeit;
 const hin=[q.an?'':'Schätzung bei aktivem Rollen',knapp?`Guthaben reicht nur für ${etaZeit(e.reicht)}`:'',gratis?'Nur bezahlte Rolls, Geoden und Erze kommen dazu':''].filter(Boolean);
 return`${hin.length?`<p class="etaHin">${hin.join(' · ')}</p>`:''}
 <details class="etaMehr"><summary>Chance und Kosten</summary><dl>${dz('Drop in 1 min',etaProzent(e.chance(60)))+dz('Drop in 1 h',etaProzent(e.chance(3600)))+dz('50 % Chance nach',etaZeit(e.bis(.5)))+dz('90 % Chance nach',etaZeit(e.bis(.9)))+dz('Rolls je Sekunde',kurz(q.takt*q.b))+(e.kostenMax!==null?dz('Ø Kosten bis MAX',`${kurz(e.kostenMax)} ${q.w}`):'')}</dl>
 <p>${ETAHIN}</p>${parallel?'<p>Jedes offene Pack rollt mit vollem Tempo.</p>':''}</details>`;}
/* Reichweite des Guthabens unter der Kostenzeile */
function reichText(q){const e=eta(q);if(!e||!q.preis)return'';const w=e.leer?`${q.w} fehlt.`:e.gedeckt?'Produktion deckt die laufenden Kosten.':e.reicht===null?'':`Guthaben reicht ${q.prod===null?'ohne neue Einnahmen ':''}für ${etaZeit(e.reicht)}.`;
 return w?`<p class="reicht${e.leer||e.reicht!==null&&e.reicht<60?' knapp':''}">${w}</p>`:'';}
const nurBezahlt=d=>!!d.ex?.asc;
const bezahltMarke=d=>nurBezahlt(d)?sym('bezahlt','paid')+'<em class="sr">Nur bezahlte Rolls</em>':'';
const bezahltInfo=()=>`<p class="bezahlt">${sym('bezahlt')}<span>Nur durch bezahlte Rolls erhältlich.<small>Geoden und Mining Rolls können diese Rune nicht droppen.</small></span></p>`;

/* ---- Dao-Restzeit ---- */
const daoHalt=([j,art])=>art==='aus'?`${yyNames[j]} wird gerade nicht produziert`:`Rune Rolls verbrauchen mehr ${yyNames[j]}, als du produzierst`;
function daoZeile(lang){const d=daoRest(s);if(!d)return'';const zeit=d.halt.length?`<p class="etaHin">${d.halt.map(daoHalt).join('<br>')}</p>`:'';
 return`<dl class="daorest" ${tip('dao19')}>${lang?d.seiten.map((x,j)=>dz(`${yyNames[j]}-Produktion${s.yy.roll===j?' nach Rolls':''}`,(x.rate<0?'−':'')+kurz(Math.abs(x.rate))+'/s','side'+j)).join(''):''}${d.halt.length?'':dz('Verbleibend',d.s===0?'Bereit':etaZeit(d.s),'eta')}</dl>${zeit}`;}

/* ---- Rolls in der Statistik ---- */
function rollPacks(){const g=s.dg,y=s.yy,dg=U.dungeon(s),yy=s.asc>=YIN.ab&&y.rang>=YIN.packs,d=yy?yyDaten(y):null,b=dg?drSpeed(g)*drWert(g,'bulk'):0;
 return[...POOLS.map((P,i)=>[P.name,U.pool(s,i),E.rps]),...DPACK.map((P,i)=>[P.n,dg&&packDa(g,i),b]),...[0,1].map(j=>[yyNames[j]+' Rune',yy,yy?d.speed*d.bulk:0])].map(([n,da,rate],i)=>({n,da,rate,p:s.rz.p[i],p7:s.rz.p7[i]})).filter(x=>x.da);}
function vRolls(li){if(!U.runes(s))return'';const r=s.rz,alt=r.ab>0,seit=s.asc>=NEUAB,genau=seit&&s.zeit.asc[NEUAB]>0&&r.ab7>r.ab||!alt,l=rollPacks();
 return`<section class="pane rollstat"><h3>${sym('menu-Runes','mini')}Rune Rolls</h3>${li([['Total Rune Rolls',kurz(s.rolls)],['Paid Rune Rolls',kurz(r.paid)],['Mining Rune Rolls',kurz(r.mine)],['Geode Rune Rolls',kurz(r.geo)],['Bezahlte Rolls je Sekunde beim Rollen',kurz(E.rps)]])}
 <table><thead><tr><th>Bezahlt je Pack</th><th>Gesamt</th>${seit?`<th>Seit Ascension ${NEUAB}</th>`:''}<th>Je Sekunde</th></tr></thead><tbody>${l.map(x=>`<tr><td>${x.n}</td><td>${kurz(x.p)}</td>${seit?`<td>${kurz(x.p7)}</td>`:''}<td>${kurz(x.rate)}</td></tr>`).join('')}</tbody></table>
 <p class="muted">${alt?`Alles außer Total zählt erst seit dem Update vom 30.12.2026${seit&&!genau?`, auch „Seit Ascension ${NEUAB}“`:''}. `:''}Parallel offene Packs rollen jeweils voll, in Paid zählt jeder Roll einmal.</p></section>`;}
