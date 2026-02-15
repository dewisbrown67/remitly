import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import {
  type TransferDocument,
  getEstimatedReceiverGets,
} from "@/features/transfer/transfer.api"

const FEE_RATE = 0.02

function formatAmount(value: number, currency: string) {
  return `${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${currency}`
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

function getStatusBadgeVariant(status: string) {
  if (status === "completed" || status === "delivered") return "default"
  if (status === "failed") return "destructive"
  return "secondary"
}

export interface TransferHistoryTableProps {
  transfers: TransferDocument[]
}

export function TransferHistoryTable({ transfers }: TransferHistoryTableProps) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="border-border bg-primary/10 hover:bg-primary/10">
            <TableHead className="font-semibold">Reference Number</TableHead>
            <TableHead className="font-semibold">Recipient</TableHead>
            <TableHead className="font-semibold">Amount sent</TableHead>
            <TableHead className="font-semibold">Amount received</TableHead>
            <TableHead className="font-semibold">Fees</TableHead>
            <TableHead className="font-semibold">Submitted on</TableHead>
            <TableHead className="font-semibold">Delivery method</TableHead>
            <TableHead className="font-semibold">Payment method</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transfers.map((t) => {
            const amount = t.amount ?? 0
            const fee = (t.fee as number | undefined) ?? amount * FEE_RATE
            const receiverGets =
              (t.receiverGets as number | undefined) ??
              getEstimatedReceiverGets(
                amount,
                fee,
                t.fromCurrency,
                t.toCurrency
              )
            const deliveryMethod =
              (t.deliveryMethod as string) ?? "Bank Deposit"
            const paymentMethod =
              (t.paymentMethod as string) ?? "Bank transfer"

            return (
              <TableRow key={t.id}>
                <TableCell className="font-mono">
                  {t.referenceNumber ?? t.id}
                </TableCell>
                <TableCell>{t.recipientName ?? "-"}</TableCell>
                <TableCell>{formatAmount(amount, t.fromCurrency)}</TableCell>
                <TableCell>
                  {formatAmount(receiverGets, t.toCurrency)}
                </TableCell>
                <TableCell>{formatAmount(fee, t.fromCurrency)}</TableCell>
                <TableCell>{formatDate(t.createdAt)}</TableCell>
                <TableCell>{deliveryMethod}</TableCell>
                <TableCell>{paymentMethod}</TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(t.status)}>
                    {t.status === "completed" ? "Delivered" : t.status}
                  </Badge>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
