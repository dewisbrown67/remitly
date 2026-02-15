import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CountryFlag } from "@/components/common/CountryFlag"
import { useCountryModal } from "@/contexts/CountryModalContext"
import { useDashboardCountry } from "@/contexts/DashboardCountryContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useExchangeRate } from "@/features/transfer/transfer.hooks"
import {
  COUNTRY_TO_CURRENCY,
  type Currency,
} from "@/features/transfer/transfer.schema"

const FROM_CURRENCY: Currency = "USD"

const SEND_MONEY_COUNTRIES = [
  "India",
  "Mexico",
  "Philippines",
  "United Kingdom",
  "Colombia",
  "United States",
]

export function ExchangeRateCard() {
  const ctx = useDashboardCountry()
  const { openCountryModal } = useCountryModal()
  const defaultCountry = ctx?.country ?? "India"
  const [country, setCountry] = useState(defaultCountry)
  const t = useLanguage()?.t ?? ((k: string) => k)
  const toCurrency = (COUNTRY_TO_CURRENCY[country] ?? "INR") as Currency
  const isSameCurrency = FROM_CURRENCY === toCurrency
  const { data: rate, isLoading } = useExchangeRate(FROM_CURRENCY, toCurrency)

  const displayRate =
    isSameCurrency ? "1.00" : rate != null ? rate.toFixed(2) : "—"
  const showRate = isSameCurrency || rate != null

  return (
    <section
      className="flex min-w-0 flex-col rounded-xl border border-[#E1DDD7] bg-white p-4 shadow-sm sm:p-5"
      data-testid="section-section-Forex"
    >
      <div className="flex min-w-0 flex-row items-center justify-between gap-3">
        <span
          className="truncate text-base font-bold text-foreground sm:text-[17px]"
          data-testid="sending-to-label"
        >
          {t("sendingTo")} {country}
        </span>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded border border-[#E1DDD7] bg-white px-2 py-1.5 align-middle transition-colors hover:bg-muted/40"
              data-testid="pickerCta"
              aria-label={t("changeCountry") || "Change country"}
            >
              <span
                className="flex h-4 w-4 shrink-0 overflow-hidden rounded-sm"
                data-testid={`send-to-country-${toCurrency}-flag`}
              >
                <CountryFlag
                  countryName={country}
                  className="h-4 w-4 w-full shrink-0 object-cover"
                />
              </span>
              <div className="h-4 w-4 shrink-0" aria-hidden />
              <ChevronDown
                className="size-4 shrink-0 text-foreground"
                data-testid="down-arrow"
                aria-hidden
              />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="min-w-[120px] border-[#E1DDD7] bg-white p-1.5 shadow-lg"
          >
            <ul className="flex flex-col gap-0.5">
              {SEND_MONEY_COUNTRIES.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={() => setCountry(c)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-muted/60 focus:outline-none focus:ring-2 focus:ring-[#2C415A] focus:ring-offset-1"
                    title={c}
                    aria-label={c}
                  >
                    <CountryFlag countryName={c} size="sm" className="h-5 w-6 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-4 flex flex-col gap-1 rounded border border-[#E1DDD7] bg-muted/20 px-4 py-3">
        <p className="text-base font-medium text-muted-foreground">{t("exchangeRate")}</p>
        <p className="text-xl font-semibold text-foreground sm:text-2xl">
          {!showRate && isLoading ? (
            "…"
          ) : (
            <>
              <span className="font-normal text-muted-foreground">1 </span>
              <span className="font-normal text-muted-foreground">{FROM_CURRENCY} </span>
              <span className="font-normal text-muted-foreground">= </span>
              <span className="font-semibold text-green-600">{displayRate} </span>
              <span className="font-semibold text-green-600">{toCurrency}</span>
            </>
          )}
        </p>
      </div>

      <Button
        type="button"
        onClick={() => openCountryModal()}
        className="mt-4 min-h-12 w-full rounded-lg bg-[#2C415A] py-3 text-base font-bold text-white hover:bg-[#22354C] sm:min-h-11"
        data-testid="section-forex-send-money"
      >
        <span data-testid="section-forex-send-money-text">{t("sendMoneyBtn")}</span>
      </Button>
    </section>
  )
}
