import type { Metadata } from "next"
import { LegalPage, Section } from "@/components/en/legal-page"
import { PRIVACY_EMAIL, UPDATED_DISPLAY_EN } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Privacy Policy | Koli AI",
  description:
    "What information Koli AI collects in calls and on the site, who the sub-processors are, how long information is kept and how to ask for it to be deleted.",
  alternates: { canonical: "/en/privacy", languages: { he: "/privacy", en: "/en/privacy", "x-default": "/privacy" } },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated={UPDATED_DISPLAY_EN}
      intro={
        <p>
          This document explains what information is collected when someone calls a business that uses Koli, what information is collected on this site, who
          processes it and how long it is kept.
        </p>
      }
    >
      <Section heading="Who we are">
        <p>
          Koli AI is operated by <strong>Eden Elnekave</strong> and <strong>Eitan Kadmon</strong>.
          For privacy questions or to request deletion of information:{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="ltr">
            {PRIVACY_EMAIL}
          </a>
          .
        </p>
      </Section>

      <Section heading="Who is responsible for the information">
        <p>
          When a patient or customer calls a business that uses Koli, <strong>the business is the data controller</strong> and it determines
          why the information is collected. Koli acts for it solely as a <strong>data processor</strong>, according to the instructions the business
          defined.
        </p>
        <p>
          The responsibility to inform patients of the business&apos;s privacy policy lies with the business itself. We provide it
          with the wording.
        </p>
      </Section>

      <Section heading="What information is collected in a call">
        <ul className="flex flex-col gap-2">
          <li>The phone number the enquiry was made from</li>
          <li>The name the caller gives</li>
          <li>The reason for the enquiry as the caller describes it</li>
          <li>The details of the appointment that was booked, if one was</li>
          <li>The recording of the call and its transcript</li>
        </ul>
        <p>
          Koli <strong>does not ask for</strong> an ID number, payment details or medical history. If a
          caller volunteers a medical detail, it is kept in the transcript, and for that reason we treat transcripts as sensitive
          information in every respect.
        </p>
      </Section>

      <Section heading="Notice and recording">
        <p>
          At the start of every call, <strong>before any question is asked</strong>, Koli announces that it is an
          automated assistant and that the call is recorded. Koli does not present itself as a person, and a caller who asks to speak to a human
          representative is transferred or a message is taken for them.
        </p>
      </Section>

      <Section heading="Sub-processors">
        <p>
          To run a call we use the following providers. <strong>Some of the information is processed outside Israel</strong>,
          mainly in the United States:
        </p>
        <ul className="flex flex-col gap-2">
          <li>
            <strong>OpenAI</strong>: transcribing the call and managing its content
          </li>
          <li>
            <strong>ElevenLabs</strong>: producing the voice in which Koli speaks
          </li>
          <li>
            <strong>Twilio</strong>: phone lines, call routing and WhatsApp messages
          </li>
          <li>
            <strong>Zadarma</strong>: phone lines and call routing
          </li>
          <li>
            <strong>Google</strong>: the appointment calendar and the business&apos;s log sheet
          </li>
        </ul>
        <p>
          We do not sell information and do not pass it to anyone other than the providers above. Callers&apos; information
          is not used to train models.
        </p>
      </Section>

      <Section heading="How long information is kept">
        <ul className="flex flex-col gap-2">
          <li>
            <strong>Call recordings: up to 30 days</strong>, then deleted. They are kept for quality control
            and troubleshooting only.
          </li>
          <li>
            <strong>Transcripts and enquiry details: up to 12 months</strong>, then deleted.
          </li>
          <li>
            Appointment details are kept in the business&apos;s own calendar and are subject to its policy, not ours.
          </li>
          <li>
            When the engagement with a business ends, its callers&apos; information is deleted <strong>within 30 days</strong>.
          </li>
        </ul>
      </Section>

      <Section heading="Your rights">
        <p>
          Every person may ask to see the information held about them, to correct it or to delete it. The quickest way is to contact
          the business you called, because it is the data controller. You can also contact us directly at{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="ltr">
            {PRIVACY_EMAIL}
          </a>
          , and we will handle the request <strong>within 30 days</strong>.
        </p>
      </Section>

      <Section heading="Information security">
        <p>
          Information is encrypted in transit and at rest, and access to it is limited to the people who need it for operations. If a
          security incident affecting callers&apos; information is discovered, we will update the affected businesses <strong>within 72 hours</strong>
          of discovering it.
        </p>
      </Section>

      <Section heading="This site">
        <p>
          The site runs <strong>Vercel Analytics</strong>, which counts page views and clicks on the contact
          buttons. The service does not use cookies, does not identify visitors personally and does not track them on other
          sites.
        </p>
        <p>
          The site does not place advertising or tracking cookies. The only value stored in the browser is the display-mode preference (light
          or dark), and it is not sent anywhere.
        </p>
        <p>
          Clicking the WhatsApp button or the phone number takes you to the external app, and information there is subject
          to the policy of that service.
        </p>
      </Section>

      <Section heading="Changes to this policy">
        <p>
          We will update this document when changes occur in the service. The date at the top of the page shows when it was last updated.
        </p>
      </Section>
    </LegalPage>
  )
}
