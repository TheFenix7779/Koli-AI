import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/en/article-page"
import { FACTS_EN } from "@/lib/facts"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/ai-phone-answering"
const TITLE = "Automatic Phone Answering with AI for Businesses 24/7: What It Is and How to Choose"
const DESCRIPTION =
  "AI phone answering is a system that answers a business's calls by voice, 24/7, and books appointments in the calendar. What it does, how it differs from a receptionist, a human answering service and voicemail, and which questions to ask before you choose."
const UPDATED = guideUpdated("/guides/ai-phone-answering")

const FAQ: [string, string][] = [
  [
    "Is there an AI voice receptionist for booking appointments in Israel?",
    "Yes. An AI voice receptionist answers calls in Hebrew, books and changes appointments in the calendar and logs every call. Koli AI does this on WhatsApp too, and suits clinics among others. You can hear sample recordings on the site and see it working on your business in a free intro call.",
  ],
  [
    "What is AI phone answering?",
    "A system based on artificial intelligence that answers a business's incoming calls in free conversation, with no menus and no pressing digits. It understands what the caller wants, answers common questions, books an appointment in the calendar and logs every call.",
  ],
  [
    "How is AI phone answering different from voicemail?",
    "Voicemail records a message and waits for someone to call back. AI phone answering holds a conversation in real time and can close the matter itself, for example book an appointment, while the caller is still on the line.",
  ],
  [
    "Does it also answer outside opening hours?",
    "Yes. The system works 24/7, including nights, weekends and holidays, and even when all the staff are busy on another call.",
  ],
  [
    "Can I get answering on WhatsApp too?",
    "With Koli AI, yes: the phone and WhatsApp are the same system. With other services it varies, so it's worth checking in the comparison table.",
  ],
  [
    "Which languages does it answer in?",
    "It depends on the service. Koli AI recognises the language the caller speaks and switches to it, including Hebrew, English, Arabic and Russian.",
  ],
  [
    "Does the caller know they're talking to a system?",
    "Yes. At the start of the call the system announces that it is an automated assistant and that the call is recorded.",
  ],
  [
    "How is this different from an IVR system of the \"press 1\" kind?",
    "With an IVR the caller has to adapt to a fixed menu. With AI phone answering they speak freely, and the system understands the request in their own wording, asks a follow-up question if needed and takes an action.",
  ],
  [
    "What happens when the system doesn't know the answer?",
    "A good system recognises that it's out of scope and passes the matter to a person with a summary of what was said, rather than guessing. It's worth testing this in a trial call before you choose.",
  ],
  [
    "Who needs AI phone answering more than others?",
    "Businesses that get many calls where each call is worth a lot: clinics and practices, and tradespeople who are out in the field when the phone rings. You can calculate the cost in your own business with the missed-calls calculator.",
  ],
  [
    "When is it better not to use it?",
    "In emotionally sensitive calls, professional decisions and any emergency. AI phone answering is not an emergency service; in a medical emergency, dial 101.",
  ],
]

