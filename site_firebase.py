"""Optional public browser Auth config. Disabled configurations emit no SDK integration."""
import json
from pathlib import Path
from urllib.parse import urlparse

ROOT=Path(__file__).resolve().parent

def browser_config(base,cv,path=None):
    path=Path(path) if path else ROOT/'data/firebase_web.json'
    if not path.exists():return None
    data=json.loads(path.read_text('utf-8'))
    if data.get('enabled') is not True:return None
    cfg=data.get('config',{})
    if cfg.get('projectId')!='m365-fm' or cfg.get('authDomain')!='m365-fm.firebaseapp.com' or not cfg.get('apiKey') or not cfg.get('appId'):
        raise ValueError('Firebase browser configuration is incomplete')
    url=urlparse(base)
    if url.scheme!='https' or url.username or url.password or url.path not in ('','/'):
        raise ValueError('Firebase assets require the configured HTTPS site origin')
    providers={p:data.get('providers',{}).get(p) is True for p in ('google','github','microsoft')}
    if not any(providers.values()):raise ValueError('Firebase needs at least one configured provider')
    public={key:cfg[key] for key in ('apiKey','authDomain','projectId','appId')}
    return {'config':public,'providers':providers,'module':base.rstrip('/')+'/assets/firebase-auth.js?v='+cv('assets/firebase-auth.js')}
