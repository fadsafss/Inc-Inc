"""python -X utf8 src/sim.py [std=40 ev snap logic=pfad patch=js halt=3 runs=n th=1]  misst das Tempo mit dem Bot, parallel in unsichtbarem Edge.
overkill=0 rechnet ohne Overkill Mining (Zahl = OVERKILL.je, sonst 1), dt=.1 rechnet ab Ascension 1 feiner, tiefen=500,2500 meldet diese Tiefen in den Ereignissen.
Standard: vier Spielweisen (wenig bis viel Runes und Mine).
builds=1 vergleicht Builds in der Arena, dungeon=1 misst nur den Dungeon (src/dgbot.js), arten=klug,off,def,bal,afk,boss,klug3 (Zahl = permanente Funde je Art am Anfang), verkauf=1 misst dabei Coins aus Verkäufen gegen Coins von Gegnern, auto=1 spielt mit Auto Equip und Auto Sell, start=stand.json beginnt den Bot mit diesem Spielstand."""
import subprocess, sys, tempfile, os, json, html, re
from concurrent.futures import ThreadPoolExecutor
from browser import EDGE
HIER=os.path.dirname(os.path.abspath(__file__))
a=dict((x.split('=')+['1'])[:2] for x in sys.argv[1:])
logic=open(a.get('logic',os.path.join(HIER,'logic.js')),encoding='utf8').read();bot=''.join(open(os.path.join(HIER,n),encoding='utf8').read()+'\n' for n in('dungeon.js','ancient.js','ausbau.js','dao-tree.js','eternity.js','komfort.js','resonanz.js','companions.js','dao-challenges.js','bot.js','dgbot.js'))
patch=open(a['patch'],encoding='utf8').read() if 'patch' in a else ''
if 'overkill' in a:patch+=';OVERKILL.an=true;OVERKILL.je=%s;'%float(a['overkill'])
stile=[(.3,.2),(.15,.15),(.5,.15),(.3,.35)]
if 'stil' in a:stile=[tuple(map(float,a['stil'].split(',')))]
stile=stile*int(a.get('runs',1))
if 'arten' in a:stile=[(0,0,x) for x in a['arten'].split(',')]
def lauf(x):
    o=dict(std=float(a.get('std',40)),runen=x[0],mine=x[1],ms=float(a.get('ms',50000)),ev='ev' in a,snap='snap' in a,takt=float(a.get('takt',1800)))
    if len(x)>2:o['art']=x[2].rstrip('0123456789');o['perm']=int(x[2][len(o['art']):] or 0)
    if 'bis' in a:o['bis']=int(a['bis'])
    if 'th' in a:o['th']=float(a['th'])
    if 'verkauf' in a:o['verkauf']=True
    if 'auto' in a:o['auto']=True
    if 'rb' in a:o['rb']=int(a['rb'])
    if 'rbab' in a:o['rbab']=int(a['rbab'])
    if 'dt' in a:o['dt']=float(a['dt'])
    if 'tiefen' in a:o['tiefen']=[int(x) for x in a['tiefen'].split(',')]
    if 'cond' in a:o['cond']=float(a['cond'])
    if 'start' in a:o['start']=json.load(open(a['start'],encoding='utf8'))
    if 'dump' in a:o['dump']=True
    if 'halt' in a:o['halt']=int(a['halt'])
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as p:
        f=os.path.join(p,'s.html');open(f,'w',encoding='utf8').write('<meta charset=utf-8><pre id=o></pre><script>'+logic+'\n'+bot+patch+"\ntry{document.getElementById('o').textContent="+('runBuilds(' if 'builds' in a else 'runDungeon(' if 'dungeon' in a else 'runBot(')+json.dumps(o)+")}catch(e){document.getElementById('o').textContent='FEHLER '+e.stack}</script>")
        r=subprocess.run([EDGE,'--headless','--disable-gpu','--user-data-dir='+os.path.join(p,'x'),'--timeout=100000','--dump-dom','file:///'+f.replace('\\','/')],capture_output=True,timeout=170).stdout.decode('utf8','replace')
    m=re.search(r'<pre id="o">(.*?)</pre>',r,re.S);return html.unescape(m.group(1)) if m else 'keine Antwort '+r[-300:]
with ThreadPoolExecutor(6) as e:
    for t in e.map(lauf,stile):print(t+'\n')
