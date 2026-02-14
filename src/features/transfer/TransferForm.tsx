import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  transferSchema,
  type TransferFormData,
  CURRENCIES,
} from "./transfer.schema"
import { useCreateTransfer, useTransferQuote } from "./transfer.hooks"
import { cn } from "@/lib/utils"

export function TransferForm() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const mutation = useCreateTransfer()

  const form = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      amount: 0,
      fromCurrency: "USD",
      toCurrency: "EUR",
    },
  })

  const amount = form.watch("amount")
  const fromCurrency = form.watch("fromCurrency")
  const toCurrency = form.watch("toCurrency")

  const quote = useTransferQuote(amount, fromCurrency, toCurrency)

  function onSubmit(data: TransferFormData) {
    if (!user) return
    mutation.mutate(
      { data, userId: user.uid },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ["transfers", user.uid] })
          toast.success("Transfer created successfully")
        },
      }
    )
  }

  const selectClassName = cn(
    "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
  )

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="amount">Amount</Label>
        <Input
          id="amount"
          type="number"
          step="0.01"
          min="0"
          {...form.register("amount", { valueAsNumber: true })}
        />
        {form.formState.errors.amount && (
          <p className="mt-1 text-sm text-destructive">
            {form.formState.errors.amount.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="fromCurrency">From Currency</Label>
        <select
          id="fromCurrency"
          className={selectClassName}
          {...form.register("fromCurrency")}
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {form.formState.errors.fromCurrency && (
          <p className="mt-1 text-sm text-destructive">
            {form.formState.errors.fromCurrency.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="toCurrency">To Currency</Label>
        <select
          id="toCurrency"
          className={selectClassName}
          {...form.register("toCurrency")}
        >
          {CURRENCIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {form.formState.errors.toCurrency && (
          <p className="mt-1 text-sm text-destructive">
            {form.formState.errors.toCurrency.message}
          </p>
        )}
      </div>

      {quote.isSuccess && quote.data && (
        <div className="rounded-md border border-border bg-muted/30 p-3 space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Fee</span>
            <span>
              {quote.data.fee.toFixed(2)} {fromCurrency}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Exchange Rate</span>
            <span>
              1 {fromCurrency} = {quote.data.exchangeRate.toFixed(4)} {toCurrency}
            </span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Receiver Gets</span>
            <span>
              {quote.data.receiverGets.toFixed(2)} {toCurrency}
            </span>
          </div>
        </div>
      )}

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Sending..." : "Send Money"}
      </Button>
    </form>
  )
}
