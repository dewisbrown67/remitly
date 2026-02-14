import { db } from "@/firebase/firestore"
import { collection, addDoc, query, where, orderBy, getDocs } from "firebase/firestore"
import { COLLECTIONS } from "@/firebase/firestore.service"
import type { Currency } from "./transfer.schema"
import type { TransferFormData } from "./transfer.schema"

const FEE_RATE = 0.02

/** Simulated exchange rates (1 from = rate to). In production, call a real API. */
const MOCK_RATES: Record<string, number> = {
  USD_EUR: 0.92,
  USD_GBP: 0.79,
  USD_INR: 83.12,
  USD_CAD: 1.36,
  USD_AUD: 1.53,
  EUR_USD: 1.09,
  EUR_GBP: 0.86,
  EUR_INR: 90.25,
  GBP_USD: 1.27,
  GBP_EUR: 1.16,
  GBP_INR: 105.2,
  INR_USD: 0.012,
  INR_EUR: 0.011,
  INR_GBP: 0.0095,
  CAD_USD: 0.74,
  AUD_USD: 0.65,
}

function getRateKey(from: Currency, to: Currency): string {
  return `${from}_${to}`
}

export async function fetchExchangeRate(
  fromCurrency: Currency,
  toCurrency: Currency
): Promise<number> {
  if (fromCurrency === toCurrency) return 1
  const key = getRateKey(fromCurrency, toCurrency)
  const rate = MOCK_RATES[key]
  await new Promise((r) => setTimeout(r, 300))
  if (rate != null) return rate
  return 1
}

export interface TransferQuote {
  fee: number
  exchangeRate: number
  receiverGets: number
}

export async function simulateTransfer(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency
): Promise<TransferQuote> {
  const exchangeRate = await fetchExchangeRate(fromCurrency, toCurrency)
  const fee = amount * FEE_RATE
  const amountAfterFee = amount - fee
  const receiverGets = amountAfterFee * exchangeRate
  return { fee, exchangeRate, receiverGets }
}

export async function createTransfer(
  data: TransferFormData,
  userId: string
): Promise<string> {
  if (!db) throw new Error("Firebase is not configured. Add your config to .env")
  const docRef = await addDoc(collection(db, COLLECTIONS.TRANSFERS), {
    userId,
    amount: data.amount,
    fromCurrency: data.fromCurrency,
    toCurrency: data.toCurrency,
    status: "pending",
    createdAt: new Date().toISOString(),
  })
  return docRef.id
}

export interface TransferDocument {
  id: string
  userId: string
  amount: number
  fromCurrency: string
  toCurrency: string
  status: string
  createdAt: string
}

export async function fetchUserTransfers(
  userId: string
): Promise<TransferDocument[]> {
  if (!db) return []
  const q = query(
    collection(db, COLLECTIONS.TRANSFERS),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  )
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as TransferDocument))
}
