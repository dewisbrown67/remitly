import { cn } from "@/lib/utils"
import { getCountryCode } from "@/lib/country-codes"

const FLAG_BASE = "/flags"

type CountryFlagProps = {
  countryName: string
  className?: string
  size?: "sm" | "md" | "lg"
}

const sizeClasses = {
  sm: "h-4 w-5 shrink-0 rounded-sm object-cover",
  md: "h-5 w-6 shrink-0 rounded-sm object-cover",
  lg: "h-6 w-8 shrink-0 rounded object-cover",
}

export function CountryFlag({
  countryName,
  className,
  size = "md",
}: CountryFlagProps) {
  const code = getCountryCode(countryName)
  const src = `${FLAG_BASE}/${code}.svg`
  return (
    <img
      src={src}
      alt=""
      role="presentation"
      className={cn(sizeClasses[size], className)}
      loading="lazy"
    />
  )
}
