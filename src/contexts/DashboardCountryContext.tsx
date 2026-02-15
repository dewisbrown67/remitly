import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { fetchCountryFromIp, getDetectedCountry } from "@/lib/country-codes"

const DASHBOARD_COUNTRY_CACHE_KEY = "remit-dashboard-country-ip-v2"

function getCachedCountry(): string | null {
  try {
    return sessionStorage.getItem(DASHBOARD_COUNTRY_CACHE_KEY)
  } catch {
    return null
  }
}

function setCachedCountry(country: string): void {
  try {
    sessionStorage.setItem(DASHBOARD_COUNTRY_CACHE_KEY, country)
  } catch {
    // ignore
  }
}

interface DashboardCountryContextValue {
  country: string
}

const DashboardCountryContext = createContext<DashboardCountryContextValue | null>(null)

export function useDashboardCountry() {
  const ctx = useContext(DashboardCountryContext)
  if (!ctx) return null
  return ctx
}

interface DashboardCountryProviderProps {
  children: ReactNode
}

export function DashboardCountryProvider({ children }: DashboardCountryProviderProps) {
  const [country, setCountry] = useState(() => {
    const cached = getCachedCountry()
    if (cached) return cached
    return getDetectedCountry()
  })

  useEffect(() => {
    fetchCountryFromIp().then(({ country: next, fromIp }) => {
      setCountry(next)
      if (fromIp) setCachedCountry(next)
    })
  }, [])

  return (
    <DashboardCountryContext.Provider value={{ country }}>
      {children}
    </DashboardCountryContext.Provider>
  )
}
