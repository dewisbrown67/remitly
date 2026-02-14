import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Headphones } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              We're here to help
            </h2>
            <p className="mt-4 text-muted-foreground">
              You can rely on fast and friendly support through our Help Center,
              phone or chat services.
            </p>
            <Button
              size="lg"
              className="mt-6 rounded-full bg-[#2C415A] font-semibold hover:bg-[#22354C]"
              asChild
            >
              <Link to="/help">Get help</Link>
            </Button>
          </div>
          <div className="flex justify-center">
            <div className="flex size-40 items-center justify-center rounded-xl bg-muted md:size-52">
              <Headphones className="size-16 text-muted-foreground md:size-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
