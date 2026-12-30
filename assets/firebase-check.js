// Controlled test surface. The shared auth client and Firebase SDK load only after a click.
export function mountFirebaseCheck(root,config,options={}) {
  const send=options.send||fetch,loadClient=options.loadClient||(()=>import(config.firebase.module));
  const account=root.querySelector('#firebase-check-account'),status=root.querySelector('#firebase-check-status');
  const buttons=[...root.querySelectorAll('button[data-action]')];
  let clientPromise=null,busy=false;
  const provider=name=>name==='google'||name==='github';
  const enabled=name=>!provider(name)||config.firebase.providers[name]===true;
  const message=error=>({
    'auth/popup-closed-by-user':'Anmeldung abgebrochen. Du kannst es erneut versuchen.',
    'auth/cancelled-popup-request':'Anmeldung abgebrochen. Du kannst es erneut versuchen.',
    'auth/popup-blocked':'Bitte das Anmeldefenster erlauben und erneut versuchen.',
    'firebase_test_not_allowed':'Dieses Konto ist nicht für den Test freigegeben. Bitte ein freigegebenes Testkonto verwenden.',
    'firebase_test_not_configured':'Der kontrollierte Test ist noch nicht verfügbar. Bitte die Testfreigabe prüfen lassen.',
    'provider_not_enabled':'Dieser Anmeldeanbieter ist noch nicht für den Test verfügbar.',
    'registration_required':'Für diesen Anbieter ist kein vorhandenes Community-Konto hinterlegt.',
    'fresh':'Die Sitzung kann nicht erneuert werden. Bitte ausdrücklich erneut anmelden.',
    'account_changed':'Der Kontostand hat sich geändert. Bitte ausdrücklich erneut anmelden.',
  }[error?.code]||'Der Vorgang ist derzeit nicht möglich. Bitte erneut versuchen.');
  function setBusy(value){
    busy=value;root.setAttribute('aria-busy',String(value));
    for(const button of buttons)button.disabled=value||!enabled(button.dataset.action);
  }
  function getClient(){
    if(!clientPromise)clientPromise=loadClient().then(module=>module.createFirebaseClient(config.firebase,{api:config.api,lang:config.lang||'de'}))
      .catch(error=>{clientPromise=null;throw error;});
    return clientPromise;
  }
  async function showAccount(){
    const response=await send(config.api+'/api/me',{credentials:'include',cache:'no-store',signal:AbortSignal.timeout(15000)});
    if(response.status===401){account.textContent='Aktuell nicht angemeldet.';return;}
    if(!response.ok)throw Error('account_unavailable');
    const data=await response.json(),user=data?.user;
    if(user==null){account.textContent='Aktuell nicht angemeldet.';return;}
    if(!Number.isSafeInteger(user.id)||user.id<1)throw Error('account_unavailable');
    account.textContent='Community-Konto: '+(typeof user.name==='string'?user.name:'Ohne Namen')+' · ID '+user.id;
  }
  async function run(action){
    if(busy||!['account','google','github','renew','logout'].includes(action)||!enabled(action))return;
    setBusy(true);status.textContent='Vorgang läuft …';
    try{
      let done='Kontostand aktualisiert.';
      if(action!=='account'){
        const client=await getClient();
        if(provider(action)){await client.signIn(action);done='Anmeldung erfolgreich.';}
        else if(action==='renew')done=await client.renew()?'Sitzung erneuert.':'Keine erneuerbare Testsitzung vorhanden. Bitte ausdrücklich anmelden.';
        else{await client.logout();done='Abgemeldet.';}
      }
      await showAccount();status.textContent=done;
    }catch(error){account.textContent='Kontostand bitte erneut abfragen.';status.textContent=message(error);}
    finally{setBusy(false);}
  }
  for(const button of buttons)button.addEventListener('click',()=>{void run(button.dataset.action);});
  setBusy(false);
  return {run};
}

if(typeof document!=='undefined'){
  const root=document.getElementById('firebase-check'),data=document.getElementById('firebase-check-config');
  if(root&&data){
    try{mountFirebaseCheck(root,JSON.parse(data.textContent));}
    catch{root.querySelector('#firebase-check-status').textContent='Der kontrollierte Test ist noch nicht verfügbar.';}
  }
}
