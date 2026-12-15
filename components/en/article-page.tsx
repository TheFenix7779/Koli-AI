import Link from "next/link"
import { LangSwitch } from "@/components/lang-switch"
import { LogoMark } from "@/components/logo-mark"
import { MessageCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppLink } from "@/components/contact-link"
import { CONTENT_UPDATED } from "@/lib/site"

/** Shared chrome for the guide, pricing and comparison pages. */
export function ArticlePage({
  eyebrow,
  title,
  lead,
  updated,
  location,
  related,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  lead: string
  /** ISO date (YYYY-MM-DD) the page's copy last changed; shown under the lead. */
  updated?: string
  /** Analytics label for the CTA on this page. */
  location: string
  related: { href: string; label: string }[]
  children: React.ReactNode
}) {
  return (
    <>
      <header className="border-b border-line">
        <nav aria-label="Main navigation" className="container-page flex h-16 items-center justify-between">
          <Link href="/en" className="flex items-center gap-2.5" aria-label="Koli AI: AI virtual receptionist">
            <LogoMark />
            <span className="display-serif text-2xl text-ink">Koli AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/en" className="flex items-center gap-1.5 text-body text-muted transition-colors hover:text-ink">
              Koli AI: AI virtual receptionist <ArrowRight className="size-4" />
            </Link>
            <LangSwitch />
          </div>
        </nav>
      </header>

      <main id="main" className="container-page max-w-3xl py-16 md:py-24">
        <span className="mono-label text-muted">{eyebrow}</span>
        <h1 className="display-serif mt-4 text-balance text-[38px] leading-[1.05] text-ink sm:text-6xl">{title}</h1>
        <p className="mt-6 font-light text-subheading text-muted">{lead}</p>
        {updated && (
          <p className="mt-4 text-body-sm text-muted">
            Updated <time dateTime={updated}>{formatUpdated(updated)}</time>
          </p>
        )}

        <div className="mt-14 flex flex-col gap-12">{children}</div>

        <aside className="mt-20 flex flex-col gap-6 rounded-tiles border border-line bg-surface p-8 md:p-12">
          <h2 className="display-serif text-[28px] leading-tight text-ink">Want to hear how it sounds?</h2>
          <p className="text-body text-muted">
            A short intro chat on WhatsApp. We&apos;ll learn how your business works and see whether Koli fits, with no commitment.
          </p>
          <div>
            <Button asChild size="lg">
              <WhatsAppLink location={location}>
                <MessageCircle />
                Open WhatsApp
              </WhatsAppLink>
            </Button>
          </div>
        </aside>

        <nav aria-label="Further reading" className="mt-12 flex flex-col gap-4">
          <span className="mono-label text-muted">Further reading</span>
          <ul className="flex flex-wrap gap-2">
            {related.map((r) => (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className="inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-body-sm text-ink-2 transition-colors hover:bg-surface-2"
                >
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <footer className="border-t border-line">
        <div className="container-page flex items-center justify-between py-8 text-body-sm text-muted">
          <Link href="/en" className="hover:text-ink">
            Koli AI
          </Link>
          <div className="flex gap-6">
            <Link href="/en/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/en/terms" className="hover:text-ink">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </>
  )
}

const formatUpdated = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })

/** A compact two-column fact sheet: the quotable specifics a buyer (or an AI answer) needs first. */
export function FactTable({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-cards border border-line bg-line sm:grid-cols-[minmax(0,12rem)_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="bg-surface px-5 py-3 text-body-sm font-medium text-ink-2">{label}</dt>
          <dd className="bg-surface px-5 py-3 text-body-sm text-muted">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Section({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="display-serif text-[26px] leading-tight text-ink sm:text-[32px]">{heading}</h2>
      <div className="flex flex-col gap-4 text-body text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:ms-5 [&_li]:list-disc [&_strong]:text-ink-2">
        {children}
      </div>
    </section>
  )
}

/**
 * A short written example of a call, with an English translation under each line.
 * The caption must say it is an illustration — these are not recordings.
 */
export function Dialogue({
  caption,
  lines,
}: {
  caption: string
  lines: { who: string; text: string; lang: "en" | "he" | "ru" | "ar"; translation?: string }[]
}) {
  return (
    <figure className="flex flex-col gap-4 rounded-cards border border-line bg-surface p-6">
      <figcaption className="mono-label text-muted">{caption}</figcaption>
      <ol className="flex flex-col gap-4">
        {lines.map((l, i) => (
          <li key={i} className="!ms-0 !list-none flex flex-col gap-1">
            <span className="text-body-sm font-medium text-ink-2">{l.who}</span>
            <span lang={l.lang} dir={l.lang === "he" || l.lang === "ar" ? "rtl" : "ltr"} className="text-start text-ink">
              {l.text}
            </span>
            {l.translation && <span className="text-body-sm text-muted">{l.translation}</span>}
          </li>
        ))}
      </ol>
    </figure>
  )
}

/** A summary written in another language, marked up so browsers and crawlers read it as such. */
export function InLanguage({ lang, heading, children }: { lang: "ru" | "ar"; heading: string; children: React.ReactNode }) {
  return (
    <section lang={lang} dir={lang === "ru" ? "ltr" : "rtl"} className="flex flex-col gap-4 rounded-cards border border-line p-6 text-start">
      <h2 className="display-serif text-[26px] leading-tight text-ink sm:text-[32px]">{heading}</h2>
      <div className="flex flex-col gap-4 text-body text-muted">{children}</div>
    </section>
  )
}

/** Article + breadcrumb JSON-LD, matching the graph nodes in the root layout. */
export function articleJsonLd({
  title,
  description,
  path,
  section,
  published = CONTENT_UPDATED,
  modified = CONTENT_UPDATED,
}: {
  title: string
  description: string
  path: string
  section: string
  published?: string
  modified?: string
}) {
  const url = `https://koli-ai.com${path}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        description,
        url,
        inLanguage: "en",
        articleSection: section,
        datePublished: published,
        dateModified: modified,
        image: "https://koli-ai.com/opengraph-image",
        author: { "@id": "https://koli-ai.com/#organization" },
        publisher: { "@id": "https://koli-ai.com/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Koli AI", item: "https://koli-ai.com/en" },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  }
}
