import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    q: "Will I have to pay a remittance tax when sending money with Remit Money?",
    a: "Remit Money does not charge remittance tax. Tax obligations depend on your local regulations.",
  },
  {
    q: "Why should I trust Remit Money?",
    a: "Remit Money is regulated and licensed. We use bank-grade security and have served millions of customers worldwide.",
  },
  {
    q: "Is Remit Money safe?",
    a: "Yes. We use multiple levels of security including encryption and secure payment processing.",
  },
  {
    q: "How long does a money transfer usually take?",
    a: "Transfer times vary by destination. Most transfers are delivered within minutes to a few business days.",
  },
  {
    q: "How much money can I send per transfer?",
    a: "Limits vary by country and payment method. Check the transfer page for your specific limits.",
  },
]

export function FAQSection() {
  return (
    <section className="border-t bg-muted/20 py-16">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-bold text-foreground">
            Remit Money FAQ
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map(({ q, a }) => (
              <AccordionItem key={q} value={q}>
                <AccordionTrigger className="text-left">{q}</AccordionTrigger>
                <AccordionContent>{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
