import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"

const TITLE = "Human Answering Service vs. AI Receptionist"
const DESCRIPTION =
  "A comparison between an external human answering service and an AI-based virtual receptionist: where each is better, how cost and availability differ, and what to ask before you choose."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/compare/human-answering-service", languages: { he: "/compare/human-answering-service", en: "/en/compare/human-answering-service", "x-default": "/compare/human-answering-service" } },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "/en/compare/human-answering-service",
    siteName: "Koli AI",
    title: TITLE,
    description: DESCRIPTION,
  },
}

const ROWS: [string, string, string][] = [
  ["Availability", "By the service's hours, often 24/7 is possible", "Always 24/7, including holidays"],
  ["Waiting at peak", "Depends on how many agents are free at that moment", "No waiting queue"],
  ["Languages", "According to the agents on shift", "Switches to the caller's language automatically"],
  ["Booking in the calendar", "Usually takes a message, doesn't book", "Books directly in the calendar"],
  ["Judgement in an unusual call", "Clear advantage to a person", "Passes to the team"],
  ["Logging", "Depends on the service's procedure", "Every call logged with a summary"],
  ["Cost model", "Usually by subscription and number of calls", "By volume, with no setup fee"],
  ["Setup time", "Fast: you hand over a script", "Needs the information and scripts to be defined"],
]

export default function ComparePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: TITLE,
              description: DESCRIPTION,
              path: "/en/compare/human-answering-service",
              section: "Comparison",
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Comparison"
        title={TITLE}
        lead="The two common ways to stop missing calls are an external human answering service and an AI-based virtual receptionist. They solve the same problem in very different ways, and the answer isn't always the same one."
        location="compare-human"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/industries/medical-clinics", label: "An AI reception desk for a clinic" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
          { href: "/en/guides/missed-calls", label: "Missed calls in a business" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
        ]}
      >
        <Section heading="What an external human answering service is">
          <p>
            <strong>
              A human answering service suits calls that need judgement; an AI receptionist suits calls that
              repeat.
            </strong>{" "}
            That is the short answer, and everything else is detail on when each one is right.
          </p>
          <p>
            A human answering service is a service where real agents answer calls on behalf of your business, according to a script
            you defined. You redirect your line to them, landline or mobile, and they take messages, screen enquiries and sometimes also book meetings. Messages reach you by email, SMS or in the service&apos;s own system.
            It&apos;s an established and proven category, and it works.
          </p>
          <p>
            Its limits stem from the fact that there is a person on the other end: they cost money for every hour, they handle one call
            at a time, and they speak the languages they speak.
          </p>
        </Section>

        <Section heading="Where human answering is better">
          <p>We&apos;ll say this plainly, because it&apos;s true:</p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Sensitive calls.</strong> An angry customer, bad news, a situation that needs real empathy:
              a person is better there, by a wide margin.
            </li>
            <li>
              <strong>Calls that need judgement.</strong> When every enquiry differs from the last and there is no pattern,
              a person copes better.
            </li>
            <li>
              <strong>Audiences who refuse to talk to a system.</strong> They exist, and in some fields they are a large group.
            </li>
            <li>
              <strong>Immediate setup.</strong> A human service starts working with a script on a page. A system requires
              the information it needs to know to be defined.
            </li>
          </ul>
        </Section>

        <Section heading="Where an AI receptionist is better">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Load.</strong> Five calls arriving together don&apos;t create a waiting queue.
            </li>
            <li>
              <strong>Hours nobody covers.</strong> Night, Saturday and holidays at the same cost as mid-week.
            </li>
            <li>
              <strong>Languages.</strong> An automatic switch to the caller&apos;s language, without staffing a shift by language.
            </li>
            <li>
              <strong>Booking, not just a message.</strong> The biggest practical difference: an appointment booked in the calendar versus
              a note that someone has to deal with later.
            </li>
            <li>
              <strong>Consistency.</strong> The same answer to the same question, regardless of who is on shift.
            </li>
          </ul>
        </Section>

        <Section heading="Comparison table">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  <th scope="col" className="py-3 text-start font-medium">
                    &nbsp;
                  </th>
                  <th scope="col" className="py-3 text-start font-medium">
                    Human answering
                  </th>
                  <th scope="col" className="py-3 text-start font-medium">
                    AI receptionist
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([label, human, ai]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pe-4 text-start font-normal text-ink-2">
                      {label}
                    </th>
                    <td className="py-3 pe-4">{human}</td>
                    <td className="py-3">{ai}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section heading="You can have both">
          <p>
            The common split isn&apos;t to choose one: Koli answers every call, handles what repeats (hours,
            prices, booking) and passes to the team or the service only what needs a person. That way no call gets
            lost, and human time goes where it is really worth something.
          </p>
        </Section>

        <Section heading="Three common scenarios">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>A small clinic that misses calls during treatment.</strong> Most enquiries are booking
              and repeat questions, and they arrive exactly when nobody is free to answer. This is the classic case for a system: the appointment is booked
              in the calendar during the call, with nobody taking gloves off.
            </li>
            <li>
              <strong>An office with complex enquiries and few calls.</strong> When every call is different and needs understanding, a human
              service or a part-time receptionist will give a better result. A system adds friction here.
            </li>
            <li>
              <strong>A business with wave-like load.</strong> Quiet most of the day and then ten calls in a quarter of an hour. A human
              service prices the peak, and a system doesn&apos;t feel it at all.
            </li>
          </ul>
        </Section>

        <Section heading="What to ask before you choose">
          <ul className="flex flex-col gap-2">
            <li>How many of your calls are really repeat questions, and how many need judgement?</li>
            <li>When do the calls you miss arrive: at peak, or after working hours?</li>
            <li>Do you need someone to book an appointment, or only to take a message?</li>
            <li>How many of your callers don&apos;t speak Hebrew?</li>
            <li>What happens to callers&apos; data, and who keeps it?</li>
          </ul>
          <p>
            These answers determine the choice far more than price. The <a href="/en/pricing">pricing page</a> details
            what makes up the cost on Koli&apos;s side.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
