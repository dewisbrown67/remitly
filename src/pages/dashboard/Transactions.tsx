import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function Transactions() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Transactions</h1>
      <Card>
        <CardHeader>
          <h2 className="font-semibold">Recent activity</h2>
          <p className="text-sm text-muted-foreground">
            No transactions yet
          </p>
        </CardHeader>
        <CardContent>
          <p className="py-8 text-center text-muted-foreground">
            Your transaction history will appear here
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
