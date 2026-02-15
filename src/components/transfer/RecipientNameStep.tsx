import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const recipientNameSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(100, "First name is too long"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(100, "Last name is too long"),
})

type RecipientNameFormData = z.infer<typeof recipientNameSchema>

export interface RecipientNameStepProps {
  onBack: () => void
  onContinue: (firstName: string, lastName: string) => void
}

export function RecipientNameStep({
  onBack,
  onContinue,
}: RecipientNameStepProps) {
  const form = useForm<RecipientNameFormData>({
    resolver: zodResolver(recipientNameSchema),
    defaultValues: { firstName: "", lastName: "" },
  })

  function onSubmit(data: RecipientNameFormData) {
    onContinue(data.firstName, data.lastName)
  }

  return (
    <TransferStepContainer
      title="Recipient name"
      subtitle="This information should match the name on your recipient's bank account."
      onBack={onBack}
    >
      <div
        className="flex flex-col gap-4"
        data-testid="RecipientNameScreen"
      >
        <div
          className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-2.5 text-sm font-medium text-sky-900"
          data-testid="recipient-name-ngo-warning"
        >
          Transfers to NGOs or charities in India aren't supported and may be
          automatically canceled.
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
          data-testid="recipient-name-form"
        >
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="first-name"
              className="text-sm font-medium text-foreground"
            >
              First name
            </Label>
            <Input
              id="first-name"
              type="text"
              autoCapitalize="words"
              autoComplete="one-time-code"
              placeholder="e.g., Aarav"
              aria-label="Recipient: First name, required"
              aria-required
              data-testid="first-name"
              className="h-12 border border-[#607081] bg-white px-4"
              {...form.register("firstName")}
            />
            {form.formState.errors.firstName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.firstName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="last-name"
              className="text-sm font-medium text-foreground"
            >
              Last name
            </Label>
            <Input
              id="last-name"
              type="text"
              autoCapitalize="words"
              autoComplete="one-time-code"
              placeholder="e.g., Chawla"
              aria-label="Recipient: Last name, required"
              aria-required
              data-testid="last-name"
              className="h-12 border border-[#607081] bg-white px-4"
              {...form.register("lastName")}
            />
            {form.formState.errors.lastName && (
              <p className="text-sm text-destructive">
                {form.formState.errors.lastName.message}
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
