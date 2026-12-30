"""Misst das Tempo im Hauptspiel über viele Läufe mit festen Seeds und fasst sie zusammen.
python -X utf8 src/tempo.py [seeds=30] [ab=1] [profile=aktiv,normal,halb,auto] [halt=5] [std=30] [dir=anderes/src] [aus=datei.json] [patch=datei.js]
    alles=1 halt=7   spielt ab Ascension 5 auch Dungeon, Arena und Yin & Yang, zeigt Stages, Dao und was zuletzt fehlte. dao=20 spielt danach bis zu diesem Dao weiter
    node=1           führt dieselben Bots ohne Browser in Node.js aus (ms=500000 für lange Läufe)
    dump=ordner      legt die Stände am Ende ab, von=ordner beginnt mit diesen Ständen (gleiche Spielweise, gleicher Seed). yin=1 misst nur Yin & Yang, schau=5
dir vergleicht eine andere Fassung (Ordner mit logic.js, dungeon.js, ausbau.js) mit denselben Seeds und demselben Bot.
Läufe, die ihr Ziel nicht erreichen, stehen als offen in der Tabelle und zählen in keinem Mittelwert mit."""
import subprocess, sys, tempfile, os, json, html, re, statistics as st
from concurrent.futures import ThreadPoolExecutor
from browser import EDGE
NODE=False
HIER=os.path.dirname(os.path.abspath(__file__))
# Fassungen vor dem Runen-Umbau: Runen waren Listen mit genau einem Bonus
ALT="if(Array.isArray(runeDef('0_0')))for(const[id,d]of RUNEDEF)Object.assign(d,{id,n:d[0],x:d[1],all:d[2]==='all',cap:d[4]});"

def seite(dir, aufruf, patch=''):
    lies=lambda d,n:open(os.path.join(d,n),encoding='utf8').read()
    js='\n'.join([lies(dir,n) for n in('logic.js','dungeon.js','ancient.js','ausbau.js','dao-tree.js','eternity.js','komfort.js','resonanz.js','companions.js','dao-challenges.js') if n in('logic.js','dungeon.js','ausbau.js') or os.path.exists(os.path.join(dir,n))]+[lies(HIER,n) for n in('resonanzbot.js','spaetbot.js','bot.js','dgbot.js','yybot.js')]+[ALT,patch])
    if NODE:return js+'\nprocess.stdout.write('+aufruf+')'
    return '<meta charset=utf-8><pre id=o></pre><script>'+js+"\ntry{document.getElementById('o').textContent="+aufruf+"}catch(e){document.getElementById('o').textContent='FEHLER '+e.stack}</script>"

def laufe(text, zeit=170):
    if NODE:
        try:
            r=subprocess.run(['node','-'],input=text,encoding='utf8',capture_output=True,timeout=zeit)
            return r.stdout if r.returncode==0 else 'FEHLER '+r.stderr[-500:]
        except subprocess.TimeoutExpired:return 'FEHLER Zeit'
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as p:
        f=os.path.join(p,'s.html');open(f,'w',encoding='utf8').write(text)
        try:r=subprocess.run([EDGE,'--headless','--disable-gpu','--user-data-dir='+os.path.join(p,'x'),'--timeout=160000','--dump-dom','file:///'+f.replace('\\','/')],capture_output=True,timeout=zeit).stdout.decode('utf8','replace')
        except subprocess.TimeoutExpired:return 'FEHLER Zeit'
    m=re.search(r'<pre id="o">(.*?)</pre>',r,re.S);return html.unescape(m.group(1)) if m else 'FEHLER keine Antwort'

def tabelle(werte, n):
    """Mittel, Median, schnellster, langsamster, 10. und 90. Perzentil, Standardabweichung in Stunden"""
    v=sorted(werte)
    if not v:return 'kein Lauf fertig, offen %d'%n
    q=lambda p:v[min(len(v)-1,max(0,round(p*(len(v)-1))))]
    return 'Mittel %6.2f  Median %6.2f  schnellster %6.2f  P10 %6.2f  P90 %6.2f  langsamster %6.2f  Streuung %5.2f  offen %d'%(st.mean(v),st.median(v),v[0],q(.1),q(.9),v[-1],st.pstdev(v),n-len(v))

def messe(profile, seeds, halt, std, dir=HIER, patch='', ms=100000, mehr={}, von=None, dump=None):
    jobs=[(p,x) for p in profile for x in seeds]
    def eins(j):
        o=dict(profil=j[0],seed=j[1],halt=halt,std=std,ms=ms,json=1,runen=.3,mine=.2,**mehr);n='%s_%d.json'%j
        if von:o['start']=json.load(open(os.path.join(von,n),encoding='utf8'))
        if dump:o['dump']=1;del o['json']
        a=laufe(seite(dir,'runBot('+json.dumps(o)+')',patch),max(170,ms/1000+15))
        try:
            r=json.loads(a);r['von']=bool(von)
            if dump:open(os.path.join(dump,n),'w',encoding='utf8').write(a);r=dict(profil=j[0],seed=j[1],asc=[],luecke=[],wart={})
            return r
        except ValueError:return dict(profil=j[0],seed=j[1],asc=[],fehler=a[:300],fertig=0,luecke=[],kurve=[],tree={},erst={},wart={},anteil=[])
    with ThreadPoolExecutor(min(10,max(2,(os.cpu_count() or 4)-2))) as e:return list(e.map(eins,jobs))

