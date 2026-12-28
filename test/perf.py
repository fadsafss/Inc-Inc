"""Misst Eingaben und Bildzeiten mit echten Maus- und Touch-Ereignissen in unsichtbarem Edge (DevTools-Protokoll, nur Standardbibliothek).
python -X utf8 test/perf.py                    misst neu.html
python -X utf8 test/perf.py alt.html neu.html  vergleicht mehrere Fassungen
Dahinter Szenarien zur Auswahl (Namensanfänge), n=3 Wiederholungen, cpu=4 bremst den Prozessor auf ein Viertel, json=datei schreibt die Werte.
Alte Fassung holen: git show 0f57c08:neu.html > alt.html"""
import base64, json, os, re, socket, statistics, struct, subprocess, sys, tempfile, time, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'src'))
from browser import EDGE, starte, stoppe

class Seite:
    """Ein Tab in einem frischen Edge mit leerem Profil"""
    def __init__(self, html, groesse='1600,900'):
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        self.proc = starte([EDGE, '--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0', '--enable-precise-memory-info', '--js-flags=--expose-gc',
            '--user-data-dir=' + self.tmp.name, '--window-size=' + groesse, 'about:blank'])
        f = os.path.join(self.tmp.name, 'DevToolsActivePort')
        for _ in range(150):
            try: port = int(open(f).read().split()[0]); break
            except (OSError, IndexError): time.sleep(.1)
        ziel = [t for t in json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json')) if t['type'] == 'page'][0]
        pfad = ziel['webSocketDebuggerUrl'].split(str(port), 1)[1]
        self.s = socket.create_connection(('127.0.0.1', port)); self.s.settimeout(60); self.puffer = b''; self.id = 0; self.fehler = []
        self.s.sendall(f'GET {pfad} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: {base64.b64encode(os.urandom(16)).decode()}\r\nSec-WebSocket-Version: 13\r\n\r\n'.encode())
        while b'\r\n\r\n' not in self.puffer: self.puffer += self.s.recv(4096)
        self.puffer = self.puffer.split(b'\r\n\r\n', 1)[1]
        for d in ('Page', 'Runtime', 'Performance'): self.ruf(d + '.enable')
        b, h = map(int, groesse.split(',')); self.ruf('Emulation.setDeviceMetricsOverride', width=b, height=h, deviceScaleFactor=1, mobile=False)
        self.ruf('Page.navigate', url='file:///' + os.path.abspath(html).replace('\\', '/'))
        for _ in range(200):
            time.sleep(.05)
            if self.js("typeof s!=='undefined'&&!!s&&typeof start==='function'&&document.readyState==='complete'"): break
    def lies(self, n):
        while len(self.puffer) < n: self.puffer += self.s.recv(1 << 20)
        a, self.puffer = self.puffer[:n], self.puffer[n:]; return a
    def ruf(self, methode, **p):
        self.id += 1; d = json.dumps({'id': self.id, 'method': methode, 'params': p}).encode(); m = os.urandom(4); n = len(d)
        kopf = b'\x81' + (bytes([128 | n]) if n < 126 else bytes([254]) + struct.pack('>H', n) if n < 65536 else bytes([255]) + struct.pack('>Q', n))
        self.s.sendall(kopf + m + bytes(c ^ m[i % 4] for i, c in enumerate(d)))
        while True:
            text = b''
            while True:
                a, b = self.lies(2); n = b & 127
                if n == 126: n = struct.unpack('>H', self.lies(2))[0]
                elif n == 127: n = struct.unpack('>Q', self.lies(8))[0]
                text += self.lies(n)
                if a & 128: break
            o = json.loads(text)
            if o.get('method') == 'Runtime.consoleAPICalled' and o['params']['type'] == 'error': self.fehler.append(' '.join(str(x.get('value', x.get('description', '?'))) for x in o['params']['args'])[:200])
            if o.get('method') == 'Runtime.exceptionThrown': self.fehler.append(o['params']['exceptionDetails'].get('exception', {}).get('description', '?')[:200])
            if o.get('id') == self.id:
                if 'error' in o: raise RuntimeError(o['error'])
                return o['result']
    def js(self, code, warten=False):
        r = self.ruf('Runtime.evaluate', expression=code, returnByValue=True, awaitPromise=warten)
        if 'exceptionDetails' in r: raise RuntimeError(r['exceptionDetails'].get('exception', {}).get('description', str(r)))
        return r['result'].get('value')
    def maus(self, art, x, y, gedrueckt=False):
        self.ruf('Input.dispatchMouseEvent', type={'ab': 'mousePressed', 'auf': 'mouseReleased', 'zieh': 'mouseMoved'}[art], x=x, y=y, button='left' if art != 'zieh' or gedrueckt else 'none', buttons=1 if art == 'ab' or gedrueckt else 0, clickCount=0 if art == 'zieh' else 1)
    def touch(self, art, punkte): self.ruf('Input.dispatchTouchEvent', type={'ab': 'touchStart', 'zieh': 'touchMove', 'auf': 'touchEnd'}[art], touchPoints=[{'x': x, 'y': y, 'id': i} for i, x, y in punkte])
    def metrik(self): return {m['name']: m['value'] for m in self.ruf('Performance.getMetrics')['metrics']}
    def zu(self):
        self.s.close(); stoppe(self.proc); self.tmp.cleanup()

# Messcode, läuft nur hier und nicht im Spiel. Zählt Aufrufe, Bilder und die Zeit von der Eingabe bis zum sichtbar geänderten Feld.
MESS = """{let z=1234567;Math.random=()=>{z=z+0x6D2B79F5|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};} // fester Zufall
window.M={n:{},ms:{},bild:[],lat:[],hand:0,lang:0};
for(const f of['render','put','live','step','compute','save']){const o=globalThis[f];globalThis[f]=function(...a){const t=performance.now(),r=o.apply(this,a);M.ms[f]=(M.ms[f]||0)+performance.now()-t;M.n[f]=(M.n[f]||0)+1;return r;};}
{const o=hit;hit=function(s,i,d,hand,out,k){if(hand&&!k)M.hand++;return o(s,i,d,hand,out,k);};}
{let p=0,offen=[];addEventListener('pointerdown',e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-t]');if(x&&!x.classList.contains('leer'))offen.push([e.timeStamp,x.dataset.t,x.innerHTML]);},true);
const f=t=>{requestAnimationFrame(f);if(p)M.bild.push(t-p);p=t;setTimeout(()=>{offen=offen.filter(([z,i,h])=>{const e=document.querySelector(`[data-t="${i}"]`);if(e&&e.innerHTML===h&&performance.now()-z<1000)return true;M.lat.push(performance.now()-z);return false;});});};requestAnimationFrame(f);}
try{new PerformanceObserver(l=>{M.lang+=l.getEntries().length;}).observe({entryTypes:['longtask']});}catch(e){}
window.leeren=()=>{Object.assign(M,{n:{},ms:{},bild:[],lat:[],hand:0,lang:0});};
window.mitten=()=>[...document.querySelectorAll('#wand>div')].map(e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];});"""
STAND = """{const n=newState();n.asc=ASCENSION;n.winters=90;n.st=[3e20,4e12,2e8,3e5,900];n.max=[...n.st];n.presses=9000;n.rolls=1e9;TREE.forEach(t=>{if((t.asc||0)<=n.asc)n.tree[t.id]=t.max||1;});n.frost=4e9;n.credits=7e9;n.dust=2e8;n.life.dust=9e12;n.mine.d=n.mine.at=175;n.trans=5e5;
POOLS.forEach((p,i)=>{if((p.asc||0)<=n.asc)p.runes.forEach((r,j)=>{n.runes[i+'_'+j]=r.cap||r[4];n.disc[i+'_'+j]=1;});});FORGE.forEach(u=>n.mine.up[u.id]=u.max);n.autoAus={h2:1,k2:1,h4:1};n.wNext=1e9;setzeStand(mergeState(n));baumNeu=true;}"""
TAB = "tab='%s';modus();seenTab[tab]=1;render();"
# 28 Kohlefelder, ohne Auto Drill und Multi Mine, Respawn so lang, dass jedes Feld genau einmal zählt
WAND = "{const n=newState();n.winters=5;TREE.slice(0,8).forEach(t=>n.tree[t.id]=1);n.mine.d=11;n.mine.at=10;n.wNext=1e9;setzeStand(mergeState(n));fillGrid(s);s.mine.grid=s.mine.grid.map(()=>mkFeld(0,10));{const c=compute;compute=x=>{const e=c(x);e.respawn=60;e.multi=e.drill=e.dbl=0;return e;};}}" + TAB % 'grube'
DUNGEON = "{const g=s.dg;g.max=g.stufe=300;g.platz=200;for(const k of['dmg','hp','def'])g.up[k]=130;for(const r of DRALLE)g.runen[r.id]=r.cap||r[4];for(let i=0;i<230;i++)gibItem(s,dgItem(s,290,'',i%5),null);dgNeu();dgEquipBest(s);}"
VOLL = STAND.replace('ASCENSION', '5') + DUNGEON

def quantil(l, p): l = sorted(l); return l[min(len(l) - 1, int(len(l) * p))] if l else 0
def auswerten(S, a, dauer):
    b = S.metrik(); m = S.js('M'); f = m['bild']; d = lambda k: (b[k] - a[k]) * 1000 / dauer
    return {'p50': quantil(f, .5), 'p95': quantil(f, .95), 'p99': quantil(f, .99), '>33': sum(x > 33.4 for x in f), '>50': sum(x > 50 for x in f), 'lang': m['lang'], 'render/s': m['n'].get('render', 0) / dauer, 'render ms/s': m['ms'].get('render', 0) / dauer,
            'live ms/s': m['ms'].get('live', 0) / dauer, 'step ms/s': m['ms'].get('step', 0) / dauer, 'compute/s': m['n'].get('compute', 0) / dauer, 'Skript ms/s': d('ScriptDuration'), 'Stil ms/s': d('RecalcStyleDuration'), 'Layout ms/s': d('LayoutDuration'), 'Gesamt ms/s': d('TaskDuration'), 'Eingabe p95': quantil(m['lat'], .95)}
def ruhe(tab, vorher='', dauer=3):
    def f(S):
        S.js(VOLL + vorher + TAB % tab); time.sleep(.7); S.js('leeren()'); a = S.metrik(); time.sleep(dauer); return auswerten(S, a, dauer)
    return f
def takt(S, punkte, abstand, tu):
    t = time.perf_counter()
    for i, p in enumerate(punkte):
        tu(p); r = t + (i + 1) * abstand - time.perf_counter()
        if r > 0: time.sleep(r)
def leerwand(S, abstand, ziehen):
    S.js(WAND); time.sleep(.4); P = S.js('mitten()'); S.js('leeren();s.mine.broken=0;s.credits=0'); a = S.metrik(); t = time.perf_counter()
    if ziehen:
        S.maus('zieh', *P[0]); S.maus('ab', *P[0]); time.sleep(abstand); takt(S, P[1:], abstand, lambda p: S.maus('zieh', *p, True)); S.maus('auf', *P[-1])
    else: takt(S, P, abstand, lambda p: (S.maus('zieh', *p), S.maus('ab', *p), S.maus('auf', *p)))
    time.sleep(.15); d = time.perf_counter() - t; e = auswerten(S, a, d); return {'Felder von 28': S.js('s.mine.broken'), 'Credits je min': S.js('s.credits') * 60 / d, **e}
def tippen(S, abstand=.05): # überlappende Finger kann das Protokoll nicht einzeln loslassen, die prüft tests.js
    S.js(WAND); time.sleep(.4); P = S.js('mitten()'); S.js('leeren();s.mine.broken=0'); a = S.metrik(); t = time.perf_counter()
    takt(S, P, abstand, lambda p: (S.touch('ab', [(1, *p)]), S.touch('auf', []))); time.sleep(.1)
    return {'Felder von 28': S.js('s.mine.broken'), **auswerten(S, a, time.perf_counter() - t)}
def wischen(S, abstand=.03):
    S.js(WAND); time.sleep(.4); P = S.js('mitten()'); S.js('leeren();s.mine.broken=0'); a = S.metrik(); t = time.perf_counter()
    S.touch('ab', [(1, *P[0])]); takt(S, P[1:], abstand, lambda p: S.touch('zieh', [(1, *p)])); S.touch('auf', []); time.sleep(.1)
    return {'Felder von 28': S.js('s.mine.broken'), **auswerten(S, a, time.perf_counter() - t)}
def stress(S, dauer=5): # 20 Klicks je Sekunde, dazu Auto Drill (langsamer als voll, sonst ist die Wand immer leer), Multi Mine und schneller Respawn
    S.js(STAND.replace('ASCENSION', '4') + 's.mine.up.drill=12;s.mine.up.pick=0;' + TAB % 'grube'); time.sleep(.7); P = S.js('mitten()'); S.js('leeren()'); vor = S.js('s.life.credits'); a = S.metrik(); n = int(dauer / .05)
    takt(S, [P[(i * 11) % 28] for i in range(n)], .05, lambda p: (S.maus('zieh', *p), S.maus('ab', *p), S.maus('auf', *p)))
    e = auswerten(S, a, dauer); return {'Hand/s': S.js('M.hand') / dauer, 'Credits je min': (S.js('s.life.credits') - vor) * 60 / dauer, **e}
def halten(S, dauer=4): # ohne Auto Drill auf einer Geode, die nie aufgeht
    S.js(STAND.replace('ASCENSION', '4') + 's.mine.up.drill=0;fillGrid(s);s.mine.grid[9]={k:"g",hp:1e300,mx:1e300};' + TAB % 'grube'); time.sleep(.7); P = S.js('mitten()'); S.js('leeren()'); a = S.metrik(); S.maus('zieh', *P[9]); S.maus('ab', *P[9]); time.sleep(dauer); S.maus('auf', *P[9])
    e = auswerten(S, a, dauer); return {'Hand/s': S.js('M.hand') / dauer, **e}
def vorspulen(S):
    S.js(VOLL); return {'Speichern ms': S.js('(()=>{const t=performance.now();for(let i=0;i<20;i++)save();return(performance.now()-t)/20;})()'), 'Stand KB': S.js('JSON.stringify(s).length/1024'), '12 h Offline ms': S.js("(()=>{const t=performance.now();advance(s,43200,[]);return performance.now()-t;})()")}
SZENEN = {'klick100': lambda S: leerwand(S, .1, False), 'klick40': lambda S: leerwand(S, .04, False), 'ziehen48': lambda S: leerwand(S, .048, True), 'ziehen20': lambda S: leerwand(S, .02, True), 'touch-tippen': tippen, 'touch-wischen': wischen, 'stress': stress, 'halten': halten,
 'dauer': ruhe('grube', '', 32), 'tab-mine': ruhe('grube'), 'tab-buttons': ruhe('steine'), 'tab-runes': ruhe('runen'), 'tab-prestige': ruhe('winter'), 'tab-achievements': ruhe('funde'), 'tab-battle': ruhe('dungeon', "dgSeite='battle';"), 'tab-gear': ruhe('dungeon', "dgSeite='gear';"),
 'tab-arena': ruhe('dungeon', "dgSeite='arena';arenaStart(s,300);"), 'f8-offen': ruhe('steine', "DEV.auf();"), 'offline': vorspulen}

if __name__ == '__main__':
    arg = sys.argv[1:]; dateien = [a for a in arg if a.endswith('.html')] or [os.path.join(ROOT, 'neu.html')]; wahl = [a for a in arg if not a.endswith('.html') and '=' not in a]; o = dict(a.split('=', 1) for a in arg if '=' in a)
    aus = {}
    for sz, f in SZENEN.items():
        if wahl and not any(sz.startswith(w) for w in wahl): continue
        for d in dateien:
            l = []
            for _ in range(int(o.get('n', 3))):
                S = Seite(d)
                try: S.js(MESS); S.ruf('Emulation.setCPUThrottlingRate', rate=float(o.get('cpu', 1))); l.append(f(S)); assert not S.fehler, S.fehler
                finally: S.zu()
            r = {k: statistics.median(x[k] for x in l) for k in l[0]}; aus[sz + ' ' + os.path.basename(d)] = r
            print(f'{sz:16} {os.path.basename(d):10}', ' '.join(f'{k} {v:.4g}' for k, v in r.items()), flush=True)
    if 'json' in o: json.dump(aus, open(o['json'], 'w', encoding='utf8'), indent=1, ensure_ascii=False)
