import { Button } from "@/components/ui/button"
import type { BankOption } from "@/data/india-banks"
import { ChevronRight } from "lucide-react"

interface BankOptionCardProps {
  bank: BankOption
  onSelect: () => void
  "data-testid"?: string
}

/**
 * Reusable card for a single bank option: optional logo, name, arrow.
 * Used in Popular and More options lists.
 */
export function BankOptionCard({
  bank,
  onSelect,
  "data-testid": dataTestId,
}: BankOptionCardProps) {
  return (
    <Button
      type="button"
      variant="outline"
      role="button"
      tabIndex={0}
      aria-checked={false}
      data-testid={dataTestId ?? `destination-${bank.id}`}
      className="mb-4 h-auto min-h-0 w-full flex flex-row items-center justify-start gap-4 rounded border border-[#607081] bg-white p-4 text-left last:mb-0"
      onClick={onSelect}
    >
      <div className="flex min-w-0 flex-1 flex-row items-center gap-4">
        {bank.logoUrl ? (
          <img
            src={bank.logoUrl}
            alt=""
            className="h-10 w-10 shrink-0 rounded object-contain"
            data-testid="content"
          />
        ) : (
          <div className="h-10 w-10 shrink-0 rounded bg-muted" />
        )}
        <span className="min-w-0 flex-1 text-base font-semibold leading-tight text-foreground">
          {bank.name}
        </span>
      </div>
      <span
        className="shrink-0 text-base font-medium text-foreground"
        aria-label="Select"
        role="img"
      >
        <ChevronRight className="size-5" />
      </span>
    </Button>
  )
}
