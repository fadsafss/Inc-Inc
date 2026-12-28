"""Findet Firefox und Edge (oder Chrome/Chromium) unter Windows, macOS und Linux. Gemeinsam für src/sim.py, test/run.py, test/perf.py und test/rundgang.py.
Eigene Pfade: Umgebungsvariablen FIREFOX und EDGE."""
import os, shutil, signal, subprocess, sys
WIN = sys.platform == 'win32'
P = [os.environ.get(k, '') for k in ('ProgramFiles(x86)', 'ProgramFiles', 'LOCALAPPDATA')]

def suche(var, namen, pfade):
    for x in [os.environ.get(var, '')] + pfade:
        if x and os.path.isfile(x): return x
    return next((p for p in map(shutil.which, namen) if p), None)

FF = suche('FIREFOX', ['firefox', 'firefox-esr'], [os.path.join(p, 'Mozilla Firefox', 'firefox.exe') for p in P if p] + ['/Applications/Firefox.app/Contents/MacOS/firefox'])
EDGE = suche('EDGE', ['microsoft-edge', 'msedge', 'google-chrome', 'chromium', 'chromium-browser'],
    [os.path.join(p, 'Microsoft', 'Edge', 'Application', 'msedge.exe') for p in P if p] + [os.path.join(p, 'Google', 'Chrome', 'Application', 'chrome.exe') for p in P if p]
    + ['/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'])

def starte(cmd):
    if not cmd[0]: sys.exit('Browser nicht gefunden. Pfad in der Umgebungsvariable FIREFOX oder EDGE angeben.')
    return subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=not WIN)

def stoppe(proc):
    """Beendet nur diesen selbst gestarteten Browser mit seinen Unterprozessen"""
    if WIN: subprocess.run(['taskkill', '/F', '/T', '/PID', str(proc.pid)], capture_output=True)
    else:
        try: os.killpg(proc.pid, signal.SIGKILL)
        except ProcessLookupError: pass
    try: proc.wait(10)
    except subprocess.TimeoutExpired: pass
