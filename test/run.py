"""python -X utf8 test/run.py            alle Tests in Firefox und Edge plus echtes Neuladen (ca. 30 s)
python -X utf8 test/run.py datei=index.html  eine andere Fassung (sonst neu.html), auch mit nur= und bilder
python -X utf8 test/run.py nur=Regex  nur Tests, deren Name passt
python -X utf8 test/run.py bilder     Screenshots aller Menüs nach test/bilder/ (Edge, unsichtbar); dahinter Namensanfänge für eine Auswahl, z. B. bilder dg- mine-
Vorher bauen: python -X utf8 src/build.py"""
import http.server, os, subprocess, sys, tempfile, threading
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'src'))
from browser import EDGE, FF, starte, stoppe
DATEI = next((a[6:] for a in sys.argv if a.startswith('datei=')), 'neu.html'); sys.argv = [a for a in sys.argv if not a.startswith('datei=')]
spiel = open(os.path.join(ROOT, DATEI), encoding='utf8').read().rstrip()
ende = '</script></body></html>'
assert spiel.endswith(ende)
rumpf = spiel[:-len(ende)] + '\n'
NEULADEN = """if(!sessionStorage.r){sessionStorage.r=1;s=newState();s.winters=1;s.max[2]=50;s.st[1]=123;s.autoAus={k2:1};s.mode='runes';save();const o=JSON.parse(localStorage.getItem(KEY));o.last-=50000;dead=true;localStorage.setItem(KEY,JSON.stringify(o));location.reload();}
else setTimeout(()=>fetch('/r',{method:'POST',body:(s.st[1]===123&&tab==='runen'&&s.rolls>60&&s.autoAus.k2?'OK':'FEHLER')+' Neuladen behaelt Stand, Modus und Automation'}),500);"""
VOLL = """{const n=newState();n.asc=3;n.winters=90;n.st=[3.2e29,4e17,2e10,3e6,900];n.max=[...n.st];n.presses=9000;n.rolls=1e9;TREE.forEach(t=>n.tree[t.id]=1);n.frost=4e19;n.credits=7e11;n.dust=2e18;n.life.dust=9e18;n.mine.d=44;n.mine.at=44;n.trans=5e5;POOLS.forEach((p,i)=>p.runes.forEach((r,j)=>{if(i<3||j<4){n.runes[i+'_'+j]=r.cap*(j<4?60:1);n.disc[i+'_'+j]=1;}}));s=mergeState(n);}"""

VIER = VOLL + "s.asc=4;s.mine.d=s.mine.at=330;E=compute(s);fillGrid(s);[9e5,4e5,2e5,8e4,3e4,9e3,3e3,900,300,90,40,12,8,5,2].forEach((n,i)=>s.index[i]=n);s.index.s=700;"
DG = VOLL + "s.asc=5;{const g=s.dg;g.max=48;g.stufe=48;g.coins=5e6;g.gems=4200;g.chests=[34,12,3,1,0];g.up={dmg:22,hp:18,def:15,as:6,cc:4,coin:5};g.runen={soldier:812,guardian:600,steel:300,swift:120,hunter:44,assassin:20,berserker:6,treasure:2,monarch:1};g.perm={coin:[1,1,0,0,0],hits:[1,0,0,0,0]};g.arena.best=4.2e5;for(let i=0;i<40;i++)gibItem(s,dgItem(s,30+i%19),null);['WAFFE','helm','brust','hose','stiefel','ring','amulett','schild'].forEach((t,i)=>{if(t!=='schild'||'WAFFE'==='sw1')g.eq[DTYP[t].slot]=(it=>(g.inv.push(it),it.id))(dgItem(s,48,t,2+i%5));});dgNeu();dgStep(s,3.1,null);dgAuswahl=g.inv[4].id;}"
DG1, DG2 = DG.replace('WAFFE', 'sw1'), DG.replace('WAFFE', 'sw2')

def browser(name, js):
    """Ein Browser startet manchmal nicht richtig. Bleibt die Antwort aus, gibt es genau einen zweiten Versuch; ein echter Hänger im Spiel fällt auch dort auf."""
    t = versuch(name, js, 30)
    if t is None: print(f'{name}: keine Antwort, zweiter Versuch'); t = versuch(name, js, 55)
    return t or 'FEHLER keine Antwort'

