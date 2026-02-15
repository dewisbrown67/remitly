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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock } from "lucide-react"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { US_STATES } from "@/data/us-states"

const senderAddressSchema = z.object({
  addressLine1: z.string().min(1, "Street address is required").max(200),
  addressLine2: z.string().max(100).optional(),
  city: z.string().min(1, "City is required").max(100),
  state: z.string().min(1, "State is required"),
  postalCode: z
    .string()
    .min(1, "Zip code is required")
    .regex(/^\d{5}(-\d{4})?$/, "Enter a valid zip code (e.g., 22124)"),
})

type SenderAddressFormData = z.infer<typeof senderAddressSchema>

export interface SenderAddressStepProps {
  onBack: () => void
  onContinue: (data: SenderAddressFormData) => void
}

export function SenderAddressStep({
  onBack,
  onContinue,
}: SenderAddressStepProps) {
  const form = useForm<SenderAddressFormData>({
    resolver: zodResolver(senderAddressSchema),
    defaultValues: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
    },
  })

  function onSubmit(data: SenderAddressFormData) {
    onContinue(data)
  }

  return (
    <TransferStepContainer title="Sender address" onBack={onBack}>
      <div
        className="flex flex-col gap-6"
        data-testid="SenderAddressScreen"
      >
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="address-line1"
                className="text-sm font-medium text-foreground"
              >
                Street address
              </Label>
              <Input
                id="address-line1"
                type="text"
                autoCapitalize="words"
                autoComplete="address-line1"
                placeholder="e.g., 123 Spring Street"
                aria-label="Street address, required"
                aria-required
                data-testid="address-line1"
                className="h-12 border border-[#607081] bg-white px-4"
                {...form.register("addressLine1")}
              />
              {form.formState.errors.addressLine1 && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.addressLine1.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="address-line2"
                className="text-sm font-medium text-foreground"
              >
                Apartment, suite, unit, etc. (optional)
              </Label>
              <Input
                id="address-line2"
                type="text"
                autoCapitalize="words"
                autoComplete="address-line2"
                placeholder="e.g., Apt 74"
                aria-label="Apartment, suite, unit, etc. (optional)"
                data-testid="address-line2"
                className="h-12 border border-[#607081] bg-white px-4"
                {...form.register("addressLine2")}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="city"
                className="text-sm font-medium text-foreground"
              >
                City
              </Label>
              <Input
                id="city"
                type="text"
                autoCapitalize="words"
                autoComplete="on"
                placeholder="e.g., Fairfax"
                aria-label="City, required"
                aria-required
                data-testid="city"
                className="h-12 border border-[#607081] bg-white px-4"
                {...form.register("city")}
              />
              {form.formState.errors.city && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.city.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="subdivision"
                className="text-sm font-medium text-foreground"
              >
                State
              </Label>
              <Controller
                name="state"
                control={form.control}
                render={({ field }) => (
                  <Select
                    value={field.value || undefined}
                    onValueChange={field.onChange}
                    required
                  >
                    <SelectTrigger
                      id="subdivision"
                      aria-label="State, required"
                      aria-required
                      data-testid="State"
                      className="h-12 border border-[#607081] bg-white px-4 data-[placeholder]:text-[#607081]"
                    >
                      <SelectValue placeholder="Select a state" />
                    </SelectTrigger>
                    <SelectContent data-testid="subdivision">
                      {US_STATES.map((opt) => (
                        <SelectItem
                          key={opt.value}
                          value={opt.value}
                          data-testid={`state-option-${opt.value}`}
                        >
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {form.formState.errors.state && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.state.message}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="postal-code"
                className="text-sm font-medium text-foreground"
              >
                Zip code
              </Label>
              <Input
                id="postal-code"
                type="tel"
                autoComplete="postal-code"
                placeholder="e.g., 22124"
                aria-label="Zip code, required"
                aria-required
                data-testid="postal-code"
                className="h-12 border border-[#607081] bg-white px-4"
                {...form.register("postalCode")}
              />
              {form.formState.errors.postalCode && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.postalCode.message}
                </p>
              )}
            </div>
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
            data-testid="sender-address-privacy"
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
