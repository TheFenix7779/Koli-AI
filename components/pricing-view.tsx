import type { ReactNode } from "react"
import {
  AlertTriangle,
  CalendarCheck2,
  Check,
  ChevronDown,
  ClipboardList,
  Languages,
  MessageCircle,
  PenLine,
  Phone,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppLink } from "@/components/contact-link"
import { Reveal } from "@/components/reveal"
import { ANNUAL_PAID_MONTHS, PLANS, nis } from "@/lib/pricing"

const ICONS = {
  phone: Phone,
  languages: Languages,
  calendar: CalendarCheck2,
  urgent: AlertTriangle,
  log: ClipboardList,
  script: PenLine,
  onboarding: Sparkles,
  whatsapp: MessageCircle,
} as const

export type PricingCopy = {
  lang: "he" | "en"
  eyebrow: string
  title: ReactNode
  lead: string
  updated?: ReactNode
  chips: string[]
  plansEyebrow: string
  perMonth: string
  callsLabel: string
  setupLabel: string
  setupNote: string
  planCta: string
  planFootnote: string
  annual: { eyebrow: string; title: string; lead: string; optionA: string; optionB: string; perYear: string; plan: string }
  included: { eyebrow: string; title: string; items: { icon: keyof typeof ICONS; title: string; text: string }[] }
  counted: { eyebrow: string; title: string; items: { title: string; text: ReactNode }[] }
  why: { eyebrow: string; title: string; paragraphs: ReactNode[] }
  compare: {
    eyebrow: string
    title: string
    intro: string
    items: string[]
    outro: string
    exampleTitle: string
    exampleIntro: string
    questions: string[]
    exampleOutro: ReactNode
  }
  ask: { eyebrow: string; title: string; items: { q: string; a: ReactNode }[] }
  notIncluded: { title: ReactNode; text: ReactNode }
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="mono-label text-muted">{eyebrow}</span>
      <h2 className="display-serif text-balance text-[34px] leading-[1.05] text-ink sm:text-5xl">{title}</h2>
    </div>
  )
}

