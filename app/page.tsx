import { HeroSection } from "@/components/landing/hero-section"
import { HowItWorks } from "@/components/landing/how-it-works"
import { WhoItHelps } from "@/components/landing/who-it-helps"
import { ImpactStats } from "@/components/landing/impact-stats"
import { TrustBadges } from "@/components/landing/trust-badges"
import { CTABanner } from "@/components/landing/cta-banner"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <WhoItHelps />
      <ImpactStats />
      <TrustBadges />
      <CTABanner />
      <Footer />
    </main>
  )
}
