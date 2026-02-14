import { Topbar } from "@/components/layout/Topbar"
import { PromoBanner } from "@/components/layout/PromoBanner"
import { Footer } from "@/components/common/Footer"
import { HeroSection } from "./sections/HeroSection"
import { TrustSection } from "./sections/TrustSection"
import { ReliableSection } from "./sections/ReliableSection"
import { AppDownloadSection } from "./sections/AppDownloadSection"
import { BlogSection } from "./sections/BlogSection"
import { CountriesSection } from "./sections/CountriesSection"
import { TestimonialsSection } from "./sections/TestimonialsSection"
import { FAQSection } from "./sections/FAQSection"
import { FeeCalculator } from "./sections/FeeCalculator"
import { CTASection } from "./sections/CTASection"
import { FastEasyStrip } from "./sections/FastEasyStrip"

export function LandingPage() {
  return (
    <>
      <Topbar />
      <PromoBanner />
      <main id="main-content" className="flex flex-col">
        <HeroSection />
        <TrustSection />
        <FastEasyStrip />
        <ReliableSection />
        <AppDownloadSection />
        <FeeCalculator />
        <BlogSection />
        <CountriesSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  )
}
