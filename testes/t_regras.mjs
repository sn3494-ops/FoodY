// Regras do Firestore no emulador (127.0.0.1:8085). FB_MODULES = pasta node_modules com firebase e @firebase/rules-unit-testing
import {createRequire} from 'module';import fs from 'fs';const q=createRequire(process.env.FB_MODULES+'/x.js');
const T=q('@firebase/rules-unit-testing'),F=q('firebase/firestore');const{assertFails:nao,assertSucceeds:sim}=T;
const e=await T.initializeTestEnvironment({projectId:'demo-regras',firestore:{host:'127.0.0.1',port:8085,rules:fs.readFileSync(new URL('../site/conta/firestore.rules',import.meta.url),'utf8')}});await e.clearFirestore();
const a=e.authenticatedContext('ana').firestore(),b=e.authenticatedContext('rui').firestore(),z=e.unauthenticatedContext().firestore(),d=(x,...p)=>F.doc(x,...p),t=F.serverTimestamp();let n=0,mal=0;const v=async(nome,p)=>{n++;try{await p}catch(x){mal++;console.log('FALHA',nome,String(x.message).slice(0,120))}};
const G=(x,u,i,o={})=>F.setDoc(d(x,'pessoas',u,'dados',i),{j:'{}',t,...o});
await v('sem autorização não grava',nao(G(a,'ana','main')));
await v('aceita',sim(F.setDoc(d(a,'pessoas/ana'),{versao:1,aceite:t})));
await v('aceite com data falsa',nao(F.setDoc(d(a,'pessoas/ana'),{versao:1,aceite:F.Timestamp.fromMillis(1)})));
await v('campo a mais na ficha',nao(F.setDoc(d(a,'pessoas/ana'),{versao:1,aceite:t,x:1})));
await v('grava',sim(G(a,'ana','main')));await v('grava mês',sim(G(a,'ana','m2026-12')));
await v('nome inventado',nao(G(a,'ana','lixo')));await v('campo a mais',nao(G(a,'ana','main',{x:1})));await v('tipo errado',nao(G(a,'ana','main',{j:3})));await v('grande demais',nao(G(a,'ana','main',{j:'x'.repeat(900001)})));await v('hora falsa',nao(G(a,'ana','main',{t:F.Timestamp.fromMillis(1)})));
await v('lê o seu',sim(F.getDocs(F.collection(a,'pessoas/ana/dados'))));
for(const[k,x]of[['rui',b],['ninguém',z]]){await v(k+' lê',nao(F.getDoc(d(x,'pessoas/ana/dados/main'))));await v(k+' lista',nao(F.getDocs(F.collection(x,'pessoas/ana/dados'))));await v(k+' ficha',nao(F.getDoc(d(x,'pessoas/ana'))));await v(k+' grava',nao(G(x,'ana','main')));await v(k+' apaga',nao(F.deleteDoc(d(x,'pessoas/ana/dados/main'))));await v(k+' cria ficha',nao(F.setDoc(d(x,'pessoas/ana'),{versao:1,aceite:t})))}
await v('ninguém lista pessoas',nao(F.getDocs(F.collection(a,'pessoas'))));await v('grupo de todos',nao(F.getDocs(F.collectionGroup(b,'dados'))));await v('outra coleção',nao(F.setDoc(d(a,'x/y'),{a:1})));
await v('apaga ficha',sim(F.deleteDoc(d(a,'pessoas/ana'))));await v('depois de apagar não grava',nao(G(a,'ana','main')));await v('apaga dados',sim(F.deleteDoc(d(a,'pessoas/ana/dados/main'))));
console.log(n,'verificações,',mal,'falhas');await e.cleanup();process.exit(mal?1:0)
