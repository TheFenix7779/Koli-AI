import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/whatsapp-ai-bot"
const TITLE = "WhatsApp Bot with AI for a Business: Automatic Answering 24/7"
const DESCRIPTION =
  "How an AI-based WhatsApp bot for a business works: the difference between an opening message, a menu bot and free conversation, what it can do, what to check before you choose and where it doesn't fit."
const UPDATED = guideUpdated("/guides/whatsapp-ai-bot")

const FAQ: [string, string][] = [
  [
    "What is a WhatsApp bot with artificial intelligence?",
    "A system that answers a business's WhatsApp messages in free conversation. It understands what the customer wrote, answers questions from the business's information, books an appointment in the calendar and logs the enquiry, even at night and on weekends.",
  ],
  [
    "How is this different from WhatsApp Business's automatic reply message?",
    "The WhatsApp Business app allows a greeting message, an away message and quick replies that are sent as they are. A bot with artificial intelligence holds a conversation: it understands different wordings, asks a follow-up question and takes an action.",
  ],
  [
    "Does the same system also answer the phone?",
    "With Koli AI, yes. The phone and WhatsApp are the same system, with the same information about the business and the same log of every enquiry.",
  ],
  [
    "Which languages does the bot answer in?",
    "It depends on the service. Koli AI switches to the language the customer writes in, including Hebrew, English, Arabic and Russian.",
  ],
  [
    "Do you need the official WhatsApp API?",
    "A bot that runs automated conversations at business scale usually connects through Meta's WhatsApp Business Platform and not through the regular business app. Ask the vendor how it connects the number and what Meta charges separately.",
  ],
  [
    "What happens when the bot doesn't know the answer?",
    "A good system recognises that it's out of scope and passes the enquiry to a person with a summary of the conversation, rather than guessing. It's worth testing this in a trial before you choose.",
  ],
  [
    "Is it suitable for emergencies?",
    "No. A WhatsApp bot is not an emergency service. In a medical emergency, dial 101.",
  ],
]

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/whatsapp-ai-bot", en: PATH, "x-default": "/guides/whatsapp-ai-bot" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function WhatsAppAiBotGuide() {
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
        eyebrow="Guide"
        title={TITLE}
        lead="Customers write on WhatsApp at hours when nobody answers, and whoever gets no reply turns to someone else. This page explains what a WhatsApp bot with artificial intelligence actually does, how it differs from an automatic message, and what to check before you choose."
        location="guide-whatsapp-ai-bot"
        related={[
          { href: "/en/guides/ai-phone-answering", label: "Automatic phone answering with artificial intelligence" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
          { href: "/en/guides/hebrew-voice-bot", label: "Hebrew voice bot" },
          { href: "/en/missed-calls-calculator", label: "Missed-calls calculator" },
        ]}
      >
        <Section heading="The short answer">
          <p>
            <strong>
              An AI-based WhatsApp bot answers customers&apos; messages in free conversation, 24/7: it answers
              questions about the business, books appointments in the calendar and logs every enquiry.
            </strong>{" "}
            The difference from an automatic message is that it understands what the customer wrote and responds to it, rather than sending the same text to everyone.
          </p>
        </Section>

        <Section heading="Three levels of automatic answering on WhatsApp">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Built-in messages in the business app.</strong> A greeting message, an away message and quick
              replies. Simple and free, but it&apos;s fixed text: it doesn&apos;t understand what the customer asked and doesn&apos;t book an appointment.
            </li>
            <li>
              <strong>A menu bot.</strong> &quot;Press 1 for hours, 2 for appointments&quot;. The customer has to adapt to
              the menu, and any question that doesn&apos;t fit it gets stuck.
            </li>
            <li>
              <strong>A bot with artificial intelligence.</strong> The customer writes as to a person, and the system understands, asks what
              is missing and acts, for example books the appointment during the conversation.
            </li>
          </ul>
        </Section>

        <Section heading="What an AI WhatsApp bot does">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Answers repeat questions.</strong> Hours, address, services and preparation, according to what the business defined.
            </li>
            <li>
              <strong>Books and changes appointments.</strong> Checks the calendar (Google Calendar or the calendar and CRM
              already in use) and offers free times.
            </li>
            <li>
              <strong>Collects details.</strong> Name, phone and the reason for the enquiry.
            </li>
            <li>
              <strong>Hands over to a person.</strong> When the matter needs judgement, with a summary of the conversation.
            </li>
            <li>
              <strong>Logs everything.</strong> Every enquiry is saved, so you can see what happened overnight.
            </li>
          </ul>
          <p>
            With Koli AI the phone and WhatsApp are the same system, so a customer who called and then wrote gets the same
            information about the business. Phone answering itself is explained in
            <a href="/en/guides/ai-phone-answering">automatic phone answering with artificial intelligence</a>.
          </p>
        </Section>

        <Section heading="What to check before choosing a bot">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Real Hebrew.</strong> Send messages the way customers write: abbreviations, spelling mistakes,
              Hebrew mixed with English and informal wording.
            </li>
            <li>
              <strong>A connection to your calendar</strong>, and not just &quot;booking appointments&quot; in general.
            </li>
            <li>
              <strong>Handover to a person.</strong> When the bot hands over, to whom, and what the person sees when they receive the conversation.
            </li>
            <li>
              <strong>How the number is connected.</strong> A bot that runs automated conversations at business scale usually
              connects through Meta&apos;s WhatsApp Business Platform. Ask what Meta charges separately and what is included in the vendor&apos;s
              price.
            </li>
            <li>
              <strong>The full price:</strong> package, overages and setup. What to ask is detailed in
              <a href="/en/pricing">how much an AI virtual receptionist costs</a>.
            </li>
          </ul>
          <p>
            To compare services in Israel according to what each company publishes, see the{" "}
            <a href="/en/compare/ai-receptionist-israel">comparison of AI receptionists in Israel</a>.
          </p>
        </Section>

        <Section heading="Where it doesn&apos;t fit">
          <p>
            Emotionally sensitive conversations, professional decisions and anything that needs a person should reach a person. And
            <strong>a WhatsApp bot is not an emergency service</strong>: in a medical emergency, dial 101. Details in the
            <a href="/en/terms">terms of use</a>.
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
            Want to see how it works on your business?{" "}
            <a href="/en/ai-receptionist">An AI-based receptionist for businesses</a> explains how to start.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
