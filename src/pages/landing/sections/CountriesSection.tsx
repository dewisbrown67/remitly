import { Link } from "react-router-dom"
import { CountryFlag } from "@/components/common/CountryFlag"

const COUNTRIES = [
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bangladesh",
  "Belgium",
  "Belize",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Costa Rica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "France",
  "Germany",
  "India",
  "Indonesia",
  "Italy",
  "Japan",
  "Mexico",
  "Nigeria",
  "Pakistan",
  "Philippines",
  "Portugal",
  "South Africa",
  "Spain",
  "United Kingdom",
  "United States",
  "Vietnam",
]

export function CountriesSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container">
        <h2 className="mb-12 text-center text-3xl font-bold text-foreground">
          We serve over 170 countries and territories around the world
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {COUNTRIES.map((country) => (
            <Link
              key={country}
              to={`/dashboard?country=${country.toLowerCase().replace(/\s/g, "-")}`}
              className="flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              <CountryFlag countryName={country} size="sm" />
              {country}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
