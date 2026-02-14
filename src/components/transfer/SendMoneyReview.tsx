import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface SendMoneyReviewProps {
  amount: number
  fee: number
  feeDiscount: number
  onContinue: () => void
  isSubmitting?: boolean
}

export function SendMoneyReview({
  amount,
  fee,
  feeDiscount,
  onContinue,
  isSubmitting = false,
}: SendMoneyReviewProps) {
  const total = Math.max(0, amount + fee - feeDiscount)

  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-800">
        Delivers instantly
      </div>
      <Card className="border-[#E1DDD7]">
        <CardContent className="pt-6 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Fee</span>
            <span className="font-medium">{fee.toFixed(2)} USD</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Fee discount</span>
            <span className="font-medium text-emerald-600">
              - {feeDiscount.toFixed(2)} USD
            </span>
          </div>
          <div className="border-t border-border pt-3">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-muted-foreground">Total No U.S. tax</span>
              <span className="text-[#2C415A] underline">
                {total.toFixed(2)} USD
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
      <Button
        onClick={onContinue}
        disabled={isSubmitting}
        className="h-11 w-full bg-[#2C415A] text-base font-semibold hover:bg-[#22354C]"
      >
        {isSubmitting ? "Processing..." : "Continue"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Delivery speed is an <span className="underline">estimate</span>.
      </p>
      <p className="text-center text-xs text-muted-foreground">
        New customer offer applied: zero fees and a promotional exchange rate
        for the first 6,000.00 USD of this transfer. Standard rate applies to
        the remainder of this transfer.
      </p>
    </div>
  )
}
