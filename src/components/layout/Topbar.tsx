import { Link } from "react-router-dom"
import { Handshake, ChevronDown, LogOut } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { signOut } from "@/firebase/auth.service"
import { CountryFlag } from "@/components/common/CountryFlag"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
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

interface TopbarProps {
  mobileMenuTrigger?: React.ReactNode
}

export function Topbar({ mobileMenuTrigger }: TopbarProps) {
  const { user } = useAuth()
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E1DDD7] bg-white">
      <nav className="container flex min-h-[72px] items-center justify-between gap-6 px-4 py-4 md:gap-8">
        <div className="flex min-w-0 flex-1 items-center gap-6 md:gap-8">
          {mobileMenuTrigger}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <button
                type="button"
                className="flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1.5 rounded-md hover:bg-[#EFECE7]"
                aria-expanded={false}
                aria-label="Open menu"
              >
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
                <span className="block h-0.5 w-6 rounded-full bg-[#2C415A]" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-[min(320px,100vw)]">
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
                    <span className="px-4 py-3 text-sm text-muted-foreground truncate">
                      {user.displayName || user.email}
                    </span>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => signOut()}
                    >
                      <LogOut className="size-4 mr-2" />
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
          <Link
            to="/"
            aria-label="Remit Money"
            className="flex h-8 shrink-0 items-center gap-2 text-[#2C415A]"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded bg-[#2C415A]">
              <Handshake className="size-4 text-white" />
            </div>
            <span className="whitespace-nowrap text-lg font-bold leading-8">Remit Money</span>
          </Link>
          <Tabs defaultValue="personal" className="hidden md:block">
            <TabsList
              role="tablist"
              aria-orientation="horizontal"
              className="h-10 rounded-full border border-[#E1DDD7] bg-transparent p-0.5"
            >
              <TabsTrigger
                value="personal"
                role="tab"
                aria-selected={true}
                className="rounded-full px-5 py-2 text-base font-semibold text-[#2C415A] data-[state=active]:bg-[#EFECE7] data-[state=active]:font-bold"
                asChild
              >
                <Link to="/">Personal</Link>
              </TabsTrigger>
              <TabsTrigger
                value="business"
                role="tab"
                aria-selected={false}
                className="rounded-full px-5 py-2 text-base font-semibold text-[#2C415A] data-[state=active]:bg-[#EFECE7] data-[state=active]:font-bold"
                asChild
              >
                <Link to="/">Business</Link>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="flex flex-shrink-0 items-center gap-1">
          <ul className="hidden items-center gap-1 sm:flex">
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
          <ul className="flex items-center gap-2">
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
        </div>
      </nav>
    </header>
  )
}
