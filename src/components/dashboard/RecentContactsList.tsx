import { Link, useNavigate } from "react-router-dom"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CountryFlag } from "@/components/common/CountryFlag"
import { useAuth } from "@/contexts/AuthContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { useRecentRecipients } from "@/features/transfer/transfer.hooks"
import { CURRENCY_TO_COUNTRY } from "@/features/transfer/transfer.schema"
import { addRecentCountry } from "@/lib/country-codes"

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) {
    return (parts[0][0] ?? "") + (parts[1][0] ?? "")
  }
  return name.slice(0, 2).toUpperCase()
}

export function RecentContactsList() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const t = useLanguage()?.t ?? ((k: string) => k)
  const recent = useRecentRecipients(user?.uid ?? undefined)

  function handleContactClick(toCurrency: string) {
    const country = CURRENCY_TO_COUNTRY[toCurrency as keyof typeof CURRENCY_TO_COUNTRY]
    if (country) {
      addRecentCountry(country)
      navigate("/dashboard/transfer", { state: { country } })
    }
  }

  return (
    <section
      className="flex min-w-0 flex-col"
      data-testid="section-Recent Recipients"
    >
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-foreground sm:text-2xl" data-testid="header-Recent contacts">
          {t("recentContacts")}
        </h1>
        {recent.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="text-base font-semibold text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link to="/dashboard/transactions" data-testid="view-all-recent-recipients-btn">
              {t("viewAll")}
            </Link>
          </Button>
        )}
      </div>
      <div className="mt-3 flex flex-col gap-1">
        {recent.map((r) => {
          const country =
            CURRENCY_TO_COUNTRY[r.toCurrency as keyof typeof CURRENCY_TO_COUNTRY] ?? r.toCurrency
          return (
            <button
              key={`${r.name}-${r.toCurrency}`}
              type="button"
              onClick={() => handleContactClick(r.toCurrency)}
              className="flex flex-row items-center justify-between gap-3 rounded-[18px] px-3 py-3 transition-colors hover:bg-muted/60"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2C415A]/10 text-base font-bold text-[#2C415A]">
                  {getInitials(r.name)}
                </div>
                <div className="flex min-w-0 items-center gap-2">
                  <CountryFlag countryName={country} size="sm" />
                  <span className="truncate text-base font-semibold text-foreground">
                    {r.name}
                  </span>
                </div>
              </div>
              <span className="shrink-0 text-base text-muted-foreground">→</span>
            </button>
          )
        })}
        <Button
          variant="ghost"
          className="w-full justify-start rounded-[18px] px-3 py-3 text-base font-medium"
          data-testid="send-money-list-new-recipient-button"
          asChild
        >
          <Link
            to="/dashboard/transfer"
            className="flex w-full items-center gap-3"
            data-testid="send-money-list-new-recipient"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-dashed border-muted-foreground/40 text-muted-foreground">
              <Plus className="size-5" />
            </div>
            <span className="text-base text-muted-foreground">{t("newContact")}</span>
            <span className="ml-auto text-base text-muted-foreground">→</span>
          </Link>
        </Button>
      </div>
    </section>
  )
}
