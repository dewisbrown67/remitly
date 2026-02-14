import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/AuthContext"
import { useUserTransfers } from "@/features/transfer/transfer.hooks"

export function Transactions() {
  const { user } = useAuth()
  const { data: transfers, isLoading } = useUserTransfers(user?.uid)

  return (
    <div className="container mx-auto max-w-6xl px-4">
      <h1 className="mb-6 text-2xl font-bold">Transfer history</h1>
      <Card>
        <CardHeader>
          <h2 className="font-semibold">Recent activity</h2>
          <p className="text-sm text-muted-foreground">
            {transfers?.length
              ? `${transfers.length} transaction(s)`
              : "No transactions yet"}
          </p>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="py-8 text-center text-muted-foreground">
              Loading...
            </p>
          ) : !transfers?.length ? (
            <p className="py-8 text-center text-muted-foreground">
              Your transaction history will appear here
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {transfers.map((t) => (
                <li
                  key={t.id}
                  className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0"
                >
                  <div>
                    <p className="font-medium">
                      {t.amount} {t.fromCurrency} → {t.toCurrency}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(t.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <Badge variant={t.status === "completed" ? "default" : "secondary"}>
                    {t.status}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
