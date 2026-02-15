import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { US_STATES } from "@/data/us-states"

const payWithCardSchema = z.object({
  cardNumber: z
    .string()
    .min(13, "Enter a valid card number")
    .max(19, "Card number is too long")
    .regex(/^[0-9\s]+$/, "Enter digits only"),
  expMonth: z.string().length(2, "MM required"),
  expYear: z.string().length(2, "YY required"),
  cvc: z.string().min(3, "Enter valid security code").max(4),
  cardName: z.string().min(1, "Name is required").max(100),
})

type PayWithCardFormData = z.infer<typeof payWithCardSchema>

export interface BillingAddress {
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
}

function getStateLabel(value: string): string {
  const s = US_STATES.find((x) => x.value === value)
  return s?.label ?? value
}

function formatBillingAddress(addr: BillingAddress): string {
  const line2 = addr.addressLine2?.trim() ? `\n${addr.addressLine2}` : ""
  return `${addr.addressLine1}${line2}\n${addr.city}, ${getStateLabel(addr.state)}  ${addr.postalCode}`
}

export interface PayWithCardStepProps {
  senderName?: string
  billingAddress?: BillingAddress | null
  onBack: () => void
  onContinue: (data: PayWithCardFormData) => void
}

export function PayWithCardStep({
  senderName = "",
  billingAddress = null,
  onBack,
  onContinue,
}: PayWithCardStepProps) {
  const form = useForm<PayWithCardFormData>({
    resolver: zodResolver(payWithCardSchema),
    defaultValues: {
      cardNumber: "",
      expMonth: "",
      expYear: "",
      cvc: "",
      cardName: senderName,
    },
  })

  const useHomeAddress = billingAddress != null

  function onSubmit(data: PayWithCardFormData) {
    onContinue(data)
  }

  return (
    <TransferStepContainer title="Pay with card" onBack={onBack}>
      <div
        className="flex flex-col gap-6"
        data-testid="PaymentCardDetailsScreen"
      >
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2" data-testid="card-logo-label-wrapper">
            <Label
              htmlFor="cc-number"
              className="text-sm font-medium text-foreground"
            >
              Card number
            </Label>
            <div
              className="flex items-center gap-2 rounded-[3px] border border-[#607081] bg-white px-4"
              data-testid="card-provider-logo-set"
            >
              <Input
                id="cc-number"
                type="tel"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="e.g., 1234 5678 1234 5678"
                aria-label="Card number, required"
                aria-required
                data-testid="cc-number"
                className="h-12 flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                {...form.register("cardNumber")}
              />
            </div>
            {form.formState.errors.cardNumber && (
              <p className="text-sm text-destructive">
                {form.formState.errors.cardNumber.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-[1fr_1fr] gap-4">
            <div className="flex flex-col gap-2">
              <Label className="text-sm font-medium text-foreground">
                Expiration date
              </Label>
              <div className="flex h-12 items-center gap-1 rounded-[3px] border border-[#607081] bg-white px-4">
                <Input
                  type="tel"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="MM"
                  aria-label="Expiration date, Month"
                  data-testid="ccmonth"
                  className="h-full flex-1 border-0 bg-transparent text-center shadow-none focus-visible:ring-0"
                  {...form.register("expMonth")}
                />
                <span className="text-base font-semibold text-foreground">/</span>
                <Input
                  type="tel"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="YY"
                  aria-label="Expiration date, Year"
                  data-testid="ccyear"
                  className="h-full flex-1 border-0 bg-transparent text-center shadow-none focus-visible:ring-0"
                  {...form.register("expYear")}
                />
              </div>
              {(form.formState.errors.expMonth ||
                form.formState.errors.expYear) && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.expMonth?.message ??
                    form.formState.errors.expYear?.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="cvc"
                className="text-sm font-medium text-foreground"
              >
                Security code
              </Label>
              <div className="flex h-12 items-center gap-2 rounded-[3px] border border-[#607081] bg-white px-4">
                <Input
                  id="cvc"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="e.g., 123"
                  aria-label="Security code"
                  data-testid="cvc"
                  className="h-full flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0"
                  {...form.register("cvc")}
                />
                <button
                  type="button"
                  aria-label="Help"
                  data-testid="question-icon-pressable"
                  className="rounded-full p-1 text-muted-foreground hover:bg-muted"
                >
                  <HelpCircle className="h-4 w-4" />
                </button>
              </div>
              {form.formState.errors.cvc && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.cvc.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="cc-name"
              className="text-sm font-medium text-foreground"
            >
              Your name as it appears on card
            </Label>
            <Input
              id="cc-name"
              type="text"
              autoCapitalize="words"
              autoComplete="cc-name"
              placeholder="e.g., John Smith"
              aria-label="Your name as it appears on card, required"
              aria-required
              data-testid="cc-name"
              className="h-12 border border-[#607081] bg-white px-4"
              {...form.register("cardName")}
            />
            {form.formState.errors.cardName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.cardName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <h5
              className="text-xl font-bold text-foreground"
              data-testid="header-Billing address"
            >
              Billing address
            </h5>
            {useHomeAddress && (
              <>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="mt-1 h-5 w-5 rounded border-input"
                  />
                  <span className="text-base">Use home address</span>
                </label>
                <div
                  className="rounded-lg bg-muted/50 px-3 py-2 text-sm text-muted-foreground"
                  data-testid="address-component"
                >
                  {formatBillingAddress(billingAddress).replace(/\n/g, " ")}
                </div>
              </>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            Your card will not be charged until you confirm the total and pay on
            the next step.
          </p>

          <Button
            type="submit"
            data-testid="continue-button"
            className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
          >
            <span data-testid="continue-button-text">Review details</span>
          </Button>
        </form>
      </div>
    </TransferStepContainer>
  )
}
