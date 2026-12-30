// Contas no site, com o Firebase de ensaio: docs/ em 8124, auth em 9099, firestore em 8085
const{chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch({args:['--disable-features=LocalNetworkAccessChecks,PrivateNetworkAccessChecks,BlockInsecurePrivateNetworkRequests']});setTimeout(()=>{console.log('TEMPO');process.exit(1)},70000);let bad=0;const ok=(n,c)=>{if(!c)bad++;console.log(c?'ok':'FALHA',n)};
const novo=async(o={})=>{const c=await b.newContext({...devices['iPhone 14'],locale:'pt-PT',timezoneId:'Europe/Lisbon',serviceWorkers:'block',...o});await c.route('**/config.js',r=>r.fulfill({contentType:'text/javascript',body:"const FB={apiKey:'demo',projectId:'demo-foody',appId:'1:1:web:1',ensaio:true},RESP={nome:'Teste',contacto:'teste@exemplo.pt'};"}));await c.route('http://localhost:8124/',async r=>{const x=await r.fetch();r.fulfill({response:x,body:(await x.text()).replace("connect-src 'self'","connect-src 'self' http://127.0.0.1:9099 http://127.0.0.1:8085")})});const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{bad++;console.log('ERRO',e.stack.slice(0,400))});p.on('console',m=>{if(/Content Security/.test(m.text())){bad++;console.log(m.text().slice(0,200))}});await p.goto('http://localhost:8124/');await p.waitForTimeout(500);p.c=c;return p};
const W=(p,f,a)=>p.waitForFunction(f,a,{timeout:9000}).then(()=>true,()=>false),fim=p=>W(p,()=>{const x=JSON.parse(localStorage['ementa-conta']||'null');return x&&!x.f&&x.q&&!Object.keys(x.d).length}),M=`a${Date.now()}@exemplo.pt`,PW='Couve-lombarda7';
const entra=async(p,m,pw,criar,junta=true)=>{await p.evaluate(c=>ACT.conta(c),criar?'criar':'entrar');await p.fill('#cem',m);await p.fill('#cpw',pw);if(!junta)await p.uncheck('#cju');if(criar){await p.check('#cac');await p.check('#cid')}await p.click('#sheet .main')};
const A=await novo();ok('não carrega a nuvem sem conta',!await A.evaluate(()=>!!window.liga));
await A.evaluate(()=>{fill();const s=today();put({['h:'+s+':a']:{k:612,p:30},['y:'+s]:71.5,['b:'+s+'-1']:{s:'cont',t:43.2}})});
await A.evaluate(()=>ACT.conta('criar'));await A.waitForTimeout(400);await A.screenshot({path:'vis/ct1.png',fullPage:true});
await A.fill('#cem',M);await A.fill('#cpw',PW);await A.click('#sheet .main');await A.waitForTimeout(200);ok('exige autorização',/dois vistos/.test(await A.innerText('#cerr')));
await A.check('#cac');await A.check('#cid');await A.click('#sheet .main');ok('cria e guarda',await fim(A));ok('tutorial ao criar conta',/Passo 1 de 10/.test(await A.innerText('#sheet')));
await A.evaluate(()=>ACT.conta());await A.waitForTimeout(500);ok('mostra estado',/Guardado na conta hoje/.test(await A.innerText('#sheet')));await A.screenshot({path:'vis/ct2.png'});
const B=await novo();await entra(B,M,'errada-errada');await B.waitForTimeout(800);ok('palavra-passe errada',/não estão certos/.test(await B.innerText('#cerr')));
await B.fill('#cpw',PW);await B.click('#sheet .main');ok('sem tutorial ao entrar',!await B.evaluate(()=>!!document.querySelector('.tut')&&$('dlg').open));ok('segundo aparelho',await fim(B)&&await W(B,()=>val('y:'+today())==71.5&&Object.keys(S).filter(k=>k[0]=='p').length>5));
await B.evaluate(()=>{put({['y:'+today()]:70.9})});await B.waitForTimeout(3300);ok('B guarda',await fim(B));
await A.evaluate(()=>{close();put({'s:goal':1900})});await A.waitForTimeout(3300);ok('A recebe de B',await W(A,()=>val('y:'+today())==70.9));await fim(A);
await B.evaluate(()=>ACT.sincr());ok('B recebe de A',await W(B,()=>val('s:goal')==1900));
// Os dois mudam o mesmo documento ao mesmo tempo
await Promise.all([A.evaluate(()=>put({'x:aa':{n:'pão'}})),B.evaluate(()=>put({'x:bb':{n:'leite'}}))]);await A.waitForTimeout(3600);await fim(A);await fim(B);await Promise.all([A,B].map(p=>p.evaluate(()=>ACT.sincr())));ok('mudanças simultâneas',await W(A,()=>val('x:aa')&&val('x:bb'))&&await W(B,()=>val('x:aa')&&val('x:bb')));
// Sem internet
await B.c.setOffline(true);await B.evaluate(()=>put({'x:cc':{n:'sal'}}));await B.waitForTimeout(3600);ok('fica por guardar',await B.evaluate(()=>Object.keys(JSON.parse(localStorage['ementa-conta']).d).length>0&&!!val('x:cc')));await B.evaluate(()=>ACT.sair());await B.waitForTimeout(500);ok('avisa antes de sair',/perdes o que falta/.test(await B.innerText('#sheet')));await B.screenshot({path:'vis/ct3.png'});await B.c.setOffline(false);ok('guarda quando volta',await fim(B));
await B.reload();await B.waitForTimeout(300);ok('com sessão, sem pop-up',!await B.evaluate(()=>$('dlg').open));ok('continua depois de reabrir',await fim(B)&&await B.evaluate(()=>!!val('x:cc')));
// Sair e entrar outra pessoa no mesmo telemóvel
await B.evaluate(()=>{close();ACT.sair()});await W(B,()=>!localStorage['ementa-conta']);await B.waitForTimeout(900);ok('sair limpa o telemóvel',await B.evaluate(()=>!Object.keys(S).length));
await entra(B,'b'+M,PW,true);await fim(B);await B.evaluate(()=>ACT.sincr());await B.waitForTimeout(500);ok('outra pessoa não vê nada',await B.evaluate(()=>!val('y:'+today())&&!val('x:aa')));
// Entrar sem juntar
const C=await novo();await C.evaluate(()=>put({['y:'+today()]:99,'x:zz':{n:'gelado'}}));await entra(C,M,PW,false,false);await fim(C);ok('sem juntar, fica o da conta',await W(C,()=>val('y:'+today())==70.9&&!val('x:zz')));
await C.evaluate(()=>ACT.histo());await C.waitForTimeout(300);await C.click('.hd summary');const h=await C.innerText('#sheet');ok('histórico',/612 kcal/.test(h)&&/70,9 kg/.test(h)&&/43,20/.test(h));await C.screenshot({path:'vis/ct4.png'});
// Apagar
await C.evaluate(()=>ACT.apagac());await C.fill('#cpw','nao-e-esta');await C.check('#cce');await C.click('#sheet .main');await C.waitForTimeout(700);ok('apagar pede a palavra-passe',/não estão certos/.test(await C.innerText('#cerr')));await C.fill('#cpw',PW);await C.click('#sheet .main');await W(C,()=>!localStorage['ementa-conta']);await C.waitForTimeout(700);ok('conta apagada',await C.evaluate(()=>!Object.keys(S).length));
const f=await(await fetch('http://127.0.0.1:8085/v1/projects/demo-foody/databases/(default)/documents:runQuery',{method:'POST',headers:{Authorization:'Bearer owner','content-type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'dados',allDescendants:true}]}})})).json();ok('nada da pessoa na nuvem',!JSON.stringify(f).includes('70.9'));
await A.evaluate(()=>{close();put({'x:dd':{n:'mel'}})});await A.waitForTimeout(4200);ok('outro aparelho não volta a gravar',await A.evaluate(()=>JSON.parse(localStorage['ementa-conta']).f==1&&!!val('x:dd')));
await entra(C,M,PW);await C.waitForTimeout(700);ok('já não entra',/não estão certos/.test(await C.innerText('#cerr')));
await C.evaluate(()=>ACT.privac());await C.waitForTimeout(300);await C.screenshot({path:'vis/ct5.png'});
console.log(bad,'falhas');process.exit(bad?1:0)})()
