import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const recipientPhoneSchema = z.object({
  phone: z
    .string()
    .max(15, "Phone number is too long")
    .regex(/^[0-9\s]*$/, "Enter digits only"),
})

type RecipientPhoneFormData = z.infer<typeof recipientPhoneSchema>

export interface RecipientNotificationStepProps {
  countryCode?: string
  onBack: () => void
  onContinue: (phone: string | undefined) => void
  onSkip: () => void
}

const DEFAULT_COUNTRY_LABEL = "IN (+91)"

export function RecipientNotificationStep({
  countryCode = DEFAULT_COUNTRY_LABEL,
  onBack,
  onContinue,
  onSkip,
}: RecipientNotificationStepProps) {
  const form = useForm<RecipientPhoneFormData>({
    resolver: zodResolver(recipientPhoneSchema),
    defaultValues: { phone: "" },
  })

  function onSubmit(data: RecipientPhoneFormData) {
    const value = data.phone?.trim()
    onContinue(value && value.length > 0 ? value : undefined)
  }

  function handleSkip() {
    onSkip()
  }

  return (
    <TransferStepContainer
      title="Recipient notification"
      subtitle="Would you like us to text your recipient with transfer updates?"
      onBack={onBack}
    >
      <div className="flex flex-col gap-6" data-testid="RecipientPhoneScreen">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="recipient-phone-number"
              className="text-sm font-medium text-foreground"
            >
              Recipient mobile number (optional)
            </Label>
            <div className="flex h-12 overflow-hidden rounded-[3px] border border-[#607081] bg-white">
              <div className="flex shrink-0 items-center px-4 text-base font-semibold text-foreground">
                {countryCode}
              </div>
              <Input
                id="recipient-phone-number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="e.g., 81234 56789"
                aria-label="Recipient mobile number (optional)"
                data-testid="recipient-phone-number"
                className="h-full flex-1 min-w-0 border-0 bg-transparent px-4 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                {...form.register("phone")}
              />
            </div>
            {form.formState.errors.phone && (
              <p className="text-sm text-destructive">
                {form.formState.errors.phone.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <Button
              type="submit"
              data-testid="continue-button"
              className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
            >
              <span data-testid="continue-button-text">Continue</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              data-testid="skip-button"
              className="min-h-12 w-full text-base font-medium text-muted-foreground hover:bg-muted hover:text-muted-foreground"
              onClick={handleSkip}
            >
              <span data-testid="skip-button-text">Skip</span>
            </Button>
          </div>
        </form>
      </div>
    </TransferStepContainer>
  )
}
