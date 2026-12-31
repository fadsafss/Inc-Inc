"""Baut das Spiel aus src/rahmen.html (HTML, CSS, Bilder, Schrift) und den JS-Dateien.
python -X utf8 src/build.py            schreibt neu.html zum Testen, mit eigenem Speicher-Schlüssel, nur lokal (steht in .gitignore)
python -X utf8 src/build.py freigabe   schreibt index.html, die einzige Spielfassung im Repo, mit den alten Schlüsseln. Nur, wenn der Nutzer die Fassung ausdrücklich freigibt!"""
import os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
frei=sys.argv[1:]==['freigabe'];assert frei or not sys.argv[1:],'unbekannt: '+' '.join(sys.argv[1:])
s=open('rahmen.html',encoding='utf8').read()
for n in('logic','dungeon','ancient','ausbau','dao-tree','eternity','komfort','resonanz','companions','dao-challenges','zenith','eta','dungeon-ui','ancient-ui','ausbau-ui','mine-ui','spaet-ui','uebersicht-ui','eta-ui','resonanz-ui','sync','ui','dev'):s=s.replace('@@%s@@'%n,open(n+'.js',encoding='utf8').read())
s=s.replace('</style></head>',open('yin.css',encoding='utf8').read()+'</style></head>')
if not frei: # index.html und neu.html liegen auf derselben Adresse und dürfen sich keinen Spielstand teilen
 for k in('save','opt','dev'):
  assert s.count("'findling-%s'"%k)==1,k
  s=s.replace("'findling-%s'"%k,"'button-runes-neu-%s'"%k)
z='index.html' if frei else 'neu.html'
open('../'+z,'w',encoding='utf8',newline='\n').write(s)
print('gebaut',z,len(s))
