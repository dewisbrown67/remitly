import { ValuePropositionsSection } from "@/components/dashboard/ValuePropositionsSection"
import { RecentContactsList } from "@/components/dashboard/RecentContactsList"
import { ExchangeRateCard } from "@/components/dashboard/ExchangeRateCard"
import { useLanguage } from "@/contexts/LanguageContext"

export function Overview() {
  const t = useLanguage()?.t ?? ((k: string) => k)
  return (
    <div className="flex w-full justify-center px-3 py-4 sm:px-4 sm:py-6 md:py-8">
      <div
        className="flex w-full max-w-[1000px] flex-col gap-6 lg:flex-row lg:gap-0"
        id="desktop-main-content"
      >
        {/* Mobile: exchange card first. Desktop: stays right column */}
        <div className="flex min-w-0 flex-1 flex-col px-2 sm:px-4 lg:order-2 lg:min-w-[400px] lg:max-w-[400px] lg:flex-[40_1_0%]">
          <h1
            className="mb-3 text-xl font-bold text-foreground sm:mb-4 sm:text-2xl"
            data-testid="header-Exchange rate"
          >
            {t("exchangeRate")}
          </h1>
          <ExchangeRateCard />
        </div>
        <div className="flex min-w-0 flex-1 flex-col items-center px-2 sm:px-4 lg:order-1 lg:min-w-[400px] lg:max-w-[560px] lg:flex-[56_1_0%]">
          <div
            className="flex w-full max-w-[400px] flex-col gap-6 sm:gap-8 lg:gap-10"
            data-testid="section-Value Propositions"
          >
            <ValuePropositionsSection />
            <RecentContactsList />
          </div>
        </div>
      </div>
    </div>
  )
}
