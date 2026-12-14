import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"

const TITLE = "How much does an AI virtual receptionist cost"
const DESCRIPTION =
  "What determines the price of an AI virtual receptionist, how to compare it with the full cost of a receptionist at your business, and what to ask every vendor before you sign."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/pricing", languages: { he: "/pricing", en: "/en/pricing", "x-default": "/pricing" } },
  openGraph: { type: "article", locale: "en_US", url: "/en/pricing", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/pricing", section: "Pricing" }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Pricing"
        title={TITLE}
        lead="There is no standard price list for this category, and whoever publishes a single number is usually describing one very specific package. This page explains what actually makes up the price, so you can compare offers and not just numbers."
        location="pricing"
        related={[
          { href: "/en/compare/human-answering-service", label: "Human answering vs. AI receptionist" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
          { href: "/en/industries/dental-clinics", label: "Virtual receptionist for a dental clinic" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
        ]}
      >
        <Section heading="Why there's no fixed price list">
          <p>
            <strong>
              An AI virtual receptionist is priced as a monthly subscription, and the price almost always follows
              usage volume rather than the number of features.
            </strong>{" "}
            The market norm is to charge by call minutes or by the number of enquiries per month, sometimes with a one-off setup fee.
          </p>
          <p>
            A dental clinic that gets forty calls a day and a law firm that gets five are completely different
            businesses in terms of load, even if both want exactly the same thing: for someone to answer. A single
            price would mean one of them subsidises the other.
          </p>
          <p>
            So our price is set in a short call where we understand the volume. What we can promise up front is that the number will be
            clear, monthly, and with no commitment period. You can end it with 30 days&apos; notice.
          </p>
        </Section>

        <Section heading="What sets the price">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Number of calls.</strong> The most significant factor. A business with a hundred calls a month and one with
              a thousand don&apos;t pay the same.
            </li>
            <li>
              <strong>What Koli does on the call.</strong> Answering fixed information is the simple part. Booking an appointment
              straight into the calendar, sorting by type of enquiry or detecting an urgent case add logic, and therefore cost.
            </li>
            <li>
              <strong>Channels.</strong> Phone only, or phone and WhatsApp messages in the same system.
            </li>
            <li>
              <strong>Languages.</strong> Hebrew-only answering versus answering that switches automatically to the caller&apos;s language.
            </li>
            <li>
              <strong>Integrations.</strong> Connecting to Google Calendar and a logging sheet is the standard. Connecting to a
              calendar or CRM you already have is also possible, and sometimes needs adaptation work.
            </li>
            <li>
              <strong>Operating hours.</strong> Round-the-clock answering, or only outside working hours as a backup.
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
            The telephony costs themselves, the number and call minutes, are separate and depend on your provider. If you need a
            connection to a dedicated clinic-management system, that is checked on its own merits and not promised in advance.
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
