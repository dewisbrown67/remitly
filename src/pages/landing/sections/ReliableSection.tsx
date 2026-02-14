import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export function ReliableSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cyan-100 to-teal-100 py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            When sending matters the most, you can rely on Remit Money
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Sending money to your loved ones can be a hassle. Knowing what fees
            you'll pay and the delivery time can provide reassurance. We're here
            to help with all of your remittance needs. At Remit Money, our
            transfer process is quick, affordable, and secure. We'll provide you
            with the total cost and delivery time before you send your transfer.
            Choose a payment method that works for you, such as a debit or credit
            card. Sign up and start your online money transfer today.
          </p>
          <Button className="mt-8 rounded-lg" size="lg" asChild>
            <Link to="/dashboard">Get started now</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
