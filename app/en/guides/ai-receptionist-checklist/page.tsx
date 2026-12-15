import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/ai-receptionist-checklist"
const TITLE = "What to Check Before Choosing an AI Virtual Receptionist: Checklist"
const DESCRIPTION =
  "Ten checks before choosing an AI virtual receptionist for your business: a real call, calendar, WhatsApp, languages, urgent enquiries, price, commitment and privacy."
const UPDATED = guideUpdated("/guides/ai-receptionist-checklist")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-checklist", en: "/en/guides/ai-receptionist-checklist", "x-default": "/guides/ai-receptionist-checklist" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "Checklist", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Checklist"
        title={TITLE}
        lead="Ten short checks that show whether an AI receptionist fits your business, before you commit."
        location="checklist"
        related={[
          { href: "/en/compare/best-ai-receptionists-israel", label: "Eight services to check" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists compared" },
          { href: "/en/pricing", label: "What an AI virtual receptionist costs" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>Ten checks before choosing an AI receptionist.</strong> Most failures show up in one real call and one question about the price, so test before you commit.</p>
        </Section>
        <Section heading="The checklist">
          <ol className="flex list-decimal flex-col gap-3 ps-5">
            <li><strong>Hear a real call in Hebrew.</strong> Not a demo recording: ask to call and put a question nobody planned for.</li>
            <li><strong>Check which calendar is connected.</strong> Google, Outlook or a CRM, and whether the appointment is booked during the call.</li>
            <li><strong>Check WhatsApp.</strong> Whether it answers customers there, or only sends you summaries.</li>
            <li><strong>Languages.</strong> If you have Arabic or Russian speakers, ask to hear them.</li>
            <li><strong>Urgent enquiries.</strong> How it recognises them, and who is alerted, through which channel.</li>
            <li><strong>What happens when it does not know.</strong> Whether it admits that and passes on, or makes up an answer.</li>
            <li><strong>Price structure.</strong> Fixed monthly or per minute, what is included, whether there is a setup fee, and what happens above the limit.</li>
            <li><strong>Commitment.</strong> Minimum term and the notice period to cancel.</li>
            <li><strong>Records and privacy.</strong> Which recordings are kept, for how long, and who sees them.</li>
            <li><strong>Reports.</strong> Whether you get a summary of calls, appointments and enquiries not handled.</li>
          </ol>
        </Section>
        <Section heading="Where we stand">
          <p>At Koli the price is a fixed monthly amount by business type, from ₪790, with no commitment beyond 30 days&apos; notice. Before you decide you can hear a demo in a free intro meeting: <a href="/en/start">how to get started</a>. To compare services: <a href="/en/compare/best-ai-receptionists-israel">eight services to check</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
