const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();setTimeout(()=>process.exit(1),55000);let bad=0;const ok=(n,c)=>{if(!c)bad++;console.log(c?'ok':'FALHA',n)};
for(const dk of['light','dark']){const p=await(await b.newContext({viewport:{width:360,height:780},colorScheme:dk})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>{bad++;console.log('ERRO',e.stack.slice(0,300))});
await p.goto('http://localhost:8123/');await p.waitForTimeout(1200);const v=k=>p.evaluate(k=>val(k),k);
await p.evaluate(()=>{off=7;fill()});const pl=()=>p.evaluate(()=>{const o={as:'',js:'',af:'',jf:''};for(const k in S)if(k[0]=='p'&&S[k].v&&/[aj]$/.test(k)&&recipes().get(S[k].v)){const s=k.slice(2),d=dateOf(s).getDay();o[s.slice(11)+(d&&d<6?'s':'f')]+=velDe(recipes().get(S[k].v))}return o});
const a0=await pl(),n0=Object.values(a0).join('').length;
await p.click('nav [data-v=semana]');await p.click('[data-a=weekm]');await p.click('#sheet [data-a=conf]');await p.screenshot({path:`vis/v_${dk}1.png`});await p.click('[data-a=cfp][data-v="1"]');await p.screenshot({path:`vis/v_${dk}2.png`});
ok('largura',await p.evaluate(()=>$('dlg').scrollWidth<=$('dlg').clientWidth));await p.click('[data-a=cfok]');await p.waitForTimeout(200);console.log((await p.innerText('#toast')).replace(/\n/g,' '));
let a=await pl();console.log(JSON.stringify(a0),JSON.stringify(a));ok('troca o que não serve',/^r+$/.test(a.as+a.js)&&/^[ml]+$/.test(a.af+a.jf)&&Object.values(a).join('').length==n0);
await p.click('[data-a=undo]');ok('anular repõe',!(await v('s:conf'))&&JSON.stringify(await pl())==JSON.stringify(a0));
await p.evaluate(()=>{put({'s:conf':{as:'r',js:'r',af:'l',jf:'l'}});fill(true)});a=await pl();ok('planear respeita '+JSON.stringify(a),/^r+$/.test(a.as+a.js)&&/^l+$/.test(a.af+a.jf));
await p.evaluate(()=>{put({'s:conf':{js:'l',as:'r'},'s:left':'5'});fill(true)});a=await pl();ok('sobras lentas ao almoço '+a.as,/l/.test(a.as));
await p.evaluate(()=>{confS()});for(const k of['r','m'])ok('lembra '+k,await p.getAttribute(`[data-k=as][data-v=${k}]`,'aria-pressed')==String(k=='r'));await p.click('[data-k=as][data-v=r]');ok('não deixa vazio',await p.getAttribute('[data-k=as][data-v=r]','aria-pressed')=='true');await p.click('.fc');
ok('limite antigo',await p.evaluate(()=>{put({'s:conf':null,'s:maxt':20});const x=JSON.stringify(conf());put({'s:maxt':null});return x})=='{"as":"r","js":"r"}');
// trocar prato
await p.evaluate(()=>{put({'s:conf':{js:'r'}});pick(iso(plus(monday(plus(new Date(),7)),1))+':j')});let t=await p.locator('#pr .rec').allInnerTexts();ok('sugestões só rápidas',t.length>5&&t.every(x=>/rápida/.test(x)));await p.click('[data-a=flt][data-v=lenta]');t=await p.locator('#pr .rec').allInnerTexts();ok('filtro lenta',t.length>5&&t.every(x=>/lenta/.test(x)));await p.screenshot({path:`vis/v_${dk}3.png`});await p.keyboard.press('Escape');
await p.click('nav [data-v=receitas]');await p.click('#vels [data-v=l]');t=await p.locator('#recs .rec').allTextContents();ok('receitas lentas '+t.length,t.length>=24&&t.every(x=>+x.match(/(\d+) min/)[1]>45));await p.screenshot({path:`vis/v_${dk}4.png`});await p.click('#vels [data-v=l]');ok('desligar',await p.locator('#recs .rec').count()>150);
await p.evaluate(()=>ACT.settings());ok('definições',await p.locator('#sheet [data-a=conf]').count()==1&&!await p.locator('#maxt').count());ok('página',await p.evaluate(()=>document.documentElement.scrollWidth)<=360)}
console.log(bad,'falhas');process.exit(bad?1:0)})()
