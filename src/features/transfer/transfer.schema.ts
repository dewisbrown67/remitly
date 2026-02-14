import { z } from "zod"

export const CURRENCIES = ["USD", "EUR", "GBP", "INR", "CAD", "AUD"] as const
export type Currency = (typeof CURRENCIES)[number]

const currencySchema = z.enum(CURRENCIES, {
  errorMap: () => ({ message: "Select a valid currency" }),
})

export const transferSchema = z.object({
  amount: z
    .number({ invalid_type_error: "Amount is required" })
    .positive("Amount must be greater than 0"),
  fromCurrency: currencySchema,
  toCurrency: currencySchema,
}).refine((data) => data.fromCurrency !== data.toCurrency, {
  message: "From and To currencies must be different",
  path: ["toCurrency"],
})

export type TransferFormData = z.infer<typeof transferSchema>
