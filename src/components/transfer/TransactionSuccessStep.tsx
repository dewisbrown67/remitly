import { CheckCircle2, Download, List, PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

export interface TransactionSuccessStepProps {
  referenceNumber: string
  amount: number
  fromCurrency: string
  toCurrency: string
  onViewTransactions: () => void
  onNewTransfer: () => void
  onDownloadSlip: () => void
}

export function TransactionSuccessStep({
  referenceNumber,
  amount,
  fromCurrency,
  toCurrency,
  onViewTransactions,
  onNewTransfer,
  onDownloadSlip,
}: TransactionSuccessStepProps) {
  return (
    <TransferStepContainer>
      <div
        className="flex flex-col items-center gap-8 py-6"
        data-testid="TransactionSuccessScreen"
      >
        <div className="flex flex-col items-center gap-4 text-center">
          <div
            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-emerald-50 ring-4 ring-emerald-100"
            aria-hidden
          >
            <CheckCircle2 className="h-14 w-14 text-emerald-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Transfer successful
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              Your transfer of{" "}
              <span className="font-semibold text-foreground">
                {amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}{" "}
                {fromCurrency}
              </span>{" "}
              to {toCurrency} is complete.
            </p>
          </div>
        </div>

        <Card
          className="w-full border-[#E1DDD7] bg-slate-50/50"
          data-testid="reference-number-display"
        >
          <CardContent className="p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Reference number
            </p>
            <p className="mt-1.5 font-mono text-xl font-bold tracking-wider text-foreground">
              {referenceNumber}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Use this number to track your transfer
            </p>
          </CardContent>
        </Card>

        <div className="flex w-full flex-col gap-3">
          <Button
            type="button"
            data-testid="view-transactions-button"
            className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
            onClick={onViewTransactions}
          >
            <List className="h-5 w-5" />
            View transactions
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="new-transfer-button"
            className="min-h-12 w-full border-2 border-[#607081] text-base font-semibold hover:bg-slate-50"
            onClick={onNewTransfer}
          >
            <PlusCircle className="h-5 w-5" />
            New transfer
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="download-slip-button"
            className="min-h-12 w-full border-2 border-[#607081] text-base font-semibold hover:bg-slate-50"
            onClick={onDownloadSlip}
          >
            <Download className="h-5 w-5" />
            Download slip
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Slip includes full details — print or save as PDF
          </p>
        </div>
      </div>
    </TransferStepContainer>
  )
}
