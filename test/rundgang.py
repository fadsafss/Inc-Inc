"""python -X utf8 test/rundgang.py   öffnet neu.html (oder datei=index.html) offline in den vier Zielgrößen, geht durch alle Ansichten und drückt jeden Knopf (ca. 1 min)
Prüft Fehler in der Konsole, Bilder, seitliches Überlaufen, erreichbare Knöpfe und Speichern mit Neuladen."""
import os, sys, time
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from perf import ROOT, Seite, VOLL
DATEI = next((a[6:] for a in sys.argv if a.startswith('datei=')), 'neu.html')
GROESSEN = ['1600,900', '1280,720', '1180,820', '390,844', '320,640', '360,800', '412,915', '768,1024', '1920,1080', '320,720', '1366,768']
GROESSEN = next(([a[8:]] for a in sys.argv if a.startswith('groesse=')), GROESSEN)  # groesse=320,640 prüft nur diese
STUFEN = next(([int(a[6:])] for a in sys.argv if a.startswith('stufe=')), [6, 8, 9, 10, 11])  # stufe=11 prüft nur Zenith
STAND = VOLL + """s.asc=6;s.dg.rb=2;s.dg.max=1100;s.dg.rek=1050;s.dg.life.kills=2e5;s.dg.life.boss=900;s.dg.gems=5e6;s.dg.tok=5000;s.dg.chests=[40,20,9,3,1];s.dg.sto={'sw1:5':3,'helm:6':2};s.life.ores=1e6;s.dust=3e28;dgNeu();E=compute(s);
window.confirm=()=>false;window.open=()=>null;HTMLAnchorElement.prototype.click=function(){};1"""
SPAET = """s.asc=8;s.dg.rb=12;s.yy.rang=20;s.yy.geld=[1e40,1e40];s.yy.tree={w:1,p1:1,r1:1,h1:1};s.yy.fluss.b[0]=[...HARMONY.becken[0].k];s.neu={'0_8':1};s.runes['0_8']=2;s.disc['0_8']=1;s.ewig=12;s.st=[1e285,1e160,1e109,1e101,1e91];s.max=[...s.st];s.trans=1e80;s.sing=1e29;dgNeu();E=compute(s);1"""
# Dritter Durchgang: Rebirth 20 mit Ancient Equipment, Eternity 80 mit allen Automationen, fünf Packs auf einmal
ANCIENT = SPAET[:-1] + """s.dg.rb=22;s.dg.rek=3000;s.dg.scrap=1e10;s.dg.tok=1e6;for(const t in DTYP)for(const n of[3,6]){const it=ancItem(s,t,n);it.al=n===6?40:1;gibAncient(s,it);}s.dg.anc[0].e=6;s.dg.anc[1].al=100;for(const t of['sw1','schild','helm','ring'])s.dg.eq[DTYP[t].slot]=s.dg.anc.find(i=>i.t===t&&i.al>=40).id;
s.ewig=80;s.frost=1e158;for(const n of TREE)if(n.ew&&n.id!=='q4')s.tree[n.id]=1;s.pools=[0,1,2,3,4];for(const d of RUNEN)if(s.runes[d.id])s.runes[d.id]=runeCap(s,d.id)*1e6;s.dust=1e90;dgNeu();E=compute(s);1"""
# Vierter Durchgang: kurz vor Ascension 9, alles aus Resonance vorhanden
RESONANZ = ANCIENT[:-1] + """s.dg.rb=40;s.dg.tok=1e9;s.res.ref=8;s.res.erz=s.res.erz.map((l,i)=>l.map((_,k)=>(k+i)%3?1e4:0));s.res.geo=[400,30,2];s.res.uni.rolls=1e40;for(const u of UNI.slice(0,9))s.res.uni.hat[u.id]=100;s.res.uni.eq=['excavation','prosperity'];s.res.dao.n=4;s.res.dao.v=[1,2,1,3,1];s.res.dao.b=[120,96,61,126,0];
for(const c of COMP.slice(0,24)){gibComp(s,c.id,null);s.dg.comp.hat[c.id].n=5;s.dg.comp.hat[c.id].lv=8;}s.dg.comp.eq=['drake','koi'];s.dg.comp.xp=1e6;s.dg.comp.egg=[40,20,9,5,3,2,1];s.dg.comp.eN=[400,200,90,50,30,9,2];s.dg.comp.hN=[300,150,60,30,9,3,1];s.dg.comp.slot[0]={r:4,k:9000};s.res.rueck=[[22,600],[23,540]];s.dg.anc[0].rf=3;s.credits=1e59;resGeaendert(s);dgNeu();E=compute(s);1"""
# Fünfter Durchgang: Zenith, drei Siegel erreicht, Eternity 180, zweite Ausbaustufe des Flusses, Zenith Challenges halb fertig
ZENITH = RESONANZ[:-1] + """s.asc=9;s.dg.rb=41;s.dg.max=s.dg.stufe=s.dg.rek=5400;s.yy.fluss.b=HARMONY.becken.map(b=>[...b.k]);s.yy.fluss.t=1;flM.neu=true;s.yy.fluss.d=HARMONY.becken.map((b,i)=>i<4?b.k.map(v=>v*HARMONY.tief):[0,0]);flM.neu=true;s.res.dao.n=5;s.res.dao.m=2;s.res.dao.b=s.res.dao.b.concat([0,0,0,0,0,0]).slice(0,10).map(()=>90);s.res.ref=11;for(const id of['forge','companion','balance'])s.zen.sig[id]=99;
s.ewig=180;s.frost=1e176;for(const n of TREE)if(n.asc===9&&!['n5','n9','n12'].includes(n.id)&&s.tree[n.r])s.tree[n.id]=1;resGeaendert(s);dgNeu();E=compute(s);1"""
PRUEF = r"""(()=>{const f=[],w=innerWidth,sicht=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!=='hidden';};
const rollt=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowX;if((o==='auto'||o==='scroll')&&p.id!=='inhalt')return true;}return false;};
const de=document.documentElement;if(de.scrollWidth>w+1)f.push('Seite breiter als Fenster: '+de.scrollWidth);
const i=document.querySelector('#inhalt');if(i&&i.scrollWidth>i.clientWidth+1)f.push('Inhalt läuft über: '+i.scrollWidth+' > '+i.clientWidth);
for(const b of document.querySelectorAll('#fenster button,#fenster input,#fenster select,nav button')){if(!sicht(b))continue;const r=b.getBoundingClientRect();if((r.left<-1||r.right>w+1)&&!rollt(b))f.push('nicht erreichbar: '+(b.dataset.a||b.tagName)+' '+b.textContent.slice(0,20));}
for(const g of document.images)if(g.complete&&!g.naturalWidth)f.push('Bild fehlt');
if(/undefined|NaN|\[object/.test(document.body.innerText))f.push('Text: '+document.body.innerText.match(/.{0,20}(undefined|NaN|\[object).{0,20}/)[0]);
return[...new Set(f)];})()"""
# Alle Ansichten: Reiter im Kopf und in der Dungeon-Leiste. Knöpfe, die Ansichten wechseln, zählen nicht als Aktion.
UNTER = "[...document.querySelectorAll('.reiter button,.dgnav button,.asNav button')].map(b=>[b.dataset.a,b.dataset.v||''].join('|'))"
DRUECK = r"""(()=>{const n=[],fehl=[],da=new Set(),V=['tab','dgSeite','gSicht','bSicht','eSicht','drSicht','msicht','rsicht','fSicht','osicht','ascPage','yyPage'],alt=V.map(v=>eval(v));
const alle=()=>[...document.querySelectorAll('#inhalt [data-a]')].filter(b=>!b.disabled&&!b.closest('.dgnav,.asNav,.reiter')),key=b=>b.dataset.a+'|'+Object.entries(b.dataset).filter(x=>x[0]!=='a'&&x[0]!=='tip').map(x=>x.join('=')).join(',');
let k='';const w=e=>fehl.push(k+': '+(e.message||e));addEventListener('error',w);
for(const x of alle().map(key)){if(da.has(x)||da.size>200)continue;da.add(x);k=x;const b=alle().find(b=>key(b)===x);if(!b)continue;b.click();n.push(x);
try{render();}catch(e){w(e);}const d=document.querySelector('#decke');if(!d.hidden){try{dialogZu();}catch(e){w(e);}}V.forEach((v,i)=>{if(eval(v)!==alt[i])eval(v+'=alt[i]');});try{modus();render();}catch(e){w(e);}}
removeEventListener('error',w);return{n:n.length,fehl:[...new Set(fehl)]};})()"""

