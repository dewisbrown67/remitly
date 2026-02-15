import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { REASON_FOR_SENDING_OPTIONS } from "@/data/reason-for-sending"

const reasonForSendingSchema = z.object({
  reason: z.string().min(1, "Please select a reason"),
})

type ReasonForSendingFormData = z.infer<typeof reasonForSendingSchema>

export interface ReasonForSendingStepProps {
  onBack: () => void
  onContinue: (reasonCode: string) => void
}

export function ReasonForSendingStep({
  onBack,
  onContinue,
}: ReasonForSendingStepProps) {
  const form = useForm<ReasonForSendingFormData>({
    resolver: zodResolver(reasonForSendingSchema),
    defaultValues: { reason: "" },
  })

  function onSubmit(data: ReasonForSendingFormData) {
    onContinue(data.reason)
  }

  return (
    <TransferStepContainer
      title="Reason for Sending"
      subtitle="We are required by law to collect this information."
      onBack={onBack}
    >
      <div className="flex flex-col gap-6" data-testid="ReasonForSendingScreen">
        <div
          className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-sm font-medium text-sky-900"
          data-testid="reason-for-sending-warning"
        >
          To avoid transfer cancellation, please select the correct reason for
          sending.
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="reason-for-sending"
              className="text-sm font-medium text-foreground"
            >
              Reason for Sending
            </Label>
            <Controller
              name="reason"
              control={form.control}
              render={({ field }) => (
                <Select
                  value={field.value || undefined}
                  onValueChange={field.onChange}
                  required
                >
                  <SelectTrigger
                    id="reason-for-sending"
                    aria-label="Reason for Sending, required"
                    aria-required
                    data-testid="reason-for-sending"
                    className="h-12 border border-[#607081] bg-white px-4 data-[placeholder]:text-[#607081]"
                  >
                    <SelectValue placeholder="Select a reason" />
                  </SelectTrigger>
                  <SelectContent>
                    {REASON_FOR_SENDING_OPTIONS.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        data-testid={`reason-option-${opt.value}`}
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {form.formState.errors.reason && (
              <p className="text-sm text-destructive">
                {form.formState.errors.reason.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            data-testid="continue-button"
            className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
          >
            <span data-testid="continue-button-text">Continue</span>
          </Button>
        </form>
      </div>
    </TransferStepContainer>
  )
}
