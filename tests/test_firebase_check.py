import ast
import html
import json
from pathlib import Path
import re
import unittest
from unittest.mock import patch

from site_firebase import browser_config,build_test_page

ROOT=Path(__file__).resolve().parent.parent


class FirebaseCheckTests(unittest.TestCase):
    def settings(self,**flags):
        return {'config':{'projectId':'m365-fm','authDomain':'m365-fm.firebaseapp.com','apiKey':'public','appId':'public-app',
                          'private_key':'never expose'},'providers':{'google':True,'github':False,'microsoft':True},**flags}

    def render(self,data):
        output={};calls=[]
        # Exercise the actual generator's main-landmark transform as well.
        tree=ast.parse((ROOT/'generate_site.py').read_text('utf-8'))
        node=next(n for n in tree.body if isinstance(n,ast.FunctionDef) and n.name=='single_main')
        scope={'re':re,'html':html}
        exec(compile(ast.Module(body=[node],type_ignores=[]),'generate_site.py','exec'),scope)
        def page(*args,**kwargs):
            calls.append((args,kwargs))
            return scope['single_main'](args[4])
        with patch.object(Path,'exists',return_value=True),patch.object(Path,'read_text',return_value=json.dumps(data)):
            result=build_test_page(lambda path,body:output.update({path:body}),page,'https://www.m365.fm','https://api-dub.m365.fm',lambda _: 'version','fixture.json')
            normal=browser_config('https://www.m365.fm',lambda _: 'version','fixture.json')
        return result,output,calls,normal

    def test_test_page_requires_its_own_explicit_flag(self):
        for data in [self.settings(enabled=False),self.settings(enabled=True),self.settings(enabled=False,testPageEnabled=False)]:
            result,output,calls,_=self.render(data)
            self.assertFalse(result);self.assertEqual(output,{});self.assertEqual(calls,[])
        real=json.loads((ROOT/'data/firebase_web.json').read_text('utf-8'))
        self.assertIsInstance(real['enabled'],bool);self.assertIsInstance(real['testPageEnabled'],bool)

    def test_enabled_test_page_keeps_general_login_off_and_only_exports_public_config(self):
        result,output,calls,normal=self.render(self.settings(enabled=False,testPageEnabled=True))
        self.assertTrue(result);self.assertIsNone(normal)
        self.assertEqual(list(output),['firebase-check/index.html'])
        body=output['firebase-check/index.html'];args,kwargs=calls[0]
        self.assertTrue(kwargs['noindex']);self.assertFalse(kwargs['share'])
        self.assertEqual(args[3],'https://www.m365.fm/firebase-check/')
        self.assertIn('<main id="main" class="wrap"><div id="firebase-check">',body)
        self.assertNotIn('private_key',body);self.assertNotIn('never expose',body)
        self.assertNotIn('community.js',body);self.assertNotIn('gstatic.com',body)
        self.assertIn('data-action="github" disabled',body)
        config=json.loads(re.search(r'id="firebase-check-config">(.*?)</script>',body,re.S)[1])
        self.assertEqual(config['firebase']['providers'],{'google':True,'github':False,'microsoft':False})
        self.assertEqual(config['firebase']['module'],'https://www.m365.fm/assets/firebase-auth.js?v=version')
        self.assertEqual(set(re.findall(r'data-action="([^"]+)"',body)),{'account','google','github','renew','logout'})

    def test_config_escaping_and_generator_integration(self):
        data=self.settings(enabled=False,testPageEnabled=True);data['config']['apiKey']='public</script><img src=x>'
        _,output,_,_=self.render(data)
        self.assertNotIn('</script><img',output['firebase-check/index.html'])
        tree=ast.parse((ROOT/'generate_site.py').read_text('utf-8'))
        calls=[n for n in ast.walk(tree) if isinstance(n,ast.Call) and isinstance(n.func,ast.Attribute) and n.func.attr=='build_test_page']
        self.assertEqual(len(calls),1)
        self.assertEqual([n.id for n in calls[0].args],['write','page','BASE','COMMUNITY_API','_cv'])


if __name__=='__main__':unittest.main()
