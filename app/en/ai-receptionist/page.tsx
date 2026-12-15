import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/en/article-page"
import { AudioDemo } from "@/components/en/audio-demo"
import { guideUpdated } from "@/lib/guides"
import { INDUSTRIES_EN as INDUSTRIES } from "@/lib/industries-en"

const PATH = "/en/ai-receptionist"
const TITLE = "AI Receptionist for Businesses"
const DESCRIPTION =
  "An AI receptionist answers your business's phone and WhatsApp 24/7, books appointments straight into the calendar, answers recurring questions in any language and passes on to your team whatever needs a person. What it does, what it doesn't, and how to start."
const UPDATED = guideUpdated("/ai-receptionist")

export const metadata: Metadata = {
  title: "Hebrew AI Phone Receptionist for Israeli Businesses | Koli AI",
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/ai-receptionist", en: PATH, "x-default": "/ai-receptionist" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function AiReceptionistPage() {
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
              section: "AI receptionist",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="AI receptionist"
        title={TITLE}
        lead="An AI receptionist answers every call that comes into the business, even when the team is in the middle of work, on a break or after closing. This page explains what she actually does, where she doesn't fit, and what a real call with her sounds like."
        updated={UPDATED}
        location="ai-receptionist"
        related={[
          { href: "/en/pricing", label: "How much an AI virtual receptionist costs" },
          { href: "/en/compare/human-answering-service", label: "Human answering vs. AI receptionist" },
          { href: "/en/guides/missed-calls", label: "Missed calls in a business" },
        ]}
      >
        <Section heading="Koli AI at a glance">
          <FactTable
            rows={[
              ["What it is", "A Hebrew-first AI receptionist that answers business phone calls and WhatsApp messages."],
              ["Hours", "24/7, including evenings, weekends and holidays."],
              ["Languages", "Hebrew, Arabic, Russian, English and French, switching to the caller's language mid-call."],
              ["Booking", "Books, moves and cancels appointments in Google Calendar or the calendar or CRM you already use."],
              ["Urgent cases", "Flags urgent enquiries and passes them to your team with an alert."],
              ["Records", "Every call is logged, so you can see who called and what they needed."],
              ["Pricing", "Fixed monthly price by business type, from ₪790 (Essential ₪790, Pro ₪1,190, Premium ₪1,690), plus a one-off setup fee. The full system in every plan; two months free when paid annually. See the pricing page."],
              ["Getting started", "A short, free intro chat on WhatsApp or by phone (055-564-8222), with no commitment."],
              ["Not for", "Emergency services, medical or legal advice, outbound sales calls, or businesses outside Israel."],
            ]}
          />
        </Section>

        <Section heading="What an AI receptionist is">
          <p>
            <strong>
              An AI receptionist is a system that answers the phone and WhatsApp on behalf of a business, holds a conversation in natural language,
              books appointments straight into the calendar and passes to the team everything that needs a person.
            </strong>{" "}
            She isn&apos;t a &quot;press 1&quot; menu and she isn&apos;t voicemail: the customer speaks normally, and she understands what they
            need, asks for what is missing and answers.
          </p>
          <p>
            Koli AI is such a receptionist, built for businesses in Israel: she speaks Hebrew, notices when a customer
            speaks another language and switches to it, and works 24/7, including evenings, weekends and holidays.
          </p>
        </Section>

        <Section heading="What it sounds like">
          <p>
            The fastest way to understand what an AI receptionist does is to hear her. This is a short recording of Koli
            answering a call:
          </p>
          <AudioDemo location="ai-receptionist" />
        </Section>

        <Section heading="What an AI receptionist does">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Answers every call, immediately.</strong> No waiting, no busy line, even when several calls come in
              at the same moment.
            </li>
            <li>
              <strong>Books appointments in the calendar.</strong> Checks availability in Google Calendar or in the calendar or
              CRM you already have, offers only free times and confirms during the call.
            </li>
            <li>
              <strong>Answers the questions that repeat every day.</strong> Opening hours, address, parking, prices
              and services, according to the information the business defines.
            </li>
            <li>
              <strong>Speaks the customer&apos;s language.</strong> Hebrew, English, Arabic, Russian, French and more,
              with no language menu. Details in
              <a href="/en/guides/russian-phone-answering">phone answering in Russian</a> and
              <a href="/en/guides/arabic-phone-answering">phone answering in Arabic</a>.
            </li>
            <li>
              <strong>Detects urgent enquiries.</strong> Flags them in the log and sends the team an email alert
              at that moment.
            </li>
            <li>
              <strong>Also answers on WhatsApp.</strong> The same receptionist, the same information and the same memory,
              on the phone and in messages.
            </li>
            <li>
              <strong>Logs every enquiry.</strong> Who called, what they asked and what was set, in Google Sheets or
              in your system.
            </li>
          </ul>
        </Section>

        <Section heading="What she doesn't do">
          <p>It&apos;s important to know this before you connect her to your line:</p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>She doesn&apos;t replace judgement.</strong> A sensitive call, an angry customer or an unusual case is passed
              to a person.
            </li>
            <li>
              <strong>She doesn&apos;t give medical, legal or professional advice.</strong> Such questions are passed to the
              professional.
            </li>
            <li>
              <strong>She isn&apos;t an emergency service.</strong> In a medical emergency, dial 101.
            </li>
            <li>
              <strong>She doesn&apos;t pretend to be a person.</strong> Every call opens with a statement that it is an automated assistant
              and that the call is recorded.
            </li>
          </ul>
          <p>
            Who is behind the service and which technologies it is built on are detailed on the <a href="/en/about">about page</a>.
          </p>
        </Section>

        <Section heading="AI receptionist or human receptionist?">
          <p>
            In most businesses this isn&apos;t an either-or question. A human receptionist is far better at anything that needs sensitivity,
            judgement or knowing a long-time customer. An AI receptionist is better at everything that repeats and at all
            the hours when nobody would answer: breaks, rushes, evenings and weekends.
          </p>
          <p>
            So in most businesses we work with, Koli covers the hours and the peaks, and the team keeps doing what
            it does best. A dental clinic in central Israel, for example, answered about 29 more calls in its first month
            than in the month before: same team, same number, only that someone answered even when nobody was free.
            It&apos;s one clinic, not a sample.
          </p>
          <p>
            A full comparison with a human answering service is on the
            <a href="/en/compare/human-answering-service">comparison page</a>, and details on what makes up the
            price are on the <a href="/en/pricing">pricing page</a>.
          </p>
        </Section>

        <Section heading="Many names, the same thing">
          <p>
            The market uses many names for the same service: <strong>virtual receptionist</strong>,{" "}
            <strong>AI virtual secretary</strong>, <strong>digital reception</strong>,{" "}
            <strong>AI call-taker</strong>, <strong>digital reception desk</strong> or{" "}
            <a href="/en/guides/ai-voice-agent">AI voice agent</a>. The differences between the names are mostly marketing.
          </p>
          <p>
            What is worth distinguishing: some systems only answer and take a message, some work only in chat,
            and some hold a full voice conversation and book an appointment in the calendar. Before you choose, ask for a
            trial call and test it. We have a{" "}
            <a href="/en/guides/hebrew-voice-bot">checklist for testing a Hebrew voice bot</a> for exactly
            this.
          </p>
        </Section>

        <Section heading="How to start">
          <ol className="flex flex-col gap-3 [&>li]:ms-5 [&>li]:list-decimal">
            <li>
              <strong>An intro call on WhatsApp.</strong> We&apos;ll understand how your business works and which calls
              come in. No commitment.
            </li>
            <li>
              <strong>Setup.</strong> Together we define the information the receptionist needs to know (hours,
              services, prices, what to do in an urgent case) and connect her to the calendar.
            </li>
            <li>
              <strong>Testing before connecting.</strong> You call, try to break her, and only then redirect
              your line to her.
            </li>
          </ol>
        </Section>

        <Section heading="Which businesses">
          <p>Any business whose phone rings when its hands are full. We have dedicated pages for:</p>
          <ul className="flex flex-col gap-1">
            {INDUSTRIES.map((i) => (
              <li key={i.slug}>
                <a href={`/en/industries/${i.slug}`}>{i.name}</a>
              </li>
            ))}
          </ul>
        </Section>
      </ArticlePage>
    </>
  )
}
