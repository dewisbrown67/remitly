import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const addBankAccountSchema = z.object({
  routingNumber: z
    .string()
    .min(9, "Routing number must be 9 digits")
    .max(9, "Routing number must be 9 digits")
    .regex(/^[0-9]+$/, "Enter digits only"),
  accountNumber: z
    .string()
    .min(4, "Account number is required")
    .max(17, "Account number is too long")
    .regex(/^[0-9]+$/, "Enter digits only"),
  accountHolderName: z.string().min(1, "Name is required").max(100),
})

type AddBankAccountFormData = z.infer<typeof addBankAccountSchema>

export interface AddBankAccountStepProps {
  senderName?: string
  onBack: () => void
  onContinue: (data: AddBankAccountFormData) => void
}

export function AddBankAccountStep({
  senderName = "",
  onBack,
  onContinue,
}: AddBankAccountStepProps) {
  const form = useForm<AddBankAccountFormData>({
    resolver: zodResolver(addBankAccountSchema),
    defaultValues: {
      routingNumber: "",
      accountNumber: "",
      accountHolderName: senderName,
    },
  })

  function onSubmit(data: AddBankAccountFormData) {
    onContinue(data)
  }

  return (
    <TransferStepContainer title="Add bank account" onBack={onBack}>
      <div
        className="flex flex-col gap-6"
        data-testid="AddBankAccountScreen"
      >
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-3 rounded-lg border border-[#607081] bg-muted/30 p-4">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted"
              aria-label="Bank account"
            >
              <Building2 className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Bank account</p>
              <p className="text-sm text-muted-foreground">
                Delivers in 3 to 6 days
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="routing-number"
              className="text-sm font-medium text-foreground"
            >
              Routing number
            </Label>
            <Input
              id="routing-number"
              type="tel"
              inputMode="numeric"
              autoComplete="off"
              placeholder="e.g., 021000021"
              aria-label="Routing number, required"
              aria-required
              data-testid="routing-number"
              maxLength={9}
              className="h-12 border border-[#607081] bg-white px-4"
              {...form.register("routingNumber")}
            />
            {form.formState.errors.routingNumber && (
              <p className="text-sm text-destructive">
                {form.formState.errors.routingNumber.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="bank-account-number"
              className="text-sm font-medium text-foreground"
            >
              Account number
            </Label>
            <Input
              id="bank-account-number"
              type="tel"
              inputMode="numeric"
              autoComplete="off"
              placeholder="e.g., 1234567890"
              aria-label="Account number, required"
              aria-required
              data-testid="bank-account-number"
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
              htmlFor="account-holder-name"
              className="text-sm font-medium text-foreground"
            >
              Account holder name
            </Label>
            <Input
              id="account-holder-name"
              type="text"
              autoCapitalize="words"
              placeholder="e.g., John Smith"
              aria-label="Account holder name, required"
              aria-required
              data-testid="account-holder-name"
              className="h-12 border border-[#607081] bg-white px-4"
              {...form.register("accountHolderName")}
            />
            {form.formState.errors.accountHolderName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.accountHolderName.message}
              </p>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            Your bank account will not be charged until you confirm the total
            and pay on the next step.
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