export function PricingView({ c }: { c: PricingCopy }) {
  return (
    <>
      {/* Hero */}
      <section className="container-page pt-36 pb-16 md:pt-48 md:pb-24">
        <Reveal className="flex max-w-4xl flex-col gap-6">
          <span className="mono-label text-muted">{c.eyebrow}</span>
          <h1 className="display-serif text-balance text-[44px] leading-[1.02] text-ink sm:text-7xl">{c.title}</h1>
          <p className="max-w-2xl font-light text-subheading text-muted">{c.lead}</p>
          <ul className="flex flex-wrap gap-2 pt-2">
            {c.chips.map((chip) => (
              <li
                key={chip}
                className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-body-sm text-ink-2"
              >
                <Check className="size-3.5 text-accent" />
                {chip}
              </li>
            ))}
          </ul>
          {c.updated && <p className="text-body-sm text-faint">{c.updated}</p>}
        </Reveal>
      </section>

      {/* Plans */}
      <section aria-labelledby="plans" className="container-page pb-20 md:pb-28">
        <h2 id="plans" className="sr-only">
          {c.plansEyebrow}
        </h2>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              key={p.id}
              as="article"
              delay={i * 80}
              className="flex flex-col gap-7 rounded-tiles border border-line bg-surface p-8 md:p-10"
            >
              <div className="flex flex-col gap-3">
                <span className="mono-label text-muted">{p.name}</span>
                <p className="min-h-[3.5rem] text-body text-ink-2">{p[c.lang]}</p>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="display-serif ltr text-[60px] leading-none text-ink">{nis(p.monthly)}</span>
                <span className="text-body text-muted">{c.perMonth}</span>
              </div>

              <dl className="flex flex-col divide-y divide-line border-y border-line text-body-sm">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-muted">{c.callsLabel}</dt>
                  <dd className="font-medium text-ink">{p.calls}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-muted">{c.setupLabel}</dt>
                  <dd className="ltr font-medium text-ink">{nis(p.setup)}</dd>
                </div>
              </dl>

              <p className="text-body-sm text-muted">{c.setupNote}</p>

              <div className="mt-auto">
                <Button asChild size="lg" className="w-full">
                  <WhatsAppLink location={`pricing-${p.id}`}>
                    <MessageCircle />
                    {c.planCta}
                  </WhatsAppLink>
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-body-sm text-muted">{c.planFootnote}</p>
      </section>

      {/* Annual */}
      <section className="container-page pb-20 md:pb-28">
        <Reveal className="grid grid-cols-1 gap-10 rounded-tiles border border-line bg-surface p-8 md:p-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <span className="mono-label text-muted">{c.annual.eyebrow}</span>
            <h2 className="display-serif text-balance text-[32px] leading-[1.05] text-ink sm:text-4xl">{c.annual.title}</h2>
            <p className="text-body text-muted">{c.annual.lead}</p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1 rounded-cards border border-line bg-canvas p-5">
                <span className="mono-label text-accent">A</span>
                <span className="text-subheading text-ink">{c.annual.optionA}</span>
              </div>
              <div className="flex flex-col gap-1 rounded-cards border border-line bg-canvas p-5">
                <span className="mono-label text-accent">B</span>
                <span className="text-subheading text-ink">{c.annual.optionB}</span>
              </div>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {PLANS.map((p) => (
                <li key={p.id} className="flex flex-col gap-0.5 rounded-cards border border-line px-4 py-3">
                  <span className="text-body-sm text-muted">
                    {p.name} · {c.annual.plan}
                  </span>
                  <span className="ltr font-medium text-ink">
                    {nis(p.monthly * ANNUAL_PAID_MONTHS)} <span className="text-body-sm font-normal text-muted">{c.annual.perYear}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* What is included */}
      <section className="container-page pb-20 md:pb-28">
        <Reveal className="mb-10">
          <SectionHead eyebrow={c.included.eyebrow} title={c.included.title} />
        </Reveal>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.included.items.map((item, i) => {
            const Icon = ICONS[item.icon]
            return (
              <Reveal
                key={item.title}
                delay={(i % 4) * 60}
                className="flex flex-col gap-3 rounded-cards border border-line bg-surface p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-lg border border-line bg-canvas text-accent">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-sans text-subheading font-normal text-ink">{item.title}</h3>
                <p className="text-body-sm text-muted">{item.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* How it is counted */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHead eyebrow={c.counted.eyebrow} title={c.counted.title} />
          </Reveal>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
            {c.counted.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 80} className="flex flex-col gap-2 rounded-cards border border-line bg-surface p-6">
                <h3 className="font-sans text-subheading font-normal text-ink">{item.title}</h3>
                <p className="text-body-sm text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why by business type */}
      <section className="container-page pb-20 md:pb-28">
        <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow={c.why.eyebrow} title={c.why.title} />
          </div>
          <div className="flex flex-col gap-4 text-body text-muted lg:col-span-8">
            {c.why.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Compare + example */}
      <section className="container-page pb-20 md:pb-28">
        <Reveal className="mb-10">
          <SectionHead eyebrow={c.compare.eyebrow} title={c.compare.title} />
        </Reveal>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-4 rounded-tiles border border-line bg-surface p-8 md:p-10">
            <p className="text-body text-muted">{c.compare.intro}</p>
            <ul className="flex flex-col gap-2.5">
              {c.compare.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-body text-ink-2">
                  <Check className="mt-1.5 size-4 shrink-0 text-accent" />
                  {it}
                </li>
              ))}
            </ul>
            <p className="text-body text-muted">{c.compare.outro}</p>
          </Reveal>
          <Reveal delay={80} className="flex flex-col gap-4 rounded-tiles border border-line bg-surface p-8 md:p-10">
            <h3 className="display-serif text-[26px] leading-tight text-ink">{c.compare.exampleTitle}</h3>
            <p className="text-body text-muted">{c.compare.exampleIntro}</p>
            <ol className="flex flex-col gap-2.5">
              {c.compare.questions.map((q, i) => (
                <li key={q} className="flex items-start gap-3 text-body text-ink-2">
                  <span className="mono-label mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line text-[11px] leading-none text-muted">
                    {i + 1}
                  </span>
                  {q}
                </li>
              ))}
            </ol>
            <p className="text-body text-muted">{c.compare.exampleOutro}</p>
          </Reveal>
        </div>
      </section>

      {/* Questions to ask a vendor */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHead eyebrow={c.ask.eyebrow} title={c.ask.title} />
          </Reveal>
          <div className="flex flex-col divide-y divide-line border-y border-line lg:col-span-8">
            {c.ask.items.map((it, i) => (
              <Reveal key={it.q} delay={i * 50}>
                <details className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 text-start text-subheading text-ink-2 transition-colors duration-200 hover:text-ink">
                    <h3 className="font-sans text-subheading font-normal">{it.q}</h3>
                    <ChevronDown className="faq-chevron size-5 shrink-0 text-muted transition-transform duration-300" />
                  </summary>
                  <p className="max-w-2xl pb-6 text-body text-muted">{it.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Not included */}
      <section className="container-page pb-28 md:pb-40">
        <Reveal className="rounded-tiles border border-line bg-surface p-8 md:p-10">
          <h2 className="display-serif text-[26px] leading-tight text-ink">{c.notIncluded.title}</h2>
          <div className="mt-4 flex flex-col gap-3 text-body text-muted [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline">
            {c.notIncluded.text}
          </div>
        </Reveal>
      </section>
    </>
  )
}
