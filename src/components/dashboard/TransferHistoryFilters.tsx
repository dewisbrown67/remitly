import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronLeft, ChevronRight } from "lucide-react"

export type TransferFilter = "all" | "in_progress" | "delivered"

export interface TransferHistoryFiltersProps {
  filter: TransferFilter
  onFilterChange: (filter: TransferFilter) => void
  pageSize: number
  onPageSizeChange: (size: number) => void
  page: number
  onPageChange: (page: number) => void
  totalItems: number
  hasTransfers: boolean
}

const PAGE_SIZE_OPTIONS = [10, 25, 50] as const

export function TransferHistoryFilters({
  filter,
  onFilterChange,
  pageSize,
  onPageSizeChange,
  page,
  onPageChange,
  totalItems,
  hasTransfers,
}: TransferHistoryFiltersProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const canPrev = page > 0
  const canNext = page < totalPages - 1

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Tabs
        value={filter}
        onValueChange={(v) => onFilterChange(v as TransferFilter)}
      >
        <TabsList>
          <TabsTrigger value="all" data-testid="button-text">
            All transfers
          </TabsTrigger>
          <TabsTrigger value="in_progress">In progress</TabsTrigger>
          <TabsTrigger value="delivered">Delivered</TabsTrigger>
        </TabsList>
      </Tabs>

      {hasTransfers && (
        <div className="flex items-center gap-2">
          <Select
            value={String(pageSize)}
            onValueChange={(v) => onPageSizeChange(Number(v))}
          >
            <SelectTrigger
              className="w-[180px]"
              aria-label="Page size"
              data-testid="page-size"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZE_OPTIONS.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  Show {size} per page
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            disabled={!canPrev}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={!canNext}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  )
}
