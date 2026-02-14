import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { useNavigate } from "react-router-dom"
import { CountrySelectModal } from "@/components/transfer/CountrySelectModal"

type OpenOptions = { onSelect?: (country: string) => void } | void

interface CountryModalContextValue {
  openCountryModal: (options?: OpenOptions) => void
}

const CountryModalContext = createContext<CountryModalContextValue | null>(null)

export function useCountryModal() {
  const ctx = useContext(CountryModalContext)
  if (!ctx) throw new Error("useCountryModal must be used within CountryModalProvider")
  return ctx
}

interface CountryModalProviderProps {
  children: ReactNode
}

export function CountryModalProvider({ children }: CountryModalProviderProps) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const onSelectRef = useRef<((country: string) => void) | null>(null)

  const openCountryModal = useCallback((options?: OpenOptions) => {
    onSelectRef.current = options?.onSelect ?? null
    setOpen(true)
  }, [])

  const handleSelectCountry = useCallback((country: string) => {
    const callback = onSelectRef.current
    onSelectRef.current = null
    setOpen(false)
    if (callback) {
      callback(country)
    } else {
      navigate("/dashboard/transfer", { state: { country } })
    }
  }, [navigate])

  const handleOpenChange = useCallback((next: boolean) => {
    if (!next) onSelectRef.current = null
    setOpen(next)
  }, [])

  return (
    <CountryModalContext.Provider value={{ openCountryModal }}>
      {children}
      <CountrySelectModal
        open={open}
        onOpenChange={handleOpenChange}
        onSelectCountry={handleSelectCountry}
      />
    </CountryModalContext.Provider>
  )
}
