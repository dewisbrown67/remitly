import { Link } from "react-router-dom"
import { ChevronDown, LogOut } from "lucide-react"
import { Logo } from "@/components/common/Logo"
import { useAuth } from "@/contexts/AuthContext"
import { signOut } from "@/firebase/auth.service"
import { CountryFlag } from "@/components/common/CountryFlag"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const COUNTRIES = ["United States", "India", "Mexico", "Philippines", "United Kingdom"]
const LANGUAGES = ["English", "Hindi", "Spanish"]

export function Topbar() {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E1DDD7] bg-white">
      <nav className="container flex min-h-[56px] min-w-0 items-center justify-between gap-4 px-4 py-3 sm:min-h-[60px] md:min-h-[72px] md:gap-8 md:py-4">
        {/* Left: logo only */}
        <Link
          to="/"
          aria-label="Remitly Money"
          className="flex shrink-0 items-center text-[#2C415A] py-1"
        >
          <Logo variant="default" type="full" size={48} />
        </Link>

        {/* Right: desktop nav + auth, or mobile hamburger only */}
        <div className="flex flex-shrink-0 items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            <li>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                  >
                    <CountryFlag countryName="United States" size="sm" />
                    <span>Destination</span>
                    <ChevronDown className="size-4 opacity-70" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" side="top" className="w-48">
                  {COUNTRIES.map((c) => (
                    <DropdownMenuItem key={c}>
                      <span className="flex items-center gap-2">
                        <CountryFlag countryName={c} size="sm" />
                        {c}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
            <li>
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-label="Select language"
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                  >
                    English
                    <ChevronDown className="size-4 opacity-70" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" side="top" className="w-36" role="listbox">
                  {LANGUAGES.map((lang) => (
                    <DropdownMenuItem key={lang}>{lang}</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
            <li>
              <Link
                to="/help"
                className="rounded-full px-4 py-2.5 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
              >
                Help
              </Link>
            </li>
          </ul>
          {/* Desktop only: login/signup or user menu */}
          <ul className="hidden items-center gap-2 md:flex">
            {user ? (
              <li>
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-full px-4 py-2.5 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                    >
                      {user.displayName || user.email}
                      <ChevronDown className="size-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" side="top">
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard">Dashboard</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => signOut()}>
                      <LogOut className="size-4 mr-2" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </li>
            ) : (
              <>
                <li>
                  <Link
                    to="/login"
                    className="rounded-full px-4 py-2.5 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                  >
                    Log in
                  </Link>
                </li>
                <li>
                  <Button
                    asChild
                    className="rounded-full bg-[#2C415A] px-6 py-2.5 text-base font-semibold hover:bg-[#22354C]"
                  >
                    <Link to="/signup">Sign up</Link>
                  </Button>
                </li>
              </>
            )}
          </ul>
          {/* Mobile only: hamburger opens full menu (all links + login/signup inside) */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-md hover:bg-[#EFECE7] md:hidden"
                aria-expanded={false}
                aria-label="Open menu"
              >
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-[min(320px,100vw)] overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile navigation">
                <div className="mb-2 flex rounded-full border border-[#E1DDD7] p-0.5">
                  <Link
                    to="/"
                    className="flex-1 rounded-full bg-[#EFECE7] px-4 py-2.5 text-center text-sm font-bold text-[#2C415A]"
                  >
                    Personal
                  </Link>
                  <Link
                    to="/"
                    className="flex-1 rounded-full px-4 py-2.5 text-center text-sm font-semibold text-[#2C415A]"
                  >
                    Business
                  </Link>
                </div>
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                    >
                      <span className="flex items-center gap-2">
                        <CountryFlag countryName="United States" size="sm" />
                        Destination
                      </span>
                      <ChevronDown className="size-4 opacity-70" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" side="top" className="w-[var(--radix-dropdown-menu-trigger-width)]">
                    {COUNTRIES.map((c) => (
                      <DropdownMenuItem key={c}>
                        <span className="flex items-center gap-2">
                          <CountryFlag countryName={c} size="sm" />
                          {c}
                        </span>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                    >
                      English
                      <ChevronDown className="size-4 opacity-70" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" side="top" className="w-[var(--radix-dropdown-menu-trigger-width)]">
                    {LANGUAGES.map((lang) => (
                      <DropdownMenuItem key={lang}>{lang}</DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link
                  to="/help"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                >
                  Help
                </Link>
                <div className="my-2 border-t border-[#E1DDD7]" />
                {user ? (
                  <>
                    <span className="truncate px-4 py-3 text-sm text-muted-foreground">
                      {user.displayName || user.email}
                    </span>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => signOut()}
                    >
                      <LogOut className="mr-2 size-4" />
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="rounded-lg px-4 py-3 text-base font-semibold text-[#2C415A] hover:bg-[#EFECE7]"
                    >
                      Log in
                    </Link>
                    <Button
                      asChild
                      className="w-full rounded-full bg-[#2C415A] py-6 text-base font-semibold hover:bg-[#22354C]"
                    >
                      <Link to="/signup">Sign up</Link>
                    </Button>
                  </>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
