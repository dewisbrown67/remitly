import type { Currency } from "@/features/transfer/transfer.schema"
import { cn } from "@/lib/utils"

export interface PaymentMethodOption {
  id: string
  label: string
  badge?: string | null
  delivery: string
  receiveAmount: string
  receiveCurrency: Currency
  rateLabel?: string
  note?: string | null
}

interface PaymentMethodCardProps {
  option: PaymentMethodOption
  selected: boolean
  onSelect: () => void
  "data-testid"?: string
}

export function PaymentMethodCard({
  option,
  selected,
  onSelect,
  "data-testid": dataTestId,
}: PaymentMethodCardProps) {
  return (
    <button
      type="button"
      role="button"
      tabIndex={0}
      data-testid={dataTestId ?? `payment-card-${option.id}`}
      className={cn(
        "flex min-h-[141px] w-full flex-row items-stretch rounded-[4px] bg-white text-left transition-all border shadow-sm",
        selected
          ? "border-[3px] border-[#226BA4] p-[13px_1px] shadow-md"
          : "border border-[#425263] p-[15px_3px] hover:border-[#425263]/80 hover:shadow-md"
      )}
      onClick={onSelect}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5 text-left">
        {option.badge && (
          <span
            className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-sky-800"
            data-testid="CHILD_COMPONENT_ID"
          >
            {option.badge}
          </span>
        )}
        <h5
          className="text-lg font-semibold leading-snug text-foreground"
          role="heading"
          aria-level={5}
        >
          {option.label}
        </h5>
        <p className="text-base font-normal text-muted-foreground">
          {option.delivery}
        </p>
        <p className="text-base font-normal tabular-nums text-[#226BA4]">
          {option.receiveAmount} {option.receiveCurrency}
        </p>
        {option.note && (
          <p className="text-sm font-normal text-muted-foreground/90">
            {option.note}
          </p>
        )}
      </div>
    </button>
  )
}
