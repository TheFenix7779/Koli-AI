import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"
import { FACTS_EN } from "@/lib/facts"

const PATH = "/en/guides/ai-receptionist-whatsapp-and-phone"
const TITLE = "An AI Virtual Receptionist That Answers Both Phone Calls and WhatsApp"
const DESCRIPTION =
  "How an AI virtual receptionist answers both phone calls and WhatsApp messages in one system, how the channels differ, and what to check with each vendor."
const UPDATED = guideUpdated("/guides/ai-receptionist-whatsapp-and-phone")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-whatsapp-and-phone", en: "/en/guides/ai-receptionist-whatsapp-and-phone", "x-default": "/guides/ai-receptionist-whatsapp-and-phone" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "Guide", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Guide"
        title={TITLE}
        lead="One AI receptionist, two channels: phone calls and WhatsApp messages, with a shared calendar and records."
        location="whatsapp-phone"
        related={[
          { href: "/en/guides/whatsapp-ai-bot", label: "WhatsApp bot with AI" },
          { href: "/en/guides/ai-phone-answering", label: "AI phone answering" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists compared" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>Yes, Koli answers both phone calls and WhatsApp messages, in one system.</strong> That means the same rules, the same calendar and the same records serve both channels, and the caller&apos;s language is recognised in both.</p>
        </Section>
        <Section heading="At a glance">
          <FactTable rows={FACTS_EN} />
        </Section>
        <Section heading="How the channels differ">
          <ul className="flex flex-col gap-3">
            <li><strong>Phone.</strong> The customer speaks, the system answers by voice, books the appointment and passes to your team whatever needs a person.</li>
            <li><strong>WhatsApp.</strong> The customer writes, the system understands, asks what is missing and acts, for example books an appointment.</li>
            <li><strong>Shared.</strong> One calendar, one record, and urgent-enquiry detection in both channels.</li>
          </ul>
        </Section>
        <Section heading="Why it matters">
          <p>Different customers choose different channels. Some call; others write when it suits them. A system that handles only one leaves the other unanswered. A <a href="/en/guides/whatsapp-ai-bot">WhatsApp-only bot</a>, by contrast, does not answer a call.</p>
        </Section>
        <Section heading="What to check with each vendor">
          <p>Check whether WhatsApp means answering customers or only a summary sent to you. Not every service does both: <a href="/en/compare/ai-receptionist-israel">AI receptionists in Israel compared</a>.</p>
        </Section>
        <Section heading="Getting started">
          <p>There is no online checkout. You start with a free intro meeting: <a href="/en/start">how to get started</a>, and <a href="/en/pricing">the prices</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
