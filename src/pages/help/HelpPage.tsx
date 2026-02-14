import { Link } from "react-router-dom"
import { Topbar } from "@/components/layout/Topbar"
import { Footer } from "@/components/common/Footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { HelpCircle, Mail, MessageCircle, FileText } from "lucide-react"

export function HelpPage() {
  return (
    <>
      <Topbar />
      <main className="min-h-screen bg-background">
        <div className="container px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <header className="mb-10 max-w-3xl">
            <h1 className="mb-2 text-left text-3xl font-bold leading-tight text-foreground md:text-4xl">
              We're here to help
            </h1>
            <p className="text-left text-base text-muted-foreground md:text-lg">
              Get answers, contact support, or browse our help articles.
            </p>
          </header>
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card className="flex h-full flex-col">
              <CardHeader className="flex flex-col items-start gap-3 text-left">
                <HelpCircle className="size-8 shrink-0 text-primary" />
                <h2 className="text-xl font-semibold leading-tight">Help Center</h2>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col text-left">
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Find guides and FAQs for sending money, account setup, and
                  troubleshooting.
                </p>
                <Button asChild variant="default" className="w-fit">
                  <Link to="/">Browse help</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex h-full flex-col">
              <CardHeader className="flex flex-col items-start gap-3 text-left">
                <MessageCircle className="size-8 shrink-0 text-primary" />
                <h2 className="text-xl font-semibold leading-tight">Chat</h2>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col text-left">
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Chat with our support team for quick answers during business
                  hours.
                </p>
                <Button asChild variant="outline" className="w-fit">
                  <a href="#">Start chat</a>
                </Button>
              </CardContent>
            </Card>
            <Card className="flex h-full flex-col">
              <CardHeader className="flex flex-col items-start gap-3 text-left">
                <Mail className="size-8 shrink-0 text-primary" />
                <h2 className="text-xl font-semibold leading-tight">Email</h2>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col text-left">
                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Send us an email and we'll get back to you as soon as
                  possible.
                </p>
                <Button asChild variant="outline" className="w-fit">
                  <a href="mailto:support@example.com">Contact us</a>
                </Button>
              </CardContent>
            </Card>
          </div>
          <section className="mt-14 max-w-3xl">
            <h2 className="mb-4 text-left text-xl font-semibold leading-tight">Popular articles</h2>
            <ul className="space-y-3">
              {[
                "How do I send money?",
                "How long does a transfer take?",
                "What are the fees?",
                "How do I track my transfer?",
              ].map((title) => (
                <li key={title}>
                  <Link
                    to="/"
                    className="flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                  >
                    <FileText className="size-4 shrink-0" />
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}

