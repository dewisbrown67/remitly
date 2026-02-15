import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/LanguageContext"

const NEW_CUSTOMER_OFFER_IMG =
  "https://cdn.remitly.com/images/v1/img/concert_gift_3x.hK6epBh5rW8qVP2N.png"
const SEND_WORRY_FREE_IMG =
  "https://cdn.remitly.com/images/v1/img/56h_edit_transfer_fri_may_14_202.CcyRY01aUhIk7fdC.png"

export function ValuePropositionsSection() {
  const t = useLanguage()?.t ?? ((k: string) => k)

  return (
    <section
      className="flex min-w-0 flex-col items-center text-center"
      data-testid="section-Value Propositions"
    >
      <div className="flex w-full min-w-0 flex-col gap-6 sm:gap-8">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-16 shrink-0 items-center justify-center sm:h-20 md:h-24">
            <img
              src={NEW_CUSTOMER_OFFER_IMG}
              alt=""
              className="h-full w-auto max-w-[200px] object-contain sm:max-w-[220px]"
            />
          </div>
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            {t("newCustomerOffer")}
          </h2>
          <p className="max-w-[360px] text-left text-base text-muted-foreground sm:text-center sm:text-[17px]">
            {t("newCustomerOfferDesc")}
          </p>
        </div>
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-16 shrink-0 items-center justify-center sm:h-20 md:h-24">
            <img
              src={SEND_WORRY_FREE_IMG}
              alt=""
              className="h-full w-auto max-w-[200px] object-contain sm:max-w-[220px]"
            />
          </div>
          <h2 className="text-lg font-bold text-foreground sm:text-xl">
            {t("sendWorryFree")}
          </h2>
          <p className="max-w-[360px] text-left text-base text-muted-foreground sm:text-center sm:text-[17px]">
            {t("sendWorryFreeDesc")}
          </p>
        </div>
      </div>
      <div className="mt-4 w-full max-w-[400px] sm:mt-5">
        <Button
          asChild
          className="min-h-11 w-full rounded-lg border-2 border-[#2C415A] bg-white px-5 py-3 text-base font-bold text-[#2C415A] hover:bg-[#2C415A]/5"
        >
          <Link to="/dashboard/transfer">{t("getStarted")}</Link>
        </Button>
      </div>
    </section>
  )
}
