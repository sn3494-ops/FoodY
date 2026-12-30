const{chromium}=require('playwright'),mock=require('./mock.js');(async()=>{const b=await chromium.launch();setTimeout(()=>{console.log('TEMPO');process.exit(1)},80000);const pages=[],D=await mock.db(pages);const w=t=>new Promise(r=>setTimeout(r,t));
const mk=async uid=>{const c=await b.newContext({viewport:{width:360,height:780}}),p=await c.newPage();p.on('pageerror',e=>console.log('ERRO',uid,e.stack.slice(0,300)));p.setDefaultTimeout(4000);await D.add(p);await p.addInitScript(mock({uid}));await p.goto('http://localhost:8123/');await w(1500);pages.push(p);return p};
// estado antigo, tudo em main, com 380 dias de registos
const old={},t=new Date(),iso=d=>d.toISOString().slice(0,10);for(let i=0;i<380;i++){const d=new Date(t);d.setDate(d.getDate()-i);for(const m of'baj')old['d:'+iso(d)+':'+m+i]={v:{n:'arroz com frango e salada',m,k:500,p:30,c:50,f:12},t:i+1}}old['s:goal']={v:2100,t:5};old['b:'+iso(t)+'-a']={v:{s:'cont',t:40},t:5};
D.M.set('data/users/u_a/main',{j:JSON.stringify(old)});console.log('antigo KB',Math.round(JSON.stringify(old).length/1024));
const A=await mk('u_a');await w(6000);const ks=[...D.M.keys()].filter(k=>k.includes('u_a'));console.log('docs',ks.length,'maior KB',Math.max(...ks.map(k=>JSON.stringify(D.M.get(k)).length))/1024|0,'main',Object.keys(JSON.parse(D.M.get('data/users/u_a/main').j)));
console.log('total registos',ks.flatMap(k=>Object.keys(JSON.parse(D.M.get(k).j))).length,Object.keys(old).length);
const A2=await mk('u_a');await A.evaluate(()=>{off=7;fill();put({'x:zz':{n:'pilhas',d:false}})});await w(3500);await A2.evaluate(()=>{off=7;draw()});await w(300);
const st=p=>p.evaluate(()=>JSON.stringify(Object.keys(S).sort().map(k=>[k,S[k].v])));console.log('iguais',await st(A)==await st(A2));
await A2.evaluate(()=>put({'x:zz':{n:'pilhas',d:true},'s:goal':1900}));await A.evaluate(()=>put({'x:yy':{n:'velas',d:false}}));await w(4000);console.log('iguais depois',await st(A)==await st(A2),await A.evaluate(()=>[val('s:goal'),val('x:zz').d,val('x:yy').n]));
await A2.close();pages.splice(1,1);
// casa
await A.evaluate(()=>{off=0;fill();casa()});await A.click('[data-a=casaon]');await w(4500);const shared=[...D.M.keys()].filter(k=>!k.startsWith('data/'));console.log('partilhado',shared.length,shared.slice(0,4));
const txt=JSON.stringify(shared.map(k=>D.M.get(k)));console.log('sem dados privados',!/kcal|goal|1900|arroz com frango e salada/.test(txt));
const B=await mk('u_b');await B.click('nav [data-v=lista]');await w(500);const n=await B.locator('#casa .item').count();console.log('convidado vê',n,'itens');await B.screenshot({path:'shots/convid.png'});
const nm=(await B.locator('#casa .item span').first().innerText());await B.locator('#casa .item').first().click();await B.fill('#gan','bolo de anos');await B.press('#gan','Enter');await w(4500);
console.log('dono recebe',nm,await A.evaluate(n=>{const L=shopping();return[L.find(x=>cap(x.n)==n)?.on,!!L.find(x=>x.n=='bolo de anos')]},nm.split('\n')[0]));
await A.evaluate(()=>{const x=shopping().find(x=>x.n=='bolo de anos');ACT.tick(x.key,{getAttribute:()=>'false',dataset:{q:1}})});await w(4500);console.log('convidado vê riscado',await B.locator('#casa .item.on',{hasText:'Bolo de anos'}).count());
await A.evaluate(()=>casa());await A.locator('#vof .main').click();await w(500);await A.screenshot({path:'shots/voto.png'});await B.locator('#casav [data-a=votar]').nth(1).click();await w(500);const opt=(await A.locator('#casav [data-a=votar]').nth(1).innerText());await A.locator('#sheet [data-a=votofim]').click();await w(500);console.log('voto',opt,'=>',await A.evaluate(()=>slotR(VT.s).n),'| convidado sem voto',await B.locator('#casav .tip').count());
console.log('B privado',await B.evaluate(()=>[!!S['s:goal'],Object.keys(S).length]));
await A.evaluate(()=>casa());await A.click('[data-a=casaoff]');await w(2500);console.log('desligada',[...D.M.keys()].filter(k=>k.startsWith('lista/')||k=='casa/ementa').length,'convidado',await B.locator('#casa').isVisible());process.exit(0)})()
