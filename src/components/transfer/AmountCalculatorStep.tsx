import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CountryFlag } from "@/components/common/CountryFlag"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { PaymentMethodCard, type PaymentMethodOption } from "@/components/transfer/PaymentMethodCard"
import {
  COUNTRY_TO_CURRENCY,
  CURRENCY_TO_COUNTRY,
  type Currency,
} from "@/features/transfer/transfer.schema"
import { useTransferQuote } from "@/features/transfer/transfer.hooks"

const FROM_CURRENCY: Currency = "USD"
const PROMO_RATE = 90.8

const calculatorSchema = z.object({
  amount: z.number().min(0.01, "Enter an amount"),
  paymentMethod: z.string().min(1),
})

type CalculatorFormData = z.infer<typeof calculatorSchema>

function formatDisplayAmount(value: number): string {
  if (value <= 0) return "0.00"
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export interface AmountCalculatorStepProps {
  destinationCountry: string
  onBack?: () => void
  onContinue: (payload: {
    amount: number
    toCurrency: Currency
    paymentMethod: string
  }) => void
}

export function AmountCalculatorStep({
  destinationCountry,
  onBack,
  onContinue,
}: AmountCalculatorStepProps) {
  const toCurrency =
    (COUNTRY_TO_CURRENCY[destinationCountry] as Currency) ?? "INR"

  const form = useForm<CalculatorFormData>({
    resolver: zodResolver(calculatorSchema),
    defaultValues: { amount: 1000, paymentMethod: "debit" },
  })

  const rawAmount = form.watch("amount")
  const amount =
    typeof rawAmount === "number" && !Number.isNaN(rawAmount) ? rawAmount : 0
  const paymentMethod = form.watch("paymentMethod") ?? "debit"
  const quote = useTransferQuote(amount, FROM_CURRENCY, toCurrency)
  const receiverGets =
    quote.data?.receiverGets ?? (amount > 0 ? amount * PROMO_RATE : 0)
  const rateLabel = `1 USD = ${PROMO_RATE} ${toCurrency}`

  const paymentOptions: PaymentMethodOption[] = [
    {
      id: "debit",
      label: "Debit card",
      badge: "Express",
      delivery: "Delivers instantly",
      receiveAmount: formatDisplayAmount(receiverGets),
      receiveCurrency: toCurrency,
      rateLabel,
      note: null,
    },
    {
      id: "bank",
      label: "Bank account",
      badge: null,
      delivery: "Delivers in 3 to 6 days",
      receiveAmount: formatDisplayAmount(receiverGets),
      receiveCurrency: toCurrency,
      rateLabel,
      note: null,
    },
    {
      id: "credit",
      label: "Credit card",
      badge: null,
      delivery: "Delivers instantly",
      receiveAmount: formatDisplayAmount(receiverGets),
      receiveCurrency: toCurrency,
      rateLabel,
      note: "3% processing fee applies",
    },
  ]

  function onSubmit(data: CalculatorFormData) {
    if (data.amount <= 0) return
    onContinue({
      amount: data.amount,
      toCurrency,
      paymentMethod: data.paymentMethod,
    })
  }

  const fromCountry = CURRENCY_TO_COUNTRY[FROM_CURRENCY]
  const toCountry = CURRENCY_TO_COUNTRY[toCurrency]
  const FEE_USD = 3.99
  const FEE_DISCOUNT = 3.99
  const totalUsd = amount

  return (
    <TransferStepContainer
      title="Send money with Remitly"
      onBack={onBack}
      footer={
        <>
          <p className="text-[11px] text-muted-foreground">
            Delivery speed is an{" "}
            <button
              type="button"
              className="cursor-pointer font-medium underline underline-offset-2 hover:no-underline"
            >
              estimate
            </button>
            .
          </p>
          <p className="text-[11px] text-muted-foreground">
            <span className="font-semibold">New customer offer applied:</span> zero
            fees and a promotional exchange rate for the first 6,000.00&nbsp;USD
            of this transfer. Standard rate applies to the remainder of this
            transfer.
          </p>
        </>
      }
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center gap-6">
        <div
          className="flex w-full max-w-[500px] flex-col gap-4"
          data-testid="PayInMerchandisingCalculatorScreen"
        >
          <div className="w-full overflow-hidden rounded-[6px] border border-[rgb(179,190,204)] bg-white shadow-sm">
            <div className="px-4 pt-4 pb-3">
              <span className="text-sm font-normal text-muted-foreground">
                You send
              </span>
              <div className="flex min-h-[48px] items-center gap-2 pt-1">
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  placeholder="0.00"
                  inputMode="decimal"
                  aria-label={`You send: ${fromCountry}`}
                  aria-required
                  className="min-h-[48px] flex-1 border-0 bg-transparent p-0 !text-[24px] font-semibold leading-[29px] tabular-nums shadow-none placeholder:text-[#607081] focus-visible:ring-0 md:!text-[24px] [font-family:inherit]"
                  data-testid="send-value"
                  {...form.register("amount", { valueAsNumber: true })}
                />
                <div className="flex shrink-0 items-center gap-2">
                  <CountryFlag countryName={fromCountry} size="sm" className="size-[21px] shrink-0" />
                  <span className="text-sm font-medium text-foreground">USD</span>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200" aria-hidden />
            <div className="px-4 pt-3 pb-4">
              <span className="text-sm font-normal text-muted-foreground">
                They receive
              </span>
              <div className="flex min-h-[48px] items-center gap-2 pt-1">
                <span className="min-h-[48px] flex-1 py-3 text-[24px] font-semibold leading-[29px] tabular-nums">
                  {formatDisplayAmount(receiverGets)}
                </span>
                <div className="flex shrink-0 items-center gap-2">
                  <CountryFlag countryName={toCountry} size="sm" className="size-[21px] shrink-0" />
                  <span className="text-sm font-medium text-foreground">
                    {toCurrency}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            className="h-auto justify-start p-0 text-sm font-normal text-muted-foreground hover:bg-transparent"
            data-testid="exchange-rate-container"
          >
            <span>{rateLabel}</span>
          </Button>

          <div
            className="flex w-full items-center gap-2 rounded-[4px] border border-[#425263]/20 bg-[#d4e8d4] px-3 py-2.5 shadow-sm"
            data-testid="promo-rate-banner"
          >
            <span className="text-base">✨</span>
            <span className="flex-1 text-sm font-normal text-foreground">
              <span className="font-semibold">Promo exchange rate</span> applied
            </span>
            <button
              type="button"
              className="rounded-full p-0.5 text-muted-foreground hover:bg-[#c5e1a5]"
              aria-label="More info"
            >
              <Info className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex w-full max-w-[500px] flex-col gap-3">
          <h5
            className="text-[20px] font-medium leading-[28px] text-foreground"
            role="heading"
            aria-level={5}
          >
            Select payment method
          </h5>
          <div className="flex flex-col gap-3">
            {paymentOptions.map((opt) => (
              <PaymentMethodCard
                key={opt.id}
                option={opt}
                selected={paymentMethod === opt.id}
                onSelect={() => form.setValue("paymentMethod", opt.id)}
                data-testid={`payment-card-${opt.id === "debit" ? "1" : opt.id === "bank" ? "2" : "3"}`}
              />
            ))}
          </div>
        </div>

        {(() => {
          const selectedOption = paymentOptions.find((o) => o.id === paymentMethod)
          const deliveryLabel = selectedOption?.delivery ?? "Delivers instantly"
          return (
            <div
              className="w-full max-w-[500px] rounded-[4px] border border-[#226BA4]/20 bg-sky-50/80 px-4 py-3 shadow-sm"
              data-testid="delivery-summary-section"
            >
              <h6 className="mb-3 text-base font-semibold text-foreground">
                {deliveryLabel}
              </h6>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-normal text-muted-foreground">Fee</span>
                  <span className="font-semibold tabular-nums text-foreground">
                    {formatDisplayAmount(FEE_USD)}&nbsp;USD
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-normal text-muted-foreground">
                    Fee discount
                  </span>
                  <span className="font-semibold tabular-nums text-muted-foreground">
                    - {formatDisplayAmount(FEE_DISCOUNT)}&nbsp;USD
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <div className="flex flex-col items-start gap-0.5">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xs font-normal text-muted-foreground">
                      No U.S. tax
                    </span>
                  </div>
                  <span className="text-base font-semibold tabular-nums text-[#226BA4]">
                    {formatDisplayAmount(totalUsd)}&nbsp;USD
                  </span>
                </div>
              </div>
            </div>
          )
        })()}

        <Button
          type="submit"
          data-testid="continue-button"
          className="min-h-12 w-full max-w-[500px] bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a] shadow-sm"
          disabled={amount <= 0}
        >
          <span data-testid="continue-button-text">Continue</span>
        </Button>
      </form>
    </TransferStepContainer>
  )
}
