"""Optional public browser Auth config. Disabled configurations emit no SDK integration."""
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT=Path(__file__).resolve().parent

def browser_config(base,cv,path=None,*,for_test=False):
    path=Path(path) if path else ROOT/'data/firebase_web.json'
    if not path.exists():return None
    data=json.loads(path.read_text('utf-8'))
    if data.get('testPageEnabled' if for_test else 'enabled') is not True:return None
    cfg=data.get('config',{})
    if cfg.get('projectId')!='m365-fm' or cfg.get('authDomain')!='m365-fm.firebaseapp.com' or not cfg.get('apiKey') or not cfg.get('appId'):
        raise ValueError('Firebase browser configuration is incomplete')
    url=urlparse(base)
    if url.scheme!='https' or url.username or url.password or url.path not in ('','/'):
        raise ValueError('Firebase assets require the configured HTTPS site origin')
    providers={p:data.get('providers',{}).get(p) is True for p in ('google','github','microsoft')}
    if for_test:providers['microsoft']=False
    if not any(providers.values()):raise ValueError('Firebase needs at least one configured provider')
    public={key:cfg[key] for key in ('apiKey','authDomain','projectId','appId')}
    return {'config':public,'providers':providers,'module':base.rstrip('/')+'/assets/firebase-auth.js?v='+cv('assets/firebase-auth.js')}


def build_test_page(write,page,base,api,cv,path=None):
    """Explicitly gated, noindex test page; no community auto-auth integration."""
    settings=browser_config(base,cv,path,for_test=True)
    if settings is None:return False
    config=json.dumps({'api':api,'lang':'de','firebase':settings},ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    buttons=''.join(f'<button type="button" class="btn" data-action="{provider}"'+
                    ('' if settings['providers'][provider] else ' disabled')+
                    f'>Mit {label} anmelden'+('' if settings['providers'][provider] else ' (nicht freigegeben)')+'</button>'
                    for provider,label in (('google','Google'),('github','GitHub')))
    body=f'''<main class="wrap"><div id="firebase-check">
<h1>Firebase-Anmeldetest</h1>
<p>Testfunktion ausschließlich für vorhandene, ausdrücklich freigegebene Community-Konten. Kein Registrieren, Verknüpfen, Zusammenführen oder Löschen von Konten auf dieser Seite.</p>
<p>Die Anmeldung startet erst nach einem Klick. Verwende ein freigegebenes Testkonto.</p>
<p id="firebase-check-account">Kontostand noch nicht abgefragt.</p>
<div class="btns"><button type="button" class="btn" data-action="account">Kontostand abfragen</button>{buttons}
<button type="button" class="btn" data-action="renew">Sitzung erneuern</button>
<button type="button" class="btn" data-action="logout">Abmelden</button></div>
<p id="firebase-check-status" role="status" aria-live="polite">Bereit. Noch keine Anfrage ausgeführt.</p>
<noscript><p>Für diesen kontrollierten Anmeldetest ist JavaScript erforderlich.</p></noscript>
<script type="application/json" id="firebase-check-config">{config}</script>
<script type="module" src="{base.rstrip('/')}/assets/firebase-check.js?v={cv('assets/firebase-check.js')}"></script>
</div></main>'''
    write('firebase-check/index.html',page('de','Firebase-Anmeldetest','Kontrollierter Anmeldetest für freigegebene Community-Konten.',
          base.rstrip('/')+'/firebase-check/',body,noindex=True,og_type='website',share=False))
    return True
