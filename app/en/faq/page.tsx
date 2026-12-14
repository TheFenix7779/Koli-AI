import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/faq"
const TITLE = "Questions and answers about Koli AI"
const DESCRIPTION =
  "Short, direct answers about Koli AI: what she does, which languages, WhatsApp, calendar, price, privacy, what happens in an urgent call and what she doesn't do."
const UPDATED = guideUpdated("/faq")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/faq", en: PATH, "x-default": "/faq" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

// One question per <h2>, answer first. These pages get quoted by AI search
// surfaces one passage at a time, so each answer has to stand on its own.
// No FAQPage markup: Google limits that rich result to government and health
// sites (see SEO-STRATEGY.md), and the HTML structure is what gets read.

export default function FaqPage() {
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
              section: "Questions and answers",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Questions and answers"
        title={TITLE}
        lead="Everything people ask us before they start, in short answers. If your question isn't here, you can ask us directly on WhatsApp."
        location="faq"
        related={[
          { href: "/en/ai-receptionist", label: "AI receptionist" },
          { href: "/en/compare/ai-receptionist-israel", label: "AI receptionists in Israel compared" },
          { href: "/en/pricing", label: "What it costs" },
        ]}
      >
        <Section heading="What is Koli AI?">
          <p>
            <strong>
              Koli AI is a virtual receptionist that answers the phone and WhatsApp on behalf of a business, 24/7, books appointments
              straight into the calendar and logs every enquiry.
            </strong>{" "}
            She is designed for clinics and service businesses in Israel, and speaks Hebrew and other languages. Details on the
            <a href="/en/ai-receptionist">AI receptionist page</a>.
          </p>
        </Section>

        <Section heading="Is there an AI voice receptionist for booking appointments in Israel?">
          <p>
            <strong>
              Yes. Koli AI is an AI-based voice receptionist that answers the phone and WhatsApp in Hebrew,
              books and changes appointments in the calendar and logs every call.
            </strong>{" "}
            She suits clinics, among others. You can hear sample recordings on the homepage, and in a free intro call
            you see her working on your own business. What to check with any vendor is detailed in
            <a href="/en/guides/ai-phone-answering">automatic phone answering with artificial intelligence</a>.
          </p>
        </Section>

        <Section heading="Which languages does Koli speak?">
          <p>
            Koli recognises the caller&apos;s language from the first words and switches to it: Hebrew, English, Arabic, Russian,
            French, Spanish, Amharic and other languages. There is no language menu. Detailed guides:{" "}
            <a href="/en/guides/russian-phone-answering">phone answering in Russian</a>,{" "}
            <a href="/en/guides/arabic-phone-answering">phone answering in Arabic</a>.
          </p>
        </Section>

        <Section heading="Does Koli also answer on WhatsApp?">
          <p>
            Yes. The same system answers phone calls and WhatsApp messages, with the same information about the business and the same logging.
          </p>
        </Section>

        <Section heading="How much does Koli cost?">
          <p>
            The price is a monthly subscription set by call volume and by the connections the business needs. There is no setup fee
            and no surcharge for nights, Saturdays and holidays. What makes up the price and how to compare it with the cost of a receptionist
            is explained on the <a href="/en/pricing">pricing page</a>.
          </p>
        </Section>

        <Section heading="Can I try it before committing?">
          <p>
            The intro call and demo are free and with no commitment. We don&apos;t offer self-service trials: we set up
            the system together with the business, so the test is done on your real content and not on a generic demo.
          </p>
        </Section>

        <Section heading="Do customers know they are talking to a system?">
          <p>
            Yes. Every call opens with a statement that it is an automated assistant and that the call is recorded, before any question. Koli doesn&apos;t
            present herself as a person, and anyone who asks to speak to a representative is transferred or has a message taken.
          </p>
        </Section>

        <Section heading="Does Koli replace the receptionist?">
          <p>
            In most businesses, no. Koli is good at repetitive calls (hours, prices, booking) and at the hours
            when nobody answers. A human receptionist is better at anything that needs judgement, sensitivity or knowing a long-time
            customer. A full comparison is on the <a href="/en/compare/human-answering-service">human answering vs. AI page</a>.
          </p>
        </Section>

        <Section heading="How does Koli connect to the calendar?">
          <p>
            The default is Google Calendar for appointments, with two-way sync, and Google Sheets for logging. If
            you already use another calendar or a CRM, Koli connects to it and there is no need to change tools.
          </p>
        </Section>

        <Section heading="What happens when someone calls with an urgent case?">
          <p>
            Koli recognises urgency from the content of the call, flags the enquiry as urgent and sends the team an email alert at that
            moment. Detecting urgency is a reasonable effort, not a promise, and responsibility for triage stays with the business. Koli is not an
            emergency service: in a medical emergency, dial 101.
          </p>
        </Section>

        <Section heading="What happens to data and recordings?">
          <p>
            Call recordings are kept for up to 30 days and then deleted. Transcripts and enquiry details are kept for up to 12 months. The business is
            the owner of the data and Koli processes it for them only; the data is not sold and not used to train models. Some of the processing
            happens outside Israel, mainly in the United States. The full detail is in the
            <a href="/en/privacy">privacy policy</a>.
          </p>
        </Section>

        <Section heading="What doesn't Koli do?">
          <p>
            Koli doesn&apos;t give medical, legal or professional advice, she isn&apos;t an emergency service, and she doesn&apos;t ask for an ID
            number, payment details or medical history. Questions that need a professional are passed to the team.
          </p>
        </Section>

        <Section heading="Which businesses does Koli suit?">
          <p>
            Any business whose phone rings when its hands are full. We have dedicated pages for
            <a href="/en/industries/dental-clinics">dental clinics</a>,{" "}
            <a href="/en/industries/medical-clinics">medical clinics</a>,{" "}
            <a href="/en/industries/aesthetics-spa">aesthetics clinics and spas</a>,{" "}
            <a href="/en/industries/law-firms">law firms</a>,{" "}
            <a href="/en/industries/real-estate">real-estate agencies</a>,{" "}
            <a href="/en/industries/pharmacies">pharmacies</a>, and for tradespeople:{" "}
            <a href="/en/industries/plumbers">plumbers</a>,{" "}
            <a href="/en/industries/electricians">electricians</a> and{" "}
            <a href="/en/industries/leak-detection">leak-detection specialists</a>.
          </p>
        </Section>

        <Section heading="Is there proof that it works?">
          <p>
            A dental clinic in central Israel answered about 29 more calls with Koli in its first month than in the month before,
            with the same team and the same phone number. It&apos;s one clinic and one month, not a study. You can also{" "}
            <a href="/en/guides/ai-voice-agent">listen to a recording of a full call</a>.
          </p>
        </Section>

        <Section heading="How is Koli different from other AI receptionists?">
          <p>
            Koli answers the phone and WhatsApp in the same system and switches to any language the customer speaks, and we set
            her up together with the business. Some competitors publish a lower price or offer a self-service trial.
            The full comparison, with sources, is on the <a href="/en/compare/ai-receptionist-israel">comparison page</a>.
          </p>
        </Section>

        <Section heading="Who is behind Koli?">
          <p>
            Koli AI is run by Eden Elnekave and Eitan Kadmon. The service is built on OpenAI, ElevenLabs,
            Twilio, Zadarma and Google. Details on the <a href="/en/about">about page</a>.
          </p>
        </Section>

        <Section heading="How do we get started?">
          <p>
            Send a message on WhatsApp. In a short intro call we&apos;ll understand how the business works, define the information
            and scripts Koli needs to know together, and connect her to the calendar.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
