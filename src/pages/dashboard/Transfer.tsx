import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { TransferForm } from "@/features/transfer/TransferForm"

export function Transfer() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Send Money</h1>
      <Card className="max-w-md">
        <CardHeader>
          <h2 className="font-semibold">New transfer</h2>
          <p className="text-sm text-muted-foreground">
            Send money to any email address
          </p>
        </CardHeader>
        <CardContent>
          <TransferForm />
        </CardContent>
      </Card>
    </div>
  )
}
