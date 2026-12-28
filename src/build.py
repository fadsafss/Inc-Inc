"""Baut das Spiel aus src/rahmen.html (HTML, CSS, Bilder, Schrift) und den JS-Dateien.
python -X utf8 src/build.py            schreibt neu.html mit eigenem Speicher-Schlüssel
python -X utf8 src/build.py overkill   schreibt overkill.html: dieselbe Quelle mit Overkill Mining und eigenem Speicher-Schlüssel
python -X utf8 src/build.py freigabe   schreibt index.html mit den alten Schlüsseln. Nur, wenn der Nutzer die Fassung ausdrücklich freigibt!"""
import os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
frei=sys.argv[1:]==['freigabe'];over=sys.argv[1:]==['overkill'];assert frei or over or not sys.argv[1:],'unbekannt: '+' '.join(sys.argv[1:])
s=open('rahmen.html',encoding='utf8').read()
for n in('logic','dungeon','ausbau','dungeon-ui','ausbau-ui','mine-ui','ui','dev'):s=s.replace('@@%s@@'%n,open(n+'.js',encoding='utf8').read())
if not frei: # index.html und neu.html liegen auf derselben Adresse und dürfen sich keinen Spielstand teilen
 for k in('save','opt','dev'):
  assert s.count("'findling-%s'"%k)==1,k
  s=s.replace("'findling-%s'"%k,"'button-runes-%s-%s'"%('overkill' if over else 'neu',k))
if over:
 assert s.count('OVERKILL={an:false')==1
 s=s.replace('OVERKILL={an:false','OVERKILL={an:true')
z='index.html' if frei else 'overkill.html' if over else 'neu.html'
open('../'+z,'w',encoding='utf8',newline='\n').write(s)
print('gebaut',z,len(s))
