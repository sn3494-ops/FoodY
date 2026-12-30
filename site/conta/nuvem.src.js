// Ligação ao Firebase. É compilada para docs/nuvem.js e só é carregada por quem usa conta.
import {initializeApp} from 'firebase/app';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,connectAuthEmulator,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,sendPasswordResetEmail,sendEmailVerification,reauthenticateWithCredential,EmailAuthProvider,deleteUser} from 'firebase/auth';
import {getFirestore,connectFirestoreEmulator,doc,collection,query,where,getDoc,getDocs,setDoc,deleteDoc,runTransaction,serverTimestamp,Timestamp} from 'firebase/firestore/lite';
window.liga=async(cfg,ensaio)=>{
  const app=initializeApp(cfg),A=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]}),D=getFirestore(app);
  if(ensaio){connectAuthEmulator(A,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(D,'127.0.0.1',8085)}
  A.languageCode='pt-PT';
  await A.authStateReady();
  const P=u=>doc(D,'pessoas',u),L=u=>collection(D,'pessoas',u,'dados');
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
    // A ficha sai primeiro: a partir daí nenhum aparelho consegue voltar a gravar
    apaga:async u=>{await deleteDoc(P(u));for(const d of(await getDocs(L(u))).docs)await deleteDoc(d.ref);await deleteUser(A.currentUser)}
  }};
