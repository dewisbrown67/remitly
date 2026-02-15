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
import { MONTHS } from "@/data/months"

const senderDetailsSchema = z
  .object({
    firstName: z.string().min(1, "First name is required").max(100),
    lastName: z.string().min(1, "Last name is required").max(100),
    month: z.string().min(1, "Month is required"),
    day: z.string().min(1, "Day is required").max(2),
    year: z.string().min(1, "Year is required").max(4),
  })
  .refine(
    (data) => {
      const m = parseInt(data.month, 10)
      const d = parseInt(data.day, 10)
      const y = parseInt(data.year, 10)
      if (isNaN(m) || isNaN(d) || isNaN(y)) return false
      const date = new Date(y, m, d)
      return (
        date.getFullYear() === y &&
        date.getMonth() === m &&
        date.getDate() === d
      )
    },
    { message: "Invalid date", path: ["day"] }
  )
  .refine(
    (data) => {
      const y = parseInt(data.year, 10)
      return y >= 1900 && y <= new Date().getFullYear()
    },
    { message: "Year must be valid", path: ["year"] }
  )

type SenderDetailsFormData = z.infer<typeof senderDetailsSchema>

export interface SenderDetailsStepProps {
  onBack: () => void
  onContinue: (data: {
    firstName: string
    lastName: string
    month: string
    day: string
    year: string
  }) => void
}

export function SenderDetailsStep({
  onBack,
  onContinue,
}: SenderDetailsStepProps) {
  const form = useForm<SenderDetailsFormData>({
    resolver: zodResolver(senderDetailsSchema),
    defaultValues: { firstName: "", lastName: "", month: "", day: "", year: "" },
  })

  function onSubmit(data: SenderDetailsFormData) {
    onContinue({
      firstName: data.firstName,
      lastName: data.lastName,
      month: data.month,
      day: data.day,
      year: data.year,
    })
  }

  return (
    <TransferStepContainer
      title="Sender details"
      onBack={onBack}
    >
      <div
        className="flex flex-col gap-6"
        data-testid="SenderNameBirthdayScreen"
      >
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
          data-testid="senders-information"
        >
          <div className="flex flex-col gap-4" data-testid="name-form">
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
                autoComplete="given-name"
                placeholder="e.g., John"
                aria-label="First name, required"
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
                autoComplete="family-name"
                placeholder="e.g., Smith"
                aria-label="Last name, required"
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
          </div>

          <div className="flex flex-col gap-2">
            <Label className="text-sm font-medium text-foreground">
              Date of birth
            </Label>
            <div className="grid grid-cols-[1fr_auto_auto] gap-4">
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="date-month"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Month
                </Label>
                <Controller
                  name="month"
                  control={form.control}
                  render={({ field }) => (
                    <Select
                      value={field.value || undefined}
                      onValueChange={field.onChange}
                      required
                    >
                      <SelectTrigger
                        id="date-month"
                        aria-label="Month, required"
                        aria-required
                        data-testid="Month"
                        className="h-12 border border-[#607081] bg-white px-4 data-[placeholder]:text-[#607081]"
                      >
                        <SelectValue placeholder="" />
                      </SelectTrigger>
                      <SelectContent data-testid="date-month">
                        {MONTHS.map((name, i) => (
                          <SelectItem
                            key={name}
                            value={String(i)}
                            data-testid={`month-option-${i}`}
                          >
                            {name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="date-day"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Day
                </Label>
                <Input
                  id="date-day"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  placeholder="DD"
                  aria-label="Day, required"
                  aria-required
                  data-testid="date-day"
                  className="h-12 border border-[#607081] bg-white px-4"
                  {...form.register("day")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label
                  htmlFor="date-year"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Year
                </Label>
                <Input
                  id="date-year"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="YYYY"
                  aria-label="Year, required"
                  aria-required
                  data-testid="date-year"
                  className="h-12 border border-[#607081] bg-white px-4"
                  {...form.register("year")}
                />
              </div>
            </div>
            {(form.formState.errors.month ||
              form.formState.errors.day ||
              form.formState.errors.year) && (
              <p className="text-sm text-destructive">
                {form.formState.errors.month?.message ??
                  form.formState.errors.day?.message ??
                  form.formState.errors.year?.message}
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

          <div
            className="flex items-start gap-2 text-sm text-muted-foreground"
            data-testid="sender-details-privacy"
          >
            <Lock className="h-4 w-4 shrink-0 mt-0.5" aria-hidden />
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
