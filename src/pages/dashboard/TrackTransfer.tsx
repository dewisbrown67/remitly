import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

export function TrackTransfer() {
  return (
    <div className="container mx-auto max-w-6xl px-4">
      <h1 className="mb-6 text-2xl font-bold">Track Transfer</h1>
      <Card className="max-w-md">
        <CardHeader>
          <h2 className="font-semibold">Enter transfer ID</h2>
          <p className="text-sm text-muted-foreground">
            Find your transfer status using the ID from your confirmation email
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="transfer-id">Transfer ID</Label>
            <Input
              id="transfer-id"
              placeholder="e.g. TX-123456789"
            />
          </div>
          <Button>Track</Button>
        </CardContent>
      </Card>
    </div>
  )
}
