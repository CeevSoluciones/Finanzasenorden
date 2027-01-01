/* Conexión con Firebase. Todo lo que toca la red está aquí; la app usa solo window.Nube. */
import {initializeApp} from "firebase/app";
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,connectAuthEmulator,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendPasswordResetEmail,signOut,EmailAuthProvider,reauthenticateWithCredential,deleteUser} from "firebase/auth";
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,writeBatch,getDocsFromServer,terminate,clearIndexedDbPersistence} from "firebase/firestore";
const app=initializeApp({
  apiKey:"AIzaSyBl8WBp9oO2IN2hLwWn4t5wqHIDPcjZsqs",
  authDomain:"finanzasaldia-9f116.firebaseapp.com",
  projectId:"finanzasaldia-9f116",
  storageBucket:"finanzasaldia-9f116.firebasestorage.app",
  messagingSenderId:"472654210185",
  appId:"1:472654210185:web:a71ad5d62548956d62d258"
});
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]});auth.languageCode="es";
if(typeof PRUEBA!=="undefined"&&PRUEBA)connectAuthEmulator(auth,"http://127.0.0.1:9099",{disableWarnings:true});
const db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
let col=null,cortar=null,h=null;
function escuchar(){
  if(cortar)cortar();cortar=null;col=null;
  const u=auth.currentUser;if(!u)return;
  col=collection(db,"finanzas",u.uid,"datos");
  cortar=onSnapshot(col,{includeMetadataChanges:true},s=>{
    const m={};s.forEach(d=>{m[d.id]=d.data()});
    h.datos(m,{delServidor:!s.metadata.fromCache,pendiente:s.metadata.hasPendingWrites});
  },e=>h.error(e.code));
}
/* Firestore acepta hasta 500 cambios por lote */
function enLotes(c,cambios){
  const lotes=[];
  for(let i=0;i<cambios.length;i+=400){const b=writeBatch(db);cambios.slice(i,i+400).forEach(([k,v])=>v===null?b.delete(doc(c,k)):b.set(doc(c,k),v));lotes.push(b.commit())}
  return Promise.all(lotes);
}
/* Borra la copia que Firestore deja en este equipo */
async function limpiar(){try{await terminate(db);await clearIndexedDbPersistence(db)}catch{}}
window.Nube={
  iniciar(manejadores){
    h=manejadores;
    onAuthStateChanged(auth,u=>{h.usuario(u?{uid:u.uid,correo:u.email||""}:null);escuchar()},e=>h.error(e.code));
  },
  reintentar:escuchar,
  registrar:(correo,clave)=>createUserWithEmailAndPassword(auth,correo,clave),
  entrar:(correo,clave)=>signInWithEmailAndPassword(auth,correo,clave),
  recuperar:correo=>sendPasswordResetEmail(auth,correo),
  /* cambios: {id: objeto} para guardar, {id: null} para borrar */
  escribir:cambios=>enLotes(col,Object.entries(cambios)),
  async salir(){if(cortar)cortar();cortar=null;await signOut(auth);await limpiar()},
  /* Borra primero los datos y después la cuenta; necesita conexión y la contraseña */
  async eliminar(clave){
    const u=auth.currentUser;
    await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,clave));
    const c=collection(db,"finanzas",u.uid,"datos"),s=await getDocsFromServer(c);
    if(cortar)cortar();cortar=null;
    try{await enLotes(c,s.docs.map(d=>[d.id,null]));await deleteUser(u)}catch(e){escuchar();throw e}
    await limpiar();
  }
};
