import type { Metadata } from "next"
import { Nav } from "@/components/en/nav"
import { Footer } from "@/components/en/footer"
import { FinalCta } from "@/components/en/final-cta"
import { PricingView, type PricingCopy } from "@/components/pricing-view"
import { articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"
import { CUSTOM_ABOVE_CALLS, EXTRA_CALL_PRICE, FROM_PRICE, nis, pricingJsonLd } from "@/lib/pricing"

const TITLE = "AI Receptionist Pricing in Israel: from ₪790 a Month"
const DESCRIPTION =
  "Koli AI pricing: a fixed monthly price by business type from ₪790, plus a one-off setup fee. The full system in every plan, two months free when you pay annually, no commitment period. How the price is set and how to compare it with a human receptionist."
const UPDATED = guideUpdated("/pricing")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/pricing", languages: { he: "/pricing", en: "/en/pricing", "x-default": "/pricing" } },
  openGraph: { type: "article", locale: "en_US", url: "/en/pricing", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

const COPY: PricingCopy = {
  lang: "en",
  eyebrow: "Pricing",
  title: (
    <>
      One clear price.
      <br />
      <span className="italic text-accent">The whole system included.</span>
    </>
  ),
  lead: `A fixed monthly price by business type, from ${nis(FROM_PRICE)} a month, plus a one-off setup fee. Every plan has exactly the same system and the same integrations. The plans differ only in price and in the number of calls included.`,
  updated: (
    <>
      Updated <time dateTime={UPDATED}>{new Date(`${UPDATED}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
    </>
  ),
  chips: ["No commitment period", "Prices before VAT", "Answers 24/7 by phone and WhatsApp"],
  plansEyebrow: "Plans",
  perMonth: "per month",
  callsLabel: "Calls included per month",
  setupLabel: "One-off setup",
  setupNote: "Setup covers the script, knowledge base, calendar connection, voice tuning and test calls.",
  planCta: "Talk to us on WhatsApp",
  planFootnote: `Each call above the included calls costs ${nis(EXTRA_CALL_PRICE)}. Above ${CUSTOM_ABOVE_CALLS.toLocaleString("en-US")} calls a month, or with several branches and lines, the price is set in a short call.`,
  annual: {
    eyebrow: "Paying annually",
    title: "A year up front, and you choose a perk",
    lead: "When you pay for a year up front you choose one of two perks.",
    optionA: "Two months free: pay for 10 months and get 12",
    optionB: "Setup fee waived",
    perYear: "a year",
    plan: "two months free",
  },
  included: {
    eyebrow: "What's included",
    title: "Every plan includes everything.",
    items: [
      { icon: "phone", title: "Answering 24/7", text: "Phone calls and WhatsApp messages, including evenings, weekends and holidays." },
      { icon: "languages", title: "Five languages", text: "Hebrew, Arabic, Russian, English and French, switching to the caller's language." },
      { icon: "calendar", title: "Calendar and integrations", text: "Booking, moving and cancelling in Google Calendar or your existing calendar or CRM. Every integration is included." },
      { icon: "urgent", title: "Urgent enquiries", text: "Detecting urgent cases and alerting your team." },
      { icon: "log", title: "Log and report", text: "A log of every call and a monthly report." },
      { icon: "script", title: "Script changes", text: "When your hours, prices or services change." },
      { icon: "onboarding", title: "Getting started", text: "Script, knowledge base, calendar connection, voice tuning and test calls. This is what the setup fee covers." },
      { icon: "whatsapp", title: "WhatsApp in the same system", text: "Phone and messages in one place, in one log." },
    ],
  },
  counted: {
    eyebrow: "How we count",
    title: "Simple to count, simple to understand.",
    items: [
      {
        title: "What a call is",
        text: "Any enquiry that was answered, by phone or WhatsApp, counted once per contact per day. Spam and calls under ten seconds aren't counted.",
      },
      {
        title: "Above the included calls",
        text: `Each extra call costs ${nis(EXTRA_CALL_PRICE)}. Above ${CUSTOM_ABOVE_CALLS.toLocaleString("en-US")} calls a month the price is set in a short call.`,
      },
      { title: "No commitment", text: "You can end it with 30 days' notice." },
    ],
  },
  why: {
    eyebrow: "Why by business type",
    title: "The system is the same. What a call is worth isn't.",
    paragraphs: [
      "The system is the same for everyone. What differs is what a call is worth: a call to a dental clinic or a law firm usually means a new patient or client, while a call to a restaurant or a pharmacy is more routine. The price follows that, not the number of features.",
      `If your business doesn't fit one of the types above, or you need several branches or lines, we set the price in a short call. Starting prices are from ${nis(FROM_PRICE)} a month.`,
    ],
  },
  compare: {
    eyebrow: "Comparison",
    title: "How to compare with a receptionist",
    intro: "The right comparison isn't to gross salary but to the full employer cost. Take your own business's numbers and add up:",
    items: [
      "Gross salary",
      "Social benefits: pension, severance, recuperation pay",
      "Holiday and sick days, and the answering while they are taken",
      "Training and handover time, and retraining when someone leaves",
      "The hours nobody covers: evenings, weekends and holidays",
    ],
    outro:
      "The last line is usually the surprising one. If most unanswered calls arrive after five, a full-time receptionist doesn't solve them at all, and the economic comparison changes completely.",
    exampleTitle: "An example calculation",
    exampleIntro: "Instead of comparing a monthly price with a monthly price, translate everything into one question: how many enquiries a month justify the expense.",
    questions: [
      "How many incoming calls do you get a month?",
      "How many of them go unanswered today: during rushes, after working hours and on weekends?",
      "What percentage of the enquiries that are answered turn into an actual customer?",
      "What is one customer worth to the business, on the first enquiry or over time?",
    ],
    exampleOutro:
      "Multiplying the last three gives the revenue that is being missed today. If that number is larger than the monthly cost, the decision is no longer really about price. If it is smaller, it's better to know before you start, and we would rather tell you so on the call.",
  },
  ask: {
    eyebrow: "Before you sign",
    title: "What to ask every vendor.",
    items: [
      { q: "Is there a setup fee?", a: "And if so, what does it include. For us setup is a one-off fee, listed above, and with annual payment you can choose to have it waived." },
      { q: "How is usage measured?", a: `By minutes, by calls or by package, and what happens when you go over. For us it's by calls, and each extra call costs ${nis(EXTRA_CALL_PRICE)}.` },
      { q: "Is there a commitment period?", a: "And how do you end it. For us there is no commitment period, and you can end it with 30 days' notice." },
      {
        q: "What happens to your data at the end?",
        a: (
          <>
            A question most vendors don&apos;t answer on their own initiative. For us the answer is detailed in the{" "}
            <a href="/en/privacy" className="text-accent underline-offset-4 hover:underline">privacy policy</a>.
          </>
        ),
      },
      { q: "Does changing a script cost money?", a: "A business changes hours, prices and services all the time. For us script changes are included in every plan." },
      { q: "What happens when the system doesn't understand?", a: "A vendor without a good answer to this question is worth less than it sounds in the demo. It's worth testing in a trial call." },
    ],
  },
  notIncluded: {
    title: "What isn't in the price",
    text: (
      <>
        <p>The telephony costs themselves, the number and call minutes, are separate and depend on your provider.</p>
        <p>
          And it&apos;s worth saying explicitly: Koli handles calls, not the treatment itself. The <a href="/en/terms">terms of use</a> detail
          what the service doesn&apos;t do, including the fact that it is not an emergency service.
        </p>
      </>
    ),
  },
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/pricing", section: "Pricing", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd("https://koli-ai.com/en/pricing", "Koli AI virtual receptionist", "Fixed monthly price by business type, plus a one-off setup fee. The same full system in every plan.")) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-pure focus:px-4 focus:py-2 focus:text-void"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main">
        <PricingView c={COPY} />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
