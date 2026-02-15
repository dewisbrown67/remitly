import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const recipientBankDetailsSchema = z.object({
  accountNumber: z
    .string()
    .min(1, "Account number is required")
    .max(24, "Account number is too long")
    .regex(/^[0-9]+$/, "Account number must contain only digits"),
  ifsc: z.string().max(11).regex(/^[A-Za-z0-9]*$/).optional(),
})

type RecipientBankDetailsFormData = z.infer<typeof recipientBankDetailsSchema>

export interface RecipientBankDetailsStepProps {
  bankName: string
  onBack: () => void
  onContinue: (accountNumber: string, ifsc?: string) => void
}

export function RecipientBankDetailsStep({
  bankName,
  onBack,
  onContinue,
}: RecipientBankDetailsStepProps) {
  const form = useForm<RecipientBankDetailsFormData>({
    resolver: zodResolver(recipientBankDetailsSchema),
    defaultValues: { accountNumber: "", ifsc: "" },
  })

  function onSubmit(data: RecipientBankDetailsFormData) {
    onContinue(data.accountNumber, data.ifsc?.trim() || undefined)
  }

  return (
    <TransferStepContainer
      title="Recipient Bank Details"
      subtitle={`Enter your recipient's ${bankName} account details.`}
      onBack={onBack}
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
        data-testid="RecipientAccountScreen"
      >
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="recipient-account-number"
            className="text-sm font-medium text-foreground"
          >
            Account number
          </Label>
          <Input
            id="recipient-account-number"
            type="text"
            inputMode="numeric"
            autoComplete="on"
            placeholder="e.g., 123456789"
            aria-label="Account number"
            data-testid="recipient-account-number"
            className="h-12 border border-[#607081] bg-white px-4"
            {...form.register("accountNumber")}
          />
          {form.formState.errors.accountNumber && (
            <p className="text-sm text-destructive">
              {form.formState.errors.accountNumber.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="recipient-ifsc"
            className="text-sm font-medium text-foreground"
          >
            IFSC code <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input
            id="recipient-ifsc"
            type="text"
            autoComplete="off"
            placeholder="e.g., SBIN0001234"
            aria-label="IFSC code"
            data-testid="recipient-ifsc"
            maxLength={11}
            className="h-12 border border-[#607081] bg-white px-4 font-mono uppercase"
            {...form.register("ifsc")}
          />
          {form.formState.errors.ifsc && (
            <p className="text-sm text-destructive">
              {form.formState.errors.ifsc.message}
            </p>
          )}
        </div>

        <div
          className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900"
          data-testid="validate-account-number-reminder"
        >
          <span className="text-base" aria-hidden>
            ⚠
          </span>
          <p className="flex-1 font-medium">
            Please verify your recipient's account information. You can lose
            the transfer amount if incorrect information is provided.
          </p>
        </div>

        <Button
          type="submit"
          data-testid="continue-button"
          className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
        >
          <span data-testid="continue-button-text">Continue</span>
        </Button>
      </form>
    </TransferStepContainer>
  )
}