def lauf(j):
    g, asc = j
    S = Seite(os.path.join(ROOT, DATEI), g); F = []; ansichten = knoepfe = 0
    try:
        S.ruf('Network.enable'); S.ruf('Network.emulateNetworkConditions', offline=True, latency=0, downloadThroughput=0, uploadThroughput=0)
        S.js(STAND)
        if asc >= 8: S.js({8: SPAET, 9: ANCIENT, 10: RESONANZ, 11: ZENITH}[asc])
        basis = S.js('JSON.stringify(s)')
        def zurueck(): S.js('{const o=JSON.parse(' + repr_js(basis) + ');o.last=Date.now();setzeStand(mergeState(o));E=compute(s);1}')
        def hin(tab, *wege):
            S.js(f"tab='{tab}';modus();seenTab[tab]=1;render();1")
            for w in wege:
                a, v = w.split('|'); S.js(f"{{const b=[...document.querySelectorAll('#kopf [data-a],.reiter [data-a],.dgnav [data-a],.asNav [data-a]')].find(b=>b.dataset.a==='{a}'&&(b.dataset.v||'')==='{v}');if(b)b.click();render();1}}")
        for tab in S.js('TABS.map(t=>t[0])'):
            hin(tab); wege = [()]; gesehen = set()
            while wege:
                w = wege.pop(0); hin(tab, *w); time.sleep(.05); ansichten += 1
                for f in S.js(PRUEF): F.append(f'{tab} {" ".join(w)}: {f}')
                if len(w) < 2:
                    for u in S.js(UNTER):
                        if u not in gesehen: gesehen.add(u); wege.append(w + (u,))
                r = S.js(DRUECK); knoepfe += r['n']; F += [f'{tab} {" ".join(w)}: Knopf {x}' for x in r['fehl']]
                zurueck()
        # Logbuchseiten stehen in einer Auswahl statt in Reitern
        for seite in S.js('logSeiten().map(x=>x[0])'):
            S.js(f"tab='opt';osicht='{seite}';modus();render();1"); ansichten += 1; F += [f'Logbuch {seite}: {f}' for f in S.js(PRUEF)]
        S.js("s.st[1]=123;s.dg.coins=4321;save();1"); S.ruf('Page.reload'); time.sleep(1.5)
        for _ in range(60):
            if S.js("document.readyState==='complete'&&typeof s!=='undefined'&&!!s"): break
            time.sleep(.1)
        if not S.js("s.st[1]>=123&&s.dg.coins>=4321&&s.asc===%d&&s.dg.rb===%d" % ({11: 9}.get(asc, min(asc, 8)), {6: 2, 8: 12, 9: 22, 10: 40, 11: 41}[asc])): F.append('Neuladen: Stand anders')
        S.js("document.dispatchEvent(new KeyboardEvent('keydown',{key:'F8',code:'F8',bubbles:true}));1"); time.sleep(.2)
        if not S.js("!!document.querySelector('#dev')"): F.append('F8 öffnet den Testmodus nicht')
        F += ['Konsole: ' + x for x in S.fehler]
    finally: S.zu()
    return f"{g} { {9: 'Ancient', 10: 'Resonance', 11: 'Zenith'}.get(asc, f'Ascension {asc}') }", ansichten, knoepfe, F

def repr_js(t):
    import json; return json.dumps(t).replace('\u2028', '\\u2028').replace('\u2029', '\\u2029')

if __name__ == '__main__':
    mies = 0
    with ThreadPoolExecutor(4) as e:
        for g, a, k, F in e.map(lauf, [(g, a) for a in STUFEN for g in GROESSEN]):
            mies += len(F); print(f'{g}: {a} Ansichten, {k} Knöpfe, {len(F)} Fehler', *list(dict.fromkeys(F))[:25], sep='\n  ')
    sys.exit(bool(mies))
