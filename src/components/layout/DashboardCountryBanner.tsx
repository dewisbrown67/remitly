import { ChevronDown } from "lucide-react"
import { CountryFlag } from "@/components/common/CountryFlag"
import { useDashboardCountry } from "@/contexts/DashboardCountryContext"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const COUNTRIES = ["India", "United States", "Mexico", "Philippines", "United Kingdom"]

interface DashboardCountryBannerProps {
  className?: string
}

export function DashboardCountryBanner({ className }: DashboardCountryBannerProps) {
  const ctx = useDashboardCountry()
  const country = ctx?.country ?? "India"
  const setCountry = ctx?.setCountry ?? (() => {})

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center border-b border-[#19293a] bg-[#19293a] py-2.5",
        className
      )}
    >
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <button
            type="button"
            className="flex items-center gap-2 rounded-md px-3 py-1.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            <CountryFlag countryName={country} size="sm" />
            <span>{country}</span>
            <ChevronDown className="size-4 opacity-80" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="center"
          side="bottom"
          className="z-[9999] w-48 border-[#E1DDD7] bg-white"
        >
          {COUNTRIES.map((c) => (
            <DropdownMenuItem
              key={c}
              onClick={() => setCountry(c)}
              className="flex cursor-pointer items-center gap-2"
            >
              <CountryFlag countryName={c} size="sm" />
              {c}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
