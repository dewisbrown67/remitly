import { Link } from "react-router-dom"
import { Gift, PenLine } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CountryFlag } from "@/components/common/CountryFlag"
import { useDashboardCountry } from "@/contexts/DashboardCountryContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { COUNTRY_TO_CURRENCY } from "@/features/transfer/transfer.schema"

const EXCHANGE_RATE = "90.80"

export function Overview() {
  const { country } = useDashboardCountry() ?? { country: "India" }
  const t = useLanguage()?.t ?? ((k: string) => k)

  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-[1fr,380px]">
        <div className="flex flex-col gap-6">
          <Card className="border border-[#E1DDD7] bg-white shadow-sm">
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-[#2C415A]/10">
                <Gift className="size-6 text-[#2C415A]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {t("newCustomerOffer")}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("newCustomerOfferDesc")}
                </p>
              </div>
            </CardHeader>
          </Card>
          <Card className="border border-[#E1DDD7] bg-white shadow-sm">
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#2C415A]/30 bg-[#2C415A]/5">
                <PenLine className="size-6 text-[#2C415A]" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-foreground">
                  {t("sendWorryFree")}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("sendWorryFreeDesc")}
                </p>
              </div>
            </CardHeader>
          </Card>
          <Button
            asChild
            variant="outline"
            className="h-11 w-full max-w-xs border-[#2C415A] text-[#2C415A] hover:bg-[#2C415A]/10 hover:text-[#2C415A] sm:w-auto"
          >
            <Link to="/dashboard/transfer">{t("getStarted")}</Link>
          </Button>
        </div>
        <Card className="h-fit border border-[#E1DDD7] bg-white shadow-sm">
          <CardHeader>
            <h2 className="text-lg font-bold text-foreground">
              {t("exchangeRate")}
            </h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              {t("sendingTo")} {country}
              <span className="inline-flex items-center rounded border border-[#E1DDD7] px-2 py-0.5">
                <CountryFlag countryName={country} size="sm" />
                <span className="ml-1 text-xs font-medium">{country}</span>
              </span>
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">{t("exchangeRate")}</p>
            <p className="text-2xl font-bold text-emerald-600">
              1 USD = {EXCHANGE_RATE}{" "}
              {COUNTRY_TO_CURRENCY[country] ?? "INR"}
            </p>
            <Button
              asChild
              className="h-11 w-full bg-[#2C415A] hover:bg-[#22354C]"
            >
              <Link to="/dashboard/transfer">{t("sendMoneyBtn")}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
