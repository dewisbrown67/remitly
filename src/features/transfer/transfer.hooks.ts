import { useMutation, useQuery } from "@tanstack/react-query"
import {
  fetchExchangeRate,
  simulateTransfer,
  createTransfer,
  fetchUserTransfers,
  fetchTransferByReference,
  getRecentRecipientsFromTransfers,
} from "./transfer.api"
import type { Currency } from "./transfer.schema"
import type { TransferFormData } from "./transfer.schema"

const exchangeRateKey = (from: Currency, to: Currency) =>
  ["exchangeRate", from, to] as const

export function useExchangeRate(fromCurrency: Currency, toCurrency: Currency) {
  return useQuery({
    queryKey: exchangeRateKey(fromCurrency, toCurrency),
    queryFn: () => fetchExchangeRate(fromCurrency, toCurrency),
    enabled: fromCurrency !== toCurrency,
    staleTime: 0,
    refetchOnMount: true,
  })
}

const transferQuoteKey = (amount: number, from: Currency, to: Currency) =>
  ["transferQuote", amount, from, to] as const

export function useTransferQuote(
  amount: number,
  fromCurrency: Currency,
  toCurrency: Currency
) {
  return useQuery({
    queryKey: transferQuoteKey(amount, fromCurrency, toCurrency),
    queryFn: () =>
      simulateTransfer(amount, fromCurrency, toCurrency),
    enabled: amount > 0 && fromCurrency !== toCurrency,
  })
}

export function useCreateTransfer() {
  return useMutation({
    mutationFn: ({
      data,
      userId,
      fullPayload,
    }: {
      data: TransferFormData
      userId: string
      fullPayload?: Record<string, unknown>
    }) => createTransfer(data, userId, fullPayload),
  })
}

export function useTransferByReference(referenceNumber: string | undefined) {
  return useQuery({
    queryKey: ["transfer", referenceNumber],
    queryFn: () => fetchTransferByReference(referenceNumber!),
    enabled: !!referenceNumber && referenceNumber.length >= 5,
  })
}

export function useUserTransfers(userId: string | undefined) {
  return useQuery({
    queryKey: ["transfers", userId],
    queryFn: () => fetchUserTransfers(userId!),
    enabled: !!userId,
  })
}

export function useRecentRecipients(userId: string | undefined) {
  const { data: transfers = [] } = useUserTransfers(userId)
  return getRecentRecipientsFromTransfers(transfers)
}
