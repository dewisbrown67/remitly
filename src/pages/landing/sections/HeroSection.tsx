import { Link } from "react-router-dom"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CountryFlag } from "@/components/common/CountryFlag"

const COUNTRIES = [
  "India",
  "Mexico",
  "Philippines",
  "Colombia",
  "Dominican Republic",
  "Brazil",
  "Pakistan",
]

const SEND_FAST = [
  { name: "Mexico", to: "/dashboard?country=mexico" },
  { name: "Philippines", to: "/dashboard?country=philippines" },
  { name: "India", to: "/dashboard?country=india" },
  { name: "Colombia", to: "/dashboard?country=colombia" },
  { name: "Dominican Republic", to: "/dashboard?country=dominican-republic" },
  { name: "Brazil", to: "/dashboard?country=brazil" },
  { name: "Pakistan", to: "/dashboard?country=pakistan" },
]

const HERO_IMAGE = "/BGimage.webp"

export function HeroSection() {
  return (
    <section className="w-full bg-[#16273C] pb-8 lg:pt-20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-6 lg:mb-8 lg:flex-row lg:justify-between">
          <div className="flex flex-col lg:mr-3">
            <h1 className="mb-6 text-left text-[28px] font-semibold leading-tight text-white sm:text-[36px] md:text-[44px] lg:max-w-[350px] lg:text-[40px] xl:-mr-10">
              Send money online from the United States with Remit Money
            </h1>
            <p className="text-left text-base font-normal leading-snug text-white sm:text-[19px] md:text-[22px] lg:max-w-[350px]">
              Transfer money internationally across 100+ currencies with no
              hidden fees. Receive funds securely using convenient delivery
              options.
            </p>
          </div>
          {/* Mobile: card then image */}
          <div className="flex flex-col lg:hidden">
            <Card className="rounded-t-2xl border-0 bg-[#16273C] px-6 pb-6 pt-4 text-white">
              <CardContent className="flex flex-col p-0">
                <h3 className="text-center text-[19px] font-bold leading-tight">
                  Where are you sending money to?
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="mb-2 block text-left text-sm text-white/90">
                      Sending from:
                    </label>
                    <Select defaultValue="us">
                      <SelectTrigger className="h-[50px] w-full rounded border border-white/30 bg-white text-[#344455]">
                        <SelectValue placeholder="Select country">
                          <span className="flex items-center gap-2">
                            <CountryFlag countryName="United States" size="sm" />
                            United States
                          </span>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">
                          <span className="flex items-center gap-2">
                            <CountryFlag countryName="United States" size="sm" />
                            United States
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-left text-sm text-white/90">
                      Sending to:
                    </label>
                    <Select>
                      <SelectTrigger className="h-[50px] w-full rounded border border-white/30 bg-white text-[#344455]">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((c) => (
                          <SelectItem
                            key={c}
                            value={c.toLowerCase().replace(/\s/g, "-")}
                          >
                            <span className="flex items-center gap-2">
                              <CountryFlag countryName={c} size="sm" />
                              {c}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    className="h-[54px] w-full rounded-[100px] bg-[#2C415A] text-base font-semibold hover:bg-[#22354C]"
                    asChild
                  >
                    <Link to="/dashboard">Get started</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
            <div
              className="h-[280px] w-full flex-1 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${HERO_IMAGE})` }}
              aria-hidden
            />
          </div>
          {/* Desktop: image + overlapping card (Remitly-exact) */}
          <div className="relative hidden lg:block lg:h-[328px] lg:w-[680px] lg:pl-10 xl:h-[357px] xl:w-[740px]">
            <div
              className="absolute left-0 top-0 h-[328px] w-[680px] rounded-lg bg-cover bg-center bg-no-repeat xl:h-[357px] xl:w-[720px] xl:mr-6"
              style={{ backgroundImage: `url(${HERO_IMAGE})` }}
              aria-hidden
            />
            <Card
              className="absolute left-1/2 top-1/2 z-10 w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-lg border-0 bg-white shadow-[0px_5px_18px_3px_rgba(0,0,0,0.3)] lg:left-[300px] lg:translate-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:h-[352px] xl:left-[330px] xl:h-[373px] xl:w-[370px]"
              style={{ color: "#242620" }}
            >
              <CardContent className="flex flex-col p-6">
                <h3 className="text-center text-[19px] font-bold leading-tight text-[#19293A] md:text-[22px]">
                  Where are you sending money to?
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="mb-2 block text-left text-sm font-normal text-[#19293A]">
                      Sending from:
                    </label>
                    <Select defaultValue="us">
                      <SelectTrigger className="h-[50px] w-full rounded border border-[#c5ced8] bg-white text-left">
                        <SelectValue placeholder="Select country">
                          <span className="flex items-center gap-2">
                            <CountryFlag countryName="United States" size="sm" />
                            United States
                          </span>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="us">
                          <span className="flex items-center gap-2">
                            <CountryFlag countryName="United States" size="sm" />
                            United States
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-left text-sm font-normal text-[#19293A]">
                      Sending to:
                    </label>
                    <Select>
                      <SelectTrigger className="h-[50px] w-full rounded border border-[#c5ced8] bg-white text-left">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                      <SelectContent>
                        {COUNTRIES.map((c) => (
                          <SelectItem
                            key={c}
                            value={c.toLowerCase().replace(/\s/g, "-")}
                          >
                            <span className="flex items-center gap-2">
                              <CountryFlag countryName={c} size="sm" />
                              {c}
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="mt-4 w-full">
                    <Button
                      className="h-[54px] min-h-[54px] w-full rounded-[100px] bg-[#2C415A] px-8 text-base font-semibold hover:bg-[#22354C]"
                      asChild
                    >
                      <Link to="/dashboard">Get started</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="rounded-b-2xl bg-[#16273C] px-4 pb-6 pt-5 lg:px-6">
          <p className="mb-4 text-center text-sm font-bold leading-tight text-white sm:mb-6 sm:text-base">
            Send fast and securely to:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-10 md:gap-x-12">
            {SEND_FAST.map(({ name, to }) => (
              <Link
                key={name}
                to={to}
                className="flex flex-col items-center gap-1.5 text-center text-sm text-white hover:underline"
              >
                <CountryFlag countryName={name} size="lg" className="rounded" />
                <span>{name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
