import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/compare/ai-receptionist-israel"
const TITLE = "AI Receptionists in Israel Compared: Koli, Genie, MR.BOT and Mazkira"
const DESCRIPTION =
  "A factual comparison of eight AI virtual-receptionist services in Israel: phone answering, WhatsApp, languages, published price, free trial and calendar integration, according to what each company publishes on its own site."
const UPDATED = guideUpdated("/compare/ai-receptionist-israel")

/**
 * Every competitor cell is what that company's own site said on CHECKED.
 * "Not stated on the site" means we did not find it, not that the product lacks it.
 * Re-check before editing; prices and plans change often.
 */
const CHECKED = "3.10.2026"

const CHECKED2 = "16.12.2026"

/** Read on CHECKED2 from one page per vendor. Blank-equivalent: "Not stated on the page we read". */
const MORE: [string, string, string, string, string][] = [
  ["Onimli", "From ₪29 a month + VAT, for 10 minutes; first week ₪20 + VAT", "Hebrew (the service itself operates in Hebrew)", "Google Calendar, CRM and webhooks; WhatsApp confirmation and reminder to the caller", "Sign-up in a few minutes"],
  ["Sinwan", "Per call minute from a prepaid balance; packages from ₪199, no subscription", "Hebrew, English and more", "Checks a calendar and books; connects to your systems", "Not stated on the page we read"],
  ["Toveya", "Not stated on the page we read", "Hebrew and English, switching within a call", "Books in your calendar; call summary to WhatsApp or email", "Free demo call, no commitment"],
  ["Inverra", "Per-minute rates of ₪0.58 to ₪0.87 depending on the monthly plan; one-minute minimum per answered call", "Language switching (languages not itemised on the page we read)", "Calendar, WhatsApp and business integrations", "Live Hebrew demo call, no sign-up"],
]

const VENDORS = ["Koli AI", "Genie", "MR.BOT", "Mazkira"] as const

const ROWS: [string, string, string, string, string][] = [
  ["Voice answering of phone calls", "Yes", "Yes", "Yes", "Yes"],
  [
    "Answering customers on WhatsApp",
    "Yes, in the same system",
    "Yes",
    "Call summaries are sent to the business owner on WhatsApp; answering customers is not stated",
    "Not stated on the site",
  ],
  [
    "Languages",
    "Recognises the caller's language and switches to it: Hebrew, English, Arabic, Russian, French and more",
    "Hebrew; other languages not stated",
    "Hebrew; other languages not stated",
    "Hebrew, English, Spanish, Arabic and Russian, with automatic detection",
  ],
  [
    "Published price",
    "Published: a fixed monthly price by business type, from ₪790 (see the pricing page)",
    "₪179 / ₪549 / ₪3,599 per month",
    "From ₪199 per month",
    "₪39.90 (300 min) / ₪99 (1,000 min) / ₪149 (3,000 min) per month",
  ],
  [
    "Free trial",
    "A free intro meeting; no self-service trial",
    "7 days",
    "7 days, 50 minutes, no credit card",
    "Not stated on the site",
  ],
  [
    "Calendar and systems",
    "Google Calendar and Sheets, or an existing calendar and CRM",
    "Calendar sync and CRM connection (systems not detailed)",
    "Booking appointments in a calendar (system not detailed)",
    "Google or Outlook, CRM, Slack, Teams",
  ],
  ["Availability", "24/7", "24/7", "24/7, including evenings and weekends", "24/7"],
]

