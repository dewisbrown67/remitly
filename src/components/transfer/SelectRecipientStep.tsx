import { UserPlus } from "lucide-react"
import { getBankNameById } from "@/data/india-banks"
import { useAuth } from "@/contexts/AuthContext"
import { useRecentRecipients } from "@/features/transfer/transfer.hooks"
import type { RecentRecipient } from "@/features/transfer/transfer.api"

const CARD_CLASS =
  "flex min-h-[auto] w-full flex-1 flex-row items-center justify-start rounded-[4px] border border-[#607081] bg-white p-[15px]"

const HEADING_CLASS = "text-[20px] font-bold leading-[28px]"

function formatRecipientSubtitle(r: RecentRecipient): string {
  if (r.recipientBankId && r.recipientAccountNumber) {
    const bankName = getBankNameById(r.recipientBankId)
    const last4 = r.recipientAccountNumber.slice(-4)
    return `${bankName} account ending in ${last4}`
  }
  return `${r.toCurrency} recipient`
}

export interface SelectRecipientStepProps {
  onNewRecipient: () => void
  onSelectRecipient: (recipient: RecentRecipient) => void
}

export function SelectRecipientStep({
  onNewRecipient,
  onSelectRecipient,
}: SelectRecipientStepProps) {
  const { user } = useAuth()
  const recent = useRecentRecipients(user?.uid ?? undefined)

  return (
    <div
      className="flex flex-col"
      data-testid="SelectRecipientScreen"
    >
      <h5
        className={HEADING_CLASS}
        role="heading"
        aria-level={5}
        data-testid="header-Select a recipient to send money"
      >
        Select a recipient to send money
      </h5>

      <button
        type="button"
        onClick={onNewRecipient}
        className={`mb-4 opacity-100 ${CARD_CLASS}`}
        data-testid="add-recipient"
      >
        <div className="flex flex-row items-center gap-2">
          <UserPlus className="size-5 shrink-0 text-foreground" aria-hidden />
          <span className="text-base font-normal text-foreground">
            Send to new recipient
          </span>
        </div>
      </button>

      <h5
        className={HEADING_CLASS}
        role="heading"
        aria-level={5}
        data-testid="header-Recent recipients"
      >
        Recent recipients
      </h5>

      <ul role="list" className="list-none p-0">
        {recent.map((r) => (
          <li
            key={r.referenceNumber ?? `${r.name}-${r.toCurrency}`}
            role="listitem"
            tabIndex={0}
            onClick={() => onSelectRecipient(r)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                onSelectRecipient(r)
              }
            }}
            className={`mb-4 cursor-pointer opacity-100 ${CARD_CLASS} hover:bg-muted/50`}
            data-testid={`recipient-${r.referenceNumber ?? r.name.replace(/\s+/g, "-").toLowerCase()}`}
          >
            <div className="flex min-w-0 flex-1 flex-row items-center justify-between gap-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-base font-semibold text-foreground">
                  {r.name}
                </span>
                <span className="text-base font-normal text-muted-foreground">
                  {formatRecipientSubtitle(r)}
                </span>
              </div>
              <span
                className="shrink-0 text-base text-foreground"
                aria-label="Select"
                role="img"
              >
                →
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
