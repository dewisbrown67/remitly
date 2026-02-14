import { Card, CardHeader } from "@/components/ui/card"

export function Overview() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Overview</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <span className="text-sm text-muted-foreground">Balance</span>
            <span className="text-2xl font-bold">$0.00</span>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-muted-foreground">
              Transfers this month
            </span>
            <span className="text-2xl font-bold">0</span>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <span className="text-sm text-muted-foreground">Total sent</span>
            <span className="text-2xl font-bold">$0.00</span>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
