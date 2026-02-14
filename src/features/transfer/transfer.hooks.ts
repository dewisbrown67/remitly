import { useMutation, useQuery } from "@tanstack/react-query"
import {
  fetchExchangeRate,
  simulateTransfer,
  createTransfer,
  fetchUserTransfers,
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
    }: {
      data: TransferFormData
      userId: string
    }) => createTransfer(data, userId),
  })
}

export function useUserTransfers(userId: string | undefined) {
  return useQuery({
    queryKey: ["transfers", userId],
    queryFn: () => fetchUserTransfers(userId!),
    enabled: !!userId,
  })
}
