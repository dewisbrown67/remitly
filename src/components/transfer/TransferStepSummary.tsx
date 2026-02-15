import { Button } from "@/components/ui/button"

function formatDisplayAmount(value: number): string {
  if (value <= 0) return "0.00"
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export interface TransferStepSummaryProps {
  deliverySpeedText: string
  feeUsd: number
  totalUsd: number
  onContinue: () => void
  isContinueDisabled?: boolean
  footerDisclaimer?: React.ReactNode
}

/**
 * Reusable sticky footer for transfer steps: delivery speed, fee, total, continue button.
 */
export function TransferStepSummary({
  deliverySpeedText,
  feeUsd,
  totalUsd,
  onContinue,
  isContinueDisabled = false,
  footerDisclaimer,
}: TransferStepSummaryProps) {
  return (
    <div
      className="flex flex-col gap-4 border-t border-border pt-4"
      data-testid="transfer-step-summary"
    >
      <div className="rounded-md bg-muted/50 px-3 py-2 text-center text-sm font-medium text-muted-foreground">
        {deliverySpeedText}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-muted-foreground">Fee</span>
          <span className="font-semibold tabular-nums">
            {formatDisplayAmount(feeUsd)}&nbsp;USD
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
          <div className="flex flex-col items-start gap-0.5">
            <span className="font-medium text-muted-foreground">Total</span>
            <span className="text-xs text-muted-foreground">No U.S. tax</span>
          </div>
          <span className="font-semibold tabular-nums text-foreground">
            {formatDisplayAmount(totalUsd)}&nbsp;USD
          </span>
        </div>
      </div>
      <Button
        type="button"
        data-testid="continue-button"
        className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a] disabled:opacity-50"
        disabled={isContinueDisabled}
        onClick={onContinue}
      >
        <span data-testid="continue-button-text">Continue</span>
      </Button>
      {footerDisclaimer && (
        <div className="text-center text-xs text-muted-foreground">
          {footerDisclaimer}
        </div>
      )}
    </div>
  )
}
