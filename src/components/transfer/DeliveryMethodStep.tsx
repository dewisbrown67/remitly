import { useState } from "react"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { DeliveryMethodCard, type DeliveryMethodOption } from "@/components/transfer/DeliveryMethodCard"
import { TransferStepSummary } from "@/components/transfer/TransferStepSummary"

/** Delivery method options for India (UPI, Bank Deposit, Cash Pickup). */
const DELIVERY_OPTIONS_INDIA: DeliveryMethodOption[] = [
  {
    id: "UPI",
    title: "UPI",
    description:
      "Send to any UPI app using your recipient's UPI ID",
    logos: [
      {
        src: "https://cdn.remitly.com/images/v1/img/logo_ind_phonepe_tue_aug_26_2025.DX5CkxX6g57YR0S9.png",
        alt: "PhonePe",
      },
      {
        src: "https://cdn.remitly.com/images/v1/img/logo_googlepay_tue_aug_26_2025.50cIV6sZrLSvQNd3.png",
        alt: "Google Pay",
      },
      {
        src: "https://cdn.remitly.com/images/v1/img/logo_upi_72px_fri_sep_12_2025.MHwCgR1LFbHxk7jF.png",
        alt: "UPI",
      },
    ],
  },
  {
    id: "BANK_DEPOSIT",
    title: "Bank Deposit",
    description:
      "State Bank of India (SBI), HDFC Bank, and 221 more",
    logos: [
      {
        src: "https://cdn.remitly.com/images/v1/img/logo_ind_statebankofindia_tue_au.mef83QB05jGPrGP6.png",
        alt: "State Bank of India",
      },
      {
        src: "https://cdn.remitly.com/images/v1/img/logo_ind_hdfcbank_tue_aug_26_202.MRIyzr1vF6BjJbk3.png",
        alt: "HDFC Bank",
      },
    ],
    moreCount: 221,
  },
  {
    id: "CASH_PICKUP",
    title: "Cash Pickup",
    description: "Muthoot Finance, Muthoot Fincorp, and 19 more",
  },
]

export interface DeliveryMethodStepProps {
  amountUsd: number
  feeUsd: number
  onBack: () => void
  onContinue: (deliveryMethodId: string) => void
}

export function DeliveryMethodStep({
  amountUsd,
  feeUsd,
  onBack,
  onContinue,
}: DeliveryMethodStepProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const totalUsd = amountUsd + feeUsd

  function handleContinue() {
    if (selectedId) onContinue(selectedId)
  }

  return (
    <TransferStepContainer
      title="Delivery method"
      subtitle="How would you like the money delivered?"
      onBack={onBack}
    >
      <div data-testid="DeliveryMethodScreenIdentifier">
        <div
          className="mb-6 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-800"
          data-testid="destination-type-component-container"
        >
          Zero fees for recipients
        </div>

        <div className="flex flex-col gap-0">
          {DELIVERY_OPTIONS_INDIA.map((option) => (
            <DeliveryMethodCard
              key={option.id}
              option={option}
              selected={selectedId === option.id}
              onSelect={() => setSelectedId(option.id)}
              data-testid={`delivery-method-${option.id}`}
            />
          ))}
        </div>

        <TransferStepSummary
          deliverySpeedText="Delivers in 3 to 6 days"
          feeUsd={feeUsd}
          totalUsd={totalUsd}
          onContinue={handleContinue}
          isContinueDisabled={selectedId == null}
          footerDisclaimer={
            <>
              Delivery speed is an{" "}
              <button
                type="button"
                className="cursor-pointer font-medium underline underline-offset-2 hover:no-underline"
              >
                estimate
              </button>
              .
            </>
          }
        />
      </div>
    </TransferStepContainer>
  )
}
