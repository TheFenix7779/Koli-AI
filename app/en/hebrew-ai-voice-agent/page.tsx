import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/en/article-page"
import { FACTS_EN } from "@/lib/facts"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/hebrew-ai-voice-agent"
const TITLE = "Hebrew AI Voice Agent & Phone Receptionist for Israeli Businesses"
const DESCRIPTION =
  "A Hebrew AI voice agent that answers your business phone 24/7, books appointments, switches to Arabic, Russian, English or French, and hands urgent cases to your team. Facts, pricing and how to start."
const UPDATED = guideUpdated("/hebrew-ai-voice-agent")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/hebrew-ai-voice-agent", en: PATH, "x-default": "/hebrew-ai-voice-agent" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function HebrewAiVoiceAgentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "AI voice agent", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="AI voice agent"
        title={TITLE}
        lead="Koli AI is a voice receptionist that speaks natural Hebrew. It answers every call your business gets, at any hour, books appointments and passes to you whatever needs a person. This page is the facts, briefly."
        location="hebrew-ai-voice-agent"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/guides/hebrew-voice-bot", label: "Checklist for testing a Hebrew voice bot" },
          { href: "/en/ai-receptionist", label: "AI receptionist" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
        ]}
      >
        <Section heading="Koli AI at a glance">
          <FactTable rows={FACTS_EN} />
        </Section>

        <Section heading="What a Hebrew voice agent actually does">
          <p>
            The agent answers by voice, understands spoken Hebrew including names, numbers and dates, asks what it needs to book an appointment or take details, and records everything in the calendar or system you already use. If the caller switches language mid-sentence, the agent switches with them.
          </p>
        </Section>

        <Section heading="Who it suits, and who it doesn't">
          <p>
            It suits businesses that lose calls because the team is busy or closed: clinics, restaurants, plumbers, real-estate offices and law firms. It is not for emergency services, medical or legal advice, outbound sales calls, or businesses outside Israel.
          </p>
        </Section>

        <Section heading="How to test before you commit">
          <p>
            Test any voice agent with a real trial call. We have a <a href="/en/guides/hebrew-voice-bot">checklist for testing</a>, and a short, free intro chat on WhatsApp or by phone, with no commitment.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
