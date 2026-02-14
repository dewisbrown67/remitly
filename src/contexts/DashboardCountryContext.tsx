import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react"

interface DashboardCountryContextValue {
  country: string
  setCountry: (country: string) => void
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

const DEFAULT_COUNTRY = "India"

export function DashboardCountryProvider({ children }: DashboardCountryProviderProps) {
  const [country, setCountry] = useState(DEFAULT_COUNTRY)
  return (
    <DashboardCountryContext.Provider value={{ country, setCountry }}>
      {children}
    </DashboardCountryContext.Provider>
  )
}
