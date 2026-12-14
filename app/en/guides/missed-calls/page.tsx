import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/missed-calls"
const TITLE = "Missed Calls in a Business: What to Do About Them"
const DESCRIPTION =
  "How to check how many calls your business misses, why it happens, and five ways to deal with unanswered calls: from proactive callbacks and an automatic message to full 24/7 answering."
const UPDATED = guideUpdated("/guides/missed-calls")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/missed-calls", en: PATH, "x-default": "/guides/missed-calls" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function MissedCallsGuide() {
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
              section: "Guide",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Guide"
        title={TITLE}
        lead="Most businesses know they miss calls, but very few know how many. This page explains how to count them, why they are missed, and what you can do: from the free solution to full round-the-clock answering."
        location="guide-missed-calls"
        related={[
          { href: "/en/missed-calls-calculator", label: "Missed-calls calculator" },
          { href: "/en/guides/ai-phone-answering", label: "AI phone answering" },
          { href: "/en/compare/human-answering-service", label: "Human answering vs. AI receptionist" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/industries/dental-clinics", label: "Virtual receptionist for a dental clinic" },
        ]}
      >
        <Section heading="The short answer">
          <p>
            <strong>
              An unanswered call at a business is usually a customer who called a competitor a minute later.
            </strong>{" "}
            There are three ways to deal with this: call back fast, send an automatic reply that buys time, or make sure someone,
            a person or a system, answers every call. Each suits a different situation, and before you choose it&apos;s worth knowing how many
            calls are really being lost.
          </p>
        </Section>

        <Section heading="How to check how many calls you miss">
          <p>
            Most businesses estimate this number by feel, and the feeling is almost always lower than reality. The reason is simple:
            an unanswered call leaves no impression. Nobody on the team remembers a phone that rang while they were mid-treatment.
          </p>
          <p>Instead of guessing, run this check for one week:</p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Pull a call report.</strong> Your telephony provider or switchboard can produce a list
              of incoming calls that went unanswered. If the line is a mobile, the phone&apos;s call log is enough to start.
            </li>
            <li>
              <strong>Break it down by hour.</strong> See when calls are missed: during treatments, over the lunch
              break, after closing or on weekends. Each of these situations needs a different solution.
            </li>
            <li>
              <strong>Check who called back.</strong> Of the numbers that went unanswered, how many called again? Whoever didn&apos;t
              probably found an answer elsewhere.
            </li>
            <li>
              <strong>Separate new from existing.</strong> A number that isn&apos;t in your contacts is usually a new customer,
              and these are exactly the calls that are most expensive to miss.
            </li>
          </ul>
          <p>
            For example: a dental clinic in central Israel answered about 29 more calls in its first month with automatic answering
            than in the month before. These are calls that the previous month simply rang out, and nobody at the clinic knew
            they existed. It&apos;s one clinic, not a sample, but it illustrates why it&apos;s worth counting before you decide.
          </p>
        </Section>

        <Section heading="Why calls get missed">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Hands are busy.</strong> A dentist mid-treatment, a beautician with a client, a technician in the field.
              The work itself is what prevents answering.
            </li>
            <li>
              <strong>The line is busy.</strong> With one line and one receptionist, a second call at the same moment drops.
            </li>
            <li>
              <strong>After opening hours.</strong> Many customers call in the evening, after they have finished
              work themselves, exactly when the business is closed.
            </li>
            <li>
              <strong>A long menu.</strong> &quot;To book an appointment press 1&quot; makes some callers
              hang up before they reach a person. In the phone system it isn&apos;t always recorded as an unanswered call, but
              the result is the same.
            </li>
            <li>
              <strong>Language.</strong> A customer who calls in Russian or Arabic and hears that nobody understands them usually
              won&apos;t try again. We have separate guides on this:
              <a href="/en/guides/russian-phone-answering">phone answering in Russian</a> and
              <a href="/en/guides/arabic-phone-answering">phone answering in Arabic</a>.
            </li>
          </ul>
        </Section>

        <Section heading="Five ways to deal with missed calls">
          <p>Ordered from the cheapest to the most complete. Most businesses combine more than one.</p>
          <ol className="flex flex-col gap-4 [&>li]:ms-5 [&>li]:list-decimal">
            <li>
              <strong>Proactive callback.</strong> Someone on the team goes over the unanswered calls and calls them back. It&apos;s
              free, and it works, if you call back within minutes. After an hour, a new customer has already booked elsewhere. The problem:
              it depends on someone remembering to do it, and it doesn&apos;t work at night and on weekends.
            </li>
            <li>
              <strong>An automatic SMS or WhatsApp message.</strong> Many switchboards and telephony providers
              can send a fixed message for every unanswered call: &quot;We saw you called, we&apos;ll get back to you
              shortly&quot;. It&apos;s cheap and shows the customer that someone noticed. But it doesn&apos;t answer their question and doesn&apos;t book
              an appointment, it only buys time.
            </li>
            <li>
              <strong>Voicemail.</strong> The old solution. It&apos;s better than nothing, but many customers hang up
              when they hear the beep, and the messages that are left need listening to and a manual callback.
            </li>
            <li>
              <strong>A human answering service.</strong> External agents answer on behalf of the business, take details
              and pass them on. It suits cases where the calls need judgement. The full comparison is on the
              <a href="/en/compare/human-answering-service">human answering vs. AI receptionist page</a>.
            </li>
            <li>
              <strong>An AI virtual receptionist.</strong> A system that answers every call, 24/7, understands what the customer
              needs, answers fixed questions and books an appointment straight into the calendar. It suits cases where most calls repeat:
              hours, prices, availability. This is how <a href="/en">Koli AI</a> works.
            </li>
          </ol>
        </Section>

        <Section heading="How to calculate what an unanswered call is worth">
          <p>
            Before paying for a solution, it&apos;s worth knowing how much the problem costs. The calculation is simple, and all the numbers in it are yours:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Unanswered calls per month</strong>: from the check above.
            </li>
            <li>
              <strong>How many of them are from new customers</strong>: numbers that don&apos;t appear in your contacts.
            </li>
            <li>
              <strong>How many new customers usually turn into a deal</strong>: from your experience.
            </li>
            <li>
              <strong>What a new customer is worth</strong>: a first treatment, or value over time.
            </li>
          </ul>
          <p>
            Multiply the four numbers and you get an estimate of the money that rang out this month. You can compare the result
            to the cost of each solution. Details on what makes up the price of a virtual receptionist
            are on the <a href="/en/pricing">pricing page</a>.
          </p>
        </Section>

        <Section heading="What not to do">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Add another step to the menu.</strong> Every press the customer has to make is another chance
              to hang up.
            </li>
            <li>
              <strong>Promise &quot;we&apos;ll call back within an hour&quot; and not keep it.</strong> An automatic message
              with a promise that isn&apos;t kept is worse than silence.
            </li>
            <li>
              <strong>Fix only the daytime hours.</strong> If the check showed that most calls are missed in the evening,
              another employee on the morning shift won&apos;t change much.
            </li>
            <li>
              <strong>Decide without counting.</strong> A week of checking saves a lot of money on a solution to the
              wrong problem.
            </li>
          </ul>
        </Section>
      </ArticlePage>
    </>
  )
}
