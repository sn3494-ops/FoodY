// trocar uma refeição com um toque
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();setTimeout(()=>process.exit(1),55000);let bad=0;const ok=(n,c)=>{if(!c)bad++;console.log(c?'ok':'FALHA',n)};
for(const dk of['light','dark']){const p=await(await b.newContext({viewport:{width:360,height:780},colorScheme:dk,timezoneId:'Europe/Lisbon'})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>{bad++;console.log('ERRO',e.stack.slice(0,300))});
await p.goto('http://localhost:8123/');await p.waitForTimeout(1200);
await p.evaluate(()=>{put({'s:tip':['peixe','sopa'],'s:conf':{as:'r',js:'r'},'G:x':{k:'verm',o:'max',v:1}});off=7;fill(true);off=0;const d=iso(plus(new Date(),1)),i=[...recipes()].filter(([,r])=>isMain(r)&&allowed(r,d+':a')).map(x=>x[0]);put({['p:'+d+':a']:i[0],['p:'+d+':j']:i[1],['p:'+iso(plus(new Date(),2))+':a']:i[1]});doff=1;draw()});
const st=k=>p.evaluate(k=>val(k),k),d=await p.evaluate(()=>iso(plus(new Date(),1))),d2=await p.evaluate(()=>iso(plus(new Date(),2)));
const S0=await p.evaluate(()=>Object.fromEntries(Object.keys(S).filter(k=>k[0]=='p').map(k=>[k,S[k].v])));
const bt=p.locator(`#diary [data-a=troca][data-v="${d}:a"]`);const V=[await st(`p:${d}:a`)];await bt.click();V.push(await st(`p:${d}:a`));if(dk=='light')console.log((await p.innerText('#toast')).replace(/\n/g,' '));await p.waitForTimeout(500);await p.screenshot({path:`vis/tr_${dk}1.png`});
const S1=await p.evaluate(()=>Object.fromEntries(Object.keys(S).filter(k=>k[0]=='p').map(k=>[k,S[k].v])));ok('só muda essa refeição',Object.keys(S1).filter(k=>S1[k]!=S0[k]).join()==`p:${d}:a`);ok('foco no botão',await p.evaluate(()=>document.activeElement.dataset.a)=='troca');
await p.click('[data-a=undo]');ok('anular',await st(`p:${d}:a`)==V[0]);
for(let i=0;i<8;i++){await bt.click();V.push(await st(`p:${d}:a`))}ok('não repete em 9 toques',new Set(V).size==V.length);
ok('gostos e tempo respeitados',await p.evaluate(V=>V.slice(1).every(i=>allowed(recipes().get(i),iso(plus(new Date(),1))+':a')),V));
ok('calorias parecidas',await p.evaluate(s=>{const k=rk(slotR(s)).k*dose(s);return k>450&&k<950},d+':a'));
await p.click(`#diary [data-a=troca][data-v="${d}:j"]`);const j=await st(`p:${d}:j`);ok('sobras acompanham o jantar',j==await st(`p:${d2}:a`)&&/sobras/.test(await p.innerText('#toast')));
// regra de máximo
ok('regra de máximo',await p.evaluate(()=>{const w=iso(plus(monday(plus(new Date(),7)),2))+':a',v=[...recipes()].find(([,r])=>RCAT.verm.t(r)&&isMain(r))[0];put({['p:'+w.slice(0,10)+':j']:v});for(let i=0;i<25;i++){troca(w);if(RCAT.verm.t(slotR(w)))return false}return true}));
// comida já comida não tem botão
await p.evaluate(d=>put({['h:'+d+':a']:{k:600}}),d);ok('comida não se troca',!await bt.count());await p.evaluate(d=>put({['h:'+d+':a']:null}),d);
await p.click('nav [data-v=semana]');await p.click('[data-a=wk][data-v="7"]');const w=p.locator('#days [data-a=troca]');ok('botões na semana',await w.count()>20);const bb=await w.first().boundingBox();ok('alvo 44',bb.width>=44&&bb.height>=44);const s=await w.nth(2).getAttribute('data-v'),x=await st('p:'+s);await w.nth(2).click();ok('troca o lanche',await st('p:'+s)!=x);await p.locator('#days .day').nth(1).scrollIntoViewIfNeeded();await p.waitForTimeout(500);await p.screenshot({path:`vis/tr_${dk}2.png`});
await p.locator('#days .slot[data-a=open]').nth(1).click();const t0=await p.innerText('#sheet h2');await p.click('#sheet [data-a=troca]');ok('na folha',await p.innerText('#sheet h2')!=t0);await p.locator('#sheet .bar').last().scrollIntoViewIfNeeded();await p.screenshot({path:`vis/tr_${dk}3.png`});
await p.evaluate(()=>{put({'s:tip':Object.keys(TIPOS)});});await p.keyboard.press('Escape');ok('largura',await p.evaluate(()=>document.documentElement.scrollWidth)<=360)}
console.log(bad,'falhas');process.exit(bad?1:0)})()
