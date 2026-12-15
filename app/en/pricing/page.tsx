import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { PricingTable } from "@/components/pricing-table"
import { guideUpdated } from "@/lib/guides"
import { ANNUAL_PAID_MONTHS, CUSTOM_ABOVE_CALLS, EXTRA_CALL_PRICE, FROM_PRICE, PLANS, nis } from "@/lib/pricing"

const TITLE = "AI Receptionist Pricing in Israel: from ₪790 a Month"
const DESCRIPTION =
  "Koli AI pricing: a fixed monthly price by business type from ₪790, plus a one-off setup fee. The full system in every plan, two months free when you pay annually, no commitment period. How the price is set and how to compare it with a human receptionist."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/pricing", languages: { he: "/pricing", en: "/en/pricing", "x-default": "/pricing" } },
  openGraph: { type: "article", locale: "en_US", url: "/en/pricing", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

const UPDATED = guideUpdated("/pricing")

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/pricing", section: "Pricing", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Pricing"
        updated={UPDATED}
        title={TITLE}
        lead="Koli AI costs a fixed monthly price that depends on the type of business, from ₪790 a month plus a one-off setup fee. The full system is included in every plan. This page shows the prices and explains what sets them, so you can compare offers and not just numbers."
        location="pricing"
        related={[
          { href: "/en/compare/human-answering-service", label: "Human answering vs. AI receptionist" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
          { href: "/en/industries/dental-clinics", label: "Virtual receptionist for a dental clinic" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
        ]}
      >
        <Section heading="Koli AI prices">
          <p>
            <strong>
              A fixed monthly price by business type, plus a one-off setup fee. Prices are in shekels, before VAT.
            </strong>{" "}
            Every plan includes the full system and all integrations, exactly the same. The plans differ only in price and in the
            number of calls included.
          </p>
          <PricingTable
            lang="en"
            labels={{ plan: "Plan", business: "Business type", monthly: "Per month", calls: "Calls included", setup: "One-off setup" }}
          />
          <ul className="flex flex-col gap-2">
            <li>
              <strong>A call</strong> is any enquiry that was answered, by phone or WhatsApp, counted once per contact per day.
              Spam and calls under ten seconds aren&apos;t counted.
            </li>
            <li>
              <strong>Above the included calls</strong> each extra call costs {nis(EXTRA_CALL_PRICE)}. Above {CUSTOM_ABOVE_CALLS.toLocaleString("en-US")}{" "}
              calls a month the price is set in a short call.
            </li>
            <li>
              <strong>No commitment period.</strong> You can end it with 30 days&apos; notice.
            </li>
          </ul>
        </Section>

        <Section heading="Paying annually">
          <p>
            <strong>Pay for a year up front and choose one: two months free, or the setup fee waived.</strong> Two months free means
            you pay for {ANNUAL_PAID_MONTHS} months and get 12:{" "}
            {PLANS.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ", "}
                {p.name} {nis(p.monthly * ANNUAL_PAID_MONTHS)}
              </span>
            ))}{" "}
            a year.
          </p>
        </Section>

        <Section heading="What every plan includes">
          <ul className="flex flex-col gap-2">
            <li>Answering phone calls and WhatsApp messages, 24/7</li>
            <li>Hebrew, Arabic, Russian, English and French, switching to the caller&apos;s language</li>
            <li>Booking, moving and cancelling appointments in Google Calendar or your existing calendar or CRM, with every integration included</li>
            <li>Detecting urgent enquiries and alerting your team</li>
            <li>A log of every call and a monthly report</li>
            <li>Script changes when your hours, prices or services change</li>
            <li>Help getting started: script, knowledge base, calendar connection, voice tuning and test calls (this is the setup fee)</li>
          </ul>
        </Section>

        <Section heading="Why the price depends on business type">
          <p>
            The system is the same for everyone. What differs is what a call is worth: a call to a dental clinic or a law firm
            usually means a new patient or client, while a call to a restaurant or a pharmacy is more routine. The price follows that,
            not the number of features.
          </p>
          <p>
            If your business doesn&apos;t fit one of the types above, or you need several branches or lines, we set the price in a short
            call. Starting prices are from {nis(FROM_PRICE)} a month.
          </p>
        </Section>

        <Section heading="What can change the price">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Number of calls.</strong> Each plan includes a ceiling of calls a month. A business with a thousand calls a
              month needs a different plan from one with a hundred.
            </li>
            <li>
              <strong>Several branches or lines.</strong> Each one needs its own script and calendar.
            </li>
          </ul>
        </Section>

        <Section heading="How to compare with the cost of a receptionist">
          <p>
            The right comparison isn&apos;t to gross salary but to the full employer cost. To make it, take
            your own business&apos;s numbers and add up:
          </p>
          <ul className="flex flex-col gap-2">
            <li>Gross salary</li>
            <li>Social benefits: pension, severance, recuperation pay</li>
            <li>Holiday and sick days, and the answering while they are taken</li>
            <li>Training and handover time, and retraining when someone leaves</li>
            <li>The hours nobody covers: evenings, weekends and holidays</li>
          </ul>
          <p>
            The last line is usually the surprising one. If most unanswered calls arrive after five, a full-time
            receptionist doesn&apos;t solve them at all, and the economic comparison changes completely.
          </p>
          <p>
            It&apos;s also worth working out how much one enquiry that closes with you is worth. In a business where a new customer is worth thousands of shekels, a few
            enquiries a month justify the cost.
          </p>
        </Section>

        <Section heading="An example calculation">
          <p>
            Instead of comparing a monthly price with a monthly price, translate everything into one question: how many enquiries a month
            justify the expense. The calculation is simple, and you can do it on a napkin:
          </p>
          <ul className="flex flex-col gap-2">
            <li>How many incoming calls do you get a month?</li>
            <li>How many of them go unanswered today: during rushes, after working hours and on weekends?</li>
            <li>What percentage of the enquiries that are answered turn into an actual customer?</li>
            <li>What is one customer worth to the business, on the first enquiry or over time?</li>
          </ul>
          <p>
            Multiplying the last three gives the revenue that is being missed today. If that number is larger than the monthly
            cost, the decision is no longer really about price. If it is smaller, it&apos;s better to know before you start,
            and we would rather tell you so on the call.
          </p>
          <p>
            Note that the first two questions are measurable. Most businesses are surprised by the answer to the second, because a call
            that went unanswered leaves no trace anywhere.
          </p>
        </Section>

        <Section heading="What to ask every vendor before you sign">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Is there a setup fee?</strong> And if so, what does it include.
            </li>
            <li>
              <strong>How is usage measured?</strong> By minutes, by calls or by package, and what happens when you go over.
            </li>
            <li>
              <strong>Is there a commitment period?</strong> And how do you end it.
            </li>
            <li>
              <strong>What happens to your data at the end?</strong> A question most vendors don&apos;t answer on their own initiative.
              For us the answer is detailed in the <a href="/en/privacy">privacy policy</a>.
            </li>
            <li>
              <strong>Does changing a script cost money?</strong> A business changes hours, prices and services all the time.
            </li>
            <li>
              <strong>What happens when the system doesn&apos;t understand?</strong> A vendor without a good answer to this question is worth
              less than it sounds in the demo.
            </li>
          </ul>
        </Section>

        <Section heading="What isn&apos;t in the price">
          <p>
            The telephony costs themselves, the number and call minutes, are separate and depend on your provider.
          </p>
          <p>
            And it&apos;s worth saying explicitly: Koli handles calls, not the treatment itself. The <a href="/en/terms">terms of
            use</a> detail what the service doesn&apos;t do, including the fact that it is not an emergency service.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
