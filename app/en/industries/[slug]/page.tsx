import type { Metadata } from "next"
import { LogoMark } from "@/components/logo-mark"
import Link from "next/link"
import { LangSwitch } from "@/components/lang-switch"
import { notFound } from "next/navigation"
import { MessageCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { INDUSTRIES_EN as INDUSTRIES, getIndustryEn as getIndustry } from "@/lib/industries-en"
import { PhoneLink, WhatsAppLink } from "@/components/contact-link"
import { PHONE_DISPLAY } from "@/lib/contact"
import { GUIDES_EN as GUIDES } from "@/lib/guides-en"

const SITE_URL = "https://koli-ai.com"

/** Guides that apply to every vertical, linked from each industry page. */
const INDUSTRY_GUIDES = GUIDES.filter((g) =>
  ["/en/ai-receptionist", "/en/guides/missed-calls", "/en/guides/russian-phone-answering", "/en/guides/arabic-phone-answering"].includes(g.href),
)

type Params = { slug: string }

export function generateStaticParams() {
  // /industries/restaurants has its own full landing page (app/industries/restaurants).
  return INDUSTRIES.filter((i) => i.slug !== "restaurants").map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const industry = getIndustry((await params).slug)
  if (!industry) return {}
  const title = `${industry.forPhrase}: AI-powered, answers 24/7 | Koli AI`
  const url = `/en/industries/${industry.slug}`
  return {
    title,
    description: industry.metaDescription,
    alternates: { canonical: url, languages: { he: `/industries/${industry.slug}`, en: url, "x-default": `/industries/${industry.slug}` } },
    openGraph: { type: "website", locale: "en_US", url, siteName: "Koli AI", title, description: industry.metaDescription },
    twitter: { card: "summary_large_image", title, description: industry.metaDescription },
  }
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const industry = getIndustry((await params).slug)
  if (!industry) notFound()

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: industry.forPhrase,
        serviceType: "AI digital receptionist",
        description: industry.metaDescription,
        url: `${SITE_URL}/en/industries/${industry.slug}`,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Israel" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koli AI", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: industry.name, item: `${SITE_URL}/en/industries/${industry.slug}` },
        ],
      },
    ],
  }

  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="border-b border-line bg-canvas/70">
        <nav aria-label="Main navigation" className="container-page flex h-16 items-center justify-between">
          <Link href="/en" className="flex items-center gap-2.5" aria-label="Koli AI: AI virtual receptionist">
            <LogoMark />
            <span className="display-serif text-2xl text-ink">Koli AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/en#industries" className="flex items-center gap-1.5 text-body text-muted transition-colors hover:text-ink">
              All industries <ArrowRight className="size-4" />
            </Link>
            <LangSwitch />
          </div>
        </nav>
      </header>

      <main id="main" className="container-page flex flex-col gap-20 py-16 md:py-24">
        <section className="flex max-w-3xl flex-col gap-6">
          <span className="mono-label text-muted">{industry.name}</span>
          <h1 className="display-serif text-balance text-[40px] leading-[1.05] text-ink sm:text-6xl">
            {industry.forPhrase}
          </h1>
          <p className="font-light text-subheading text-muted">{industry.tagline}</p>
          <p className="text-body text-muted">{industry.intro}</p>
          <div>
            <Button asChild size="lg">
              <WhatsAppLink location={`industry:${industry.slug}`}>
                <MessageCircle />
                Intro call on WhatsApp
              </WhatsAppLink>
            </Button>
          </div>
        </section>

        <section aria-labelledby="pains" className="flex flex-col gap-8">
          <h2 id="pains" className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            What happens today
          </h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {industry.pains.map((p) => (
              <li key={p.title} className="flex flex-col gap-2 rounded-tiles border border-line bg-surface p-6">
                <h3 className="text-subheading text-ink">{p.title}</h3>
                <p className="text-body-sm text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="helps" className="flex flex-col gap-8">
          <h2 id="helps" className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            How Koli helps
          </h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {industry.helps.map((h) => (
              <li key={h.title} className="flex flex-col gap-2 rounded-tiles border border-line bg-surface p-6">
                <h3 className="text-subheading text-ink">{h.title}</h3>
                <p className="text-body-sm text-muted">{h.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="example" className="flex flex-col gap-8">
          <h2 id="example" className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            An example call
          </h2>
          <div className="grid grid-cols-1 gap-8 rounded-tiles border border-line bg-surface p-8 md:grid-cols-2 md:p-12">
            <div className="flex flex-col gap-4">
              <span className="mono-label text-faint">What customers ask</span>
              <ul className="flex flex-col gap-2">
                {industry.asks.map((a) => (
                  <li key={a} dir="auto" className="w-fit rounded-2xl rounded-tr-md bg-surface-3 px-4 py-2.5 text-body-sm text-ink-2">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <span className="mono-label text-faint">How Koli replies</span>
              <div className="ms-auto w-fit rounded-2xl rounded-tl-md bg-action px-5 py-4 text-body text-action-ink">
                {industry.reply}
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="setup" className="flex flex-col gap-8">
          <h2 id="setup" className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            What you define before you start
          </h2>
          <p className="max-w-2xl text-body text-muted">
            The quality of the answers is determined almost entirely by the information Koli is given in advance. {industry.inPhrase ?? `At ${industry.name.toLowerCase()}`} this usually means:
          </p>
          <ul className="flex flex-col gap-3">
            {industry.setup.map((s) => (
              <li
                key={s}
                className="flex gap-3 rounded-tiles border border-line bg-surface p-5 text-body-sm text-ink-2"
              >
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {s}
              </li>
            ))}
          </ul>
          <p className="max-w-2xl text-body-sm text-muted">
            You go through this list together in the intro call, and it can be updated at any stage.
          </p>
        </section>

        <section aria-labelledby="faq" className="flex flex-col gap-8">
          <h2 id="faq" className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            Frequently asked questions
          </h2>
          <div className="flex flex-col divide-y divide-line border-y border-line">
            {industry.faq.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center py-6 text-subheading text-ink-2 hover:text-ink">
                  <h3 className="font-sans text-subheading font-normal">{f.q}</h3>
                </summary>
                <p className="max-w-2xl pb-7 text-body text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="others" className="flex flex-col gap-4">
          <h2 id="others" className="mono-label text-muted">
            More industries
          </h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/en/industries/${o.slug}`}
                  className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-body-sm text-ink-2 transition-colors hover:bg-surface-2"
                >
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="guides" className="flex flex-col gap-4">
          <h2 id="guides" className="mono-label text-muted">
            Guides
          </h2>
          <ul className="flex flex-wrap gap-2">
            {INDUSTRY_GUIDES.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-body-sm text-ink-2 transition-colors hover:bg-surface-2"
                >
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="container-page flex items-center justify-between py-8 text-body-sm text-muted">
          <Link href="/en" className="hover:text-ink">
            Koli AI
          </Link>
          <PhoneLink location={`industry:${industry.slug}`} className="ltr font-mono tabular-nums hover:text-ink">
            {PHONE_DISPLAY}
          </PhoneLink>
        </div>
      </footer>
    </>
  )
}
