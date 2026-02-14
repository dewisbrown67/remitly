import { initializeApp, type FirebaseApp } from "firebase/app"
import { getAuth, type Auth } from "firebase/auth"
import { getFirestore, type Firestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDP-vUCzhalnogQEcfd851gxCLd2tunbwM",
  authDomain: "remitmoney-eu.firebaseapp.com",
  projectId: "remitmoney-eu",
  storageBucket: "remitmoney-eu.firebasestorage.app",
  messagingSenderId: "191178715691",
  appId: "1:191178715691:web:cd273a1e1aedc46f15306e",
}

let app: FirebaseApp | null = null
let auth: Auth | null = null
let firestore: Firestore | null = null

try {
  const hasConfig = Object.values(firebaseConfig).every(
    (v) => typeof v === "string" && v.length > 0
  )
  if (hasConfig) {
    app = initializeApp(firebaseConfig)
    auth = getAuth(app)
    firestore = getFirestore(app)
  }
} catch {
  // Invalid API key or missing config: app still loads, Firebase features disabled
}

export { app, auth, firestore }
