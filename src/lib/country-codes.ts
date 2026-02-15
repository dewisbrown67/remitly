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

/** Timezone ID to app country name (for auto-detect). */
const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  "Asia/Kolkata": "India",
  "America/New_York": "United States",
  "America/Los_Angeles": "United States",
  "America/Chicago": "United States",
  "America/Denver": "United States",
  "America/Phoenix": "United States",
  "America/Anchorage": "United States",
  "Pacific/Honolulu": "United States",
  "America/Toronto": "United States",
  "America/Vancouver": "United States",
  "Europe/London": "United Kingdom",
  "America/Mexico_City": "Mexico",
  "America/Monterrey": "Mexico",
  "Asia/Manila": "Philippines",
  "America/Bogota": "Colombia",
  "America/Sao_Paulo": "Brazil",
  "America/Argentina/Buenos_Aires": "Argentina",
  "Europe/Paris": "France",
  "Europe/Berlin": "Germany",
  "Europe/Madrid": "Spain",
  "Australia/Sydney": "Australia",
  "Asia/Dubai": "United Arab Emirates",
  "Asia/Tokyo": "Japan",
  "Asia/Shanghai": "China",
  "Canada/Pacific": "Canada",
  "Canada/Mountain": "Canada",
  "Canada/Central": "Canada",
  "Canada/Eastern": "Canada",
  "Canada/Atlantic": "Canada",
  "Canada/Newfoundland": "Canada",
}

/** Locale (e.g. en-IN, en-US) to app country name. */
const LOCALE_TO_COUNTRY: Record<string, string> = {
  "en-IN": "India",
  "hi-IN": "India",
  "en-US": "United States",
  "en-GB": "United Kingdom",
  "en-PH": "Philippines",
  "es-MX": "Mexico",
  "en-CA": "Canada",
  "en-AU": "Australia",
  "fr-FR": "France",
  "de-DE": "Germany",
  "es-ES": "Spain",
  "ja-JP": "Japan",
  "zh-CN": "China",
  "pt-BR": "Brazil",
  "es-CO": "Colombia",
}

const DETECTED_DEFAULT = "India"

/** ISO 3166-1 alpha-2 (uppercase) to app country name — for IP geo APIs. */
export const CODE_TO_COUNTRY: Record<string, string> = Object.fromEntries(
  Object.entries(COUNTRY_TO_CODE).map(([name, code]) => [code.toUpperCase(), name])
)

/**
 * Fallback when IP API fails: use timezone + locale (no "en" = US assumption).
 */
export function getDetectedCountry(): string {
  if (typeof Intl === "undefined") return DETECTED_DEFAULT
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (tz && TIMEZONE_TO_COUNTRY[tz]) return TIMEZONE_TO_COUNTRY[tz]
    if (tz?.startsWith("America/")) return "United States"
    if (tz?.startsWith("Europe/")) return "United Kingdom"
    if (tz?.startsWith("Asia/")) return "India"
    const locale = navigator.language || (navigator as { userLanguage?: string }).userLanguage || ""
    const normalized = locale.replace(/-/g, "-").split("-").slice(0, 2).join("-")
    if (LOCALE_TO_COUNTRY[normalized]) return LOCALE_TO_COUNTRY[normalized]
    if (locale.startsWith("hi")) return "India"
  } catch {
    // ignore
  }
  return DETECTED_DEFAULT
}

/** ipapi.co: CORS-friendly, returns country/country_code for current IP. */
const IPAPI_URL = "https://ipapi.co/json/"

/** ip-api.com fallback (may have CORS limits in some browsers). */
const IP_API_URL = "https://ip-api.com/json/?fields=country,countryCode"

/** Common IP-API country names to our app country name. */
const API_COUNTRY_ALIASES: Record<string, string> = {
  "United States of America": "United States",
  USA: "United States",
  "United Kingdom of Great Britain and Northern Ireland": "United Kingdom",
  UK: "United Kingdom",
}

/**
 * Resolve app country name from API response (name or code).
 */
function normalizeApiCountry(country: string, countryCode: string): string {
  const code = countryCode?.toUpperCase()
  if (code && CODE_TO_COUNTRY[code]) return CODE_TO_COUNTRY[code]
  const alias = country && API_COUNTRY_ALIASES[country]
  if (alias) return alias
  if (country && COUNTRY_TO_CODE[country]) return country
  const byName = Object.keys(COUNTRY_TO_CODE).find(
    (c) => c.toLowerCase() === country?.toLowerCase()
  )
  if (byName) return byName
  return DETECTED_DEFAULT
}

const IP_FETCH_TIMEOUT_MS = 8000

function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), IP_FETCH_TIMEOUT_MS)
  return fetch(url, { method: "GET", signal: controller.signal }).finally(() =>
    clearTimeout(timeoutId)
  )
}

export type IpCountryResult = { country: string; fromIp: boolean }

/**
 * Fetch user's country from IP (reflects VPN/actual location).
 * Tries ipapi.co first (CORS-friendly), then ip-api.com; fallback = getDetectedCountry().
 * Returns fromIp: true only when an API responded (so caller can avoid caching fallback).
 */
export function fetchCountryFromIp(): Promise<IpCountryResult> {
  const parseIpApi = (data: { country?: string; country_code?: string }) => {
    const name = data.country ?? ""
    const code = data.country_code ?? ""
    return normalizeApiCountry(name, code)
  }
  const parseIpApiCom = (data: { country?: string; countryCode?: string }) => {
    const name = data.country ?? ""
    const code = data.countryCode ?? ""
    return normalizeApiCountry(name, code)
  }

  return fetchWithTimeout(IPAPI_URL)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error("ipapi error"))))
    .then((data) => ({ country: parseIpApi(data), fromIp: true }))
    .catch(() =>
      fetchWithTimeout(IP_API_URL)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error("ip-api error"))))
        .then((data) => ({ country: parseIpApiCom(data), fromIp: true }))
    )
    .catch(() => ({ country: getDetectedCountry(), fromIp: false }))
}
