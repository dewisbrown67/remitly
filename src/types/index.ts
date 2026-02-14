export interface Transfer {
  id: string
  amount: number
  currency: string
  recipientEmail: string
  status: "pending" | "completed" | "failed"
  createdAt: Date
}
