import { useEffect, useRef, useState } from "react"
import { Loader2 } from "lucide-react"
import { TransferStepContainer } from "@/components/transfer/TransferStepContainer"

const PROGRESS_STAGES = [
  { label: "Validating transfer", duration: 800 },
  { label: "Processing payment", duration: 1200 },
  { label: "Sending to recipient", duration: 1000 },
  { label: "Completing transfer", duration: 600 },
]

export interface TransactionProgressStepProps {
  onComplete: () => void
}

export function TransactionProgressStep({ onComplete }: TransactionProgressStepProps) {
  const [stageIndex, setStageIndex] = useState(0)
  const hasCalledComplete = useRef(false)

  useEffect(() => {
    const stage = PROGRESS_STAGES[stageIndex]
    if (!stage) {
      if (!hasCalledComplete.current) {
        hasCalledComplete.current = true
        onComplete()
      }
      return
    }
    const timer = setTimeout(() => {
      setStageIndex((i) => i + 1)
    }, stage.duration)
    return () => clearTimeout(timer)
  }, [stageIndex, onComplete])

  const currentStage = PROGRESS_STAGES[stageIndex]

  return (
    <TransferStepContainer>
      <div
        className="flex flex-col items-center gap-8 py-12"
        data-testid="TransactionProgressScreen"
      >
        <div className="relative">
          <div className="h-24 w-24 animate-pulse rounded-full bg-primary/20" />
          <Loader2 className="absolute inset-0 m-auto h-12 w-12 animate-spin text-primary" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-bold text-foreground">
            Processing your transfer
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {currentStage?.label ?? "Almost done..."}
          </p>
        </div>
        <div className="flex w-full max-w-xs flex-col gap-2">
          {PROGRESS_STAGES.map((s, i) => (
            <div
              key={s.label}
              className={`flex items-center gap-2 text-sm ${
                i < stageIndex
                  ? "text-green-600"
                  : i === stageIndex
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
              }`}
            >
              {i < stageIndex ? (
                <span aria-hidden>✓</span>
              ) : (
                <span className="h-4 w-4 rounded-full border-2 border-current" />
              )}
              {s.label}
            </div>
          ))}
        </div>
      </div>
    </TransferStepContainer>
  )
}
