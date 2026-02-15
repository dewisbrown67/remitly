import { z } from "zod"

export const CURRENCIES = ["USD", "EUR", "GBP", "INR", "CAD", "AUD", "MXN", "PHP"] as const

/** Map destination country name to currency code for display/transfer. */
export const COUNTRY_TO_CURRENCY: Record<string, (typeof CURRENCIES)[number]> = {
  India: "INR",
  "United States": "USD",
  "United Kingdom": "GBP",
  Mexico: "MXN",
  Philippines: "PHP",
  Canada: "CAD",
  Australia: "AUD",
  "South Africa": "USD",
  Pakistan: "USD",
  Brazil: "USD",
  Colombia: "USD",
  "Dominican Republic": "USD",
  Nigeria: "USD",
  Vietnam: "USD",
  Indonesia: "USD",
  China: "USD",
  Japan: "USD",
  France: "EUR",
  Germany: "EUR",
  Spain: "EUR",
  Italy: "EUR",
  Portugal: "EUR",
  Belgium: "EUR",
  Egypt: "USD",
  Bangladesh: "USD",
  Ecuador: "USD",
  Chile: "USD",
  Argentina: "USD",
  Algeria: "EUR",
  Albania: "EUR",
  Andorra: "EUR",
  Angola: "USD",
  Armenia: "USD",
  Austria: "EUR",
  Azerbaijan: "USD",
  Belize: "USD",
  "Costa Rica": "USD",
}

/** Currency code to a representative country name (for flag/label). */
export const CURRENCY_TO_COUNTRY: Record<(typeof CURRENCIES)[number], string> = {
  USD: "United States",
  EUR: "France",
  GBP: "United Kingdom",
  INR: "India",
  CAD: "Canada",
  AUD: "Australia",
  MXN: "Mexico",
  PHP: "Philippines",
}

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
