import { Link } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    title:
      "The 2026 U.S. Federal Remittance Tax Guide: What We Know So Far, and Why There's No Tax on Remit Money Transfers.",
    image: "bg-gradient-to-br from-gray-200 to-gray-300",
  },
  {
    title:
      "Today's U.S. Dollar (USD) Exchange Rate with Remit Money: Dollar to Peso and More.",
    image: "bg-gradient-to-br from-blue-100 to-blue-200",
  },
]

export function BlogSection() {
  return (
    <section className="bg-[hsl(var(--navy))] py-16">
      <div className="container">
        <h2 className="mb-8 text-center text-3xl font-bold text-white">
          Beyond Borders: The Official Remit Money Blog
        </h2>
        <div className="mb-8 flex justify-center">
          <Button
            variant="secondary"
            size="lg"
            className="rounded-full bg-cyan-400/90 text-gray-900 hover:bg-cyan-400"
            asChild
          >
            <Link to="#blog">Explore our blog</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {blogPosts.map(({ title, image }) => (
            <Card
              key={title}
              className="overflow-hidden border-0 bg-transparent shadow-none"
            >
              <div className={`aspect-video w-full rounded-t-lg ${image}`} />
              <CardContent className="rounded-b-lg bg-[hsl(var(--navy))] p-4">
                <p className="font-semibold text-white">{title}</p>
                <Link
                  to="#"
                  className="mt-2 inline-block text-sm font-medium text-cyan-300 underline"
                >
                  Read more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
