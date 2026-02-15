import { Gift } from "lucide-react"

export function PromoBanner() {
  return (
    <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-2 bg-purple-600 px-4 py-3 text-center text-sm font-medium text-white sm:flex-nowrap">
      <Gift className="size-4 shrink-0" />
      <span>Special first time offer. Try Remit Money today.</span>
    </div>
  )
}
