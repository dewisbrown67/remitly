import { cn } from "@/lib/utils"

const NAVY = "#1F3A8A"

export interface LogoProps {
  /** "default" = dark blue, "light" = white (for dark backgrounds) */
  variant?: "default" | "light"
  /** "icon" = shield only, "full" = icon + Remitly Money text */
  type?: "icon" | "full"
  className?: string
  size?: number
}

function LogoIcon({
  variant,
  size,
  className,
}: {
  variant: "default" | "light"
  size: number
  className?: string
}) {
  const fill = variant === "light" ? "currentColor" : NAVY
  return (
    <svg
      viewBox="0 0 60 70"
      width={size}
      height={size}
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <g transform="translate(5, 5)">
        {/* Shield / envelope shape */}
        <path
          d="M25 0 L50 0 L50 25 Q50 45 25 55 Q0 45 0 25 L0 0 Z"
          fill="none"
          stroke={fill}
          strokeWidth="3.5"
        />
        {/* Handshake */}
        <path
          d="M12 15 L22 8 Q25 6 28 10 L38 5"
          fill="none"
          stroke={fill}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line x1="15" y1="38" x2="28" y2="48" stroke={fill} strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="35" x2="33" y2="45" stroke={fill} strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="32" x2="38" y2="42" stroke={fill} strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function Logo({
  variant = "default",
  type = "full",
  className,
  size = 40,
}: LogoProps) {
  const textClass = variant === "light" ? "text-white" : "text-[#1F3A8A]"

  if (type === "icon") {
    return (
      <span className={cn("inline-flex", variant === "light" && "text-white")}>
        <LogoIcon variant={variant} size={size} className={className} />
      </span>
    )
  }

  const iconSize = Math.round(size * 1.2)
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2",
        className
      )}
    >
      <LogoIcon variant={variant} size={iconSize} />
      <span className="flex flex-col leading-[0.88]">
        <span className={cn("text-base font-bold tracking-tight sm:text-lg", textClass)}>
          Remitly
        </span>
        <span className={cn("text-base font-bold tracking-tight sm:text-lg", textClass)}>
          Money
        </span>
      </span>
    </span>
  )
}
