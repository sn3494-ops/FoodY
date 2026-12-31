// Ligação ao Firebase. É compilada para docs/nuvem.js e só é carregada por quem usa conta.
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail,sendEmailVerification,reauthenticateWithCredential,EmailAuthProvider,deleteUser} from 'firebase/auth';
import {getFirestore,connectFirestoreEmulator,doc,collection,query,where,orderBy,limit,getDoc,getDocs,setDoc,deleteDoc,runTransaction,serverTimestamp,Timestamp} from 'firebase/firestore/lite';
window.liga=async(cfg,ensaio)=>{
  const app=initializeApp(cfg),A=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]}),D=getFirestore(app);
  if(ensaio){connectAuthEmulator(A,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(D,'127.0.0.1',8085)}
  A.languageCode='pt-PT';
  await A.authStateReady();
  const P=u=>doc(D,'pessoas',u),L=u=>collection(D,'pessoas',u,'dados'),O=collection(D,'opinioes'),V=collection(D,'precos');
  // Só quem sabe o uid chega ao nome do registo, e o uid nunca é mostrado. As regras confirmam a conta
  const reg=async(u,s,k)=>doc(V,[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(u+'|'+s+'|'+k)))].map(b=>b.toString(16).padStart(2,'0')).join(''));
  return{
    eu:()=>A.currentUser&&{uid:A.currentUser.uid,email:A.currentUser.email},
    cria:async(e,p)=>{const c=await createUserWithEmailAndPassword(A,e,p);sendEmailVerification(c.user).catch(()=>{});return c.user.uid},
    entra:async(e,p)=>(await signInWithEmailAndPassword(A,e,p)).user.uid,
    sai:()=>signOut(A),
    repoe:e=>sendPasswordResetEmail(A,e),
    ficha:async u=>{const s=await getDoc(P(u));return s.exists()?{versao:s.data().versao,aceite:s.data().aceite?.toMillis()}:null},
    aceita:(u,v)=>setDoc(P(u),{versao:v,aceite:serverTimestamp()}),
    // Só os documentos mudados desde a última vez
    le:async(u,desde)=>(await getDocs(desde?query(L(u),where('t','>',Timestamp.fromMillis(desde))):L(u))).docs.map(d=>({id:d.id,j:d.data().j,t:d.data().t?.toMillis()||0})),
    // Lê, junta e grava num só passo, para dois aparelhos não se apagarem um ao outro
    grava:(u,id,junta)=>runTransaction(D,async tx=>{const r=doc(L(u),id),s=await tx.get(r),j=junta(s.exists()?s.data().j:null);if(j!=null)tx.set(r,{j,t:serverTimestamp()})}),
    confirma:p=>reauthenticateWithCredential(A.currentUser,EmailAuthProvider.credential(A.currentUser.email,p)),
    // Até 100 por pessoa: o número faz parte do nome e não se pode escrever por cima
    opina:async(u,o)=>{let n=Math.floor(Math.random()*100);for(let i=0;;i++,n=(n+37)%100)try{return await setDoc(doc(O,u+'_'+n),{u,...o,t:serverTimestamp()})}catch(e){if(i>2||!/permission/.test(e.code))throw e}},
    // Só quem gere o site consegue ler todas
    opinioes:async()=>(await getDocs(O)).docs.map(d=>({id:d.id,...d.data(),t:d.data().t?.toMillis()||0})).sort((a,b)=>b.t-a.t),
    tiraop:id=>deleteDoc(doc(O,id)),
    partilha:async(u,o)=>setDoc(await reg(u,o.s,o.k),{...o,t:serverTimestamp()}),
    tira:async(u,L)=>{for(const[s,k]of L)await deleteDoc(await reg(u,s,k)).catch(async e=>{if(!/permission/.test(e.code)||(await getDoc(await reg(u,s,k))).exists())throw e})},
    precos:async desde=>(await getDocs(query(V,where('t','>',Timestamp.fromMillis(desde)),orderBy('t'),limit(500)))).docs.map(d=>({id:d.id,...d.data(),t:d.data().t.toMillis()})),
    // A ficha sai primeiro: a partir daí nenhum aparelho consegue voltar a gravar
    apaga:async u=>{await deleteDoc(P(u));try{for(const d of(await getDocs(query(O,where('u','==',u)))).docs)await deleteDoc(d.ref)}catch(e){if(!/permission/.test(e.code))throw e}for(const d of(await getDocs(L(u))).docs)await deleteDoc(d.ref);await deleteUser(A.currentUser)}
  }};
