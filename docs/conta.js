'use strict';
// Contas do site público: entrar, sincronizar entre aparelhos, levar e apagar os dados.
if(FB)(()=>{
const LC='ementa-conta',VERSAO=1;
// P: conta usada neste aparelho. u uid, e email, l hora do último documento lido, d documentos por gravar, f precisa de entrar outra vez, q última sincronização
let P=null,N=null,Np=null,ger=0,corre=false,outra=false,tm,erro='';
try{P=JSON.parse(localStorage.getItem(LC)||'null')}catch{}
const guarda=()=>{try{P?localStorage.setItem(LC,JSON.stringify(P)):localStorage.removeItem(LC)}catch{}};
const nuvem=()=>Np||(Np=new Promise((ok,no)=>{const s=document.createElement('script');s.src='nuvem.js';s.onload=ok;s.onerror=()=>{s.remove();no({code:'unavailable'})};document.head.append(s)}).then(()=>window.liga(FB,FB.ensaio)).then(n=>N=n).catch(e=>{Np=null;throw e}));
const ERR=[[/network|unavailable|fetch|deadline|offline/i,'Sem ligação. Tenta outra vez daqui a pouco.'],[/invalid-credential|wrong-password|user-not-found|invalid-login/,'O email ou a palavra-passe não estão certos.'],[/email-already/,'Já existe uma conta com este email. Escolhe “Entrar”.'],[/invalid-email|missing-email/,'Escreve um email válido.'],[/weak-password|password-does-not/,'Escolhe uma palavra-passe mais forte, com letras e números.'],[/too-many/,'Foram demasiadas tentativas. Espera uns minutos.'],[/user-disabled/,'Esta conta está desativada.'],[/exhausted|quota/,'O serviço atingiu o limite de hoje. Tenta amanhã.']];
const diz=e=>{const c=String(e?.code||e?.message||e);return(ERR.find(([r])=>r.test(c))||[0,'Não foi possível agora. Tenta outra vez.'])[1]};
const temDados=()=>Object.keys(S).some(k=>/^[pdhyrbxC-Z]:/.test(k)&&S[k].v!=null);
const horas=t=>{const d=new Date(t);return(iso(d)==today()?'hoje':dmy(iso(d)))+' às '+fmt(d,{hour:'2-digit',minute:'2-digit'})};

// ---------- Sincronizar ----------
const abre=j=>{if(j==null)return{};const o=JSON.parse(j);if(!o||typeof o!='object')throw{code:'dados'};return good(o)};
const une=(a,b)=>{const r={...a};let n=0;for(const k in b){const x=r[k],y=b[k];if(!x||y.t>x.t||y.t===x.t&&JSON.stringify(y.v)>JSON.stringify(x.v)){r[k]=y;n++}}return n?r:null};
const marca=L=>{for(const d of L)P.d[d]=(P.d[d]||0)+1};
const estado=()=>{const e=$('cest');if(e)e.textContent=frase()};
const frase=()=>!P?'':P.f?'Precisas de entrar outra vez para continuar a guardar na conta.':erro?erro+' Está tudo guardado neste telemóvel.':corre?'A guardar na conta…':Object.keys(P.d).length?'Há alterações por guardar na conta.':P.q?'Guardado na conta '+horas(P.q)+'.':'';
const sinc=async()=>{if(!P||P.f)return;if(corre){outra=true;return}clearTimeout(tm);corre=true;outra=false;estado();const g=ger,u=P.u;
try{await nuvem();if(g!=ger)return;if(N.eu()?.uid!=u)throw{code:'sessao'};
const L=await N.le(u,P.l?P.l-1e4:0);if(g!=ger)return;
if(L.length){let mudou=false;for(const d of L){const o=abre(d.j);if(une(S,o)){merge(o);mudou=true}P.l=Math.max(P.l||0,d.t)}if(mudou){keep();draw()}}
for(const d of Object.keys(P.d).sort((a,b)=>(a=='main')-(b=='main'))){const n=P.d[d];await N.grava(u,d,j=>{if(g!=ger)throw{code:'parou'};const a=abre(j),o={};for(const k in S)if(shard(k)==d)o[k]=S[k];const r=une(a,o);return r&&JSON.stringify(r)});if(g!=ger)return;if(P.d[d]==n)delete P.d[d]}
erro='';P.q=Date.now();guarda()}
catch(e){if(g==ger){const c=String(e?.code||'');if(/sessao|permission|unauth|token|user-/.test(c)){P.f=1;guarda()}else{erro=diz(e);tm=setTimeout(sinc,6e4)}}}
finally{corre=false;if(g==ger){estado();if(outra)sinc()}}};
CONTA={push:()=>{if(!P){DS.clear();return}marca(DS);DS.clear();guarda();clearTimeout(tm);tm=setTimeout(sinc,3000)},
texto:()=>P?`<p class="note">Conta: ${esc(P.e)}. ${esc(frase())}</p><button class="alt" data-a="conta">A minha conta</button> `:'<p class="note">Guardados só neste dispositivo. Com uma conta, ficam também guardados na nuvem e podes abri-los noutro aparelho.</p><button class="alt" data-a="conta">Criar conta ou entrar</button> '};
const comeca=(u,e,junta)=>{ger++;corre=false;const mesma=P&&P.u==u,alheia=P&&P.u!=u;if(alheia||!junta&&!mesma){S={};keep()}P={u,e,l:mesma?P.l:0,d:mesma?P.d:{}};if(!mesma)marca(new Set(Object.keys(S).map(shard)));guarda();erro='';fresh();draw();return sinc()};
const limpa=()=>{ger++;S={};P=null;keep();guarda()};

// ---------- Ecrãs ----------
const campo=(id,l,t,ac,x='')=>`<label for="${id}">${l}</label><input id="${id}" type="${t}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" required ${x}>`;
const visto=(id,l,x='')=>`<label class="chk"><input type="checkbox" id="${id}" ${x}><span>${l}</span></label>`;
const aviso=t=>{const e=$('cerr');if(e)e.textContent=t};
const ERRO='<p id="cerr" role="alert" class="cerr"></p>',PRIV='<button type="button" class="alt" data-a="privac">Ler como tratamos os dados</button>';
const ACEITO=visto('cac','Aceito que as minhas refeições, compras e peso fiquem guardados na minha conta.')+visto('cid','Tenho 18 anos ou mais.')+PRIV;
const conta=(modo='entrar')=>{if(P&&!P.f)return minha();ctx={ed:1};const c=modo=='criar';
show(`<form id="ctf" data-m="${c?'c':'e'}">${topo('A minha conta')}${P?.f?'<p>Entra outra vez para continuar a guardar na conta.</p>':`<p>Guarda o teu histórico e abre-o em qualquer aparelho. É opcional.</p><div class="segs csg"><button type="button" data-a="conta" data-v="entrar" aria-pressed="${!c}">Entrar</button><button type="button" data-a="conta" data-v="criar" aria-pressed="${c}">Criar conta</button></div>`}
${campo('cem','Email','email','username',`inputmode="email" maxlength="120" value="${esc(P?.e||'')}"`)}${campo('cpw','Palavra-passe','password',c?'new-password':'current-password',c?'minlength="8" maxlength="100" aria-describedby="cpn"':'maxlength="100"')}${c?'<p class="note" id="cpn">Pelo menos 8 caracteres. Não uses uma que já tenhas noutro sítio.</p>':''}
${!P&&temDados()?visto('cju','Juntar à conta o que já está neste telemóvel','checked')+nota('Sem o visto, o que está neste telemóvel é substituído pelo que está na conta.'):''}${c?ACEITO:''}${ERRO}<div class="bar"><button class="main">${c?'Criar conta':'Entrar'}</button></div>${c?'':'<button type="button" class="alt" data-a="esqueci">Esqueci-me da palavra-passe</button>'}</form>`)};
const minha=()=>{ctx={};show(`${topo('A minha conta')}<p><b>${esc(P.e)}</b></p><p id="cest" class="note" aria-live="polite">${esc(frase())}</p><div class="bar"><button class="main" data-a="sincr">Guardar agora</button><button class="alt" data-a="histo">Ver o meu histórico</button></div>
<h3>Os teus dados</h3><div class="bar"><button class="alt" data-a="baixar">Descarregar os meus dados</button>${PRIV}</div><h3>Conta</h3><div class="bar"><button class="alt" data-a="mudapw">Mudar a palavra-passe</button><button class="alt" data-a="sair">Sair</button></div>${nota('Ao sair, os dados deixam de estar neste telemóvel e continuam na conta.')}<button class="bad" data-a="apagac">Apagar a conta</button>`)};
const ocupa=async(f,fn)=>{const b=f.querySelector('.main');if(b.disabled)return;b.disabled=true;aviso('');try{await fn()}catch(e){if(f.isConnected)aviso(diz(e))}finally{b.disabled=false}};
const pronto=async(u,e,j)=>{ctx={};const p=comeca(u,e,j);close();toast('Entraste na tua conta');await p;};
let espera=null;
FM.ctf=f=>ocupa(f,async()=>{const e=$('cem').value.trim(),p=$('cpw').value,c=f.dataset.m=='c',j=$('cju')?.checked??true;
if(c){if(p.length<8)return aviso('A palavra-passe precisa de pelo menos 8 caracteres.');if(!$('cac').checked||!$('cid').checked)return aviso('Para criar a conta, tens de pôr os dois vistos.')}
await nuvem();const u=c?await N.cria(e,p):await N.entra(e,p);
if(c){await N.aceita(u,VERSAO)}else if((await N.ficha(u))?.versao!=VERSAO){espera=[u,e,j];if(f.isConnected){ctx={ed:1};show(`<form id="ctg">${topo('Falta um passo')}<p>Para guardar os teus dados na conta, precisamos da tua autorização.</p>${ACEITO}${ERRO}<div class="bar"><button class="main">Aceitar e continuar</button><button type="button" class="alt" data-a="naoac">Agora não</button></div></form>`)}return}
const g=pronto(u,e,j);if(c){if(!Object.keys(S).some(k=>k[0]=='p'&&S[k].v))welcome();toast('Conta criada. Enviámos-te um email para confirmares o endereço.')}await g});
FM.ctg=f=>ocupa(f,async()=>{if(!$('cac').checked||!$('cid').checked)return aviso('Para continuar, tens de pôr os dois vistos.');await N.aceita(espera[0],VERSAO);await pronto(...espera)});
FM.cte=f=>ocupa(f,async()=>{const e=$('cem').value.trim();await nuvem();try{await N.repoe(e)}catch(x){if(!/user-not-found/.test(x?.code))throw x}show(`${topo('Vê o teu email')}<p>Se existir uma conta com ${esc(e)}, vais receber uma ligação para escolheres outra palavra-passe. Vê também no lixo.</p>`)});
FM.cta=f=>ocupa(f,async()=>{if(!$('cce').checked)return aviso('Confirma que queres apagar a conta.');await nuvem();await N.confirma($('cpw').value);const fica=$('cfi').checked,u=P.u,copia=S;ger++;clearTimeout(tm);
try{await N.apaga(u)}catch(e){P.f=1;guarda();throw e}
limpa();if(fica){S=copia;keep()}location.reload()});
Object.assign(ACT,{conta:v=>conta(v),
privac:()=>{ctx={};show(`${topo('Como tratamos os dados')}<h3>Quem é responsável</h3><p>${esc(RESP.nome||'Versão de ensaio. O nome e o contacto vão aparecer aqui.')}${RESP.contacto?`. Contacto: ${esc(RESP.contacto)}`:''}</p><h3>O que guardamos</h3><p>O teu email e o que escreves na app: refeições, calorias, peso, exercício, compras e preferências. Peso e alimentação podem revelar dados de saúde, por isso só os guardamos com a tua autorização.</p><p>Se enviares uma opinião, guardamos o texto e, se deixares, o teu email para te respondermos.</p><h3>Para quê</h3><p>Só para veres o teu histórico e o abrires noutros aparelhos. As opiniões servem para melhorar a app. Não há publicidade, nem venda de dados.</p><h3>Onde</h3><p>No Firebase, um serviço da Google. As refeições, o peso e as compras ficam em servidores na Europa. O email e a entrada na conta são tratados pela Google também nos Estados Unidos. A página está alojada no Netlify.</p><h3>Quem vê</h3><p>Os outros utilizadores não veem nada teu. Quem gere o site lê as opiniões que enviares. Quanto ao resto, consegue tecnicamente aceder à base de dados e só o faz se for preciso para resolver um problema ou cumprir a lei.</p><h3>Até quando</h3><p>Até apagares a conta. Podes descarregar os dados ou apagar tudo quando quiseres, em “A minha conta”. Apagar a conta retira a tua autorização.</p><h3>Os teus direitos</h3><p>Podes pedir para ver, corrigir, levar ou apagar os teus dados, e apresentar queixa à Comissão Nacional de Proteção de Dados (cnpd.pt).</p><div class="bar"><button class="alt" data-a="conta" data-v="criar">Voltar</button></div>`)},
esqueci:()=>{const e=$('cem')?.value||'';ctx={ed:1};show(`<form id="cte">${topo('Nova palavra-passe')}<p>Enviamos-te um email com uma ligação para escolheres outra.</p>${campo('cem','Email','email','username',`inputmode="email" maxlength="120" value="${esc(e)}"`)}${ERRO}<div class="bar"><button class="main">Enviar email</button></div></form>`)},
naoac:async()=>{espera=null;close();try{await N.sai()}catch{}toast('Não entraste na conta. Os dados continuam só neste telemóvel.')},
sincr:()=>sinc(),
mudapw:async()=>{try{await nuvem();await N.repoe(P.e);toast('Enviámos-te um email para mudares a palavra-passe')}catch(e){toast(diz(e))}},
baixar:()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({conta:{email:P?.e,data:new Date().toISOString()},...S},null,1)],{type:'application/json'}));a.download='ementa-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3e4)},
sair:async v=>{const u=P;if(v!='sim'){await sinc();if(P!==u)return;if(Object.keys(P.d).length||P.f){ctx={};return show(`${topo('Há alterações por guardar')}<p>Não foi possível guardar tudo na conta. Se saíres agora, perdes o que falta guardar.</p><div class="bar"><button class="main" data-a="conta">Voltar</button><button class="bad" data-a="sair" data-v="sim">Sair na mesma</button></div>`)}}
try{await nuvem();await N.sai()}catch(e){if(v!='sim')return toast(diz(e))}limpa();location.reload()},
apagac:()=>{ctx={ed:1};show(`<form id="cta">${topo('Apagar a conta')}<p>Apaga o teu email e tudo o que está guardado na conta. Não dá para voltar atrás.</p>${campo('cpw','Escreve a tua palavra-passe','password','current-password','maxlength="100"')}${visto('cfi','Manter uma cópia neste telemóvel')}${visto('cce','Sim, quero apagar a conta e os dados')}${ERRO}<div class="bar"><button class="main">Apagar a conta</button><button type="button" class="alt" data-a="conta">Cancelar</button></div></form>`)}});
// ---------- Dar opinião ----------
const OPK={falha:'Algo falhou',falta:'Falta-me isto',gosto:'Gosto disto',outra:'Outra coisa'},ligada=()=>P&&!P.f;let rasc={};
const opin=()=>{ctx={ed:1};show(`<form id="opf">${topo('Dar opinião')}<p>O que queres dizer-nos?</p><div class="chips" role="group" aria-label="Tipo">${Object.entries(OPK).map(([k,t])=>`<button type="button" data-a="opk" data-v="${k}" aria-pressed="${k==(rasc.k||'falha')}">${t}</button>`).join('')}</div><label for="opx">A tua opinião</label><textarea id="opx" rows="5" minlength="3" maxlength="1000" required placeholder="O que estavas a fazer e o que aconteceu?">${esc(rasc.x||'')}</textarea>${nota('Não escrevas palavras-passe nem dados de saúde.')}${ligada()?visto('ope','Podem responder-me por email'):nota('Sem conta, a opinião segue pelo teu email.')}${ERRO}<div class="bar"><button class="main">${ligada()?'Enviar':'Enviar por email'}</button></div>${ligada()&&P.e.toLowerCase()==String(RESP.contacto).toLowerCase()?'<button type="button" class="alt" data-a="opins">Ver opiniões recebidas</button>':''}</form>`)};
const opMail=()=>{location.href=`mailto:${RESP.contacto}?subject=${encodeURIComponent('Ementa: '+OPK[rasc.k||'falha'])}&body=${encodeURIComponent(rasc.x||'')}`};
document.addEventListener('input',e=>{if(e.target.id=='opx')rasc.x=e.target.value});
FM.opf=f=>ocupa(f,async()=>{rasc.x=$('opx').value.trim();if(rasc.x.length<3)return aviso('Escreve a tua opinião.');if(!ligada())return opMail();
const resp=$('ope').checked;try{if(!navigator.onLine)throw{code:'offline'};await Promise.race([(async()=>{await nuvem();if(N.eu()?.uid!=P.u)throw{code:'sessao'};await N.opina(P.u,{k:rasc.k||'falha',x:rasc.x,e:resp?N.eu().email:''})})(),new Promise((_,n)=>setTimeout(()=>n({code:'offline'}),15e3))])}catch(e){if(ERR[0][0].test(String(e?.code)))return aviso('Sem ligação. O texto fica aqui: tenta outra vez quando tiveres rede.');aviso('Não foi possível enviar por aqui.');if(!$('opm'))$('cerr').insertAdjacentHTML('afterend','<button type="button" class="alt" id="opm" data-a="opmail">Enviar por email</button>');return}
rasc={};if(f.isConnected){ctx={};show(`${topo('Obrigado')}<p>A tua opinião chegou. Ajuda-nos a decidir o que melhorar a seguir.</p>`)}else toast('A tua opinião chegou. Obrigado.')});
const opins=async()=>{ctx={};show(`${topo('Opiniões')}<p id="opl" aria-live="polite">A abrir…</p>`);let H;try{await nuvem();const L=await N.opinioes();H=L.map(o=>`<div class="nov"><div><small><b>${OPK[o.k]||''}</b> · ${esc(horas(o.t))}</small><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(o.x)}</p>${o.e?`<p class="note">Aceita resposta: ${esc(o.e)}</p>`:''}<button class="alt" data-a="optira" data-v="${esc(o.id)}">Já tratei, apagar</button></div></div>`).join('')||vazio('Ainda sem opiniões','Aparecem aqui quando alguém enviar uma.')}catch(e){H=`<p>${/permission/.test(e?.code)?'Só quem gere o site pode ver. Confirma primeiro o teu email pela ligação que recebeste, sai da conta e volta a entrar.':esc(diz(e))}</p>`}if($('opl'))$('opl').outerHTML=H};
Object.assign(ACT,{opin,opins,opmail:opMail,opk:(v,b)=>{rasc.k=v;for(const x of b.parentNode.children)x.setAttribute('aria-pressed',x==b)},optira:async v=>{try{await N.tiraop(v);opins()}catch(e){toast(diz(e))}}});
FER.at(-1)[1].unshift(['conta','A minha conta']);FER.at(-1)[1].push(['opin','Dar opinião']);
$('start').insertAdjacentHTML('beforeend',' <button class="alt" data-a="conta" data-v="entrar">Já tenho conta</button>');
// Atualiza ao voltar à app e quando volta a haver internet. Outra janela que mude de conta obriga a recomeçar.
let vi=Date.now();document.addEventListener('visibilitychange',()=>{if(!P)return;if(document.hidden){if(Object.keys(P.d).length)sinc()}else if(Date.now()-vi>6e4){vi=Date.now();sinc()}});
addEventListener('online',()=>sinc());
addEventListener('storage',e=>{if(e.key!=LC)return;let o=null;try{o=JSON.parse(e.newValue)}catch{}if(o?.u!=P?.u){ger++;clearTimeout(tm);P=null;location.reload()}});
// Ao abrir sem sessão iniciada, convida a entrar. Quem tem de voltar a entrar vai direto ao formulário.
const convite=()=>{ctx={};show(`${topo('Entra na tua conta')}<p>Guarda o teu histórico e abre-o em qualquer aparelho.</p><div class="cvt"><button class="main" data-a="conta" data-v="entrar">Entrar</button><button class="alt" data-a="conta" data-v="criar">Criar conta</button><button class="alt" data-a="close">Continuar sem conta</button></div>${nota('Sem conta, os dados ficam só neste telemóvel.')}`)};
draw();sinc();
if(!P)convite();else if(P.f)conta();
})();
