import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export interface TransferHistoryHeaderProps {
  onDownload?: () => void
}

export function TransferHistoryHeader({ onDownload }: TransferHistoryHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <h2
        className="text-xl font-bold leading-7"
        data-testid="header-Your transfers"
      >
        Your transfers
      </h2>
      <Button
        variant="outline"
        size="sm"
        onClick={onDownload}
        data-testid="transfer-history-download-button"
      >
        <Download className="h-4 w-4" />
        Download
      </Button>
    </div>
  )
}
