import { useState } from "react"
import { Zap, Info } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { CountryFlag } from "@/components/common/CountryFlag"
import {
  COUNTRY_TO_CURRENCY,
  type Currency,
} from "@/features/transfer/transfer.schema"
import { useTransferQuote } from "@/features/transfer/transfer.hooks"
import { cn } from "@/lib/utils"

const FROM_CURRENCY: Currency = "USD"
const PROMO_RATE = 90.8

interface SendMoneyFormProps {
  destinationCountry: string
  onContinue: (payload: {
    amount: number
    toCurrency: Currency
    paymentMethod: string
  }) => void
}

export function SendMoneyForm({
  destinationCountry,
  onContinue,
}: SendMoneyFormProps) {
  const toCurrency =
    (COUNTRY_TO_CURRENCY[destinationCountry] as Currency) ?? "INR"
  const [amount, setAmount] = useState(0)
  const [paymentMethod, setPaymentMethod] = useState("debit")
  const quote = useTransferQuote(amount, FROM_CURRENCY, toCurrency)
  const receiverGets =
    quote.data?.receiverGets ?? (amount > 0 ? amount * PROMO_RATE : 0)

  const paymentOptions = [
    {
      id: "debit",
      label: "Debit card",
      badge: "EXPRESS",
      delivery: "Delivers instantly",
      rate: "1 USD = 90.80 INR",
    },
    {
      id: "bank",
      label: "Bank account",
      badge: null,
      delivery: "Delivers in 3 to 6 days",
      rate: "1 USD = 90.80 INR",
    },
    {
      id: "credit",
      label: "Credit card",
      badge: null,
      delivery: "Delivers instantly",
      rate: "1 USD = 90.80 INR",
      note: "3% processing fee applies",
    },
  ]

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (amount <= 0) return
    onContinue({ amount, toCurrency, paymentMethod })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card className="border-[#E1DDD7]">
        <CardContent className="pt-6 space-y-6">
          <div>
            <Label htmlFor="you-send" className="text-foreground">
              You send
            </Label>
            <div className="mt-1.5 flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2">
              <Input
                id="you-send"
                type="number"
                min="0"
                step="0.01"
                placeholder="0.00"
                value={amount || ""}
                onChange={(e) => setAmount(Number(e.target.value) || 0)}
                className="border-0 p-0 shadow-none focus-visible:ring-0 text-base"
              />
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <CountryFlag countryName="United States" size="sm" />
                USD
              </span>
            </div>
          </div>
          <div>
            <Label className="text-foreground">They receive</Label>
            <div className="mt-1.5 flex items-center gap-2 rounded-md border border-input bg-muted/30 px-3 py-2">
              <span className="flex-1 text-base font-medium">
                {receiverGets > 0 ? receiverGets.toFixed(2) : "0.00"}
              </span>
              <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <CountryFlag countryName={destinationCountry} size="sm" />
                {toCurrency}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            1 USD = {PROMO_RATE} {toCurrency}
          </p>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm font-medium text-emerald-800">
            <Zap className="size-4 shrink-0" />
            <span>Promo exchange rate applied</span>
            <button
              type="button"
              className="ml-auto rounded-full p-0.5 text-emerald-600 hover:bg-emerald-100"
              aria-label="More info"
            >
              <Info className="size-4" />
            </button>
          </div>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-3 text-lg font-bold text-foreground">
          Select payment method
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {paymentOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPaymentMethod(opt.id)}
              className={cn(
                "rounded-lg border-2 bg-white p-4 text-left transition-colors",
                paymentMethod === opt.id
                  ? "border-[#2C415A]"
                  : "border-[#E1DDD7] hover:border-[#2C415A]/50"
              )}
            >
              {opt.badge && (
                <span className="mb-2 inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-800">
                  {opt.badge}
                </span>
              )}
              <p className="font-semibold text-foreground">{opt.label}</p>
              <p className="mt-1 text-sm text-muted-foreground">{opt.delivery}</p>
              <p className="mt-1 text-sm text-muted-foreground">{opt.rate}</p>
              {opt.note && (
                <p className="mt-1 text-xs text-amber-700">{opt.note}</p>
              )}
            </button>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        className="h-11 w-full bg-[#2C415A] text-base font-semibold hover:bg-[#22354C]"
        disabled={amount <= 0}
      >
        Continue
      </Button>
    </form>
  )
}
