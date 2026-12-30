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
const O=(x,i,o={})=>F.setDoc(d(x,'opinioes',i),{u:'ana',k:'falha',x:'não abre',e:'',t,...o}),A=e.authenticatedContext('ana',{email:'ana@x.pt'}).firestore(),D=e.authenticatedContext('dono',{email:'sn3.494@gmail.com',email_verified:true}).firestore(),D2=e.authenticatedContext('falso',{email:'sn3.494@gmail.com',email_verified:false}).firestore();
await v('opinião',sim(O(A,'ana_1')));await v('opinião com email seu',sim(O(A,'ana_2',{e:'ana@x.pt'})));
for(const[k,i,o]of[['por cima','ana_1',{}],['email de outro','ana_3',{e:'b@x.pt'}],['nome de outro','rui_3',{}],['em nome de outro','ana_3',{u:'rui'}],['número grande','ana_100',{}],['tipo inventado','ana_3',{k:'z'}],['longa','ana_3',{x:'x'.repeat(1001)}],['vazia','ana_3',{x:''}],['campo a mais','ana_3',{z:1}],['hora falsa','ana_3',{t:F.Timestamp.fromMillis(1)}]])await v('opinião '+k,nao(O(A,i,o)));
await v('sem ficha não opina',nao(F.setDoc(d(b,'opinioes/rui_1'),{u:'rui',k:'falha',x:'olá',e:'',t})));await v('ninguém opina',nao(O(z,'ana_4')));
for(const[k,x]of[['rui',b],['ninguém',z],['dono por confirmar',D2]]){await v(k+' lê opinião',nao(F.getDoc(d(x,'opinioes/ana_1'))));await v(k+' lista opiniões',nao(F.getDocs(F.collection(x,'opinioes'))));await v(k+' apaga opinião',nao(F.deleteDoc(d(x,'opinioes/ana_1'))))}
await v('ana não lista todas',nao(F.getDocs(F.collection(A,'opinioes'))));await v('ana lista as suas',sim(F.getDocs(F.query(F.collection(A,'opinioes'),F.where('u','==','ana')))));await v('dono lista',sim(F.getDocs(F.collection(D,'opinioes'))));await v('dono não lê refeições',nao(F.getDoc(d(D,'pessoas/ana/dados/main'))));await v('dono apaga',sim(F.deleteDoc(d(D,'opinioes/ana_1'))));await v('ana apaga a sua',sim(F.deleteDoc(d(A,'opinioes/ana_2'))));
await v('apaga ficha',sim(F.deleteDoc(d(a,'pessoas/ana'))));await v('depois de apagar não grava',nao(G(a,'ana','main')));await v('apaga dados',sim(F.deleteDoc(d(a,'pessoas/ana/dados/main'))));
console.log(n,'verificações,',mal,'falhas');await e.cleanup();process.exit(mal?1:0)
