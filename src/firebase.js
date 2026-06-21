import { initializeApp } from 'firebase/app'
import { getFirestore, doc, setDoc, onSnapshot } from 'firebase/firestore'

// ⚙️  Reemplaza con tu configuración de Firebase Console
// https://console.firebase.google.com → Tu proyecto → Configuración del proyecto → Tus apps → SDK de Firebase
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)

const COLL = 'pibox'

// Escribe datos en Firestore (fire-and-forget)
export function fsSet(key, data) {
  setDoc(doc(db, COLL, key), { data }).catch(e =>
    console.warn(`[Firebase] Error escribiendo "${key}":`, e)
  )
}

// Escucha cambios en tiempo real. Retorna la función para desuscribirse.
// Si el documento no existe aún, lo crea con `seed`.
export function fsListen(key, seed, callback) {
  const ref = doc(db, COLL, key)
  return onSnapshot(ref, (snap) => {
    if (snap.exists()) {
      callback(snap.data().data)
    } else {
      // Primera vez: sembrar con datos iniciales
      setDoc(ref, { data: seed }).catch(() => {})
    }
  }, (err) => {
    console.warn(`[Firebase] Error escuchando "${key}":`, err)
  })
}
