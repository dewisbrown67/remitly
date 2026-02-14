import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function FeeCalculator() {
  const [amount, setAmount] = useState("100")
  const num = Number(amount) || 0
  const fee = num * 0.02
  const total = num + fee

  return (
    <section className="py-20 bg-muted/20">
      <div className="container">
        <h2 className="mb-12 text-center text-3xl font-bold">
          Fee calculator
        </h2>
        <Card className="mx-auto max-w-md">
          <CardHeader>
            <h3 className="text-lg font-semibold">Estimate your fees</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="amount">Amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="100"
              />
            </div>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transfer amount</span>
                <span>${num.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fee (2%)</span>
                <span>${fee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
