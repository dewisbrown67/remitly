import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { Send } from "lucide-react"

export function TransferHistoryEmptyState() {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 rounded-lg border border-dashed p-12 text-center">
      <div className="flex h-32 w-32 items-center justify-center rounded-full bg-muted">
        <Send className="h-16 w-16 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-lg font-semibold">No transfers yet</p>
        <p className="max-w-sm text-sm text-muted-foreground">
          Once you send money, we&apos;ll show you a detailed list of your
          transfers here.
        </p>
      </div>
      <Button asChild>
        <Link to="/dashboard/transfer">
          <Send className="h-4 w-4" />
          Send money
        </Link>
      </Button>
    </div>
  )
}
