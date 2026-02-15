import { useState } from "react"
import { Building2, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { cn } from "@/lib/utils"

const PAYMENT_OPTIONS = [
  {
    id: "BANK",
    label: "Add bank account",
    delivery: "Delivers in 3 to 6 days",
    icon: Building2,
  },
  {
    id: "CARD",
    label: "Add new card",
    delivery: "Delivers instantly",
    icon: CreditCard,
  },
] as const

export interface ConfirmPaymentMethodStepProps {
  initialPaymentMethod?: string
  onBack: () => void
  onContinue: (paymentMethodId: string) => void
}

export function ConfirmPaymentMethodStep({
  initialPaymentMethod,
  onBack,
  onContinue,
}: ConfirmPaymentMethodStepProps) {
  const defaultSelection =
    initialPaymentMethod === "bank" ? "BANK" : "CARD"
  const [selectedId, setSelectedId] = useState<string>(defaultSelection)

  function handleContinue() {
    onContinue(selectedId)
  }

  return (
    <TransferStepContainer title="Confirm payment method" onBack={onBack}>
      <div
        className="flex flex-col gap-6"
        data-testid="OrderedPaymentProfileSelectScreenIdentifier"
      >
        <div
          className="text-xl font-bold text-foreground"
          data-testid="header-payment-method"
        >
          <span data-testid="header-payment-method-text">
            Confirm payment method
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {PAYMENT_OPTIONS.slice(0, 1).map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="button"
              data-testid={`payment-profile-${opt.id}`}
              className={cn(
                "flex w-full items-center gap-4 rounded-lg border bg-white p-4 text-left transition-colors",
                selectedId === opt.id
                  ? "border-[3px] border-[#226BA4]"
                  : "border border-[#607081] hover:border-[#607081]/80"
              )}
              onClick={() => setSelectedId(opt.id)}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted"
                aria-label={opt.label}
              >
                <opt.icon className="h-5 w-5 text-foreground" />
              </div>
              <div
                className="flex flex-1 flex-col gap-0.5"
                data-testid="payment-profile-content"
              >
                <div
                  className="font-semibold text-foreground"
                  data-testid="payment-profile-content-body"
                >
                  {opt.label}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {opt.delivery}
                </div>
              </div>
            </button>
          ))}
        </div>

        <h5
          className="text-xl font-bold text-foreground"
          data-testid="header-payment-method"
        >
          <span data-testid="header-payment-method-text">
            Other payment methods
          </span>
        </h5>

        <div className="flex flex-col gap-3">
          {PAYMENT_OPTIONS.slice(1).map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="button"
              data-testid={`payment-profile-${opt.id}`}
              className={cn(
                "flex w-full items-center gap-4 rounded-lg border bg-white p-4 text-left transition-colors",
                selectedId === opt.id
                  ? "border-[3px] border-[#226BA4]"
                  : "border border-[#607081] hover:border-[#607081]/80"
              )}
              onClick={() => setSelectedId(opt.id)}
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted"
                aria-label={opt.label}
              >
                <opt.icon className="h-5 w-5 text-foreground" />
              </div>
              <div
                className="flex flex-1 flex-col gap-0.5"
                data-testid="payment-profile-content"
              >
                <div
                  className="font-semibold text-foreground"
                  data-testid="payment-profile-content-body"
                >
                  {opt.label}
                </div>
                <div className="text-sm font-medium text-muted-foreground">
                  {opt.delivery}
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <p>
            Delivery speed is an{" "}
            <button
              type="button"
              className="cursor-pointer font-medium underline underline-offset-2 hover:no-underline"
            >
              estimate
            </button>
            .
          </p>
          <p>
            Credit cards and business debit cards may charge a cash advance
            fee. To avoid extra fees, use a personal debit card.
          </p>
        </div>

        <Button
          type="button"
          data-testid="continue-button"
          className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
          onClick={handleContinue}
        >
          <span data-testid="button-text">Continue</span>
        </Button>
      </div>
    </TransferStepContainer>
  )
}
