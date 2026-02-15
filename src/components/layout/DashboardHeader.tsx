import { Link, useLocation, useNavigate } from "react-router-dom"
import { ChevronDown, HelpCircle, LogOut } from "lucide-react"
import { Logo } from "@/components/common/Logo"
import { useAuth } from "@/contexts/AuthContext"
import { useCountryModal } from "@/contexts/CountryModalContext"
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
        "rounded-full px-4 py-2.5 text-base font-bold transition-colors lg:px-5 lg:text-[17px]",
        isActive
          ? "bg-muted text-foreground"
          : "text-foreground hover:bg-muted",
        className
      )}
    >
      {label}
    </Link>
  )
}

function getDisplayName(email: string | null, displayName: string | null): string {
  if (displayName?.trim()) return displayName.trim()
  if (email) {
    const part = email.split("@")[0]
    if (part) return part
  }
  return "User"
}

export function DashboardHeader() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { openCountryModal } = useCountryModal()
  const lang = useLanguage()
  const t = lang?.t ?? ((k: string) => k)
  const displayName = getDisplayName(user?.email ?? null, user?.displayName ?? null)

  function handleSendToCountry(country: string) {
    addRecentCountry(country)
    navigate("/dashboard/transfer", { state: { country } })
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#19293a] bg-[#19293a] md:border-[#E1DDD7] md:bg-white">
      <nav className="mx-auto flex min-h-[56px] min-w-0 max-w-[1140px] items-center justify-between gap-4 px-3 py-3 sm:min-h-[60px] sm:px-4 md:min-h-[64px] lg:px-4">
        {/* Left: logo only (light on mobile, default on desktop) */}
        <Link
          to="/dashboard"
          className="flex shrink-0 items-center text-white md:text-foreground"
          aria-label="Remitly Money"
        >
          <span className="shrink-0 md:hidden">
            <Logo variant="light" type="full" size={36} />
          </span>
          <span className="hidden shrink-0 md:inline-flex">
            <Logo variant="default" type="full" size={42} />
          </span>
        </Link>
        {/* Center (desktop only): nav links centered */}
        <div className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-1 lg:gap-2">
            {primaryNav.map(({ to, labelKey, isDropdown }) => (
              <li key={to}>
                {isDropdown ? (
                  <DropdownMenu modal={false}>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        className={cn(
                          "flex items-center gap-1 rounded-full px-4 py-2.5 text-base font-bold transition-colors text-white hover:bg-white/10 md:text-foreground md:hover:bg-muted lg:px-5 lg:text-[17px]",
                          location.pathname === "/dashboard/transfer" && "bg-white/15 md:bg-muted"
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
                          className="flex cursor-pointer items-center gap-2 px-3 py-2.5 text-base font-medium"
                        >
                          <CountryFlag countryName={country} size="sm" />
                          <span>Send to {country}</span>
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuItem
                        onClick={() => openCountryModal()}
                        className="border-t border-[#E1DDD7] px-3 py-2.5 text-base font-semibold text-[#2C415A]"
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
                    className={cn(
                      "text-white hover:bg-white/10 md:text-foreground md:hover:bg-muted",
                      (location.pathname === to ||
                        (to === "/dashboard" && location.pathname === "/dashboard")) &&
                        "!bg-white/15 md:!bg-muted"
                    )}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
        {/* Right: English above Hi (desktop), hamburger (mobile) */}
        <div className="flex flex-shrink-0 flex-col items-end gap-1 md:gap-2">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-base font-bold text-white transition-colors hover:bg-white/10 md:flex md:text-foreground md:hover:bg-muted lg:px-4 lg:text-[17px]"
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
                  className="cursor-pointer px-3 py-2.5 text-base font-medium"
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
                className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-base font-bold text-white transition-colors hover:bg-white/10 md:flex md:text-foreground md:hover:bg-muted lg:px-4 lg:text-[17px]"
              >
                Hi, {displayName}!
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
                  className="cursor-pointer px-3 py-2.5 text-base font-medium"
                >
                  {t("dashboard")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => openCountryModal()}>
                <span className="cursor-pointer px-3 py-2.5 text-base font-medium">
                  {t("sendMoney")}
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/dashboard/track"
                  className="cursor-pointer px-3 py-2.5 text-base font-medium"
                >
                  {t("trackTransfer")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link
                  to="/help"
                  className="flex cursor-pointer items-center gap-2 px-3 py-2.5 text-base font-medium"
                >
                  <HelpCircle className="size-4" />
                  {t("help")}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => signOut()}
                className="cursor-pointer px-3 py-2.5 text-base font-medium"
              >
                <LogOut className="mr-2 inline size-4" />
                {t("signOut")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DashboardMobileNav
            onSendToCountry={handleSendToCountry}
            t={t}
            displayName={displayName}
          />
        </div>
      </nav>
    </header>
  )
}
