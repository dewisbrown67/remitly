import { Link } from "react-router-dom"

const COUNTRIES = [
  { name: "Mexico", flag: "🇲🇽" },
  { name: "Philippines", flag: "🇵🇭" },
  { name: "India", flag: "🇮🇳" },
  { name: "Colombia", flag: "🇨🇴" },
  { name: "Dominican Republic", flag: "🇩🇴" },
  { name: "Brazil", flag: "🇧🇷" },
  { name: "Pakistan", flag: "🇵🇰" },
]

export function SendFastSection() {
  return (
    <section className="bg-[hsl(var(--navy))] py-12">
      <div className="container text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          Send fast and securely to:
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-8 md:gap-12">
          {COUNTRIES.map(({ name, flag }) => (
            <Link
              key={name}
              to={`/dashboard?country=${name.toLowerCase()}`}
              className="flex flex-col items-center gap-2 text-white hover:opacity-90"
            >
              <span className="text-4xl">{flag}</span>
              <span className="text-sm font-medium">{name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
