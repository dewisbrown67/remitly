import { Card, CardContent } from "@/components/ui/card"

const steps = [
  {
    title: "Sign up",
    desc: "Create your account in minutes with just an email and password.",
  },
  {
    title: "Add funds",
    desc: "Link your bank or add balance to your wallet securely.",
  },
  {
    title: "Send",
    desc: "Transfer to anyone with an email. Track every transfer in real time.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <h2 className="mb-12 text-center text-3xl font-bold">How it works</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <Card key={step.title} className="relative overflow-visible">
              <CardContent className="p-6 pt-12">
                <div className="absolute left-6 top-0 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary bg-background text-lg font-bold text-primary">
                  {i + 1}
                </div>
                <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
