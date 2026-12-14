import { HOME_UPDATED, SITE_URL } from "@/lib/site"
import { Nav } from "@/components/en/nav"
import { Hero } from "@/components/en/hero"
import { Ticker } from "@/components/en/ticker"
import { Manifesto } from "@/components/en/manifesto"
import { DayTimeline } from "@/components/en/day-timeline"
import { Capabilities } from "@/components/en/capabilities"
import { Industries } from "@/components/en/industries"
import { Comparison } from "@/components/en/comparison"
import { Integrations } from "@/components/en/integrations"
import { Faq } from "@/components/en/faq"
import { FinalCta } from "@/components/en/final-cta"
import { Footer } from "@/components/en/footer"

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/en#webpage`,
  url: `${SITE_URL}/en`,
  name: "Koli AI: AI virtual receptionist",
  inLanguage: "en",
  dateModified: HOME_UPDATED,
  isPartOf: { "@id": `${SITE_URL}/en#website` },
  about: { "@id": `${SITE_URL}/#organization` },
  primaryImageOfPage: `${SITE_URL}/opengraph-image`,
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-pure focus:px-4 focus:py-2 focus:text-void"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Manifesto />
        <DayTimeline />
        <Capabilities />
        <Industries />
        <Comparison />
        <Integrations />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