def strecke(L):
    '''Ab Ascension 5: Stunden seit der jeweiligen Ascension'''
    for a in(5,6):
        for m in dict.fromkeys(y[1] for x in L for y in x.get('dg',[]) if y[0]==a):print('  A%d Stage %4d  %s'%(a,m,tabelle([y[2]/3600 for x in L for y in x['dg'] if y[0]==a and y[1]==m],len(L))))
    delta=[]
    for x in L:
        t={m:z for a,m,z,_ in x.get('dg',[]) if a==6}
        if 250 in t and 1000 in t:delta.append((t[1000]-t[250])/3600)
    print('  A6 Stage 250–1000 '+tabelle(delta,len(L)))
    for d in(1,3,5,10,15,20):
        if any(len(x.get('dao',[]))>=d for x in L):print('  Dao %2d         %s'%(d,tabelle([x['dao'][d-1]/3600 for x in L if len(x['dao'])>=d],len(L))))
    for a in(6,7):
        B=[y for x in L for y in x.get('bed',[]) if y[0]==a]
        if B:
            print('  Ascension %d nach  %s'%(a,tabelle([max(y[1:])/3600 for y in B],len(L))))
            for i,n in enumerate(['Stage','PP'] if a==6 else ['Stage','Dao','PP']):print('     %-5s erfüllt  %s, zuletzt in %d Läufen'%(n,tabelle([y[1+i]/3600 for y in B],len(L)),sum(y[1+i]==max(y[1:]) for y in B)))
    w=[y for x in L for y in x.get('wand',[])];print('  Dungeon ohne neue Stage über 10 min: %d, längste %s min%s'%(len(w),round(max([y[2] for y in w],default=0)/60),''.join(', A%d St. %d %d min'%(y[0],y[1],y[2]/60) for y in sorted(w,key=lambda y:-y[2])[:5])))

def bericht(l, halt):
    for p in dict.fromkeys(x['profil'] for x in l):
        L=[x for x in l if x['profil']==p];print('== %s, %d Läufe'%(p,len(L)))
        if any(x.get('dg') for x in L):strecke(L)
        for a in range(0 if any(x.get('von') for x in L) else halt):print('  Ascension %d  %s'%(a+1,tabelle([x['asc'][a]/3600 for x in L if len(x['asc'])>a],len(L))))
        g=[y[2] for x in L for y in x['luecke']];print('  Pausen ab 12 min zwischen großen Fortschritten: %d, längste %s min'%(len(g),max(g,default=0)))
        w={}
        for x in L:
            for k,(a,b) in x['wart'].items():w.setdefault(k,[0,0]);w[k][0]+=a;w[k][1]+=b
        if w:print('  Pack wartet auf Währung: '+', '.join('%s %.0f %%'%(k,100*b/max(1,a)) for k,(a,b) in sorted(w.items())))
        for x in L:
            if x.get('fehler'):print('  FEHLER Seed',x['seed'],x['fehler'])

if __name__=='__main__':
    a=dict((x.split('=',1)+['1'])[:2] for x in sys.argv[1:])
    NODE=a.get('node')=='1'
    ab=int(a.get('ab',1))
    if 'yin' in a:
        with ThreadPoolExecutor(8) as e:y=[json.loads(x) for x in e.map(lambda n:laufe(seite(a.get('dir',HIER),'runYin(%s)'%json.dumps(dict(seed=n,schau=int(a.get('schau',5)))))),range(ab,ab+int(a.get('seeds',30))))]
        for d in range(20):print('Dao %2d  %s'%(d+1,tabelle([x['zeit'][d]/60 for x in y if len(x['zeit'])>d],len(y))),'(Minuten)')
        sys.exit()
    mehr={k:float(a[k]) for k in('alles','dao','dgauto') if k in a}
    if 'dump' in a:os.makedirs(a['dump'],exist_ok=True)
    l=messe(a.get('profile','aktiv,normal,halb,auto').split(','),range(ab,ab+int(a.get('seeds',30))),int(a.get('halt',5)),float(a.get('std',30)),a.get('dir',HIER),open(a['patch'],encoding='utf8').read() if 'patch' in a else '',ms=int(a.get('ms',100000)),mehr=mehr,von=a.get('von'),dump=a.get('dump'))
    if 'dump' in a:sys.exit()
    bericht(l,int(a.get('halt',5)))
    if 'aus' in a:json.dump(l,open(a['aus'],'w'))
