import { Link, useLocation } from "react-router-dom"
import { ChevronDown, HelpCircle, LogOut } from "lucide-react"
import { useCountryModal } from "@/contexts/CountryModalContext"
import { useLanguage } from "@/contexts/LanguageContext"
import { signOut } from "@/firebase/auth.service"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { CountryFlag } from "@/components/common/CountryFlag"
import { LANGUAGES, type Language } from "@/contexts/LanguageContext"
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
        "rounded-lg px-4 py-3 text-base font-bold text-[#19293a]",
        isActive ? "bg-[#f3f4f7]" : "hover:bg-[#f3f4f7]",
        className
      )}
    >
      {label}
    </Link>
  )
}

interface DashboardMobileNavProps {
  onSendToCountry: (country: string) => void
  t: (key: string) => string
  displayName?: string
}

export function DashboardMobileNav({ onSendToCountry, t, displayName }: DashboardMobileNavProps) {
  const location = useLocation()
  const { openCountryModal } = useCountryModal()
  const lang = useLanguage()

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-md text-white hover:bg-white/10 md:hidden"
          aria-label="Open menu"
        >
          <span className="block h-0.5 w-5 rounded-full bg-current" />
          <span className="block h-0.5 w-5 rounded-full bg-current" />
          <span className="block h-0.5 w-5 rounded-full bg-current" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-full max-w-[min(320px,100vw)] overflow-y-auto border-[#E1DDD7] bg-white"
      >
        <SheetHeader>
          <SheetTitle className="sr-only">Menu</SheetTitle>
        </SheetHeader>
        <nav className="mt-6 flex flex-col gap-1">
          {displayName != null && (
            <>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] font-semibold text-[#19293a] hover:bg-[#f3f4f7]"
                  >
                    Hi, {displayName}!
                    <ChevronDown className="size-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  side="right"
                  className="z-[9999] w-[var(--radix-dropdown-menu-trigger-width)]"
                >
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard">{t("dashboard")}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => openCountryModal()}>
                    {t("sendMoney")}
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/dashboard/track">{t("trackTransfer")}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/help" className="flex items-center gap-2">
                      <HelpCircle className="size-4" />
                      {t("help")}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="mr-2 size-4" />
                    {t("signOut")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <div className="my-1 border-t border-[#E1DDD7]" />
            </>
          )}
          {primaryNav.map(({ to, labelKey, isDropdown }) => {
            const isActive =
              location.pathname === to ||
              (to === "/dashboard" && location.pathname === "/dashboard")
            if (isDropdown) {
              return (
                <DropdownMenu key={to} modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] font-semibold text-[#19293a]",
                        location.pathname === "/dashboard/transfer"
                          ? "bg-[#f3f4f7]"
                          : "hover:bg-[#f3f4f7]"
                      )}
                    >
                      {t(labelKey)}
                      <ChevronDown className="size-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    side="right"
                    className="z-[9999] w-[var(--radix-dropdown-menu-trigger-width)]"
                  >
                    {SEND_MONEY_COUNTRIES.map((country) => (
                      <DropdownMenuItem
                        key={country}
                        onClick={() => onSendToCountry(country)}
                        className="flex cursor-pointer items-center gap-2"
                      >
                        <CountryFlag countryName={country} size="sm" />
                        <span>Send to {country}</span>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuItem
                      onClick={() => openCountryModal()}
                      className="font-medium text-[#2C415A]"
                    >
                      {t("moreCountries")}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            }
            return (
              <NavLinkItem
                key={to}
                to={to}
                label={t(labelKey)}
                isActive={isActive}
              />
            )
          })}
          <div className="my-2 border-t border-[#E1DDD7]" />
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-[15px] font-semibold text-[#19293a] hover:bg-[#f3f4f7]"
              >
                {t(lang?.language?.toLowerCase() ?? "english")}
                <ChevronDown className="size-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              side="right"
              className="z-[9999] w-[var(--radix-dropdown-menu-trigger-width)]"
            >
              {LANGUAGES.map((language) => (
                <DropdownMenuItem
                  key={language}
                  onClick={() => lang?.setLanguage(language as Language)}
                  className="cursor-pointer"
                >
                  {language}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            to="/help"
            className="flex items-center gap-2 rounded-lg px-4 py-3 text-[15px] font-semibold text-[#19293a] hover:bg-[#f3f4f7]"
          >
            <HelpCircle className="size-4" />
            {t("help")}
          </Link>
          <Button
            variant="outline"
            className="mt-2 w-full justify-center gap-2 border-[#E1DDD7]"
            onClick={() => signOut()}
          >
            <LogOut className="size-4" />
            {t("signOut")}
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
