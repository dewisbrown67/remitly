import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import { useAuth } from "@/contexts/AuthContext"
import { useCountryModal } from "@/contexts/CountryModalContext"
import { CountryFlag } from "@/components/common/CountryFlag"
import { SendMoneyForm } from "@/components/transfer/SendMoneyForm"
import { SendMoneyReview } from "@/components/transfer/SendMoneyReview"
import { useCreateTransfer } from "@/features/transfer/transfer.hooks"
import type { Currency } from "@/features/transfer/transfer.schema"

const FEE_USD = 3.99
const FEE_DISCOUNT_NEW_CUSTOMER = 3.99

export function Transfer() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { openCountryModal } = useCountryModal()
  const stateCountry = (location.state as { country?: string } | null)?.country ?? null
  const [selectedCountry, setSelectedCountry] = useState<string | null>(stateCountry)
  const [step, setStep] = useState<"form" | "review">("form")
  const [reviewPayload, setReviewPayload] = useState<{
    amount: number
    toCurrency: Currency
    paymentMethod: string
  } | null>(null)

  const createTransfer = useCreateTransfer()

  useEffect(() => {
    if (selectedCountry !== null) return
    const id = setTimeout(() => {
      openCountryModal({ onSelect: setSelectedCountry })
    }, 0)
    return () => clearTimeout(id)
  }, [selectedCountry, openCountryModal])

  function handleChangeCountry() {
    openCountryModal({
      onSelect: (country) => {
        setSelectedCountry(country)
        setStep("form")
        setReviewPayload(null)
      },
    })
  }

  function handleFormContinue(payload: {
    amount: number
    toCurrency: Currency
    paymentMethod: string
  }) {
    setReviewPayload(payload)
    setStep("review")
  }

  function handleReviewContinue() {
    if (!reviewPayload || !user) return
    createTransfer.mutate(
      {
        data: {
          amount: reviewPayload.amount,
          fromCurrency: "USD",
          toCurrency: reviewPayload.toCurrency,
        },
        userId: user.uid,
      },
      {
        onSuccess: () => {
          toast.success("Transfer created successfully")
          navigate("/dashboard/transactions")
        },
        onError: () => {
          toast.error("Transfer failed. Please try again.")
        },
      }
    )
  }

  const feeDiscount = FEE_DISCOUNT_NEW_CUSTOMER
  const fee = reviewPayload ? FEE_USD : 0

  return (
    <div className="container mx-auto max-w-2xl px-4">
      {selectedCountry ? (
        <>
          <div className="mb-6 flex w-full items-center justify-center gap-2 rounded-none border-b border-[#1e3a5f]/30 bg-[#22354C] py-2.5">
            <CountryFlag countryName={selectedCountry} size="sm" />
            <span className="text-sm font-semibold text-white">
              {selectedCountry}
            </span>
            <button
              type="button"
              onClick={handleChangeCountry}
              className="ml-2 text-xs font-medium text-white/80 underline hover:text-white"
            >
              Change
            </button>
          </div>

          {step === "form" && (
            <SendMoneyForm
              destinationCountry={selectedCountry}
              onContinue={handleFormContinue}
            />
          )}

          {step === "review" && reviewPayload && (
            <SendMoneyReview
              amount={reviewPayload.amount}
              fee={fee}
              feeDiscount={feeDiscount}
              onContinue={handleReviewContinue}
              isSubmitting={createTransfer.isPending}
            />
          )}
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">
            Select a destination country to send money.
          </p>
          <button
            type="button"
            onClick={() => openCountryModal({ onSelect: setSelectedCountry })}
            className="mt-4 text-base font-semibold text-[#2C415A] underline hover:no-underline"
          >
            Choose country
          </button>
        </div>
      )}
    </div>
  )
}
