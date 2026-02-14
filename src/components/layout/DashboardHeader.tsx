import { Link, useLocation, useNavigate } from "react-router-dom"
import { Handshake, ChevronDown, HelpCircle, LogOut } from "lucide-react"
import { useCountryModal } from "@/contexts/CountryModalContext"
import { useDashboardCountry } from "@/contexts/DashboardCountryContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { signOut } from "@/firebase/auth.service"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CountryFlag } from "@/components/common/CountryFlag"
import { DashboardMobileNav } from "@/components/layout/DashboardMobileNav"
import { LANGUAGES, type Language } from "@/contexts/LanguageContext"
import { addRecentCountry } from "@/lib/country-codes"
import { cn } from "@/lib/utils"

const SEND_MONEY_COUNTRIES = [
  "India",
  "Mexico",
  "Philippines",
  "United Kingdom",
  "Colombia",
  "United States",
]

const primaryNav = [
  { to: "/dashboard/transfer", labelKey: "sendMoney", isDropdown: true },
  { to: "/dashboard/transactions", labelKey: "transferHistory", isDropdown: false },
  { to: "/dashboard", labelKey: "referFriends", isDropdown: false },
] as const

function NavLinkItem({
  to,
  label,
  isActive,
  className,
}: {
  to: string
  label: string
  isActive: boolean
  className?: string
}) {
  return (
    <Link
      to={to}
      className={cn(
        "rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors",
        isActive
          ? "bg-white/10 text-white"
          : "text-white/95 hover:bg-white/10 hover:text-white",
        className
      )}
    >
      {label}
    </Link>
  )
}

export function DashboardHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const { openCountryModal } = useCountryModal()
  const dashboardCountry = useDashboardCountry()
  const lang = useLanguage()
  const t = lang?.t ?? ((k: string) => k)

  function handleSendToCountry(country: string) {
    addRecentCountry(country)
    dashboardCountry?.setCountry(country)
    navigate("/dashboard/transfer", { state: { country } })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#19293a] bg-[#19293a]">
      <nav className="mx-auto flex min-h-[56px] max-w-[1140px] items-center justify-between gap-6 px-4 py-3 sm:px-[10px] lg:px-4">
        <div className="flex min-w-0 flex-1 items-center gap-8">
          <Link
            to="/dashboard"
            className="flex shrink-0 items-center gap-2 text-white"
            aria-label="Remit Money"
          >
            <div className="flex size-9 shrink-0 items-center justify-center rounded bg-white/20">
              <Handshake className="size-5 text-white" />
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="text-[17px] font-bold leading-tight text-white">
                Remit Money
              </span>
              <span className="text-[12px] font-medium text-white/85">
                Promises Delivered
              </span>
            </div>
            <span className="text-[17px] font-bold text-white sm:hidden">
              Remit Money
            </span>
          </Link>
          <ul className="hidden items-center gap-2 md:flex">
            {primaryNav.map(({ to, labelKey, isDropdown }) => (
              <li key={to}>
                {isDropdown ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "flex items-center gap-1 rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors",
                          location.pathname === "/dashboard/transfer"
                            ? "bg-white/10 text-white"
                            : "text-white/95 hover:bg-white/10 hover:text-white"
                        )}
                      >
                        {t(labelKey)}
                        <ChevronDown className="size-4 opacity-90" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      align="start"
                      side="bottom"
                      sideOffset={6}
                      className="z-[9999] min-w-[200px] border-[#E1DDD7] bg-white p-1 shadow-lg"
                    >
                      {SEND_MONEY_COUNTRIES.map((country) => (
                        <DropdownMenuItem
                          key={country}
                          onClick={() => handleSendToCountry(country)}
                          className="flex cursor-pointer items-center gap-2 px-3 py-2.5 text-[15px]"
                        >
                          <CountryFlag countryName={country} size="sm" />
                          <span>Send to {country}</span>
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuItem
                        onClick={() => openCountryModal()}
                        className="border-t border-[#E1DDD7] px-3 py-2.5 text-[15px] font-medium text-[#2C415A]"
                      >
                        {t("moreCountries")}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <NavLinkItem
                    to={to}
                    label={t(labelKey)}
                    isActive={
                      location.pathname === to ||
                      (to === "/dashboard" && location.pathname === "/dashboard")
                    }
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-shrink-0 items-center gap-2">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-semibold text-white/95 transition-colors hover:bg-white/10"
              >
                {t(lang?.language?.toLowerCase() ?? "english")}
                <ChevronDown className="size-4 opacity-90" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              side="bottom"
              sideOffset={6}
              className="z-[9999] w-40 border-[#E1DDD7] bg-white p-1 shadow-lg"
            >
              {LANGUAGES.map((language) => (
                <DropdownMenuItem
                  key={language}
                  onClick={() => lang?.setLanguage(language as Language)}
                  className="cursor-pointer px-3 py-2.5 text-[15px]"
                >
                  {language}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-semibold text-white/95 transition-colors hover:bg-white/10"
              >
                {t("welcome")}
                <ChevronDown className="size-4 opacity-90" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              side="bottom"
              sideOffset={6}
              className="z-[9999] w-48 border-[#E1DDD7] bg-white p-1 shadow-lg"
            >
              <DropdownMenuItem asChild>
                <Link
                  to="/dashboard"
                  className="cursor-pointer px-3 py-2.5 text-[15px]"
                >
                  {t("dashboard")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openCountryModal()}>
                <span className="cursor-pointer px-3 py-2.5 text-[15px]">
                  {t("sendMoney")}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/dashboard/track"
                  className="cursor-pointer px-3 py-2.5 text-[15px]"
                >
                  {t("trackTransfer")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/help"
                  className="flex cursor-pointer items-center gap-2 px-3 py-2.5 text-[15px]"
                >
                  <HelpCircle className="size-4" />
                  {t("help")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => signOut()}
                className="cursor-pointer px-3 py-2.5 text-[15px]"
              >
                <LogOut className="mr-2 inline size-4" />
                {t("signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DashboardMobileNav onSendToCountry={handleSendToCountry} t={t} />
        </div>
      </nav>
    </header>
  )
}
