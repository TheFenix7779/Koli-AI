import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"
import { FACTS_EN } from "@/lib/facts"

const PATH = "/en/guides/ai-receptionist-for-clinics"
const TITLE = "AI Virtual Receptionist for Clinics: Appointments and Urgent Enquiries"
const DESCRIPTION =
  "What an AI virtual receptionist does in a clinic: booking appointments, flagging urgent enquiries and passing them to staff, and what it does not do. Price and how to start."
const UPDATED = guideUpdated("/guides/ai-receptionist-for-clinics")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-for-clinics", en: "/en/guides/ai-receptionist-for-clinics", "x-default": "/guides/ai-receptionist-for-clinics" } },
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
        lead="An AI receptionist for a clinic: answering calls, booking appointments and flagging urgent enquiries, and what it cannot do."
        location="clinics-guide"
        related={[
          { href: "/en/industries/dental-clinics", label: "Dental clinics" },
          { href: "/en/industries/medical-clinics", label: "Medical clinics" },
          { href: "/en/pricing", label: "What an AI virtual receptionist costs" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>An AI receptionist for a clinic answers calls, books and moves appointments, and flags urgent enquiries and passes them to your team with an alert.</strong> It gives no medical advice and does not replace emergency services.</p>
        </Section>
        <Section heading="At a glance">
          <FactTable rows={FACTS_EN} />
        </Section>
        <Section heading="What it does in a clinic">
          <ul className="flex flex-col gap-3">
            <li>Books, moves and cancels appointments in the clinic calendar.</li>
            <li>Answers basic questions: hours, address and the treatment types it has been set up with.</li>
            <li>Recognises an urgent enquiry, flags it and sends your team an alert.</li>
            <li>Records every call, with a monthly report.</li>
          </ul>
        </Section>
        <Section heading="What it does not do">
          <p>It gives no medical advice, does not diagnose and does not handle an emergency. In an emergency, contact the emergency services. It has no information about prices or treatments it has not been given, so it should pass such an enquiry to your team.</p>
        </Section>
        <Section heading="An example from the field">
          <p>A dental clinic in central Israel answered about 29 more calls with Koli in its first month than in the month before. One clinic, one month, self-reported: not a sample and not a controlled study.</p>
        </Section>
        <Section heading="Next steps">
          <p><a href="/en/industries/dental-clinics">Dental clinics</a>, <a href="/en/industries/medical-clinics">medical clinics</a>, <a href="/en/pricing">the prices</a> and <a href="/en/start">how to get started</a> (free intro meeting).</p>
        </Section>

      </ArticlePage>
    </>
  )
}
