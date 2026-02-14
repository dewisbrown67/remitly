import { Card, CardContent } from "@/components/ui/card"
import { Clock, List, ShieldCheck } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "On-time delivery",
    description:
      "We promise every money transfer is delivered on time, or we'll refund your fees.",
  },
  {
    icon: List,
    title: "More options",
    description:
      "Choose the best delivery method for you when sending from the United States, including bank account, mobile wallet, or cash pickup, depending on your recipient's location.",
  },
  {
    icon: ShieldCheck,
    title: "Safe and secure",
    description:
      "Send money home with multiple levels of security designed to keep your transfers protected.",
  },
]

export function TrustSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
          Find out why millions worldwide trust Remit Money
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="border-0 bg-muted/30">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-teal-500/20 text-teal-600">
                  <Icon className="size-7" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
