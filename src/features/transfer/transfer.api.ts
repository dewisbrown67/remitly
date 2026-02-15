import { db } from "@/firebase/firestore"
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  limit,
} from "firebase/firestore"
import { COLLECTIONS } from "@/firebase/firestore.service"
import type { Currency } from "./transfer.schema"
import type { TransferFormData } from "./transfer.schema"

function generateReferenceNumber(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let ref = "TX-"
  for (let i = 0; i < 10; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return ref
}

const FEE_RATE = 0.02

/** Simulated exchange rates (1 from = rate to). In production, call a real API. */
const MOCK_RATES: Record<string, number> = {
  USD_EUR: 0.92,
  USD_GBP: 0.79,
  USD_INR: 83.12,
  USD_CAD: 1.36,
  USD_AUD: 1.53,
  USD_MXN: 17.15,
  USD_PHP: 56.25,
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
  MXN_USD: 0.058,
  PHP_USD: 0.018,
}

const FRANKFURTER_BASE = "https://api.frankfurter.dev/v1"

/** Currencies supported by Frankfurter API (uses ECB reference rates). */
const FRANKFURTER_CURRENCIES = new Set([
  "USD", "EUR", "GBP", "INR", "CAD", "AUD", "MXN", "PHP", "CHF", "JPY", "CNY",
])

function getRateKey(from: Currency, to: Currency): string {
  return `${from}_${to}`
}

/** Fetch live rate from Frankfurter; returns null if unsupported or request fails. */
async function fetchFrankfurterRate(
  from: string,
  to: string
): Promise<number | null> {
  if (!FRANKFURTER_CURRENCIES.has(from) || !FRANKFURTER_CURRENCIES.has(to)) {
    return null
  }
  try {
    const url = `${FRANKFURTER_BASE}/latest?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`
    const res = await fetch(url, { cache: "no-store" })
    if (!res.ok) return null
    const data = (await res.json()) as { rates?: Record<string, number> }
    const rate = data.rates?.[to]
    return typeof rate === "number" && rate > 0 ? rate : null
  } catch {
    return null
  }
}

/** Sync helper to estimate receiver amount from stored transfer (for display). */
export function getEstimatedReceiverGets(
  amount: number,
  fee: number,
  fromCurrency: string,
  toCurrency: string
): number {
  if (fromCurrency === toCurrency) return amount - fee
  const key = `${fromCurrency}_${toCurrency}`
  const rate = MOCK_RATES[key] ?? 1
  return (amount - fee) * rate
}

export async function fetchExchangeRate(
  fromCurrency: Currency,
  toCurrency: Currency
): Promise<number> {
  if (fromCurrency === toCurrency) return 1
  const live = await fetchFrankfurterRate(fromCurrency, toCurrency)
  if (live != null) return live
  const key = getRateKey(fromCurrency, toCurrency)
  const rate = MOCK_RATES[key]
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

export interface CreateTransactionPayload extends TransferFormData {
  paymentMethod: string
  referenceNumber?: string
  recipientName?: string
  recipientAccountNumber?: string
  recipientBankId?: string
  recipientIfsc?: string
  senderFirstName?: string
  senderLastName?: string
  senderAccountNumber?: string
  senderRoutingNumber?: string
  senderAddress?: {
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
  }
  senderPhone?: string
  reasonForSending?: string
  deliveryMethod?: string
  deliveryDuration?: string
  typeOfTransaction?: string
  fee?: number
  feeDiscount?: number
  receiverGets?: number
}

export async function createTransfer(
  data: TransferFormData,
  userId: string,
  fullPayload?: Partial<CreateTransactionPayload>
): Promise<string> {
  if (!db) throw new Error("Firebase is not configured. Add your config to .env")
  const referenceNumber = generateReferenceNumber()
  const status = "completed"
  await addDoc(collection(db, COLLECTIONS.TRANSFERS), {
    referenceNumber,
    userId,
    amount: data.amount,
    fromCurrency: data.fromCurrency,
    toCurrency: data.toCurrency,
    status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...fullPayload,
  })
  return referenceNumber
}

export interface TransferDocument {
  id: string
  referenceNumber?: string
  userId: string
  amount: number
  fromCurrency: string
  toCurrency: string
  status: string
  createdAt: string
  updatedAt?: string
  recipientName?: string
  [key: string]: unknown
}

export interface RecentRecipient {
  name: string
  toCurrency: string
  referenceNumber?: string
  recipientBankId?: string
  recipientAccountNumber?: string
}

export function getRecentRecipientsFromTransfers(
  transfers: TransferDocument[]
): RecentRecipient[] {
  const seen = new Set<string>()
  return transfers
    .filter((d) => d.recipientName)
    .filter((d) => {
      const key = `${d.recipientName}-${d.toCurrency}`
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .slice(0, 5)
    .map((d) => ({
      name: d.recipientName!,
      toCurrency: d.toCurrency,
      referenceNumber: d.referenceNumber,
      recipientBankId: d.recipientBankId as string | undefined,
      recipientAccountNumber: d.recipientAccountNumber as string | undefined,
    }))
}

export async function fetchUserTransfers(
  userId: string
): Promise<TransferDocument[]> {
  if (!db) return []
  const q = query(
    collection(db, COLLECTIONS.TRANSFERS),
    where("userId", "==", userId)
  )
  const snap = await getDocs(q)
  const list = snap.docs.map((d) => ({ id: d.id, ...d.data() } as TransferDocument))
  list.sort((a, b) => {
    const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0
    const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0
    return tb - ta
  })
  return list
}

export async function fetchTransferByReference(
  referenceNumber: string
): Promise<TransferDocument | null> {
  if (!db) return null
  const ref = referenceNumber.trim().toUpperCase()
  const q = query(
    collection(db, COLLECTIONS.TRANSFERS),
    where("referenceNumber", "==", ref),
    limit(1)
  )
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() } as TransferDocument
}
