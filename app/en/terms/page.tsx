import type { Metadata } from "next"
import { LegalPage, Section } from "@/components/en/legal-page"
import { PRIVACY_EMAIL, UPDATED_DISPLAY_EN } from "@/lib/legal"

export const metadata: Metadata = {
  title: "Terms of Use | Koli AI",
  description:
    "The terms of use of the Koli AI service: what the service does, what it doesn't do, payment and cancellation terms, availability and limitation of liability.",
  alternates: { canonical: "/en/terms", languages: { he: "/terms", en: "/en/terms", "x-default": "/terms" } },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      updated={UPDATED_DISPLAY_EN}
      intro={
        <p>
          These terms apply to the use of the Koli AI service and the website. The commercial engagement with each business is governed
          separately in an agreement with that business; in the event of a conflict, the agreement prevails.
        </p>
      }
    >
      <Section heading="What the service does">
        <p>
          Koli is an AI-based reception assistant that answers phone calls and WhatsApp messages on behalf of the business,
          replies with information the business defined in advance, books appointments in its calendar and logs every enquiry.
        </p>
      </Section>

      <Section heading="Koli is not an emergency service">
        <p>
          <strong>
            The service does not replace medical care and is not intended for emergencies.
          </strong>{" "}
          In a medical emergency, dial <strong>101</strong> (Magen David Adom) or go to an emergency room, and do not wait
          for an answer from Koli or a call back from the business.
        </p>
        <p>Koli does not provide medical, legal or any other professional advice.</p>
      </Section>

      <Section heading="Identifying urgent enquiries">
        <p>
          Koli identifies signs of urgency from the content of the call and alerts the business&apos;s staff. This is a
          <strong>reasonable effort and not a commitment</strong>: we do not guarantee the accuracy of the identification, and responsibility for sorting
          enquiries and handling them remains with the business and its professionals.
        </p>
      </Section>

      <Section heading="Responsibility of the business using the service">
        <p>A business that uses Koli is responsible for:</p>
        <ul className="flex flex-col gap-2">
          <li>The accuracy of the information it defines for Koli (hours, services, prices, scripts)</li>
          <li>Following up on the enquiries and appointments that Koli passes to it</li>
          <li>Informing the people who contact it about its own privacy policy</li>
          <li>Meeting the obligations that apply to it as the holder of its patients&apos; or customers&apos; information</li>
        </ul>
      </Section>

      <Section heading="Availability of the service">
        <p>
          We aim for continuous availability, but <strong>we do not commit to an availability percentage</strong>. The service depends
          on external infrastructure providers (telephony and artificial-intelligence services), and a fault on their side may affect it. We
          may carry out maintenance work and update the service.
        </p>
      </Section>

      <Section heading="Payment and cancellation">
        <p>
          Payment is monthly and in advance, according to the terms agreed with the business. Either party may end the engagement with{" "}
          <strong>30 days</strong> notice, with no commitment period. When the engagement ends Koli stops answering
          calls, and the data is deleted as detailed in the <a href="/en/privacy">privacy policy</a>.
        </p>
      </Section>

      <Section heading="Limitation of liability">
        <p>
          Our total liability for the service is limited to the amount actually paid to us for it in the twelve months preceding
          the event. We are not liable for indirect or consequential damage, including loss of income, loss of customers or damage
          to reputation.
        </p>
        <p>Nothing here derogates from rights that cannot be waived under law.</p>
      </Section>

      <Section heading="Intellectual property">
        <p>
          The content on the site, the voice, the scripts and the system behind the service are our property. The information the business defines
          and the enquiries it receives remain its own.
        </p>
      </Section>

      <Section heading="Governing law and jurisdiction">
        <p>
          Israeli law applies to these terms, and the courts of competent jurisdiction in the Tel Aviv district have
          exclusive jurisdiction.
        </p>
      </Section>

      <Section heading="Changes and contact">
        <p>
          We will update these terms when changes occur in the service; the date at the top of the page shows when they were last updated.
          For questions:{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="ltr">
            {PRIVACY_EMAIL}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  )
}
