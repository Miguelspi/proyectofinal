import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCoORGCu8fbbbgdzbfpqPspcueCz79-508",
  authDomain: "productos-miguel.firebaseapp.com",
  projectId: "productos-miguel",
  storageBucket: "productos-miguel.firebasestorage.app",
  messagingSenderId: "392365694435",
  appId: "1:392365694435:web:87cdc96d5f1a9499b54d6"
};

console.log("🔥 Firebase Configurado - Proyecto:", firebaseConfig.projectId);

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

console.log("✅ Firebase INITIALIZED correctamente");
console.log("📡 Firestore CONECTADO:", db);

export { db };