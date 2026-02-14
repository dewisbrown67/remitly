import { Card, CardContent } from "@/components/ui/card"

const QUOTES = [
  {
    text: "Fast and reliable. I send money home every month with no issues.",
    author: "Maria",
    location: "USA → Mexico",
  },
  {
    text: "Clear fees and good rates. My family receives the full amount.",
    author: "James",
    location: "UK → India",
  },
  {
    text: "The app is easy to use. I recommend it to all my friends.",
    author: "Sofia",
    location: "Canada → Philippines",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-[#2C415A] py-12 md:py-16">
      <div className="container">
        <h2 className="text-center text-2xl font-bold text-white md:text-3xl">
          See what our customers are saying
        </h2>
        <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
          {QUOTES.map((q) => (
            <Card
              key={q.author}
              className="border-0 bg-white/10 text-white shadow-none"
            >
              <CardContent className="p-6">
                <p className="text-sm leading-relaxed md:text-base">"{q.text}"</p>
                <p className="mt-4 font-semibold">{q.author}</p>
                <p className="text-sm text-white/80">{q.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-white/80">
          Customer reviews reflect individual experiences. Results may vary.
        </p>
      </div>
    </section>
  )
}
