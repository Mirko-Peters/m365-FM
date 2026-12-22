import json
from pathlib import Path
import unittest
from unittest.mock import patch
from site_firebase import browser_config

class FirebaseWebConfigTests(unittest.TestCase):
    def config(self,data):
        with patch.object(Path,'exists',return_value=True), patch.object(Path,'read_text',return_value=json.dumps(data)):
            return browser_config('https://www.m365.fm',lambda _: 'fixture','fixture.json')
    def test_default_disabled_emits_nothing(self):
        self.assertIsNone(self.config({'enabled':False}))
    def test_enabled_config_is_public_fixed_project_and_provider_gated(self):
        result=self.config({'enabled':True,'providers':{'google':True},'config':{'projectId':'m365-fm','authDomain':'m365-fm.firebaseapp.com','apiKey':'public','appId':'public-app','private_key':'never-emit'}})
        self.assertEqual(result['providers'],{'google':True,'github':False,'microsoft':False})
        self.assertNotIn('private_key',result['config'])
        self.assertEqual(result['module'],'https://www.m365.fm/assets/firebase-auth.js?v=fixture')
    def test_missing_or_foreign_config_fails_build(self):
        for data in [{'enabled':True},{'enabled':True,'config':{'projectId':'foreign'}}]:
            with self.assertRaises(ValueError):self.config(data)

if __name__=='__main__':unittest.main()
