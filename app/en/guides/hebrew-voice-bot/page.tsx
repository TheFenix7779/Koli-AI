import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const TITLE = "Hebrew Voice Bot: What Actually Works"
const UPDATED = guideUpdated("/guides/hebrew-voice-bot")
const DESCRIPTION =
  "A practical checklist for testing a Hebrew voice bot before you connect it to a business line: what to check, which mistakes are common, and three tests you can run yourself in a demo call."

export const metadata: Metadata = {
  title: "Hebrew AI Voice Agent & Voice Bot for Israeli Businesses | Koli AI",
  description: DESCRIPTION,
  alternates: { canonical: "/en/guides/hebrew-voice-bot", languages: { he: "/guides/hebrew-voice-bot", en: "/en/guides/hebrew-voice-bot", "x-default": "/guides/hebrew-voice-bot" } },
  openGraph: { type: "article", locale: "en_US", url: "/en/guides/hebrew-voice-bot", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function HebrewVoiceBotGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/en/guides/hebrew-voice-bot", section: "Guide", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="Guide"
        title={TITLE}
        lead="A voice-bot demo almost always sounds excellent, because it runs on the script the vendor chose. This page is a checklist for your own testing: what to check, and how to make the demo call look like a real day at the business."
        location="guide-hebrew-bot"
        related={[
          { href: "/en/hebrew-ai-voice-agent", label: "Hebrew AI voice agent: the facts" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
          { href: "/en/industries/dental-clinics", label: "Virtual receptionist for a dental clinic" },
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/guides/russian-phone-answering", label: "Phone answering in Russian" },
        ]}
      >
        <Section heading="Three tests you can run in one call">
          <p>
            <strong>
              The only way to know whether a Hebrew voice bot really works is to try to break it in the demo call.
            </strong>{" "}
            A pre-planned demo almost always sounds excellent, because it runs on a script the vendor chose and on wording
            the system knows. A real day at a business looks different: people interrupt, speak in half-sentences and switch
            language midway.
          </p>
          <p>
            In every demo, from every vendor, try these three things. They reveal more than half an hour of presentation:
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Interrupt mid-sentence.</strong> Start talking while the system is talking. A good system stops
              and listens. A poor one keeps reading out, or gets completely confused.
            </li>
            <li>
              <strong>Switch language midway.</strong> Start in Hebrew and continue in English or Russian. A system
              that locked onto the language of the first sentence will get stuck.
            </li>
            <li>
              <strong>Describe something unexpected.</strong> Not &quot;I want to book an appointment&quot; but something vague, like
              &quot;I&apos;ve had a pain for a few days and I don&apos;t know if it&apos;s urgent&quot;. See whether she asks a smart question,
              passes to a person, or guesses.
            </li>
          </ul>
          <p>
            The third is the important one. A system that guesses an answer instead of admitting it doesn&apos;t know is a risk, not
            a feature, especially in a clinic, where a guess can send a patient home instead of to a doctor.
          </p>
        </Section>

        <Section heading="What to check before connecting to the line">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>What is said in the first second.</strong> Does the caller know they are talking to a system and that the call
              is recorded? If not, it&apos;s a legal problem, not a matter of style.
            </li>
            <li>
              <strong>How to reach a person.</strong> There must be a clear way, and it&apos;s worth checking that it works.
            </li>
            <li>
              <strong>Where the log goes.</strong> Who sees the transcripts, how long they are kept and who deletes
              them.
            </li>
            <li>
              <strong>Who changes the script.</strong> Changing opening hours shouldn&apos;t require contacting the vendor and a week of
              waiting.
            </li>
            <li>
              <strong>What happens when the system goes down.</strong> Do calls go to a backup number, or simply
              go unanswered?
            </li>
            <li>
              <strong>How numbers and dates sound.</strong> Ask the system to repeat a booked appointment and listen to
              whether it sounds natural in Hebrew.
            </li>
          </ul>
        </Section>

        <Section heading="Common mistakes">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>A menu disguised as AI.</strong> If answers only come for exact wordings, it&apos;s a menu tree
              with a nice voice. The test: phrase the same request in three different ways.
            </li>
            <li>
              <strong>No way out.</strong> A system that can&apos;t hand over to a person will create angry customers
              in exactly the cases where it matters most not to lose them.
            </li>
            <li>
              <strong>No log.</strong> If there is no orderly record of every enquiry, you can&apos;t know what worked and what
              was missed.
            </li>
            <li>
              <strong>A voice that sounds good in English.</strong> Many vendors demo in English because the voice is more polished
              there. Ask to hear the call in Hebrew, on your own content.
            </li>
            <li>
              <strong>Percentage promises.</strong> &quot;Reduces cancellations by 40%&quot; without saying on what basis. Ask where
              the number comes from.
            </li>
          </ul>
        </Section>

        <Section heading="What to check after the system is already working">
          <p>
            Installation isn&apos;t the end of the process. In the first two weeks it&apos;s worth spending ten minutes a day on these checks:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Read real transcripts.</strong> Not the ones the system handled well, but the ones
              that ended in a hang-up. That&apos;s where all the answers are.
            </li>
            <li>
              <strong>Check the calendar.</strong> Are the booked appointments right: time, duration, type of treatment?
            </li>
            <li>
              <strong>Count handovers to a person.</strong> A percentage that&apos;s too high says information is missing in the setup. A percentage
              that&apos;s too low may say the system is guessing instead of handing over.
            </li>
            <li>
              <strong>Call yourself, now and then.</strong> An unfamiliar number, at a random hour. It&apos;s the only check
              that shows what your customers really hear.
            </li>
          </ul>
          <p>
            Most of the improvement in such systems doesn&apos;t come from better technology but from the information fed to them. Every question
            that came up three times and had no defined answer is a line worth adding.
          </p>
        </Section>

        <Section heading="What's different in Hebrew">
          <p>
            Most of the technology in this field was built for English. In Hebrew, several problems that don&apos;t exist there are added: spelling
            without vowel marks that creates ambiguity, speech that mixes Hebrew and English in the same sentence, personal names from many languages,
            and a structure of numbers and dates that doesn&apos;t translate one to one.
          </p>
          <p>
            In practice: a system that works excellently in English doesn&apos;t necessarily work in Hebrew, and it&apos;s worth testing this on
            your content and not on the vendor&apos;s demo. A full explanation of how such a call works is in the
            <a href="/en/guides/ai-voice-agent">guide to the AI voice agent</a>.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
