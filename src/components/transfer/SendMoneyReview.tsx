import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

function maskAccountNumber(value: string): string {
  if (!value || value.length < 4) return "****"
  return `****${value.slice(-4)}`
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 py-2 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium">{value || "—"}</span>
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-3 text-sm font-bold text-foreground">{children}</h3>
  )
}

export interface SendMoneyReviewProps {
  senderName: string
  receiverName: string
  senderAccountNumber?: string
  receiverAccountNumber?: string
  ifscOrSwift?: string
  transactionDateTime: string
  amount: number
  fromCurrency: string
  toCurrency: string
  typeOfTransaction: string
  durationOfDelivery: string
  fee: number
  feeDiscount: number
  onContinue: () => void
  isSubmitting?: boolean
}

export function SendMoneyReview({
  senderName,
  receiverName,
  senderAccountNumber,
  receiverAccountNumber,
  ifscOrSwift,
  transactionDateTime,
  amount,
  fromCurrency,
  toCurrency,
  typeOfTransaction,
  durationOfDelivery,
  fee,
  feeDiscount,
  onContinue,
  isSubmitting = false,
}: SendMoneyReviewProps) {
  const total = Math.max(0, amount + fee - feeDiscount)

  return (
    <TransferStepContainer
      title="Review transfer"
      subtitle="Please verify all details before continuing."
      footer={
        <>
          <p>Delivery speed is an estimate.</p>
          <p>
            New customer offer applied: zero fees and a promotional exchange
            rate. Standard rate applies to the remainder.
          </p>
        </>
      }
    >
      <div className="space-y-6">
        <div className="rounded-lg bg-sky-100 px-4 py-3 text-sm font-semibold text-sky-800">
          {durationOfDelivery}
        </div>

        <Card className="overflow-hidden border-[#E1DDD7]">
          <CardContent className="p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <SectionHeading>Sender Details</SectionHeading>
                <div className="rounded-md bg-muted/40 p-4">
                  <DetailRow label="Name" value={senderName} />
                  <DetailRow
                    label="Account Number"
                    value={senderAccountNumber ? maskAccountNumber(senderAccountNumber) : "—"}
                  />
                  <DetailRow label="IFSC / SWIFT" value={ifscOrSwift ?? "—"} />
                </div>
              </div>
              <div>
                <SectionHeading>Receiver Details</SectionHeading>
                <div className="rounded-md bg-muted/40 p-4">
                  <DetailRow label="Name" value={receiverName} />
                  <DetailRow
                    label="Account Number"
                    value={receiverAccountNumber ? maskAccountNumber(receiverAccountNumber) : "—"}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6">
              <SectionHeading>Transaction Details</SectionHeading>
              <div className="rounded-md bg-muted/40 p-4">
                <DetailRow label="Date & Time" value={transactionDateTime} />
                <DetailRow
                  label="Amount"
                  value={`${amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${fromCurrency} → ${toCurrency}`}
                />
              </div>
            </div>

            <div className="mt-6">
              <SectionHeading>Cost Breakdown</SectionHeading>
              <div className="rounded-md bg-muted/40 p-4">
                <DetailRow label="Type of Transaction" value={typeOfTransaction} />
                <DetailRow label="Duration of Delivery" value={durationOfDelivery} />
                <DetailRow
                  label="Transaction Fee"
                  value={`${fee.toFixed(2)} ${fromCurrency}`}
                />
                <DetailRow
                  label="Transaction Discount"
                  value={`-${feeDiscount.toFixed(2)} ${fromCurrency}`}
                />
                <div className="flex justify-between border-t border-border py-3 font-semibold">
                  <span className="text-muted-foreground">Total (No U.S. tax)</span>
                  <span className="text-[#2C415A]">
                    {total.toFixed(2)} {fromCurrency}
                  </span>
                </div>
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
      </div>
    </TransferStepContainer>
  )
}
