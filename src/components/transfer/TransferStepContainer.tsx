import { cn } from "@/lib/utils"

interface TransferStepContainerProps {
  title?: string
  subtitle?: string
  children: React.ReactNode
  footer?: React.ReactNode
  onBack?: () => void
  className?: string
}

/**
 * Reusable wrapper for each transfer flow step.
 * Use for calculator, delivery method, review, recipient, confirm, etc.
 */
export function TransferStepContainer({
  title,
  subtitle,
  children,
  footer,
  onBack: _onBack,
  className,
}: TransferStepContainerProps) {
  return (
    <div
      tabIndex={-1}
      className={cn("flex flex-col gap-6", className)}
      data-testid="transfer-step-container"
    >
      {(title || subtitle) && (
        <div className="flex flex-col gap-1">
          {title && (
            <h1
              className="text-xl font-bold leading-7 text-foreground md:text-[20px]"
              aria-label={title}
              data-testid={`header-${title}`}
            >
              {title}
            </h1>
          )}
          {subtitle && (
            <p
              className="text-sm font-medium text-muted-foreground"
              data-testid="header-subtitle"
            >
              {subtitle}
            </p>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col">{children}</div>
      {footer && (
        <div className="mt-4 flex flex-col gap-2 text-center text-xs text-muted-foreground">
          {footer}
        </div>
      )}
    </div>
  )
}
