/* Gerätewechsel: ein einzelner Stand im URL-Fragment, keine Übermittlung im HTTP-Request.
   Nur die angemeldete Spielseite hat zusätzlich die persönliche Cloud-Datei. */
const cloudSeite=location.protocol==='https:'&&location.hostname.endsWith('.chatgpt.site');
let cloudAktiv=false,cloudVersion='',cloudArbeit=false,cloudInfo='Aus',zuletztLokal=0;
function speicherAnzeige(){
 if(key!==KEY)return '<p>Testmodus · nur lokal</p>';
 return `<h3>${sym('save','mini')}Speichern & Gerätewechsel</h3>
 <p class="muted" id="lokalStatus">${lokalText()}</p>
 <div class="wahl"><button data-a="saveNow">Jetzt speichern</button><button data-a="sendStand">Gerät wechseln</button></div>
 ${cloudSeite?`<p class="muted" id="cloudStatus">Cloud · ${cloudInfo}</p>
 <div class="wahl"><button data-a="cloudCheck">Cloud laden</button><button data-a="cloudWrite">In Cloud speichern</button><button data-a="cloudOff">Auto-Sync aus</button></div>`:'<p class="muted">Übertrage eine Kopie per Link oder Datei. Auto-Sync gibt es auf der privaten Spielseite.</p>'}`;
}
function lokalText(){return speicherFehler?'Speichern fehlgeschlagen – bitte Datei sichern.':zuletztLokal?'Lokal gespeichert · '+wann(zuletztLokal)+' · alle 10 s':'Lokale Sicherung alle 10 s';}
function statusCloud(t){cloudInfo=t;const f=$('#cloudStatus');if(f)f.textContent='Cloud · '+t;}
function syncAus(t){cloudAktiv=false;cloudVersion='';try{localStorage.removeItem(KEY+'-cloud');}catch{}statusCloud(t);}
function syncAn(rev){
 if(!schreibeSicher(KEY+'-cloud',rev))return syncAus('Gespeichert, aber Auto-Sync ist aus.');
 cloudAktiv=true;cloudVersion=rev;statusCloud('Auto-Sync an · '+wann(Date.now()));
}
function syncBereit(){return key===KEY&&!dead&&!abw&&!offen&&!cloudArbeit;}
async function cloudDatei(method,rev){
 const opts={method,cache:'no-store',redirect:'error',headers:{'X-Button-Runes':'1'}};
 if(method==='PUT'){
  save();if(speicherFehler)throw Error();
  opts.headers['Content-Type']='application/json';opts.headers['X-Save-Version']=rev||'neu';
  opts.body=alsDatei(s);opts.keepalive=document.hidden&&new Blob([opts.body]).size<60000;
 }
 const r=await fetch('/api/spielstand',opts);
 if(r.status===409){syncAus('Anderes Gerät hat gespeichert. Bitte Cloud laden.');toast('Cloud-Konflikt · lokal weitergespielt');return null;}
 if(!r.ok)throw Error();
 const x=await r.json();if(!/^[a-f0-9]{32,64}$/i.test(x.rev)&&!(method==='GET'&&x.rev===''&&!x.text))throw Error();
 return x;
}
async function cloudSchreiben(rev,manuell=false){
 if(!cloudSeite||!syncBereit()||(!manuell&&!cloudAktiv))return;
 cloudArbeit=true;statusCloud('Speichern …');
 try{const x=await cloudDatei('PUT',rev);if(x&&!dead&&key===KEY&&(manuell||cloudAktiv)){syncAn(x.rev);if(manuell)toast('Cloud gespeichert · Auto-Sync an');}}
 catch{statusCloud('Nicht synchronisiert · lokal gespeichert, Verbindung prüfen');}
 finally{cloudArbeit=false;}
}
function standUebernehmen(n,rev){
 if(key!==KEY||dead||abw||cloudArbeit)return;
 if(!sichere('imp','vor Gerätewechsel'))return toast('Kein Platz für die Sicherung. Stand bleibt erhalten.');
 if(!schreibeSicher(KEY,JSON.stringify(n)))return toast('Laden fehlgeschlagen');
 if(rev)syncAn(rev);else syncAus('Aus');
 dead=true;location.reload();
}
function transferVorschau(n,rev='',hoch=false){
 if(!syncBereit())return toast('Bitte erst das offene Fenster schließen.');
 const wo=rev?'Cloud':'Link';
 dialog({titel:hoch?'Cloud-Stand ersetzen?':wo+'-Stand übernehmen?',ja:hoch?'Cloud ersetzen':'Übernehmen',gefahr:true,
 text:`<p>Hier · ${standText(s)}</p><p>${wo} · ${standText(n).replaceAll('<','&lt;')} · ${wann(n.last)}</p><p>${hoch?'Der lokale Fortschritt ersetzt den Cloud-Stand.':'Zuerst wird dein lokaler Stand gesichert.'} ${rev?'Danach läuft Auto-Sync alle 30 Sekunden.':''}</p>`,
 tat(){if(hoch)cloudSchreiben(rev,true);else standUebernehmen(n,rev);}});
}
async function cloudPruefen(modus){
 if(!cloudSeite||!syncBereit())return;
 cloudArbeit=true;let x;
 try{x=await cloudDatei('GET');}catch{statusCloud('Verbindung prüfen · lokal gespeichert');return;}finally{cloudArbeit=false;}
 if(!x||!syncBereit())return;
 if(modus==='start'&&x.rev&&x.rev===cloudVersion){cloudAktiv=true;statusCloud('Auto-Sync an');return;}
 syncAus(x.rev?'Stand verfügbar · Auto-Sync pausiert':'Noch kein Cloud-Stand');
 if(!x.rev){if(modus==='hoch')dialog({titel:'Cloud-Speicherung aktivieren?',ja:'Aktivieren',text:'<p>Speichert deinen Fortschritt in deinem Konto und aktualisiert ihn alle 30 Sekunden. Auf dem anderen Gerät „Cloud laden“ wählen.</p>',tat(){cloudSchreiben('',true);}});else toast('Kein Cloud-Stand gefunden');return;}
 try{const n=mergeState(entpacke(x.text));if(n.dev)throw Error();compute(n);transferVorschau(n,x.rev,modus==='hoch');}
 catch{statusCloud('Dieser Stand ist nicht kompatibel.');}
}
async function wechselLink(){
 if(!syncBereit())return;
 save();
 try{
  if(location.protocol!=='https:'||!window.CompressionStream)throw Error();
  const data=await new Response(new Blob([alsDatei(s)]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  if(data.byteLength>60000)throw Error();
  let raw='';for(const b of new Uint8Array(data))raw+=String.fromCharCode(b);
  const url=location.origin+location.pathname+'#br1='+btoa(raw).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  dialog({titel:'Auf anderem Gerät öffnen',text:'<p>Der Link enthält eine Kopie deines Spielstands. Nur an dich selbst senden. Bei gekürzten Links die Datei verwenden.</p><textarea id="wechsel" readonly aria-label="Übertragungslink">'+url+'</textarea>',ja:'Link kopieren',tat(){if(!navigator.clipboard)return prompt('Link kopieren',url);navigator.clipboard.writeText(url).then(()=>toast('Link kopiert')).catch(()=>prompt('Link kopieren',url));}});
 }catch{herunter(alsDatei(s));toast('Spielstand als Datei übertragen');}
}
async function wechselStart(){
 const fragment=location.hash;
 if(fragment.startsWith('#br1=')){
  history.replaceState(null,'',location.pathname+location.search);
  try{
   const n=mergeState(entpacke(await linkLesen(fragment)));delete n.dev;compute(n);
   const frage=()=>{if(dead)return;if(abw||offen)return setTimeout(frage,500);transferVorschau(n);};frage();
  }catch{toast('Link unvollständig oder ungültig. Bitte Datei verwenden.');}
 }else if(cloudSeite){
  try{cloudVersion=localStorage.getItem(KEY+'-cloud')||'';}catch{}
  if(cloudVersion){const startSync=()=>{if(dead)return;if(!syncBereit())return setTimeout(startSync,1000);cloudPruefen('start');};startSync();}
 }
}

async function linkLesen(fragment){
   if(fragment.length>82000)throw Error();
   const raw=atob(fragment.slice(5).replaceAll('-','+').replaceAll('_','/'));
   const stream=new Blob([Uint8Array.from(raw,c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'));
   const reader=stream.getReader(),teile=[];let size=0;
   for(;;){const {done,value}=await reader.read();if(done)break;if((size+=value.length)>1500000){await reader.cancel();throw Error();}teile.push(value);}
 return new Blob(teile).text();
}
/* Eigene Dateiauswahl bleibt sichtbar, auch wenn ein eingebetteter Browser den Dateidialog blockiert. */
function ladeFenster(){
 modal(`<h2>Datei laden</h2>
 <p>Wähle deine Spielstanddatei (.json oder .txt).</p>
 <input id="saveFile" type="file" aria-label="Spielstand auswählen" style="width:100%;font:inherit;padding:.7rem;background:#14141f;border:1px solid var(--rand);border-radius:.7rem">
 <p>Alternativ den Code oder den Link aus „Gerät wechseln“ einfügen.</p>
 <textarea id="savePaste" aria-label="Code oder Übertragungslink" spellcheck="false"></textarea>
 <p id="fileStatus" role="status"></p>
 <div class="dwahl"><button class="gross pp" id="saveRead">Eingabe prüfen</button><button class="gross grau" data-a="zu">Abbrechen</button></div>`);
 const fenster=offen,f=$('#saveFile'),b=$('#saveRead'),meldung=$('#fileStatus'),feld=$('#savePaste');
 async function lesen(datei){
  if(b.disabled)return;
  f.disabled=b.disabled=true;meldung.textContent='Spielstand wird geprüft …';
  try{
   if(datei&&datei.size>2e7)throw Error('Diese Datei ist zu groß.');
   let text=datei?await new Promise((ok,fail)=>{
    const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=r.onabort=()=>fail(Error('Datei nicht lesbar. Bitte den Code einfügen.'));r.readAsText(datei);
   }):feld.value.trim();
   if(text.startsWith('#br1=')||/^https?:\/\/[^\s#]+#br1=/.test(text)){
    try{text=await linkLesen(text.slice(text.indexOf('#br1=')));}catch{throw Error('Link unvollständig. Bitte den Code verwenden.');}
   }
   if(offen!==fenster)return;
   importiere(text);
   if(offen===fenster)meldung.textContent=codeFehler;
  }catch(e){meldung.textContent=e.message||'Datei nicht lesbar.';}
  finally{if(offen===fenster){f.value='';b.disabled=f.disabled=false;}}
 }
 f.onchange=()=>{if(f.files.length)lesen(f.files[0]);};
 b.onclick=()=>lesen(null);
}
