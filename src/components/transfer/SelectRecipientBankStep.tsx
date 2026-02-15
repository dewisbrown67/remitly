import { useState, useMemo } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"
import { BankOptionCard } from "@/components/transfer/BankOptionCard"
import {
  POPULAR_BANKS_INDIA,
  MORE_BANKS_INDIA,
  type BankOption,
} from "@/data/india-banks"

function filterBanks(banks: BankOption[], query: string): BankOption[] {
  const q = query.trim().toLowerCase()
  if (!q) return banks
  return banks.filter((b) => b.name.toLowerCase().includes(q))
}

export interface SelectRecipientBankStepProps {
  onBack: () => void
  onSelectBank: (bankId: string) => void
}

export function SelectRecipientBankStep({
  onBack,
  onSelectBank,
}: SelectRecipientBankStepProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const popularFiltered = useMemo(
    () => filterBanks(POPULAR_BANKS_INDIA, searchQuery),
    [searchQuery]
  )
  const moreFiltered = useMemo(
    () => filterBanks(MORE_BANKS_INDIA, searchQuery),
    [searchQuery]
  )

  return (
    <TransferStepContainer
      title="Select your recipient's bank"
      subtitle="Recipient pays no fees."
      onBack={onBack}
    >
      <div data-testid="DeliveryLocationScreen">
        <div
          className="flex flex-row items-center gap-2 rounded border-0 bg-transparent py-2"
          data-testid="delivery-location-container"
        >
          <div
            className="flex shrink-0 items-center justify-center text-muted-foreground"
            data-testid="search-search-icon-pressable"
          >
            <Search className="size-5" data-testid="search-icon" />
          </div>
          <Input
            type="search"
            placeholder="Search"
            aria-label="Search"
            enterKeyHint="search"
            autoCapitalize="none"
            data-testid="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          />
        </div>

        <div className="mt-6">
          <h5
            className="mb-3 text-xl font-bold leading-7 text-foreground"
            data-testid="header-Popular"
          >
            Popular
          </h5>
          <ul role="list" className="list-none p-0">
            {popularFiltered.map((bank) => (
              <li key={bank.id} role="listitem" className="list-none">
                <BankOptionCard
                  bank={bank}
                  onSelect={() => onSelectBank(bank.id)}
                  data-testid={`header-destination-${bank.id}`}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h5
            className="mb-3 text-xl font-bold leading-7 text-foreground"
            data-testid="header-More options"
          >
            More options
          </h5>
          <ul
            role="list"
            className="max-h-[60vh] list-none overflow-y-auto p-0"
          >
            {moreFiltered.map((bank) => (
              <li key={bank.id} role="listitem" className="list-none">
                <BankOptionCard
                  bank={bank}
                  onSelect={() => onSelectBank(bank.id)}
                  data-testid={`destination-${bank.id}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </TransferStepContainer>
  )
}
