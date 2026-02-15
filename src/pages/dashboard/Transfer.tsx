import { useState, useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { useAuth } from "@/contexts/AuthContext"
import { useCountryModal } from "@/contexts/CountryModalContext"
import { SelectRecipientStep } from "@/components/transfer/SelectRecipientStep"
import { AmountCalculatorStep } from "@/components/transfer/AmountCalculatorStep"
import { DeliveryMethodStep } from "@/components/transfer/DeliveryMethodStep"
import { SelectRecipientBankStep } from "@/components/transfer/SelectRecipientBankStep"
import { RecipientBankDetailsStep } from "@/components/transfer/RecipientBankDetailsStep"
import { RecipientNameStep } from "@/components/transfer/RecipientNameStep"
import { RecipientNotificationStep } from "@/components/transfer/RecipientNotificationStep"
import { ReasonForSendingStep } from "@/components/transfer/ReasonForSendingStep"
import { SenderDetailsStep } from "@/components/transfer/SenderDetailsStep"
import { ConfirmSenderInfoModal } from "@/components/transfer/ConfirmSenderInfoModal"
import { SenderAddressStep } from "@/components/transfer/SenderAddressStep"
import { SenderPhoneStep } from "@/components/transfer/SenderPhoneStep"
import { ConfirmPaymentMethodStep } from "@/components/transfer/ConfirmPaymentMethodStep"
import { PayWithCardStep, type BillingAddress } from "@/components/transfer/PayWithCardStep"
import { AddBankAccountStep } from "@/components/transfer/AddBankAccountStep"
import { SendMoneyReview } from "@/components/transfer/SendMoneyReview"
import { TransactionProgressStep } from "@/components/transfer/TransactionProgressStep"
import { TransactionSuccessStep } from "@/components/transfer/TransactionSuccessStep"
import { getBankNameById } from "@/data/india-banks"
import { useCreateTransfer, useTransferQuote } from "@/features/transfer/transfer.hooks"
import type { Currency } from "@/features/transfer/transfer.schema"
import type { RecentRecipient } from "@/features/transfer/transfer.api"
import { generateTransferSlipHTML } from "@/lib/transferSlip"

const FEE_USD = 3.99
const FEE_DISCOUNT_NEW_CUSTOMER = 3.99

const TRANSFER_STEPS = [
  "selectRecipient",
  "calculator",
  "deliveryMethod",
  "selectBank",
  "recipientBankDetails",
  "recipientName",
  "recipientPhone",
  "reasonForSending",
  "senderDetails",
  "senderAddress",
  "senderPhone",
  "confirmPaymentMethod",
  "paymentDetails",
  "review",
  "progressSimulation",
  "transactionSuccess",
] as const
type TransferStepId = (typeof TRANSFER_STEPS)[number]

export function Transfer() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { openCountryModal } = useCountryModal()
  const stateCountry = (location.state as { country?: string } | null)?.country ?? null
  const [selectedCountry, setSelectedCountry] = useState<string | null>(stateCountry)
  const [stepIndex, setStepIndex] = useState(0)
  const [reviewPayload, setReviewPayload] = useState<{
    amount: number
    toCurrency: Currency
    paymentMethod: string
  } | null>(null)
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null)
  const [senderDetailsData, setSenderDetailsData] = useState<{
    firstName: string
    lastName: string
    month: string
    day: string
    year: string
  } | null>(null)
  const [showConfirmSenderModal, setShowConfirmSenderModal] = useState(false)
  const [senderAddressData, setSenderAddressData] = useState<BillingAddress | null>(null)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>("CARD")
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null)
  const [recipientNameData, setRecipientNameData] = useState<{
    firstName: string
    lastName: string
  } | null>(null)
  const [recipientAccountNumber, setRecipientAccountNumber] = useState<string | null>(null)
  const [recipientIfsc, setRecipientIfsc] = useState<string | undefined>(undefined)
  const [deliveryMethodId, setDeliveryMethodId] = useState<string | null>(null)
  const [senderBankAccountData, setSenderBankAccountData] = useState<{
    routingNumber: string
    accountNumber: string
    accountHolderName: string
  } | null>(null)

  const queryClient = useQueryClient()
  const createTransfer = useCreateTransfer()
  const quote = useTransferQuote(
    reviewPayload?.amount ?? 0,
    "USD",
    reviewPayload?.toCurrency ?? "INR"
  )
  const currentStep: TransferStepId = TRANSFER_STEPS[stepIndex] ?? "selectRecipient"

  useEffect(() => {
    if (selectedCountry !== null) return
    const id = setTimeout(() => {
      openCountryModal({ onSelect: setSelectedCountry })
    }, 0)
    return () => clearTimeout(id)
  }, [selectedCountry, openCountryModal])

  function handleCalculatorBack() {
    setStepIndex(0)
  }

  function handleSelectRecipientNew() {
    setStepIndex(1)
  }

  function handleSelectRecipientChoose(_recipient: RecentRecipient) {
    setStepIndex(1)
  }

  function handleCalculatorContinue(payload: {
    amount: number
    toCurrency: Currency
    paymentMethod: string
  }) {
    setReviewPayload(payload)
    setStepIndex(2)
  }

  function handleDeliveryBack() {
    setStepIndex(1)
  }

  function handleDeliveryContinue(methodId: string) {
    setDeliveryMethodId(methodId)
    if (methodId === "BANK_DEPOSIT") {
      setStepIndex(3)
    } else {
      setStepIndex(13)
    }
  }

  function handleSelectBankBack() {
    setStepIndex(2)
  }

  function handleSelectBankContinue(bankId: string) {
    setSelectedBankId(bankId)
    setStepIndex(4)
  }

  function handleRecipientBankDetailsBack() {
    setStepIndex(3)
  }

  function handleRecipientBankDetailsContinue(accountNumber: string, ifsc?: string) {
    setRecipientAccountNumber(accountNumber)
    setRecipientIfsc(ifsc)
    setStepIndex(5)
  }

  function handleRecipientNameBack() {
    setStepIndex(4)
  }

  function handleRecipientNameContinue(firstName: string, lastName: string) {
    setRecipientNameData({ firstName, lastName })
    setStepIndex(6)
  }

  function handleRecipientPhoneBack() {
    setStepIndex(5)
  }

  function handleRecipientPhoneContinue(_phone: string | undefined) {
    setStepIndex(7)
  }

  function handleRecipientPhoneSkip() {
    setStepIndex(7)
  }

  function handleReasonForSendingBack() {
    setStepIndex(6)
  }

  function handleReasonForSendingContinue(_reasonCode: string) {
    setStepIndex(8)
  }

  function handleSenderDetailsBack() {
    setStepIndex(7)
  }

  function handleSenderDetailsContinue(data: {
    firstName: string
    lastName: string
    month: string
    day: string
    year: string
  }) {
    setSenderDetailsData(data)
    setShowConfirmSenderModal(true)
  }

  function handleConfirmSenderInfo() {
    setShowConfirmSenderModal(false)
    setStepIndex(9)
  }

  function handleSenderAddressBack() {
    setStepIndex(8)
  }

  function handleSenderAddressContinue(data: {
    addressLine1: string
    addressLine2?: string
    city: string
    state: string
    postalCode: string
  }) {
    setSenderAddressData(data)
    setStepIndex(10)
  }

  function handleSenderPhoneBack() {
    setStepIndex(9)
  }

  function handleSenderPhoneContinue(_phone: string) {
    setStepIndex(11)
  }

  function handleConfirmPaymentMethodBack() {
    setStepIndex(10)
  }

  function handleConfirmPaymentMethodContinue(paymentMethodId: string) {
    setSelectedPaymentMethod(paymentMethodId)
    setStepIndex(12)
  }

  function handlePaymentDetailsBack() {
    setStepIndex(11)
  }

  function handlePayWithCardContinue(_data: {
    cardNumber: string
    expMonth: string
    expYear: string
    cvc: string
    cardName: string
  }) {
    setStepIndex(13)
  }

  function handleAddBankAccountContinue(data: {
    routingNumber: string
    accountNumber: string
    accountHolderName: string
  }) {
    setSenderBankAccountData(data)
    setStepIndex(13)
  }

  function handleEditSenderInfo() {
    setShowConfirmSenderModal(false)
  }

  function handleReviewContinue() {
    if (!reviewPayload) return
    setStepIndex(stepIndex + 1)
  }

  function handleProgressComplete() {
    if (!reviewPayload || !user) return
    const receiverName = recipientNameData
      ? `${recipientNameData.firstName} ${recipientNameData.lastName}`.trim()
      : ""
    const deliveryDuration =
      selectedPaymentMethod === "CARD" || selectedPaymentMethod === "debit" || selectedPaymentMethod === "credit"
        ? "Delivers instantly"
        : "Delivers in 3 to 6 days"
    const typeLabels: Record<string, string> = {
      BANK_DEPOSIT: "Bank Deposit",
      UPI: "UPI",
      CASH_PICKUP: "Cash Pickup",
    }
    const fullPayload: Record<string, unknown> = {
      paymentMethod: selectedPaymentMethod,
      senderFirstName: senderDetailsData?.firstName,
      senderLastName: senderDetailsData?.lastName,
      senderAddress: senderAddressData,
      recipientName: receiverName || undefined,
      recipientAccountNumber: recipientAccountNumber ?? undefined,
      recipientBankId: selectedBankId ?? undefined,
      recipientIfsc: recipientIfsc ?? undefined,
      senderAccountNumber: senderBankAccountData?.accountNumber ?? undefined,
      senderRoutingNumber: senderBankAccountData?.routingNumber ?? undefined,
      deliveryMethod: deliveryMethodId ?? undefined,
      deliveryDuration,
      typeOfTransaction: typeLabels[deliveryMethodId ?? ""] ?? deliveryMethodId ?? "Bank Deposit",
      fee: fee,
      feeDiscount,
      receiverGets: quote.data?.receiverGets ?? undefined,
    }
    createTransfer.mutate(
      {
        data: {
          amount: reviewPayload.amount,
          fromCurrency: "USD",
          toCurrency: reviewPayload.toCurrency,
        },
        userId: user.uid,
        fullPayload,
      },
      {
        onSuccess: (ref) => {
          setReferenceNumber(ref)
          setStepIndex(TRANSFER_STEPS.indexOf("transactionSuccess"))
          queryClient.invalidateQueries({ queryKey: ["transfers"] })
          toast.success("Transfer completed successfully")
        },
        onError: () => {
          toast.error("Transfer failed. Please try again.")
          setStepIndex(TRANSFER_STEPS.indexOf("review"))
        },
      }
    )
  }

  function handleViewTransactions() {
    navigate("/dashboard/transactions")
  }

  function handleNewTransfer() {
    setStepIndex(0)
    setReviewPayload(null)
    setSelectedBankId(null)
    setSenderDetailsData(null)
    setSenderAddressData(null)
    setReferenceNumber(null)
    setRecipientNameData(null)
    setRecipientAccountNumber(null)
    setRecipientIfsc(undefined)
    setDeliveryMethodId(null)
    setSenderBankAccountData(null)
  }

  function maskAccount(num: string | undefined): string {
    if (!num || num.length < 4) return "****"
    return `****${num.slice(-4)}`
  }

  function handleDownloadSlip() {
    if (!referenceNumber || !reviewPayload) return
    const senderName = senderDetailsData
      ? `${senderDetailsData.firstName} ${senderDetailsData.lastName}`.trim()
      : ""
    const receiverName = recipientNameData
      ? `${recipientNameData.firstName} ${recipientNameData.lastName}`.trim()
      : ""
    const typeLabels: Record<string, string> = {
      BANK_DEPOSIT: "Bank Deposit",
      UPI: "UPI",
      CASH_PICKUP: "Cash Pickup",
    }
    const duration =
      selectedPaymentMethod === "CARD" ||
      selectedPaymentMethod === "debit" ||
      selectedPaymentMethod === "credit"
        ? "Delivers instantly"
        : "Delivers in 3 to 6 days"
    const total = Math.max(0, reviewPayload.amount + fee - feeDiscount)
    const slipHtml = generateTransferSlipHTML({
      referenceNumber,
      dateTime: new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" }),
      senderName,
      senderAccountMasked: maskAccount(senderBankAccountData?.accountNumber),
      receiverName,
      receiverAccountMasked: maskAccount(recipientAccountNumber ?? undefined),
      ifscOrSwift: recipientIfsc ?? "",
      amount: reviewPayload.amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      fromCurrency: "USD",
      toCurrency: reviewPayload.toCurrency,
      typeOfTransaction: typeLabels[deliveryMethodId ?? ""] ?? "Bank Deposit",
      durationOfDelivery: duration,
      fee: fee.toFixed(2),
      feeDiscount: feeDiscount.toFixed(2),
      total: total.toFixed(2),
    })
    const win = window.open("", "_blank")
    if (win) {
      win.document.write(slipHtml)
      win.document.close()
      win.focus()
      setTimeout(() => win.print(), 300)
    }
  }

  const feeDiscount = FEE_DISCOUNT_NEW_CUSTOMER
  const fee = reviewPayload ? FEE_USD : 0

  function getBackHandler(): (() => void) | null {
    switch (currentStep) {
      case "calculator":
        return handleCalculatorBack
      case "deliveryMethod":
        return handleDeliveryBack
      case "selectBank":
        return handleSelectBankBack
      case "recipientBankDetails":
        return handleRecipientBankDetailsBack
      case "recipientName":
        return handleRecipientNameBack
      case "recipientPhone":
        return handleRecipientPhoneBack
      case "reasonForSending":
        return handleReasonForSendingBack
      case "senderDetails":
        return handleSenderDetailsBack
      case "senderAddress":
        return handleSenderAddressBack
      case "senderPhone":
        return handleSenderPhoneBack
      case "confirmPaymentMethod":
        return handleConfirmPaymentMethodBack
      case "paymentDetails":
        return handlePaymentDetailsBack
      case "review":
        return () => setStepIndex(TRANSFER_STEPS.indexOf("paymentDetails"))
      default:
        return null
    }
  }

  const backHandler = getBackHandler()

  return (
    <div className="container mx-auto max-w-4xl px-4">
      {selectedCountry ? (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-md">
          {backHandler && (
            <div className="mb-4 flex justify-start">
              <button
                type="button"
                onClick={backHandler}
                className="flex min-h-6 min-w-6 items-center gap-1 text-sm font-medium text-[#226BA4] hover:text-[#1a5a8a]"
                aria-label="Go back"
                data-testid="desktop-back-button"
              >
                <span aria-hidden data-testid="desktop-back-button-icon">
                  ⇦
                </span>
                <span data-testid="desktop-back-button-text">Back</span>
              </button>
            </div>
          )}
          <div
            className="mb-5 h-1.5 w-full overflow-hidden rounded-full bg-gray-200"
            role="progressbar"
            aria-valuenow={Math.round(((stepIndex + 1) / TRANSFER_STEPS.length) * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            data-testid="transfer-progress-bar"
          >
            <div
              className="h-full rounded-full bg-[#226BA4] transition-[width] duration-300 ease-out"
              style={{
                width: `${((stepIndex + 1) / TRANSFER_STEPS.length) * 100}%`,
              }}
            />
          </div>
          <div className="flex flex-col items-center">
            <div className="w-full">
          {currentStep === "selectRecipient" && (
            <SelectRecipientStep
              onNewRecipient={handleSelectRecipientNew}
              onSelectRecipient={handleSelectRecipientChoose}
            />
          )}

          {currentStep === "calculator" && (
            <AmountCalculatorStep
              destinationCountry={selectedCountry}
              onBack={handleCalculatorBack}
              onContinue={handleCalculatorContinue}
            />
          )}

          {currentStep === "deliveryMethod" && reviewPayload && (
            <DeliveryMethodStep
              amountUsd={reviewPayload.amount}
              feeUsd={fee}
              onBack={handleDeliveryBack}
              onContinue={handleDeliveryContinue}
            />
          )}

          {currentStep === "selectBank" && (
            <SelectRecipientBankStep
              onBack={handleSelectBankBack}
              onSelectBank={handleSelectBankContinue}
            />
          )}

          {currentStep === "recipientBankDetails" && selectedBankId && (
            <RecipientBankDetailsStep
              bankName={getBankNameById(selectedBankId)}
              onBack={handleRecipientBankDetailsBack}
              onContinue={handleRecipientBankDetailsContinue}
            />
          )}

          {currentStep === "recipientName" && (
            <RecipientNameStep
              onBack={handleRecipientNameBack}
              onContinue={handleRecipientNameContinue}
            />
          )}

          {currentStep === "recipientPhone" && (
            <RecipientNotificationStep
              countryCode="IN (+91)"
              onBack={handleRecipientPhoneBack}
              onContinue={handleRecipientPhoneContinue}
              onSkip={handleRecipientPhoneSkip}
            />
          )}

          {currentStep === "reasonForSending" && (
            <ReasonForSendingStep
              onBack={handleReasonForSendingBack}
              onContinue={handleReasonForSendingContinue}
            />
          )}

          {currentStep === "senderDetails" && (
            <>
              <SenderDetailsStep
                onBack={handleSenderDetailsBack}
                onContinue={handleSenderDetailsContinue}
              />
              {senderDetailsData && (
                <ConfirmSenderInfoModal
                  open={showConfirmSenderModal}
                  onOpenChange={setShowConfirmSenderModal}
                  firstName={senderDetailsData.firstName}
                  lastName={senderDetailsData.lastName}
                  month={senderDetailsData.month}
                  day={senderDetailsData.day}
                  year={senderDetailsData.year}
                  onConfirm={handleConfirmSenderInfo}
                  onEdit={handleEditSenderInfo}
                />
              )}
            </>
          )}

          {currentStep === "senderAddress" && (
            <SenderAddressStep
              onBack={handleSenderAddressBack}
              onContinue={handleSenderAddressContinue}
            />
          )}

          {currentStep === "senderPhone" && (
            <SenderPhoneStep
              countryCode="US (+1)"
              onBack={handleSenderPhoneBack}
              onContinue={handleSenderPhoneContinue}
            />
          )}

          {currentStep === "confirmPaymentMethod" && reviewPayload && (
            <ConfirmPaymentMethodStep
              initialPaymentMethod={reviewPayload.paymentMethod}
              onBack={handleConfirmPaymentMethodBack}
              onContinue={handleConfirmPaymentMethodContinue}
            />
          )}

          {currentStep === "paymentDetails" && reviewPayload && (
            selectedPaymentMethod === "CARD" ? (
              <PayWithCardStep
                senderName={
                  senderDetailsData
                    ? `${senderDetailsData.firstName} ${senderDetailsData.lastName}`.trim()
                    : ""
                }
                billingAddress={senderAddressData}
                onBack={handlePaymentDetailsBack}
                onContinue={handlePayWithCardContinue}
              />
            ) : (
              <AddBankAccountStep
                senderName={
                  senderDetailsData
                    ? `${senderDetailsData.firstName} ${senderDetailsData.lastName}`.trim()
                    : ""
                }
                onBack={handlePaymentDetailsBack}
                onContinue={handleAddBankAccountContinue}
              />
            )
          )}

          {currentStep === "review" && reviewPayload && (
            <SendMoneyReview
              senderName={
                senderDetailsData
                  ? `${senderDetailsData.firstName} ${senderDetailsData.lastName}`.trim()
                  : ""
              }
              receiverName={
                recipientNameData
                  ? `${recipientNameData.firstName} ${recipientNameData.lastName}`.trim()
                  : ""
              }
              senderAccountNumber={senderBankAccountData?.accountNumber}
              receiverAccountNumber={recipientAccountNumber ?? undefined}
              ifscOrSwift={recipientIfsc}
              transactionDateTime={new Date().toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              amount={reviewPayload.amount}
              fromCurrency="USD"
              toCurrency={reviewPayload.toCurrency}
              typeOfTransaction={
                deliveryMethodId === "BANK_DEPOSIT"
                  ? "Bank Deposit"
                  : deliveryMethodId === "UPI"
                    ? "UPI"
                    : deliveryMethodId === "CASH_PICKUP"
                      ? "Cash Pickup"
                      : "Bank Deposit"
              }
              durationOfDelivery={
                selectedPaymentMethod === "CARD" ||
                selectedPaymentMethod === "debit" ||
                selectedPaymentMethod === "credit"
                  ? "Delivers instantly"
                  : "Delivers in 3 to 6 days"
              }
              fee={fee}
              feeDiscount={feeDiscount}
              onContinue={handleReviewContinue}
              isSubmitting={false}
            />
          )}

          {currentStep === "progressSimulation" && (
            <TransactionProgressStep onComplete={handleProgressComplete} />
          )}

          {currentStep === "transactionSuccess" &&
            referenceNumber &&
            reviewPayload && (
              <TransactionSuccessStep
                referenceNumber={referenceNumber}
                amount={reviewPayload.amount}
                fromCurrency="USD"
                toCurrency={reviewPayload.toCurrency}
                onViewTransactions={handleViewTransactions}
                onNewTransfer={handleNewTransfer}
                onDownloadSlip={handleDownloadSlip}
              />
            )}
            </div>
          </div>
        </div>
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
