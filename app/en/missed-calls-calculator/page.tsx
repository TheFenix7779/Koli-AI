import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { MissedCallCalculator } from "@/components/en/missed-call-calculator"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/missed-calls-calculator"
const TITLE = "Missed-Calls Calculator: How Much Money Your Business Loses"
const DESCRIPTION =
  "A free calculator that shows how many customers and how much revenue your business loses because of unanswered calls. Enter three numbers and get the monthly and yearly cost."
const UPDATED = guideUpdated("/missed-calls-calculator")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/missed-calls-calculator", en: PATH, "x-default": "/missed-calls-calculator" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function MissedCallsCalculatorPage() {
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
              section: "Tool",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Free tool"
        title={TITLE}
        lead="An unanswered call isn't just an interruption but a customer who went to a competitor. This calculator translates the calls your business misses into money, using your own numbers."
        location="calculator-missed-calls"
        related={[
          { href: "/en/guides/missed-calls", label: "Missed calls in a business" },
          { href: "/en/guides/ai-phone-answering", label: "AI phone answering" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
        ]}
      >
        <MissedCallCalculator />

        <Section heading="How to use it">
          <ol className="flex flex-col gap-2">
            <li>
              <strong>Count unanswered calls.</strong> Open the call log of the business phone and count an ordinary
              week. If there is no log, start from an estimate and improve it next week.
            </li>
            <li>
              <strong>Estimate how many were customers.</strong> Some callers ask about opening hours or dial the wrong
              number. A cautious estimate gives a more reliable result.
            </li>
            <li>
              <strong>Enter the value of a customer.</strong> A new patient at a clinic, an urgent repair for a tradesperson or
              an appointment at a hair salon differ greatly from one another. Use your own business&apos;s number.
            </li>
          </ol>
        </Section>

        <Section heading="Who this number is biggest for">
          <p>
            The cost of an unanswered call is especially high in businesses with two things together: <strong>many incoming
            calls</strong> and <strong>a high value per customer</strong>. Dental clinics and medical clinics, and tradespeople
            such as plumbers and electricians who are out in the field when the phone rings, are the clear examples.
          </p>
          <p>
            When the result is high, the next step is to decide how to deal with it. The five ways are described in the
            <a href="/en/guides/missed-calls">guide to missed calls</a>, and full round-the-clock answering is explained in
            <a href="/en/guides/ai-phone-answering">AI phone answering for businesses</a>.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
