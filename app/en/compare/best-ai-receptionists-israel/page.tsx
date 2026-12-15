import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/compare/best-ai-receptionists-israel"
const TITLE = "AI Virtual Receptionists in Israel: Eight Services to Check (2026)"
const DESCRIPTION =
  "A list of eight AI virtual receptionist services in Israel by what each company publishes: languages, WhatsApp, calendar, price and free trial. Alphabetical, not a ranking."
const UPDATED = guideUpdated("/compare/best-ai-receptionists-israel")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/compare/best-ai-receptionists-israel", en: "/en/compare/best-ai-receptionists-israel", "x-default": "/compare/best-ai-receptionists-israel" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "List", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="List"
        title={TITLE}
        lead="Eight AI virtual receptionist services that answer in Hebrew, by what each company publishes, and who each suits."
        location="best-list"
        related={[
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists compared" },
          { href: "/en/guides/ai-receptionist-checklist", label: "What to check before choosing" },
          { href: "/en/pricing", label: "What an AI virtual receptionist costs" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>No single service is best for everyone.</strong> If a low published price matters most, look at Onimli, Sinwan and Mazkira. If you need answers on both phone and WhatsApp in one system, in several languages, look at Koli. If a self-serve free trial matters, Genie and MR.BOT publish a 7-day trial. Either way, check what matters to you on each vendor&apos;s site. The list is alphabetical, not a ranking.</p>
        </Section>
        <Section heading="Eight services, by what each company publishes">
          <p>Each line is what the company itself wrote on its own site on the date checked. &quot;Not stated&quot; means we did not find it, not that it is absent. Prices and features change, so check each vendor&apos;s site before deciding. Koli AI, one of the eight, wrote this list.</p>
          <ol className="flex list-decimal flex-col gap-3 ps-5">
            <li><strong>Genie.</strong> Hebrew; answers customers on WhatsApp; calendar sync and CRM connection. Plans of ₪179 / ₪549 / ₪3,599 a month and a 7-day trial. (Checked 3 Oct 2026)</li>
            <li><strong>Inverra.</strong> Per-minute rate of ₪0.58 to ₪0.87 depending on plan, one-minute minimum per answered call; calendar, WhatsApp and integrations; live Hebrew demo. (Checked 16 Dec 2026)</li>
            <li><strong>MR.BOT.</strong> Hebrew; call summaries sent to the owner on WhatsApp; books into a calendar. From ₪199 a month, with a 7-day, 50-minute trial and no credit card. (Checked 3 Oct 2026)</li>
            <li><strong>Onimli.</strong> From ₪29 a month + VAT for 10 minutes, first week ₪20 + VAT; WhatsApp confirmation and reminder to the caller; Google Calendar, CRM and webhooks. (Checked 16 Dec 2026)</li>
            <li><strong>Sinwan.</strong> Pay per call minute from a prepaid balance, packages from ₪199, no subscription; Hebrew, English and more; checks the calendar and books. (Checked 16 Dec 2026)</li>
            <li><strong>Toveya.</strong> Hebrew and English, switching between them in one call; books into a calendar and sends a call summary to WhatsApp or email; free demo call. Price not stated on the page we read. (Checked 16 Dec 2026)</li>
            <li><strong>Mazkira.</strong> Hebrew, English, Spanish, Arabic and Russian with automatic detection; Google or Outlook, CRM, Slack and Teams; ₪39.90 (300 min) / ₪99 (1,000 min) / ₪149 (3,000 min) a month. (Checked 3 Oct 2026)</li>
            <li><strong>Koli AI (us).</strong> Answers phone and WhatsApp in one system; Hebrew, Arabic, Russian, English and French; flags urgent enquiries; fixed monthly price by business type from ₪790 plus a setup fee. No self-serve trial: you start with a free intro meeting.</li>
          </ol>
        </Section>
        <Section heading="How to choose: five questions">
          <ul className="flex flex-col gap-3">
            <li><strong>Is price or full service more important?</strong> A per-minute rate is cheap with few calls; a fixed monthly price is predictable with many.</li>
            <li><strong>Which channels do you need?</strong> Phone only, or WhatsApp too.</li>
            <li><strong>How many languages?</strong> If customers speak Arabic or Russian, check they are supported in practice, not just listed on a page.</li>
            <li><strong>How are appointments booked?</strong> Which calendar or CRM is connected.</li>
            <li><strong>What happens with an urgent enquiry, or when the system does not know?</strong> Whether it passes to a person.</li>
          </ul>
          <p>The full checklist: <a href="/en/guides/ai-receptionist-checklist">what to check before choosing an AI receptionist</a>.</p>
        </Section>
        <Section heading="More detail">
          <p>A detailed table: <a href="/en/compare/ai-receptionist-israel">AI receptionists in Israel compared</a>. Koli prices: <a href="/en/pricing">what it costs</a>. Getting started: <a href="/en/start">how to get started</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
