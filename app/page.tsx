import { SiteNavbar } from "@/components/site-navbar"
import { HeroSection } from "@/components/hero-section"
import { MarqueeBand } from "@/components/marquee-band"
import { AboutSection } from "@/components/about-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { HelpSection } from "@/components/help-section"
import { ProcessSection } from "@/components/process-section"
import { FaqSection } from "@/components/faq-section"
import { ClosingSection } from "@/components/closing-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function HomePage() {
  return (
    <>
      <SiteNavbar />
      <main>
        <HeroSection />
        <MarqueeBand />
        <AboutSection />
        <PhilosophySection />
        <HelpSection />
        <ProcessSection />
        <FaqSection />
        <ClosingSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
