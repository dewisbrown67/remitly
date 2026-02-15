import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ShieldCheck, X } from "lucide-react"

function formatDob(month: string, day: string, year: string): string {
  const m = parseInt(month, 10)
  const d = parseInt(day, 10)
  const mm = String(m + 1).padStart(2, "0")
  const dd = String(d).padStart(2, "0")
  return `${mm}/${dd}/${year}`
}

export interface ConfirmSenderInfoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  firstName: string
  lastName: string
  month: string
  day: string
  year: string
  onConfirm: () => void
  onEdit: () => void
}

export function ConfirmSenderInfoModal({
  open,
  onOpenChange,
  firstName,
  lastName,
  month,
  day,
  year,
  onConfirm,
  onEdit,
}: ConfirmSenderInfoModalProps) {
  const fullName = `${firstName} ${lastName}`.trim()
  const dobFormatted = formatDob(month, day, year)

  function handleConfirm() {
    onConfirm()
    onOpenChange(false)
  }

  function handleEdit() {
    onEdit()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-md gap-6 p-6"
        data-testid="confirm-sender-info-modal"
      >
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-sky-100"
          aria-hidden
        >
          <ShieldCheck className="h-7 w-7 text-[#226BA4]" />
        </div>
        <DialogClose
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </DialogClose>

        <DialogHeader>
          <DialogTitle
            className="text-xl font-bold text-[#19293a]"
            data-testid="header-Confirm your information"
          >
            Confirm your information
          </DialogTitle>
          <DialogDescription
            className="text-base text-muted-foreground"
            data-testid="header-subtitle"
          >
            Your information should exactly match what's on your ID. Mismatched
            information will delay your transfer.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <p className="text-base font-semibold text-foreground">{fullName}</p>
          <p className="text-base font-semibold text-foreground">
            {dobFormatted}
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            type="button"
            data-testid="confirm-button"
            className="min-h-12 w-full bg-[#226BA4] text-base font-semibold hover:bg-[#1a5a8a]"
            onClick={handleConfirm}
          >
            <span data-testid="confirm-button-text">Confirm</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="edit-button"
            className="min-h-12 w-full border-[#226BA4] text-base font-semibold text-[#226BA4] hover:bg-[#226BA4]/10 hover:text-[#226BA4]"
            onClick={handleEdit}
          >
            <span data-testid="edit-button-text">Edit</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
