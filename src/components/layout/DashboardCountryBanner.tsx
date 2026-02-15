import { CountryFlag } from "@/components/common/CountryFlag"
import { useDashboardCountry } from "@/contexts/DashboardCountryContext"
import { cn } from "@/lib/utils"

interface DashboardCountryBannerProps {
  className?: string
}

export function DashboardCountryBanner({ className }: DashboardCountryBannerProps) {
  const ctx = useDashboardCountry()
  const country = ctx?.country ?? "India"

  return (
    <div
      className={cn(
        "hidden w-full min-w-0 items-center justify-center border-b border-[#19293a] bg-[#19293a] py-3 sm:py-3.5 md:flex",
        className
      )}
      role="status"
      aria-label={`Sending to ${country}`}
    >
      <div className="flex items-center gap-2 px-3 py-1.5 text-base font-bold text-white sm:text-[17px]">
        <CountryFlag countryName={country} size="sm" className="shrink-0" />
        <span className="truncate">{country}</span>
      </div>
    </div>
  )
}
