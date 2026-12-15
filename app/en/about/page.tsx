import type { Metadata } from "next"
import { ArticlePage, Section } from "@/components/en/article-page"
import { PRIVACY_EMAIL } from "@/lib/legal"
import { PHONE_DISPLAY } from "@/lib/contact"

const TITLE = "About: who runs the service and what it is built on"
const DESCRIPTION =
  "Who runs the service, which technologies it is built on, what it does and doesn't do, and how to reach us."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/about", languages: { he: "/about", en: "/en/about", "x-default": "/about" } },
  openGraph: { type: "profile", locale: "en_US", url: "/en/about", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

// Only what we can stand behind: who operates the service, what it runs on and
// what it refuses to do. No founding story, no credentials, no customer counts.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      url: "https://koli-ai.com/en/about",
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      about: { "@id": "https://koli-ai.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://koli-ai.com/#eden",
      name: "Eden Elnekave",
      worksFor: { "@id": "https://koli-ai.com/#organization" },
    },
    {
      "@type": "Person",
      "@id": "https://koli-ai.com/#eitan",
      name: "Eitan Kadmon",
      worksFor: { "@id": "https://koli-ai.com/#organization" },
    },
  ],
}

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <ArticlePage
        eyebrow="About us"
        title={TITLE}
        lead="Koli AI is a virtual receptionist that answers the phone and WhatsApp on behalf of a business. This page explains who runs it, what it is built on and what it doesn't do, so you know who you're talking to before you connect it to your line."
        location="about"
        related={[
          { href: "/en/pricing", label: "What it costs" },
          { href: "/en/guides/ai-voice-agent", label: "What is an AI voice agent" },
          { href: "/en/privacy", label: "Privacy policy" },
        ]}
      >
        <Section heading="Who runs Koli">
          <p>Koli AI, koli-ai.com, is an AI-based virtual receptionist for businesses in Israel. It is a separate service from others with similar names.</p>
          <p>
            Koli AI is run by <strong>Eden Elnekave</strong> and <strong>Eitan Kadmon</strong>.
            We are a small team, and whoever answers your enquiry is also the person who builds the system and sets it up for your business.
            There is no support layer in between.
          </p>
          <p>
            In practice: if something doesn&apos;t work as it should, you can talk directly to someone who can fix it.
          </p>
        </Section>

        <Section heading="What happened at one clinic">
          <p>
            <strong>
              A dental clinic in central Israel answered about 29 more calls with Koli in its first month than in the month before.
            </strong>{" "}
            Same clinic, same phone number, same team. The only difference was that someone answered even when nobody
            was free.
          </p>
          <p>
            It&apos;s worth saying what this number doesn&apos;t mean. It&apos;s one clinic, not a sample, the first month isn&apos;t
            necessarily representative, and a comparison with the previous month is also affected by seasonality and
            everything else going on in the business at the time. We also don&apos;t know how many of those calls became an actual appointment.
          </p>
          <p>
            What it does say: 29 calls that the month before simply rang out. What they are worth to you is a calculation
            you can make on the <a href="/en/pricing">pricing page</a>.
          </p>
        </Section>

        <Section heading="What the service is built on">
          <p>
            We don&apos;t develop models ourselves. Koli connects several leading systems into one call, and we think
            you should know exactly which ones:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>OpenAI</strong>: transcribing the call and understanding what is said
            </li>
            <li>
              <strong>ElevenLabs</strong>: the voice Koli speaks with
            </li>
            <li>
              <strong>Twilio</strong>: phone lines, call routing and WhatsApp messages
            </li>
            <li>
              <strong>Zadarma</strong>: phone lines and call routing
            </li>
            <li>
              <strong>Google Calendar and Sheets</strong>: the default for calendar and logging. You can connect
              a calendar or CRM you already have instead
            </li>
          </ul>
          <p>
            Our work is the connection between them and everything around it: the scripts, setting it up for your business, handling
            Hebrew and switching between languages, and deciding when to hand a call to a person. Details on what happens to data are in the{" "}
            <a href="/en/privacy">privacy policy</a>.
          </p>
        </Section>

        <Section heading="What Koli doesn't do">
          <p>
            We prefer to say this up front rather than in the sales call:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Koli is not an emergency service.</strong> In a medical emergency, dial{" "}
              <strong>101</strong> (Magen David Adom) and don&apos;t wait for an answer.
            </li>
            <li>
              <strong>She doesn&apos;t give medical, legal or professional advice.</strong> Such questions go to the
              professional at the business.
            </li>
            <li>
              <strong>Detecting urgency is a reasonable effort, not a promise.</strong> Responsibility for triage stays with the business.
            </li>
            <li>
              <strong>She doesn&apos;t pretend to be a person.</strong> Every call opens with a statement that it is an automated assistant
              and that the call is recorded.
            </li>
          </ul>
          <p>
            The full detail is in the <a href="/en/terms">terms of use</a>.
          </p>
        </Section>

        <Section heading="How to reach us">
          <p>
            The quick way is WhatsApp. You can also call{" "}
            <span className="ltr font-mono tabular-nums">{PHONE_DISPLAY}</span> or email{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`} className="ltr">
              {PRIVACY_EMAIL}
            </a>
            .
          </p>
          <p>
            The intro call is an inquiry, not a presentation: we&apos;ll ask how many calls you get and what repeats and what doesn&apos;t.
            If we think Koli isn&apos;t right for you, we&apos;ll say so.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
