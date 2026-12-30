const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const errs=[];
const mk=async(o={})=>{const c=await b.newContext({viewport:{width:360,height:780},...o});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));return p};
const p=await mk();const U='http://localhost:8123/index.html';
// dados antigos (v2): entradas só com calorias
await p.goto(U);await p.evaluate(()=>{const d=new Date(),i=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;const y=new Date();y.setDate(y.getDate()-1);localStorage.setItem('ementa-v1',JSON.stringify({['d:'+i(y)+':aa']:{v:{n:'1 maçã',k:83,m:'l'},t:1},'s:people':{v:2,t:1},'e:cont:leite':{v:{p:.5,q:1000,u:'ml',d:i(d)},t:1}}))});
await p.reload();await p.waitForTimeout(900);
const w=async n=>{const o=await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('main').scrollWidth,document.querySelector('dialog').scrollWidth]);if(Math.max(...o)>360)console.log('LARGURA',n,o);await p.screenshot({path:`s_${n}.png`})};
const tab=async t=>{await p.click(`nav [data-v=${t}]`);await p.waitForTimeout(120)};
await tab('semana');await p.click('[data-a=wk][data-v="7"]');await p.click('[data-a=fill]');await p.waitForTimeout(200);await w('semana');
console.log(await p.innerText('#wsum'));
await p.locator('.slot[data-a=open]').nth(1).click();await w('vista');await p.click('[data-a=lock]');const nm=await p.innerText('.top h2');console.log('vista',nm,(await p.innerText('.figs')).replace(/\n/g,' '));
const sw=await p.locator('#swap option').count();await p.selectOption('#swap',{index:2});await p.waitForTimeout(100);console.log('swap',sw,await p.innerText('#toast'));await p.click('[data-a=undo]');
await p.click('[data-a=weekm]');await w('opcoes');await p.click('[data-a=redo]');await p.waitForTimeout(100);console.log('fixa mantém',(await p.innerText('#days')).includes(nm));
await p.locator('[data-a=day]').first().click();await w('dia');await p.selectOption('#cpday',{index:1});await p.waitForTimeout(100);console.log(await p.innerText('#toast'));
await tab('lista');await w('lista');console.log((await p.innerText('#ltot')).replace(/\n/g,' '));
await p.locator('.pr').nth(2).click();await w('item');await p.click('[data-a=pantry]');await p.waitForTimeout(100);console.log(await p.innerText('#toast'));
await p.click('[data-a=buy]');await p.fill('#bt','54,30');await p.click('#bf .main');await p.waitForTimeout(100);console.log((await p.innerText('#spent')).replace(/\n/g,' '));
await p.fill('#extra','2 detergente loiça');await p.keyboard.press('Enter');await p.waitForTimeout(150);
await tab('precos');await w('precos');console.log((await p.innerText('#shop')).slice(0,700));await p.locator('#cmp').scrollIntoViewIfNeeded();await p.evaluate(()=>document.querySelector('main').scrollTop=650);await w('tabela');console.log((await p.innerText('tfoot')).replace(/\s+/g,' '));
const na=await p.evaluate(()=>[...document.querySelectorAll('#cmp tbody tr')].map(r=>r.innerText.replace(/\s+/g,' ')));console.log(na.join('\n'));
if(await p.locator('#shop [data-a=pair]').count()){await p.click('#shop [data-a=pair]');await tab('lista');console.log('par',(await p.innerText('#ltot')).replace(/\n/g,' '))}
await tab('precos');await p.click('[data-a=seg][data-v=c]');const t0=Date.now();await p.fill('#cq','café moído');await p.waitForTimeout(150);await w('catalogo');console.log((await p.innerText('#cres')).slice(0,500));
await p.locator('#cres .rec').first().click();await w('produto');await p.click('[data-a=addprod]');await p.waitForTimeout(100);await tab('lista');console.log('café na lista',(await p.innerText('#items')).toLowerCase().includes('café'));
await tab('hoje');await p.click('[data-a=what]');await w('comer');console.log((await p.innerText('#pr')).slice(0,300));await p.click('[data-a=flt][data-v=prot]');await p.waitForTimeout(80);console.log((await p.innerText('#pr')).slice(0,160));await p.locator('#pr .rec').first().click();await p.waitForTimeout(100);await p.locator('.eat').first().click();
await p.locator('[data-a=log]').last().click();await w('alimento');await p.fill('#ln','1 maçã');await p.click('#lf .main');await p.waitForTimeout(100);await w('hoje');console.log((await p.innerText('#macros')).replace(/\n/g,' '));
await p.evaluate(()=>ACT.settings());await w('def');await p.selectOption('#diet','veg');await p.check('#allac');await p.fill('#budget','60');await p.locator('#budget').blur();await p.selectOption('#prio','barato');await p.click('[data-a=close]');
await tab('receitas');await p.evaluate(()=>document.getElementById('filt').open=true);await p.selectOption('#rty','ok');await w('receitas');console.log(await p.innerText('#rcount'));
await tab('semana');await p.click('[data-a=weekm]');await p.click('[data-a=redo]');await p.waitForTimeout(100);console.log(await p.innerText('#toast'),(await p.locator('#days .slot span').allInnerTexts()).map(x=>x.split('\n')[0]).join(' | '));
const st=await p.evaluate(()=>localStorage.getItem('ementa-v1').length);await p.reload();await p.waitForTimeout(700);await tab('lista');console.log('após recarregar',(await p.innerText('#ltot')).replace(/\n/g,' '),st);await w('fim');
await p.evaluate(()=>document.documentElement.dataset.theme='dark');await tab('precos');await w('escuro');
console.log('ERROS',errs);await b.close()})()
