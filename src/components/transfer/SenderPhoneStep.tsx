import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Info, Lock } from "lucide-react"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const senderPhoneSchema = z.object({
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Phone number is too long")
    .regex(/^[0-9\s]+$/, "Enter digits only"),
})

type SenderPhoneFormData = z.infer<typeof senderPhoneSchema>

export interface SenderPhoneStepProps {
  countryCode?: string
  onBack: () => void
  onContinue: (phone: string) => void
}

const DEFAULT_COUNTRY_LABEL = "US (+1)"

export function SenderPhoneStep({
  countryCode = DEFAULT_COUNTRY_LABEL,
  onBack,
  onContinue,
}: SenderPhoneStepProps) {
  const form = useForm<SenderPhoneFormData>({
    resolver: zodResolver(senderPhoneSchema),
    defaultValues: { phone: "" },
  })

  function onSubmit(data: SenderPhoneFormData) {
    onContinue(data.phone.trim())
  }

  return (
    <TransferStepContainer title="Sender phone" onBack={onBack}>
      <div className="flex flex-col gap-6" data-testid="SenderPhoneScreen">
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="sender-phone"
              className="text-sm font-medium text-foreground"
            >
              Phone number
            </Label>
            <div className="flex h-12 overflow-hidden rounded-[3px] border border-[#607081] bg-white">
              <div
                className="flex shrink-0 items-center px-4 text-base font-semibold text-foreground"
                data-testid="select-phone-region"
              >
                {countryCode}
              </div>
              <Input
                id="sender-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="e.g., 201 555 0123"
                aria-label="Phone number, required"
                aria-required
                data-testid="sender-phone"
                className="h-full min-w-0 flex-1 border-0 bg-transparent px-4 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                {...form.register("phone")}
              />
            </div>
            {form.formState.errors.phone && (
              <p className="text-sm text-destructive">
                {form.formState.errors.phone.message}
              </p>
            )}
          </div>

          <div
            className="flex items-start gap-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-sm text-sky-900"
            data-testid="sender-phone-disclaimer"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              By providing your number, you agree that we may contact you via
              call or text in regards to your Remitly account or transfer.
            </p>
          </div>

          <Button
            type="submit"
            data-testid="continue-button"
            className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
          >
            <span data-testid="continue-button-text">Continue</span>
          </Button>

          <div
            className="flex items-start gap-2 text-sm text-muted-foreground"
            data-testid="sender-phone-privacy"
          >
            <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <p>
              This information helps prevent fraud and makes Remitly safer. We
              keep it secure and confidential.
            </p>
          </div>
        </form>
      </div>
    </TransferStepContainer>
  )
}
