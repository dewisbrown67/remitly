import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useTransferByReference } from "@/features/transfer/transfer.hooks"

const STATUS_LABELS: Record<string, string> = {
  completed: "Completed",
  pending: "Pending",
  processing: "Processing",
  failed: "Failed",
}

export function TrackTransfer() {
  const [referenceInput, setReferenceInput] = useState("")
  const [searchRef, setSearchRef] = useState<string | undefined>(undefined)

  const { data: transfer, isLoading, isError } = useTransferByReference(searchRef)

  function handleTrack() {
    const trimmed = referenceInput.trim()
    if (trimmed.length >= 5) {
      setSearchRef(trimmed)
    }
  }

  return (
    <div className="container mx-auto max-w-2xl px-4">
      <h1 className="mb-6 text-2xl font-bold">Track Transfer</h1>
      <Card className="mb-6">
        <CardHeader>
          <h2 className="font-semibold">Enter reference number</h2>
          <p className="text-sm text-muted-foreground">
            Find your transfer status using the reference number from your
            confirmation
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="reference-number">Reference number</Label>
            <Input
              id="reference-number"
              placeholder="e.g. TX-ABCD123456"
              value={referenceInput}
              onChange={(e) => setReferenceInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              className="mt-2"
            />
          </div>
          <Button onClick={handleTrack} disabled={referenceInput.trim().length < 5}>
            Track
          </Button>
        </CardContent>
      </Card>

      {searchRef && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold">Transfer status</h2>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <p className="text-sm text-muted-foreground">Loading...</p>
            )}
            {isError && (
              <p className="text-sm text-destructive">
                Failed to load transfer. Please try again.
              </p>
            )}
            {!isLoading && !transfer && !isError && (
              <p className="text-sm text-muted-foreground">
                No transfer found with this reference number.
              </p>
            )}
            {transfer && !isLoading && (
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Reference</span>
                  <span className="font-mono font-semibold">
                    {transfer.referenceNumber ?? transfer.id}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-semibold">
                    {transfer.amount?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}{" "}
                    {transfer.fromCurrency}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">To</span>
                  <span className="font-semibold">{transfer.toCurrency}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span
                    className={`font-semibold ${
                      transfer.status === "completed"
                        ? "text-green-600"
                        : transfer.status === "failed"
                          ? "text-destructive"
                          : "text-amber-600"
                    }`}
                  >
                    {STATUS_LABELS[transfer.status] ?? transfer.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span>
                    {transfer.createdAt
                      ? new Date(transfer.createdAt).toLocaleDateString()
                      : "-"}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