const SOURCES = [
  { name: "Genie", href: "https://getgenie.co.il/" },
  { name: "MR.BOT", href: "https://mrbot.ai/virtual-secretary" },
  { name: "Onimli", href: "https://onimli.com/en/ai-receptionist/" },
  { name: "Sinwan", href: "https://sinwan.ai/en/phone-answering" },
  { name: "Toveya", href: "https://toveya.com/en" },
  { name: "Inverra", href: "https://www.inverra.co/en/ai-receptionist" },
  { name: "Mazkira", href: "https://mazkira.co.il/" },
]

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/compare/ai-receptionist-israel", en: PATH, "x-default": "/compare/ai-receptionist-israel" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function CompareVendorsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              section: "Comparison",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Comparison"
        title={TITLE}
        lead="Several services in Israel now answer a business's phone with AI. This page compares eight of them according to what each company publishes on its own site, including the places where competitors offer something we don't."
        location="compare-vendors"
        related={[
          { href: "/en/ai-receptionist", label: "AI receptionist" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/compare/human-answering-service", label: "Human answering vs. AI receptionist" },
        ]}
      >
        <Section heading="The short answer">
          <p>
            <strong>
              All four services answer the phone by voice and work 24/7. The differences are in languages, WhatsApp,
              the published price and the ability to try it yourself.
            </strong>{" "}
            Mazkira publishes the lowest price and supports five languages. Genie and MR.BOT offer a 7-day
            free trial. Koli answers on the phone and WhatsApp in the same system and switches to any language the customer speaks. It publishes a fixed monthly price by business type, from ₪790, and has no self-service trial: you start with an intro meeting.
          </p>
        </Section>

        <Section heading="Comparison table">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  <th scope="col" className="py-3 pe-4 text-start font-medium">
                    &nbsp;
                  </th>
                  {VENDORS.map((v) => (
                    <th key={v} scope="col" className="py-3 pe-4 text-start font-medium">
                      {v}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pe-4 text-start font-normal text-ink-2">
                      {label}
                    </th>
                    {cells.map((c, i) => (
                      <td key={VENDORS[i]} className="py-3 pe-4">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body-sm">
            The information on competitors was taken from their sites on {CHECKED}. &quot;Not stated on the site&quot; means we didn&apos;t find
            the information, not that the service doesn&apos;t have it. Prices and plans change: check each company&apos;s site before
            you decide.
          </p>
        </Section>

        <Section heading="Four more services, read {CHECKED2}">
          <p>
            We read one page of each of these four sites on {CHECKED2}. A blank means the page we read did not say, not that the
            product lacks it. Prices are as published then and change often.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  {["Service", "Published price", "Languages", "Calendar and WhatsApp", "Try it"].map((h) => (
                    <th key={h} scope="col" className="py-3 pe-4 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MORE.map((r) => (
                  <tr key={r[0]} className="border-b border-line align-top">
                    {r.map((c, i) => (
                      <td key={i} className="py-3 pe-4 text-muted">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The pattern: three of the four price by usage (per minute or by a minutes package), and Koli prices a fixed monthly
            fee by business type. Usage pricing is usually cheaper at low call volume; a fixed fee is easier to predict as volume grows.
          </p>
        </Section>

        <Section heading="When to choose each">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Mazkira</strong>: if price is the first consideration and you want a published price list by
              minutes. It also states support for five languages.
            </li>
            <li>
              <strong>Genie</strong>: if you want to try it yourself for a week before talking to anyone, and need
              WhatsApp answering too.
            </li>
            <li>
              <strong>MR.BOT</strong>: if you want a free trial without a credit card and a published
              entry price.
            </li>
            <li>
              <strong>Koli AI</strong>: if some of your customers speak other languages, if it matters to you
              that the phone and WhatsApp are one system, and if you prefer that someone sets the system up with you
              rather than setting it up yourself.
            </li>
          </ul>
        </Section>

        <Section heading="What the table doesn&apos;t say">
          <p>
            A table compares features, not quality. The most important question, how the call sounds to your customer, in Hebrew,
            on your content, doesn&apos;t appear on any site. The only way to know is to try them all on the same call. We have
            a <a href="/en/guides/hebrew-voice-bot">checklist for a trial call</a> for exactly this,
            and you can use it against competitors too.
          </p>
          <p>
            The published price is also only part of the picture: a per-minute package, overages, setup cost and connections. What
            to ask every vendor before you sign is detailed on the <a href="/en/pricing">pricing page</a>.
          </p>
        </Section>

        <Section heading="Sources">
          <ul className="flex flex-col gap-1">
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="nofollow noopener" target="_blank">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </ArticlePage>
    </>
  )
}
