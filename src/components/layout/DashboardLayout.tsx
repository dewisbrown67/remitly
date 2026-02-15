import { Link, Outlet } from "react-router-dom"
import { LogOut } from "lucide-react"
import { Logo } from "@/components/common/Logo"
import { signOut } from "@/firebase/auth.service"
import { ErrorBoundary } from "@/components/common/ErrorBoundary"
import { Footer } from "@/components/common/Footer"
import { CountryModalProvider } from "@/contexts/CountryModalContext"
import { DashboardCountryProvider } from "@/contexts/DashboardCountryContext"
import { DashboardHeader } from "./DashboardHeader"
import { DashboardCountryBanner } from "./DashboardCountryBanner"

function DashboardHeaderFallback() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#19293a] bg-[#19293a]">
      <nav className="mx-auto flex min-h-[56px] max-w-[1140px] items-center justify-between px-4 py-3 sm:px-[10px] lg:px-4">
        <Link
          to="/dashboard"
          className="flex items-center text-white"
          aria-label="Remitly Money"
        >
          <Logo variant="light" type="full" size={40} />
        </Link>
        <button
          type="button"
          onClick={() => signOut()}
          className="rounded-full px-4 py-2 text-[15px] font-semibold text-white hover:bg-white/10"
        >
          <LogOut className="mr-2 inline size-4" />
          Log out
        </button>
      </nav>
    </header>
  )
}

export function DashboardLayoutWrapper() {
  return (
    <CountryModalProvider>
      <DashboardCountryProvider>
        <div className="page-wrapper flex min-h-screen flex-col bg-[#fdfcfa]">
          <ErrorBoundary fallback={<DashboardHeaderFallback />}>
            <DashboardHeader />
          </ErrorBoundary>
          <DashboardCountryBanner />
          <main className="main-content relative z-10 m-0 flex min-h-[70vh] min-w-0 flex-1 flex-shrink-0 flex-col overflow-auto border-0 bg-[#fdfcfa] pt-3 text-left text-base font-normal leading-normal text-[#212529] no-underline">
            <Outlet />
          </main>
          <Footer />
        </div>
      </DashboardCountryProvider>
    </CountryModalProvider>
  )
}
