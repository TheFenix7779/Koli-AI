import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/compare/ai-receptionist-vs-voicemail"
const TITLE = "AI Receptionist vs Voicemail: What's the Difference and What Suits Your Business"
const DESCRIPTION =
  "AI receptionist vs voicemail: what each does with a call you don't answer, what the caller experiences, and how many enquiries get lost."
const UPDATED = guideUpdated("/compare/ai-receptionist-vs-voicemail")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/compare/ai-receptionist-vs-voicemail", en: "/en/compare/ai-receptionist-vs-voicemail", "x-default": "/compare/ai-receptionist-vs-voicemail" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "Comparison", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Comparison"
        title={TITLE}
        lead="Voicemail records a message. An AI receptionist answers the call. That difference decides how many enquiries become customers."
        location="compare-voicemail"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/start", label: "How to get started" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
        ]}
      >
        <Section heading="The short answer">
          <p><strong>Voicemail keeps a message. An AI receptionist handles the enquiry.</strong> Voicemail brings back an enquiry only if the caller is willing to wait and leave a message. An AI receptionist answers in the call, books the appointment and passes to your team whatever needs a person.</p>
        </Section>

        <Section heading="Comparison table">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  <th scope="col" className="py-3 pe-4 text-start font-medium"> </th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">Voicemail</th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">AI receptionist</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">What happens on the call</td>
                  <td className="py-3 pe-4 text-muted">The caller hears a greeting and leaves a message if they choose to</td>
                  <td className="py-3 pe-4 text-muted">The caller has a conversation, gets answers and is booked in</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">Booking an appointment</td>
                  <td className="py-3 pe-4 text-muted">No, someone has to call back</td>
                  <td className="py-3 pe-4 text-muted">Yes, straight into the calendar during the call</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">Urgent enquiry</td>
                  <td className="py-3 pe-4 text-muted">Not recognised; it waits until someone hears the message</td>
                  <td className="py-3 pe-4 text-muted">Recognised and passed to your team with an alert</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">Languages</td>
                  <td className="py-3 pe-4 text-muted">The language of the recorded greeting</td>
                  <td className="py-3 pe-4 text-muted">Hebrew, Arabic, Russian, English and French</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">Record</td>
                  <td className="py-3 pe-4 text-muted">One recording per message</td>
                  <td className="py-3 pe-4 text-muted">Every call is logged, with a monthly report</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">What the business must do</td>
                  <td className="py-3 pe-4 text-muted">After the call: listen and call the customer back</td>
                  <td className="py-3 pe-4 text-muted">One-off setup; afterwards you receive a summary</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">Cost</td>
                  <td className="py-3 pe-4 text-muted">Usually included with the line</td>
                  <td className="py-3 pe-4 text-muted">Fixed monthly price from ₪790, plus a one-off setup fee</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section heading="When voicemail is enough">
          <p>If few calls arrive outside hours, and most are messages you can answer the next day without losing the customer. For some businesses that is enough.</p>
        </Section>

        <Section heading="When an AI receptionist makes sense">
          <p>When the caller needs an appointment or an answer now and will not wait, when there are urgent enquiries, or when some customers speak another language. To work it out with your own numbers: the <a href="/en/missed-calls-calculator">missed-calls calculator</a>.</p>
        </Section>

        <Section heading="Next steps">
          <p>There is no online checkout. You start with a free intro meeting: <a href="/en/start">how to get started</a>, and <a href="/en/pricing">the prices</a>.</p>
        </Section>
      </ArticlePage>
    </>
  )
}
