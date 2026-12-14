import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { AudioDemo } from "@/components/en/audio-demo"
import { CLIPS, SITE_URL, transcriptText } from "@/lib/site"

const TITLE = "AI Voice Agent for Businesses in Hebrew: What It Is and How It Answers the Phone 24/7"
const DESCRIPTION =
  "An explanation of the AI voice agent: what actually happens inside a call, what separates a good system from a bad one, why Hebrew is harder than English, and where a voice agent doesn't fit."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/guides/ai-voice-agent", languages: { he: "/guides/ai-voice-agent", en: "/en/guides/ai-voice-agent", "x-default": "/guides/ai-voice-agent" } },
  openGraph: { type: "article", locale: "en_US", url: "/en/guides/ai-voice-agent", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function VoiceAgentGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            {
              ...articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/en/guides/ai-voice-agent", section: "Guide" }),
              "@graph": [
                ...articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/en/guides/ai-voice-agent", section: "Guide" })["@graph"],
                {
                  "@type": "AudioObject",
                  name: CLIPS.full.label,
                  description: "A sample recording of a full call with Koli AI.",
                  contentUrl: `${SITE_URL}${CLIPS.full.src}`,
                  encodingFormat: "audio/mpeg",
                  duration: CLIPS.full.iso,
                  transcript: transcriptText(CLIPS.full.transcript),
                  inLanguage: "en",
                },
              ],
            },
          ),
        }}
      />
      <ArticlePage
        eyebrow="Guide"
        title={TITLE}
        lead="An AI voice agent is a system that runs a full phone call in natural language. The term sounds technical, but what happens behind it is simple to explain, and the difference between a good system and a bad one lies in details that are easy to miss in a demo."
        location="guide-voice-agent"
        related={[
          { href: "/en/guides/hebrew-voice-bot", label: "Hebrew voice bot" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en", label: "AI virtual receptionist" },
        ]}
      >
        <Section heading="The definition, in two lines">
          <p>
            <strong>
              An AI voice agent is a system that runs an entire phone call in natural language, with no menus and no
              pressing digits.
            </strong>{" "}
            It answers, understands what the caller wants, asks follow-up questions, takes an action (for example booking an appointment in the calendar)
            and summarises the call in writing.
          </p>
          <p>
            Under the hood it chains three parts: <strong>speech recognition</strong> that turns what was said into text,{" "}
            a <strong>language model</strong> that understands the request and decides what to answer, and a <strong>speech engine</strong>{" "}
            that reads the answer aloud. All of this happens in under a second, again and again, throughout the call.
          </p>
          <p>
            The difference from an old voice menu is that there is no fixed route: the caller speaks freely, and the system adapts
            to their wording, not the other way round.
          </p>
          <p>
            What makes this useful in a business is the fourth part, which isn&apos;t always mentioned: connection to systems. An agent
            that can talk nicely but can&apos;t open the calendar is an upgraded voicemail.
          </p>
        </Section>

        <Section heading="What a call looks like from the inside">
          <p>Suppose a patient calls a clinic at eight in the evening:</p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>The system answers</strong> and announces that it is an automated assistant and that the call is recorded.
            </li>
            <li>
              <strong>The patient speaks freely</strong>: &quot;I wanted to book an appointment for a scale and polish&quot;, with no menu and no
              pressing digits.
            </li>
            <li>
              <strong>The speech becomes text</strong> and the model identifies the intent: booking an appointment, a specific type of treatment.
            </li>
            <li>
              <strong>The system checks the calendar</strong>, sees what&apos;s free according to the treatment length and offers two options.
            </li>
            <li>
              <strong>The patient chooses</strong>, and the appointment is recorded during the call.
            </li>
            <li>
              <strong>The call is logged</strong>: the caller&apos;s details, a summary, and an urgency level if one was identified.
            </li>
          </ul>
          <p>
            Every step here is a possible point of failure, and that is where the real difference between systems lies. This is how it sounds in practice:
          </p>
          <AudioDemo location="guide-voice-agent" clip={CLIPS.full} />
        </Section>

        <Section heading="What separates a good agent from a bad one">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Response time.</strong> A second and a half of silence after you finish speaking feels broken. It is
              the first thing people notice, even if they can&apos;t put it into words.
            </li>
            <li>
              <strong>Handling interruption.</strong> People cut in on the other side. A system that keeps talking
              over the caller or breaks when interrupted will be exposed in the first call.
            </li>
            <li>
              <strong>Memory within the call.</strong> If you gave your name at the start and are asked for it again at the end,
              the system isn&apos;t really holding a conversation.
            </li>
            <li>
              <strong>Knowing when to hand over.</strong> A good system recognises that it&apos;s out of scope and passes the call to a person with
              a summary. A bad system guesses, which is much worse than not answering.
            </li>
            <li>
              <strong>What happens when it doesn&apos;t understand.</strong> One clarifying question is reasonable. Three is a loop, and the caller
              hangs up.
            </li>
          </ul>
        </Section>

        <Section heading="Hebrew is not English">
          <p>
            Most voice agents in the world were built for English, and carrying them over to Hebrew is far from trivial:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Mixed speech.</strong> &quot;I booked an appointment for next week&quot; with a Hebrew sentence and an English word is normal in Israel.
              A system that locks onto one language at the start of the call breaks on it.
            </li>
            <li>
              <strong>Names.</strong> Israeli, Arab and Russian names transcribed correctly, otherwise
              the log isn&apos;t worth much.
            </li>
            <li>
              <strong>Numbers and dates.</strong> &quot;Next Tuesday at half past four&quot; is a phrasing that has to be turned
              into an exact calendar entry.
            </li>
            <li>
              <strong>Accents.</strong> Hebrew speakers don&apos;t sound uniform, and a system trained on a narrow sample
              will struggle.
            </li>
          </ul>
        </Section>

        <Section heading="What you need to run a voice agent">
          <p>
            The technical part is usually the easy bit. What really takes time is deciding what the system should know:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>A phone number and a way to route calls</strong>: either a dedicated number, or forwarding from the existing line during the
              hours you choose.
            </li>
            <li>
              <strong>The fixed information</strong>: hours, address, services, and what to answer to common questions. This is
              the document that determines the quality of the answers more than anything else.
            </li>
            <li>
              <strong>Calendar access</strong>: Google Calendar, or the calendar and CRM you already work with.
              Without it the system can only take a message.
            </li>
            <li>
              <strong>Handover rules</strong>: when to pass to a person, to whom, and what to do when nobody is available.
            </li>
            <li>
              <strong>A place for records</strong>: a sheet or system where every enquiry is logged and kept.
            </li>
          </ul>
          <p>
            A business that has already written answers to its repeat questions is halfway there. A business whose information is in
            one person&apos;s head will find that this is the part that needs the work.
          </p>
        </Section>

        <Section heading="Where it doesn&apos;t fit">
          <p>
            Long calls that need judgement, emotionally sensitive calls, and anything that needs a professional decision: that
            needs a person. Koli AI recognises such situations and hands them on.
          </p>
          <p>
            And above all: <strong>a voice agent is not an emergency service</strong>. In a medical emergency, dial 101.
            This point is detailed in the <a href="/en/terms">terms of use</a>, and it is not only legal wording but
            a real limit of the technology.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
