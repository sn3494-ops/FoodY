// Sem internet: copia docs/ para uma pasta temporária e serve-a em 8125, para simular uma versão nova
const{chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path');(async()=>{const T=fs.mkdtempSync(path.join(os.tmpdir(),'ementa-'));fs.cpSync(__dirname+'/../docs',T,{recursive:true});let vivo=true;
const M={html:'text/html',js:'text/javascript',json:'application/json',woff2:'font/woff2',png:'image/png',webmanifest:'application/manifest+json'},sv=http.createServer((q,s)=>{if(!vivo)return q.socket.destroy();let f=path.join(T,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){s.statusCode=404;return s.end()}s.setHeader('Content-Type',M[f.split('.').pop()]||'text/plain');s.setHeader('Cache-Control','max-age=0');s.end(d)})}).listen(8125);
const b=await chromium.launch();const fecha=n=>{fs.rmSync(T,{recursive:true,force:true});process.exit(n)};setTimeout(()=>{console.log('TEMPO');fecha(1)},50000);let bad=0;const ok=(n,c)=>{if(!c)bad++;console.log(c?'ok':'FALHA',n)};
const c=await b.newContext({...devices['iPhone 14'],locale:'pt-PT',timezoneId:'Europe/Lisbon'}),p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>{bad++;console.log('ERRO',e.stack.slice(0,300))});const U='http://localhost:8125/',W=(f,a)=>p.waitForFunction(f,a,{timeout:9000}).then(()=>true,()=>false);
await p.goto(U);ok('prepara-se sozinho',await W(()=>!!navigator.serviceWorker.controller));await p.evaluate(()=>{close();fill()});const n=await p.evaluate(()=>shopping().length);
const novaV=x=>{fs.appendFileSync(T+'/mais.js',`\nwindow.VX=${x};`);fs.writeFileSync(T+'/sw.js',fs.readFileSync(T+'/sw.js','utf8').replace(/ementa-[^']+'/,`ementa-t${x}'`))};
// Servidor em baixo
vivo=false;await p.goto(U);await p.waitForTimeout(900);ok('abre sem rede',await p.evaluate(()=>started)&&await p.evaluate(()=>shopping().length)==n);ok('letras e preços',await p.evaluate(()=>document.fonts.check('700 20px Gabarito')&&Object.keys(SEED).length>2));
await p.evaluate(()=>{close();ACT.loja()});await p.locator('.ljr').first().click();ok('risca sem rede',await p.evaluate(()=>shopping().some(x=>x.on&&!x.home)));await p.goto(U+'index.html');await p.waitForTimeout(500);ok('ficou riscado',await p.evaluate(()=>shopping().some(x=>x.on&&!x.home)));ok('nuvem guardada',await p.evaluate(async()=>(await fetch('nuvem.js')).ok));ok('outros ficheiros falham',await p.evaluate(()=>fetch('naoexiste.txt').then(()=>false,()=>true)));
await p.evaluate(()=>{close();ACT.semnet()});await p.screenshot({path:'vis/off1.png'});
// Versão nova: entra sozinha ao abrir
vivo=true;novaV(2);await p.goto(U);ok('versão nova entra ao abrir',await W(()=>window.VX==2));ok('só uma cópia guardada',await p.evaluate(async()=>(await caches.keys()).length)==1);
// Com a pessoa a usar, só avisa
await p.waitForTimeout(500);await p.evaluate(()=>close());await p.mouse.click(5,300);novaV(3);await p.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r.update()));ok('a meio só avisa',await W(()=>/versão nova/.test($('nvb').textContent)&&!$('nvb').hidden)&&await p.evaluate(()=>window.VX==2));await p.screenshot({path:'vis/off2.png'});await p.click('[data-a=recarrega]');ok('atualiza ao tocar',await W(()=>window.VX==3));
// Transferência falhada não estraga a que está
novaV(4);fs.rmSync(T+'/nutri.js');await p.goto(U);await p.waitForTimeout(1500);ok('cópia incompleta não entra',await p.evaluate(()=>window.VX==3&&started));
console.log(bad,'falhas');fecha(bad?1:0)})()