def versuch(name, js, frist):
    fertig, da, text, letzter = threading.Event(), threading.Event(), [], ['']
    seite = (rumpf + js + ende).encode()
    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            da.set(); self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers(); self.wfile.write(seite)
        def do_POST(self):
            t = self.rfile.read(int(self.headers['Content-Length'])).decode()
            if self.path == '/p': letzter[0] = t; self.send_response(200); self.end_headers(); return
            text.append(t); self.send_response(200); self.end_headers(); fertig.set()
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as p:
        url = f'http://127.0.0.1:{srv.server_port}/'
        cmd = [FF, '--headless', '--no-remote', '--profile', p, url] if name == 'Firefox' else [EDGE, '--headless', '--disable-gpu', '--window-size=1600,900', '--user-data-dir=' + p, url]
        proc = starte(cmd)
        if da.wait(12): # wer nach 12 s nicht einmal die Seite holt, ist nicht richtig gestartet
            alt = None
            while alt != letzter[0] and not fertig.is_set(): alt = letzter[0]; fertig.wait(frist) # hängt erst, wenn so lange kein neuer Test beginnt
        stoppe(proc)
    srv.shutdown()
    if not text and letzter[0]: return 'FEHLER hängt in: ' + letzter[0] # die Tests liefen, das Spiel steht
    return text[0] if text else None