export const metadata: Metadata = {
  title: "AI Phone Answering in Israel: Hebrew, 24/7 | Koli AI",
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-phone-answering", en: PATH, "x-default": "/guides/ai-phone-answering" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function AiPhoneAnsweringGuide() {
  const base = articleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    section: "Guide",
    published: "2026-11-14",
    modified: UPDATED,
  })
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(base),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Guide"
        title={TITLE}
        lead="AI phone answering is a system that answers your business's phone for you, by voice and in free conversation, at any hour, 24/7. This page explains what it actually does, how it differs from the alternatives, and what to check before you choose a service."
        location="guide-ai-phone-answering"
        related={[
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
          { href: "/en/guides/missed-calls", label: "Missed calls in a business" },
          { href: "/en/guides/whatsapp-ai-bot", label: "WhatsApp bot with artificial intelligence" },
          { href: "/en/missed-calls-calculator", label: "Missed-calls calculator" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
        ]}
      >
        <Section heading="Koli AI at a glance">
          <FactTable rows={FACTS_EN} />
        </Section>

        <Section heading="The short answer">
          <p>
            <strong>
              AI-based phone answering (an AI receptionist) answers incoming calls in natural conversation, answers common questions, books appointments
              in the calendar and logs every enquiry, 24 hours a day.
            </strong>{" "}
            It replaces the moment when the phone rings and nobody is free: the caller doesn&apos;t reach voicemail, but gets
            an answer.
          </p>
        </Section>

        <Section heading="How it differs from voicemail and IVR">
          <p>
            <strong>Voicemail</strong> records a message and waits for someone to call back. An <strong>IVR</strong> is a menu
            of &quot;press 1 for appointments, press 2 for hours&quot;, and the caller has to adapt to it.{" "}
            <strong>AI phone answering</strong> holds a conversation: the caller says what they want in their own words, and the system
            understands, asks what&apos;s missing and acts, for example books the appointment while they&apos;re still on the line.
          </p>
        </Section>

        <Section heading="What the system does in a call">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Full availability.</strong> Answers 24/7, with no waiting, even when everyone is busy.
            </li>
            <li>
              <strong>Books and changes appointments.</strong> Checks the calendar, offers free times and records the
              appointment during the call. The calendar can be Google Calendar or a calendar and CRM already in use.
            </li>
            <li>
              <strong>Answers repeat questions.</strong> Opening hours, address, services and preparation for treatment,
              based on what the business defined in advance.
            </li>
            <li>
              <strong>Captures enquiries and leads.</strong> Name, phone, the reason for the call and urgency level, when identified.
            </li>
            <li>
              <strong>Logging.</strong> Every call is saved with a summary, so the business owner can see what happened without
              listening to the recording.
            </li>
            <li>
              <strong>Several languages.</strong> Koli AI recognises the caller&apos;s language and switches to it: Hebrew, English,
              Arabic, Russian and more.
            </li>
          </ul>
          <p>
            You can hear how such a call sounds on the page{" "}
            <a href="/en/guides/ai-voice-agent">What is an AI voice agent</a>, which includes a full recording and its transcript.
          </p>
        </Section>

        <Section heading="AI phone answering versus the alternatives">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  <th scope="col" className="py-3 pe-4 text-start font-medium">
                    &nbsp;
                  </th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">
                    AI phone answering
                  </th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">
                    Receptionist or human call centre
                  </th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">
                    Voicemail
                  </th>
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    ["Availability", "24/7", "Working hours, or an extra charge for nights", "24/7, but only to leave a message"],
                    ["Parallel calls", "Several calls at the same time", "One call per agent", "Not relevant"],
                    ["Booking an appointment during the call", "Yes, against the calendar", "Yes", "No"],
                    ["Judgement in a complex call", "Limited; hands over to a person", "High", "None"],
                    ["Logging of every call", "Automatic, with a summary", "Depends on the agent", "Recording only"],
                  ] as const
                ).map(([label, ...cells]) => (
                  <tr key={label} className="border-b border-line align-top">
                    <th scope="row" className="py-3 pe-4 text-start font-normal text-ink-2">
                      {label}
                    </th>
                    {cells.map((c) => (
                      <td key={c} className="py-3 pe-4">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-body-sm">
            A detailed comparison against a human answering service is at
            <a href="/en/compare/human-answering-service">human answering for businesses versus an AI receptionist</a>.
          </p>
        </Section>

        <Section heading="Types of solution: off-the-shelf service or custom development">
          <p>
            In Israel today there are two main approaches to adopting a digital receptionist, and the difference between them determines budget, time
            and fit:
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Off-the-shelf service (SaaS).</strong> A monthly subscription to a ready-made system. Setup is quick and the price is
              relatively fixed. Suits small and medium businesses, clinics and tradespeople.
            </li>
            <li>
              <strong>Custom development.</strong> An agent built around the organisation&apos;s systems. Requires setup fees and maintenance,
              and suits organisations with a high call volume and complex integration needs.
            </li>
          </ul>
          <p>
            Koli AI is an off-the-shelf service that is configured together with you. The prices and terms of other services on the market, as they are
            published on their sites, appear in the <a href="/en/compare/ai-receptionist-israel">comparison of
            AI receptionists in Israel</a>.
          </p>
        </Section>

        <Section heading="Who it suits">
          <p>
            <strong>
              The most value is in businesses with many incoming calls and a high value per customer.
            </strong>{" "}
            Clinics and practices are the clear example: many enquiries, and a new patient who gets no answer books an appointment
            elsewhere. The same goes for tradespeople such as plumbers and electricians, who are in the field when the phone
            rings and for whom every call is work. In salons and beauty treatments too, an unanswered call is an appointment that goes
            to someone else. You can calculate what it costs you in the <a href="/en/missed-calls-calculator">missed-calls
            calculator</a> or by following <a href="/en/guides/missed-calls">the guide</a>.
          </p>
        </Section>

        <Section heading="How to get started">
          <ol className="flex flex-col gap-2">
            <li>
              <strong>Define what the system knows.</strong> Hours, address, services and answers to questions
              that come up repeatedly. This is the part that determines the quality of the answers more than anything else.
            </li>
            <li>
              <strong>Connect the phone.</strong> A dedicated number, or forwarding from the existing line at the hours you choose,
              for example only when nobody answers.
            </li>
            <li>
              <strong>Connect the calendar and set up handover to a person.</strong> Google Calendar or the calendar and CRM
              already in use, and rules for when to hand over, to whom and what to do when nobody is available.
            </li>
          </ol>
          <p>
            The first step is <a href="/en/ai-receptionist">a short intro call</a>, with no commitment.
          </p>
        </Section>

        <Section heading="When it isn&apos;t worth it">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>When you hardly get calls.</strong> If only a few calls a week come in, most of the value is lost.
              First count how many calls you miss in the <a href="/en/missed-calls-calculator">calculator</a>.
            </li>
            <li>
              <strong>When every call needs an expert.</strong> If every enquiry is a long professional consultation, the system
              will hand almost everything to a person.
            </li>
          </ul>
        </Section>

        <Section heading="What to check before choosing a service">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>A trial call in real Hebrew</strong>, with a business name, a surname and a date, and not only a ready-made
              demo. There&apos;s a full checklist in <a href="/en/guides/hebrew-voice-bot">Hebrew voice bot</a>.
            </li>
            <li>
              <strong>A connection to the calendar you use</strong>, not just &quot;booking appointments&quot; in general.
            </li>
            <li>
              <strong>What happens when the system doesn&apos;t know</strong>: does it hand over to a person, and with what summary.
            </li>
            <li>
              <strong>The full price</strong>: a package by minutes, overages, setup and integrations. What to ask is detailed in
              <a href="/en/pricing">how much an AI virtual receptionist costs</a>.
            </li>
            <li>
              <strong>WhatsApp and languages</strong>, if you have customers who contact you in them.
            </li>
          </ul>
          <p>And three questions worth answering before you start:</p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>What is your line of business?</strong> A clinic, an office, a shop or a tradesperson: each asks different questions
              and needs different answers.
            </li>
            <li>
              <strong>Which channel do people reach you on?</strong> Phone, WhatsApp or both.
            </li>
            <li>
              <strong>Do you need a connection to a calendar or CRM?</strong> If so, check that the system connects to the one
              you already work with.
            </li>
          </ul>
          <p>
            To compare services in Israel according to what each company publishes, see the{" "}
            <a href="/en/compare/ai-receptionist-israel">comparison of AI receptionists in Israel</a>.
          </p>
        </Section>

        <Section heading="Where it doesn&apos;t fit">
          <p>
            Long calls that need judgement, emotionally sensitive calls and professional decisions need a person, and the system
            hands them on. <strong>AI phone answering is not an emergency service</strong>; in a medical emergency,
            dial 101. Details in the <a href="/en/terms">terms of use</a>.
          </p>
        </Section>

        <Section heading="Frequently asked questions">
          <dl className="flex flex-col gap-5">
            {FAQ.map(([q, a]) => (
              <div key={q}>
                <dt className="font-medium text-ink">{q}</dt>
                <dd className="mt-1">{a}</dd>
              </div>
            ))}
          </dl>
          <p>
            Want to hear how it sounds on your business? <a href="/en/ai-receptionist">An AI receptionist for businesses</a>{" "}
            explains how to start.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
