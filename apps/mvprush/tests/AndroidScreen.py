"""UI smoke test for a new Android emulator. Uses public pages in a signed-out app."""
import os
from pathlib import Path
import subprocess
import time
import xml.etree.ElementTree as ET

adb = str(Path(os.environ['ANDROID_HOME']) / 'platform-tools' / 'adb')
folder = Path(os.environ['RUNNER_TEMP']) / 'RushScreens'
folder.mkdir(exist_ok=True)
package = 'fm.m365.mvprush'


def call(*args, timeout=30):
    return subprocess.check_output([adb, *args], timeout=timeout)


def check(name, needles, url=None):
    cmd = ['shell', 'am', 'start', '-W', '-n', package + '/.GameActivity']
    if url:
        cmd.extend(['-a', 'android.intent.action.VIEW', '-d', url])
    call(*cmd)
    end = time.monotonic() + 75
    success = False
    while time.monotonic() < end:
        try:
            if not call('shell', 'pidof', package).strip():
                raise RuntimeError('No game process')
            call('shell', 'uiautomator', 'dump', '/sdcard/rush-screen.xml', timeout=10)
            root = ET.fromstring(call('exec-out', 'cat', '/sdcard/rush-screen.xml'))
            labels = ' '.join(n.get('text', '') + ' ' + n.get('content-desc', '')
                              for n in root.iter('node') if n.get('package') == package)
            if all(word.lower() in labels.lower() for word in needles):
                success = True
                break
        except (ET.ParseError, subprocess.SubprocessError):
            pass
        time.sleep(2)
    (folder / (name + '.png')).write_bytes(call('exec-out', 'screencap', '-p'))
    if not success:
        raise RuntimeError('Missing labels on ' + name)
    print('OK', name)


check('01-Login', ('Google', 'LinkedIn', 'GitHub'))
check('02-Azure', ('Azure',), 'https://mvprush.m365.fm/de/cards/azure/')
check('03-Captain-Replay', ('Captain Replay',), 'https://mvprush.m365.fm/de/card/special-youtube/')
check('04-Duell', ('Google', 'LinkedIn', 'GitHub'), 'https://mvprush.m365.fm/de/play/')
