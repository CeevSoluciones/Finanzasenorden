/* Conexión con Firebase. Todo lo que toca la red está aquí; la app usa solo window.Nube. */
import {initializeApp} from "firebase/app";
import {getAuth,onAuthStateChanged,GoogleAuthProvider,signInWithPopup,signOut} from "firebase/auth";
import {initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,onSnapshot,writeBatch,terminate,clearIndexedDbPersistence} from "firebase/firestore";
const app=initializeApp({
  apiKey:"AIzaSyBl8WBp9oO2IN2hLwWn4t5wqHIDPcjZsqs",
  authDomain:"finanzasaldia-9f116.firebaseapp.com",
  projectId:"finanzasaldia-9f116",
  storageBucket:"finanzasaldia-9f116.firebasestorage.app",
  messagingSenderId:"472654210185",
  appId:"1:472654210185:web:a71ad5d62548956d62d258"
});
const auth=getAuth(app);auth.languageCode="es";
const db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})});
let col=null,cortar=null;
window.Nube={
  iniciar({usuario,datos,error}){
    onAuthStateChanged(auth,u=>{
      if(cortar)cortar();cortar=null;col=null;
      usuario(u?{uid:u.uid,correo:u.email||""}:null);
      if(!u)return;
      col=collection(db,"finanzas",u.uid,"datos");
      cortar=onSnapshot(col,{includeMetadataChanges:true},s=>{
        const m={};s.forEach(d=>{m[d.id]=d.data()});
        datos(m,{delServidor:!s.metadata.fromCache,pendiente:s.metadata.hasPendingWrites});
      },e=>error(e.code));
    },e=>error(e.code));
  },
  entrar:()=>{const p=new GoogleAuthProvider();p.setCustomParameters({prompt:"select_account"});return signInWithPopup(auth,p)},
  /* cambios: {id: objeto} para guardar, {id: null} para borrar. Firestore acepta hasta 500 por lote. */
  async escribir(cambios){
    const l=Object.entries(cambios),c=col,lotes=[];
    for(let i=0;i<l.length;i+=400){const b=writeBatch(db);l.slice(i,i+400).forEach(([k,v])=>v===null?b.delete(doc(c,k)):b.set(doc(c,k),v));lotes.push(b.commit())}
    await Promise.all(lotes);
  },
  /* Sale y borra la copia que Firestore deja en este equipo */
  async salir(){if(cortar)cortar();cortar=null;await signOut(auth);try{await terminate(db);await clearIndexedDbPersistence(db)}catch{}}
};
