import { useState, useMemo } from "react"
import { Search, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { CountryFlag } from "@/components/common/CountryFlag"
import { ALL_COUNTRIES, getRecentCountries, addRecentCountry } from "@/lib/country-codes"
import { cn } from "@/lib/utils"

interface CountrySelectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectCountry: (country: string) => void
}

export function CountrySelectModal({
  open,
  onOpenChange,
  onSelectCountry,
}: CountrySelectModalProps) {
  const [search, setSearch] = useState("")
  const recent = getRecentCountries()
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return ALL_COUNTRIES
    return ALL_COUNTRIES.filter((c) => c.toLowerCase().includes(q))
  }, [search])

  function handleSelect(country: string) {
    addRecentCountry(country)
    onSelectCountry(country)
    onOpenChange(false)
    setSearch("")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-md flex flex-col p-0 gap-0">
        <DialogHeader className="shrink-0 border-b px-6 py-4">
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="text-2xl font-semibold leading-tight text-[#19293a]">
              Where are you sending?
            </DialogTitle>
            <DialogDescription className="sr-only">
              Select a destination country for your transfer.
            </DialogDescription>
            <DialogClose
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
              aria-label="Close"
            >
              <X className="size-5" />
            </DialogClose>
          </div>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10"
            />
          </div>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {recent.length > 0 && (
            <section className="mb-4">
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Recently selected
              </h3>
              <ul className="space-y-0.5">
                {recent.map((country) => (
                  <li key={country}>
                    <button
                      type="button"
                      onClick={() => handleSelect(country)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium text-foreground hover:bg-muted"
                    >
                      <CountryFlag countryName={country} size="sm" />
                      {country}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              All countries
            </h3>
            <ul className="space-y-0.5">
              {filtered.map((country) => (
                <li key={country}>
                  <button
                    type="button"
                    onClick={() => handleSelect(country)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-medium text-foreground hover:bg-muted",
                      recent.includes(country) && "bg-muted/50"
                    )}
                  >
                    <CountryFlag countryName={country} size="sm" />
                    {country}
                  </button>
                </li>
              ))}
            </ul>
            {filtered.length === 0 && (
              <p className="py-4 text-center text-sm text-muted-foreground">
                No countries match your search.
              </p>
            )}
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}
