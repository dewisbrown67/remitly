import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface DeliveryMethodLogo {
  src: string
  alt: string
}

export interface DeliveryMethodOption {
  id: string
  title: string
  description: string
  logos?: DeliveryMethodLogo[]
  moreCount?: number
}

interface DeliveryMethodCardProps {
  option: DeliveryMethodOption
  selected: boolean
  onSelect: () => void
  "data-testid"?: string
}

export function DeliveryMethodCard({
  option,
  selected,
  onSelect,
  "data-testid": dataTestId,
}: DeliveryMethodCardProps) {
  return (
    <Button
      type="button"
      variant="outline"
      role="button"
      tabIndex={0}
      aria-checked={selected}
      data-testid={dataTestId ?? `delivery-method-${option.id}`}
      className={cn(
        "mb-4 h-auto min-h-0 w-full flex flex-row items-center justify-start gap-4 rounded border-2 p-4 text-left",
        "bg-white transition-colors last:mb-0",
        selected
          ? "border-[#226BA4]"
          : "border-[#607081] hover:border-[#607081]/80"
      )}
      onClick={onSelect}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="text-base font-semibold leading-tight text-foreground">
          {option.title}
        </div>
        {(option.logos?.length ?? 0) > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {option.logos?.map((logo) => (
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                className="h-8 w-8 shrink-0 rounded object-contain"
                loading="lazy"
              />
            ))}
            {option.moreCount != null && option.moreCount > 0 && (
              <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-muted px-2 text-xs font-medium text-muted-foreground">
                +{option.moreCount}
              </span>
            )}
          </div>
        )}
        <p className="text-sm font-normal text-muted-foreground">
          {option.description}
        </p>
      </div>
    </Button>
  )
}
