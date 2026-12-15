import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/start"
const TITLE = "How to Get Started with an AI Receptionist: Intro Meeting to Go-Live"
const DESCRIPTION =
  "How to start with Koli AI: an intro meeting, plan and price, setup, forwarding and go-live. There is no online checkout; the agreement is made in a meeting."
const UPDATED = guideUpdated("/start")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/start", en: "/en/start", "x-default": "/start" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "Getting started", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Getting started"
        title={TITLE}
        lead="The path from the first meeting to Koli answering your business calls, in five steps."
        location="start"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/guides/call-forwarding", label: "How to forward your line" },
          { href: "/en/hebrew-ai-voice-agent", label: "Hebrew AI voice agent" },
        ]}
      >
        <Section heading="How to start">
          <p><strong>There is no online checkout. You start with an intro meeting, and plan, price and setup are agreed there.</strong> The site shows prices so you know what to expect, but the agreement is made in the meeting.</p>
        </Section>
        <Section heading="The steps">
          <p></p>
          <ol className="mt-4 list-decimal space-y-2 ps-6">
            <li>A short, free intro meeting, on WhatsApp, by phone or in person: we check the business is a fit and go through your systems.</li>
            <li>We agree a plan and price by business type.</li>
            <li>Setup: script, knowledge base, calendar connection, voice tuning and test calls.</li>
            <li>You forward the line and we check that Koli answers.</li>
            <li>Go live, with a record of every call and a monthly report.</li>
          </ol>
        </Section>
        <Section heading="What we need from you">
          <p>Opening hours, the services and prices Koli may state, what counts as urgent and who it goes to, and access to the calendar you use. We build the rest.</p>
        </Section>
        <Section heading="No commitment">
          <p>There is no commitment period, and you can end it with 30 days&apos; notice. <a href="/en/pricing">Prices are here</a>, and <a href="/en/guides/call-forwarding">this is how forwarding works</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
