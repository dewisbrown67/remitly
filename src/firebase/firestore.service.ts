import { doc, setDoc, getDoc } from "firebase/firestore"
import type { User } from "firebase/auth"
import { db } from "./firestore"

export const COLLECTIONS = {
  USERS: "users",
  TRANSFERS: "transfers",
} as const

export interface UserDocument {
  uid: string
  email: string
  displayName?: string
  createdAt: string
  updatedAt: string
}

export async function createUserDocument(
  user: User,
  displayName?: string
): Promise<void> {
  if (!db) throw new Error("Firestore not configured")
  const ref = doc(db, COLLECTIONS.USERS, user.uid)
  const existing = await getDoc(ref)
  if (existing.exists()) return
  const now = new Date().toISOString()
  await setDoc(ref, {
    uid: user.uid,
    email: user.email ?? "",
    displayName: displayName ?? user.displayName ?? "",
    createdAt: now,
    updatedAt: now,
  })
}

export async function getUserDocument(uid: string): Promise<UserDocument | null> {
  if (!db) return null
  const ref = doc(db, COLLECTIONS.USERS, uid)
  const snap = await getDoc(ref)
  return snap.exists() ? (snap.data() as UserDocument) : null
}