def bild(name, zustand, tab, groesse='1600,900'):
    ziel = os.path.join(ROOT, 'test', 'bilder'); os.makedirs(ziel, exist_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as p:
        f = os.path.join(p, 's.html')
        open(f, 'w', encoding='utf8').write(rumpf + zustand + f"s.last=Date.now();E=compute(s);tab={tab};modus();$('#decke').hidden=true;render();{'ACT.fuseAll();' if name=='fuse' else ''}dead=true;" + ende)
        b, h = groesse.split(',')
        if int(b) < 500: # schmaler öffnet Edge kein Fenster, deshalb im Rahmen
            r = os.path.join(p, 'r.html'); open(r, 'w', encoding='utf8').write(f'<body style="margin:0;background:#000"><iframe src="s.html" style="border:0;width:{b}px;height:{h}px"></iframe>'); f = r; groesse = f'500,{h}'
        subprocess.run([EDGE, '--headless', '--disable-gpu', '--hide-scrollbars', '--user-data-dir=' + os.path.join(p, 'x'), '--window-size=' + groesse + '', '--screenshot=' + os.path.join(ziel, name + '.png'), 'file:///' + f.replace('\\', '/')], capture_output=True, timeout=50)

if sys.argv[1:2] == ['bilder']:
    jobs = [('start', "s=newState();s.st[0]=6;", "'steine'")] + [(t, VOLL, f"'{t}'") for t in ('steine', 'runen', 'winter', 'grube', 'asc', 'funde', 'opt')]
    jobs += [('automation', VOLL + "osicht='auto';", "'opt'"), ('upgrades', VOLL + "rsicht='up';", "'runen'"), ('winter-1280', VOLL, "'winter'", '1280,720'), ('runen-1280', VOLL, "'runen'", '1280,720')]
    from concurrent.futures import ThreadPoolExecutor
    neu = [(f'mine-{x}', VIER + f"msicht='{x}';", "'grube'") for x in ('mine', 'up', 'index')] + [('asc4', VIER, "'asc'")]
    neu += [(f'dg-{x}', (DG2 if x == 'battle' else DG1) + f"dgSeite='{x}';" + ("arenaStart(s,45);arenaStep(s,9.3,null);" if x == 'arena' else ''), "'dungeon'") for x in ('battle', 'gear', 'up', 'chests', 'runes', 'arena')]
    neu += [(f'handy-{n}', z, t, '500,1500') for n, z, t in (('battle', DG1, "'dungeon'"), ('runes', DG1 + "dgSeite='runes';", "'dungeon'"), ('arena', DG1 + "dgSeite='arena';", "'dungeon'"), ('gear', DG1 + "dgSeite='gear';", "'dungeon'"), ('chests', DG1 + "dgSeite='chests';", "'dungeon'"), ('index', VIER + "msicht='index';", "'grube'"))] + [(f'dg-{x}-1280', DG1 + f"dgSeite='{x}';", "'dungeon'", '1280,720') for x in ('gear', 'runes', 'arena')]
    neu += [('dg-nackt', DG1 + "dgSeite='gear';s.dg.eq={};dgNeu();", "'dungeon'"), ('dg-runes-up', DG1 + "dgSeite='runes';drSicht='up';", "'dungeon'"), ('dg-skip', DG1 + "s.dg.skip={n:4,z:performance.now()+1e6};", "'dungeon'")]
    neu += [(f'ipad-{n}', z, t, g) for n, z, t, g in (('buttons', VOLL, "'steine'", '1180,820'), ('gear', DG1 + "dgSeite='gear';", "'dungeon'", '1180,820'), ('runes', DG1 + "dgSeite='runes';", "'dungeon'", '1180,820'), ('hoch', VIER, "'grube'", '820,1180'), ('opt', VOLL + "DEV.offen=true;", "'opt'", '1180,820'))]
    G = (('', '1600,900'), ('-1280', '1280,720'), ('-handy', '390,844'))
    neu += [(f'rm-{n}{x}', z, t, g) for x, g in G for n, z, t in (('stats', DG1 + "osicht='boni';", "'opt'"), ('opt', DG1 + "for(let i=0;i<4;i++)schreibeBackup(i,s);", "'opt'"),
        ('miles', DG1 + "s.dg.life.kills=3000;s.life.ores=2e4;fSicht='miles';", "'funde'"), ('lo', DG1 + "s.dg.life.kills=6e4;loSpeichern(s,0);dgAb(s,'helm');loSpeichern(s,1);dgSeite='gear';gSicht='lo';", "'dungeon'"),
        ('best', DG1 + "s.dg.life.kills=9000;s.dg.life.boss=60;bestSchaetzen(s.dg);s.dg.best.v=[0,120,40,11,2,0];bestRechne(s.dg.best);dgNeu();bSicht='best';", "'dungeon'"),
        ('rb', DG1 + "s.asc=6;s.dg.rb=2;s.dg.max=1100;s.dg.rek=1050;dgNeu();bSicht='rb';", "'dungeon'"),
        ('ench', DG1 + "s.asc=6;s.dg.tok=840;s.dg.eN=6200;s.dg.eStat=[5890,251,41,12,4,1,1];Object.values(s.dg.eq).forEach((id,i)=>dgHat(s,id).e=i%7+1);dgNeu();dgSeite='ench';", "'dungeon'"),
        ('lager', DG1 + "s.asc=6;s.dg.max=400;s.dg.coins=1e30;s.dg.sto={'sw1:5':3,'sw1:7':1,'helm:6':2,'ring:5':4};dgHat(s,s.dg.eq.haupt).e=6;dgNeu();dgSeite='ench';eSicht='lager';", "'dungeon'"),
        ('gear6', DG1 + "s.asc=6;Object.values(s.dg.eq).forEach((id,i)=>dgHat(s,id).e=i%7+1);{const x=dgItem(s,60,'helm',5);x.e=6;s.dg.inv.push(x);dgAuswahl=x.id;}dgNeu();dgSeite='gear';", "'dungeon'"),
        ('ch6', DG1 + "s.asc=6;s.dg.rb=3;s.dg.life.kills=2e4;s.dg.auf=[1,1,0,0,0];s.dg.chN=[5210,2800,900,120,14];s.dg.perm.gem=[1,1,0,0,0];dgNeu();dgLetzteTruhe=dgOpenAlle(s);s.dg.chests=[152,40,8,2,1];dgSeite='chests';", "'dungeon'"),
        ('relic', DG1 + "s.asc=6;s.dg.rb=3;s.dg.gems=4e6;s.dg.pack=1;s.dg.rollt=1;Object.assign(s.dg.runen,{fragment:21400,ancient:15200,sacred:3100,relic:240,ethereal:22,phantom:1});dgNeu();drWahl='relic';dgSeite='runes';", "'dungeon'"),
        ('farm', DG1 + "s.dg.life.kills=6e4;s.dg.stufe=47;s.dg.farm=1;s.dg.verk=[1,1,1,0,0,0,0];s.dg.up.dmg=60;s.dg.up.gear=30;dgNeu();for(let i=0;i<1200;i++)dgStep(s,.1,null);farmView=true;", "'dungeon'"), ('verkauf', DG1 + "dgSeite='gear';render();ACT.dgSellAll();zeigeDialog=()=>{};", "'dungeon'"),
        ('kampf6', DG1 + "s.asc=6;s.dg.stufe=48;s.dg.farm=1;s.dg.ziel=48;dgTod(s);dgSeite='battle';", "'dungeon'"),
        ('asc6', DG1 + "s.dg.max=700;s.ascPP=4e29;", "'asc'"),
        ('cond', DG1 + "s.dust=3e28;s.cond=40;s.condDust=2e26;s.condN=3;rsicht='cond';", "'runen'"),
        ('runen6', DG1 + "s.asc=6;s.pools=[2,4];sicht=4;POOLS.forEach((p,i)=>p.runes.forEach((r,j)=>{s.runes[i+'_'+j]=Math.ceil(r.cap*[9,2,.6][j%3]);s.disc[i+'_'+j]=1;}));gewaehlt[4]='4_6';s.st[2]=1e9;s.trans=3;", "'runen'"),
        ('yin', DG1 + "s.asc=6;s.yy.rang=12;s.yy.geld=[3e20,8e19];s.yy.kopien=[[9e3,8e3,4e3,900,70,8,2,1,0],[900,200,90,40,20,4,1,1,1]];s.yy.roll=1;yyPage=3;yyPack=1;yyPick=7;", "'yin'"),
        ('auto', DG1 + "s.dg.life.kills=1.2e4;s.dg.ae={an:1,art:'eigen',w:{dps:2,hp:1}};s.dg.verk=[1,1,0,0,0,0,0];dgSeite='gear';gSicht='auto';", "'dungeon'"), ('idx', VIER + "s.life.ores=1e5;msicht='index';", "'grube'"))]
    if len(sys.argv) > 2: jobs = [j for j in jobs + neu if any(j[0].startswith(a) for a in sys.argv[2:])]
    else: jobs += neu
    with ThreadPoolExecutor(4) as e: list(e.map(lambda j: bild(*j), jobs + ([] if len(sys.argv) > 2 else [('fuse', VOLL, "'runen'"), ('trans', VOLL + "ascPage='trans';", "'asc'"), ('trials', VOLL + "ascPage='trials';", "'asc'"), ('sing', VOLL + "ascPage='sing';", "'asc'"), ('handy', VOLL, "'runen'", '500,844'), ('neu-runen', "s=newState();s.max[2]=9;s.st=[5e4,900,9,0,0];", "'runen'")])))
    print('test/bilder:', ', '.join(sorted(os.listdir(os.path.join(ROOT, 'test', 'bilder')))))
else:
    nur = next((a[4:] for a in sys.argv[1:] if a.startswith('nur=')), '')
    tests = f'const LIVE={int(os.path.basename(DATEI) == "index.html")};' + 'const NUR=' + (f'/{nur}/' if nur else 'null') + ',ALT=' + open(os.path.join(ROOT, 'test', 'staende.json'), encoding='utf8').read() + ';\n' + open(os.path.join(ROOT, 'test', 'tests.js'), encoding='utf8').read()
    aus = {}
    # Jeder Browser bekommt die Tests reihum auf mehrere Fenster verteilt, damit lange Tests nicht im selben landen
    n = 1 if nur else 5; teil = lambda i: f'const TEIL=i=>i%{n}==={i};\n' + tests
    jobs = {f'{b} {i + 1}': (b, teil(i)) for b in ('Firefox', 'Edge') for i in range(n)}; jobs['Neuladen'] = ('Firefox', NEULADEN)
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(min(3, os.cpu_count() or 3)) as e: aus = dict(zip(jobs, e.map(lambda k: browser(*jobs[k]), jobs)))
    schlecht = 0
    for b in ('Firefox', 'Edge', 'Neuladen'):
        z = [x for k in jobs if k.startswith(b) for x in aus[k].splitlines()]; zeit = [x[3:] for x in z if x.startswith('OK Zeit')]
        gut = sum(x.startswith('OK') for x in z) - len(zeit); mies = [x for x in z if not x.startswith('OK')]; schlecht += len(mies)
        print(f'{b}: {gut} OK', *zeit, *mies, sep='\n  ')
    sys.exit(bool(schlecht))
