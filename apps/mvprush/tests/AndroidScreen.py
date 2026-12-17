"""UI smoke test for a new Android emulator. Uses public pages in a signed-out app."""
import os
import re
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
    # Restrict the readiness marker to this navigation. A title in WebView's
    # accessibility tree can become available before the cover disappears.
    call('logcat', '-c', '-b', 'main')
    call(*cmd)
    end = time.monotonic() + 55
    details = 'No UI dump'
    success = False
    while time.monotonic() < end:
        try:
            if not call('shell', 'pidof', package).strip():
                raise RuntimeError('No game process')
            if b'Main frame ready' not in call('logcat', '-d', '-b', 'main', '-s', 'MvpRushScreen:I', timeout=5):
                time.sleep(1)
                continue
            call('shell', 'uiautomator', 'dump', '/sdcard/rush-screen.xml', timeout=10)
            root = ET.fromstring(call('exec-out', 'cat', '/sdcard/rush-screen.xml'))
            nodes = list(root.iter('node'))
            # A freshly provisioned Google emulator can show a launcher warning
            # while installing its system packages. Only wait for that launcher,
            # never dismiss a crash or a notification belonging to the game.
            if any(n.get('package') == 'android' and 'Pixel Launcher' in n.get('text', '') and
                   'responding' in n.get('text', '') for n in nodes):
                wait = next((n for n in nodes if n.get('package') == 'android' and
                             n.get('text') == 'Wait'), None)
                if wait is not None:
                    left, top, right, bottom = map(int, re.findall(r'\d+', wait.attrib['bounds']))
                    call('shell', 'input', 'tap', str((left+right)//2), str((top+bottom)//2))
                    time.sleep(2)
                    continue
            labels = ' '.join(n.get('text', '') + ' ' + n.get('content-desc', '')
                              for n in root.iter('node') if n.get('package') == package)
            details = 'Game nodes %d, label size %d, web views %d' % (
                sum(n.get('package') == package for n in nodes), len(labels),
                sum(n.get('class') == 'android.webkit.WebView' for n in nodes))
            if not any(n.get('class') == 'android.widget.ProgressBar' for n in nodes) and all(
                    word.lower() in labels.lower() for word in needles):
                # Allow the WebView compositor to present the first frame.
                time.sleep(1)
                success = True
                break
        except (ET.ParseError, subprocess.SubprocessError):
            pass
        time.sleep(2)
    (folder / (name + '.png')).write_bytes(call('exec-out', 'screencap', '-p'))
    if not success:
        print('Missing labels on', name, details)
        return False
    print('OK', name)
    return True


checks = [
    check('01-Login', ('Google', 'LinkedIn', 'GitHub')),
    check('02-Azure', ('Azure', 'Karten'), 'https://mvprush.m365.fm/de/cards/azure/'),
    check('03-Captain-Replay', ('Captain Replay',), 'https://mvprush.m365.fm/de/card/special-youtube/'),
    check('04-Duell', ('Google', 'LinkedIn', 'GitHub'), 'https://mvprush.m365.fm/de/play/'),
]
if not all(checks):
    raise SystemExit('Not all expected elements were visible')
