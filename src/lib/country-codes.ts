/**
 * Country name (as used in app) to ISO 3166-1 alpha-2 code.
 * Flags: /flags/{code}.svg
 */
export const COUNTRY_TO_CODE: Record<string, string> = {
  "United States": "us",
  "India": "in",
  "Mexico": "mx",
  "Philippines": "ph",
  "United Kingdom": "gb",
  "Colombia": "co",
  "Dominican Republic": "do",
  "Brazil": "br",
  "Pakistan": "pk",
  Albania: "al",
  Algeria: "dz",
  Andorra: "ad",
  Angola: "ao",
  Argentina: "ar",
  Armenia: "am",
  Australia: "au",
  Austria: "at",
  Azerbaijan: "az",
  Bangladesh: "bd",
  Belgium: "be",
  Belize: "bz",
  Canada: "ca",
  Chile: "cl",
  China: "cn",
  "Costa Rica": "cr",
  Ecuador: "ec",
  Egypt: "eg",
  France: "fr",
  Germany: "de",
  Indonesia: "id",
  Italy: "it",
  Japan: "jp",
  Nigeria: "ng",
  Portugal: "pt",
  "South Africa": "za",
  Spain: "es",
  Vietnam: "vn",
}

export const ALL_COUNTRIES = Object.keys(COUNTRY_TO_CODE).sort((a, b) =>
  a.localeCompare(b)
)

const RECENT_COUNTRIES_KEY = "remit-recent-countries"
const RECENT_MAX = 5

export function getRecentCountries(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_COUNTRIES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    return Array.isArray(parsed) ? parsed.slice(0, RECENT_MAX) : []
  } catch {
    return []
  }
}

export function addRecentCountry(country: string): void {
  const recent = getRecentCountries().filter((c) => c !== country)
  recent.unshift(country)
  localStorage.setItem(
    RECENT_COUNTRIES_KEY,
    JSON.stringify(recent.slice(0, RECENT_MAX))
  )
}

export function getCountryCode(countryName: string): string {
  const code = COUNTRY_TO_CODE[countryName]
  if (code) return code
  const slug = countryName.toLowerCase().replace(/\s/g, "-")
  const twoLetter = slug.slice(0, 2)
  if (slug.startsWith("united-states")) return "us"
  if (slug.startsWith("united-kingdom")) return "gb"
  if (slug.startsWith("dominican")) return "do"
  if (slug.startsWith("costa-rica")) return "cr"
  if (slug.startsWith("south-africa")) return "za"
  return twoLetter
}
