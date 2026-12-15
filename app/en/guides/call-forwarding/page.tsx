import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/call-forwarding"
const TITLE = "How to Forward Your Business Line to an AI Receptionist"
const DESCRIPTION =
  "How to forward business calls to an AI receptionist: the types of forwarding, standard GSM codes, landlines, testing and cancelling."
const UPDATED = guideUpdated("/guides/call-forwarding")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/call-forwarding", en: "/en/guides/call-forwarding", "x-default": "/guides/call-forwarding" } },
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
        lead="Forwarding your line is all it takes for Koli to answer your calls. This guide explains the options and how to check it works."
        location="guide-call-forwarding"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/start", label: "How to get started" },
          { href: "/en/guides/ai-phone-answering", label: "AI phone answering" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>To have Koli answer your business calls, you forward your line to it: every call, calls you don&apos;t answer, or calls when the line is busy. Forwarding is set with your phone provider or on the device, and it does not change the number your customers know.</strong></p>
        </Section>
        <Section heading="Three kinds of forwarding">
          <p>Unconditional forwarding sends every call. No-answer forwarding sends only a call that goes unanswered after a few rings. Busy forwarding sends a call that arrives while you are already on another. Most businesses choose no-answer plus busy, so calls the team picks up stay with the team.</p>
        </Section>
        <Section heading="Standard mobile forwarding codes">
          <p>Most mobile lines support the standard GSM codes. Dial the code, the destination number and #, then call:</p>
          <ol className="mt-4 list-decimal space-y-2 ps-6">
            <li>Forward all calls: <code>**21*number#</code></li>
            <li>Forward when unanswered: <code>**61*number#</code></li>
            <li>Forward when busy: <code>**67*number#</code></li>
            <li>Cancel all forwarding: <code>##002#</code></li>
          </ol>
        </Section>
        <Section heading="Landlines and switchboards">
          <p>On a landline or a business switchboard, forwarding is usually set with the provider or in the switchboard settings, and the codes differ. Check with your provider. We go through this with you in the intro meeting and confirm forwarding works before you go live.</p>
        </Section>
        <Section heading="How to check it works">
          <p>Call your business number from another phone, let it go unanswered, and check that Koli picks up. Do the same with the line busy. Also check that cancelling forwarding works, so you can always go back to the normal line.</p>
        </Section>
        <Section heading="Common questions">
          <p>Does forwarding cost money? It depends on your plan and provider. On some plans a forwarded call counts as an outgoing call, so check. Does the caller see a different number? Usually not: they dial the business number they know. What if I want to stop? Cancel forwarding and the line works as before, with no commitment period.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
