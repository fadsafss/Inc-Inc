/* Spielt alles nach Ascension 7 neben dem Hauptspiel (runBot mit alles): Dungeon Rebirth, neue Runen, Dao Tree, Harmony River, Eternity.
   Nichts wird geschenkt, jede Handlung ist eine, die ein Spieler genauso klicken kann, und nur, wenn runBot gerade "am Spiel" ist (da).
   Alle Zeiten in J.spaet sind Sekunden Spielzeit seit Spielbeginn, die Auswertung zieht Ascension 7 oder 8 ab. */
function spaetNeu(s){return{rb:[],neu:{},tree:{},fluss:{},ewig:{},pp8:0,dao:{},mile:{},werte:[],voll:0,eq:0,hand:0,anc:[],ancLv:{},ancRe:0,scrap:[]};}
/* Ancient Equipment: verschrottet o.sq Prozent (Standard 50), hebt das niedrigste getragene Ancient Item zuerst und würfelt ab Level 25 Slots neu,
   die schwach gewürfelt sind oder im Kampf nichts bringen. Alles bezahlt aus gefundenem Scrap. */
function ancBot(s,S,o){const g=s.dg;if(!ancDa(g))return;g.sq=o.sq??50;while(S.anc.length<g.anc.length&&g.anc.length){const it=g.anc[S.anc.length];S.anc.push([Math.round(s.t),it.t,it.s.length,g.max]);}
 for(let i=0;i<60;i++){const l=Object.values(g.eq).map(id=>g.anc.find(x=>x.id===id)).filter(Boolean).sort((a,b)=>a.al-b.al);if(!l.length)return;
  if(o.reroll!==0&&l[0].al>=25){let x=null;for(const it of l){const j=it.s.findIndex(y=>['co','rs'].includes(y[0])||y[1]<.3);if(j>=0){x=[it,j];break;}}if(x){if(!ancReroll(s,x[0].id,x[1]))return;S.ancRe++;continue;}}
  const it=l[0];if(!ancLevel(s,it.id,1))return;for(const m of ANC.meil)if(it.al===m[0]){(S.ancLv[m[0]]||(S.ancLv[m[0]]=[])).push(Math.round(s.t));}}}
function spaetSpieler(s,J,o={}){
 const S=J.spaet=spaetNeu(s);let rb=s.dg.rb,t0=s.t,tAlt=0,k0=s.dg.life.kills,dps=[],ehpS=[],tode=s.dg.life.tode,rek=dgRek(s.dg),nStage=0,rang=s.yy.rang,letzt=0,wN=0;
 const sicht=()=>{ // jeder Schritt, nur messen
  const g=s.dg;
  if(g.rb!==rb){S.rb.push([g.rb,Math.round(s.t),Math.round(s.t-t0),Math.round((tAlt||s.t)-t0),+(dps.reduce((a,b)=>a+b,0)/Math.max(1,dps.length)).toFixed(1),+(ehpS.reduce((a,b)=>a+b,0)/Math.max(1,ehpS.length)).toFixed(1),g.life.kills-k0,g.life.tode-tode]);
   rb=g.rb;t0=s.t;tAlt=0;k0=g.life.kills;tode=g.life.tode;dps=[];ehpS=[];rek=g.rek;}
  if(!tAlt&&g.max>=rek)tAlt=s.t;
  if(s.t>=wN){wN=s.t+(o.takt8||1800);const l=x=>+Math.log10(1+x).toFixed(1);S.werte.push([Math.round(s.t),s.asc,l(s.ascPP),l(s.sing),l(s.trans),...s.max.map(l).reverse(),l(E.luck),l(E.rps),s.ewig,l(E.sing)]);}
  if(s.t-letzt>=30){letzt=s.t;const w=dgW(s);dps.push(Math.log10(w.dps));ehpS.push(Math.log10(ehp(w,stufeKraft(g.max))));
   for(const id in s.neu)if(!S.neu[id])S.neu[id]=Math.round(s.t);for(const id in s.yy.tree)if(!S.tree[id])S.tree[id]=Math.round(s.t);
   if(s.yy.rang!==rang){rang=s.yy.rang;S.dao[rang]=Math.round(s.t);}
   if(s.yy.rang>=HARMONY.ab)HARMONY.becken.forEach((_,i)=>{if(!S.fluss[i]&&beckenVoll(s.yy,i))S.fluss[i]=Math.round(s.t);});
   if(!S.pp8&&s.asc===7&&s.ascPP>=ASC[7].pp)S.pp8=Math.round(s.t);if(g.voll)S.voll++;
   for(const m of MILES)for(const[z,id]of m.l)if(!S.mile[id]&&m.wert(s)>=z)S.mile[id]=Math.round(s.t);}};
 const tu=()=>{const g=s.dg,y=s.yy;ancBot(s,S,o);
  if(autoRbFrei(g)&&!g.autoRb)g.autoRb=1;
  if(rbGeht(s)){dgOpenAlle(s);dgRebirth(s);S.hand++;}
  // Dungeon-Packs: Relic verbraucht den Vorrat an Gems, das erste Pack kostet fast nichts
  if(g.rb>=1){const f=DPACK.map(p=>p.runen.some(r=>r.asc&&!(g.runen[r.id]>0)));g.pack=f[0]&&f[1]?(s.t%1200<600?0:1):f[0]&&!f[1]?0:1;}
 };
 /* Ein Schritt auf den Buttons für Eternity: von oben nach unten auffüllen, nie einen Wert drücken, dessen Forderung schon erfüllt ist */
 const ewig=()=>{if(s.asc<ETERNITY.ab||s.chal)return false;const n=s.ewig;if(ewM(s,'fill')&&s.komfort.fill&&ewM(s,'auto'))return false;if(ewKauf(s)){for(let i=n+1;i<=s.ewig;i++)S.ewig[i]=Math.round(s.t);return true;}
  for(const w of ETERNITY.werte){if(typeof w.k!=='number'||!w.k)continue;const i=w.k,p=ewPreis(w,s.ewig);if(s.st[i]>=p)continue;
   const k=tierMax(s,i);if(k<0)return false;const g=btnGain(s,i,k);
   // unter der Forderung: drücken, wenn es sie erreicht oder den Wert vervielfacht. Sonst unten weiter aufbauen, damit der nächste Druck größer ist
   if(s.st[i]+g>=p||g>=s.st[i]*(o.th||3)){press(s,i,k);return true;}}
  return false;};
 return{sicht,tu,ewig};}
