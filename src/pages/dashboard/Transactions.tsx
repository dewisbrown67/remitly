import { useMemo, useState } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { useUserTransfers } from "@/features/transfer/transfer.hooks"
import { TransferHistoryHeader } from "@/components/dashboard/TransferHistoryHeader"
import { TransferHistoryFilters } from "@/components/dashboard/TransferHistoryFilters"
import type { TransferFilter } from "@/components/dashboard/TransferHistoryFilters"
import { TransferHistoryEmptyState } from "@/components/dashboard/TransferHistoryEmptyState"
import { TransferHistoryTable } from "@/components/dashboard/TransferHistoryTable"
import type { TransferDocument } from "@/features/transfer/transfer.api"

function filterTransfers(
  transfers: TransferDocument[],
  filter: TransferFilter
): TransferDocument[] {
  if (filter === "all") return transfers
  if (filter === "delivered") {
    return transfers.filter((t) =>
      ["completed", "delivered"].includes(t.status?.toLowerCase() ?? "")
    )
  }
  if (filter === "in_progress") {
    return transfers.filter(
      (t) => !["completed", "delivered"].includes(t.status?.toLowerCase() ?? "")
    )
  }
  return transfers
}

export function Transactions() {
  const { user, loading: authLoading } = useAuth()
  const {
    data: transfers = [],
    isLoading,
    isError,
    refetch,
  } = useUserTransfers(user?.uid)
  const [filter, setFilter] = useState<TransferFilter>("all")
  const [pageSize, setPageSize] = useState(10)
  const [page, setPage] = useState(0)

  const filtered = useMemo(
    () => filterTransfers(transfers, filter),
    [transfers, filter]
  )

  const paginated = useMemo(() => {
    const start = page * pageSize
    return filtered.slice(start, start + pageSize)
  }, [filtered, page, pageSize])

  const totalFiltered = filtered.length

  function handleDownload() {
    const rows = [
      [
        "Reference Number",
        "Recipient",
        "Amount sent",
        "Amount received",
        "Fees",
        "Submitted on",
        "Delivery method",
        "Payment method",
        "Status",
      ],
      ...filtered.map((t) => [
        t.referenceNumber ?? t.id,
        t.recipientName ?? "-",
        `${t.amount} ${t.fromCurrency}`,
        `${t.toCurrency}`,
        `${(t.amount ?? 0) * 0.02} ${t.fromCurrency}`,
        new Date(t.createdAt).toLocaleDateString(),
        (t.deliveryMethod as string) ?? "Bank Deposit",
        (t.paymentMethod as string) ?? "Bank transfer",
        t.status ?? "-",
      ]),
    ]
    const csv = rows.map((r) => r.join(",")).join("\n")
    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `transfer-history-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="container mx-auto max-w-6xl space-y-6 px-4">
      <TransferHistoryHeader onDownload={handleDownload} />

      <TransferHistoryFilters
        filter={filter}
        onFilterChange={(f) => {
          setFilter(f)
          setPage(0)
        }}
        pageSize={pageSize}
        onPageSizeChange={(s) => {
          setPageSize(s)
          setPage(0)
        }}
        page={page}
        onPageChange={setPage}
        totalItems={totalFiltered}
        hasTransfers={totalFiltered > 0}
      />

      {authLoading || (user && isLoading) ? (
        <p className="py-12 text-center text-muted-foreground">Loading...</p>
      ) : isError ? (
        <div className="flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-muted-foreground">
            Unable to load transfer history. Please try again.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-sm font-semibold text-[#226BA4] hover:underline"
          >
            Retry
          </button>
        </div>
      ) : totalFiltered === 0 ? (
        <TransferHistoryEmptyState />
      ) : (
        <TransferHistoryTable transfers={paginated} />
      )}
    </div>
  )
}
