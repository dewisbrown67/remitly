import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
  type User,
  type UserCredential,
} from "firebase/auth"
import { auth } from "./firebase"
import { createUserDocument } from "./firestore.service"

export async function signUp(
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> {
  if (!auth) throw new Error("Firebase Auth not configured")
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  if (displayName) {
    await updateProfile(cred.user, { displayName })
  }
  await createUserDocument(cred.user, displayName ?? undefined)
  return cred
}

export async function signIn(email: string, password: string): Promise<UserCredential> {
  if (!auth) throw new Error("Firebase Auth not configured")
  return signInWithEmailAndPassword(auth, email, password)
}

export async function signOut(): Promise<void> {
  if (!auth) throw new Error("Firebase Auth not configured")
  await firebaseSignOut(auth)
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}
