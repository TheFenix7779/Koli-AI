import { PhoneIncoming, Languages, HelpCircle, Siren, Inbox } from "lucide-react"
import { Reveal } from "@/components/reveal"

const EVENTS = [
  {
    time: "08:12",
    icon: PhoneIncoming,
    title: "Incoming call",
    body: "A customer asks for an appointment. Koli checks the calendar, offers two options and confirms. Forty seconds, and it's booked.",
    tag: "Google Calendar",
    tone: "text-iris-gleam",
  },
  {
    time: "11:47",
    icon: Languages,
    title: "A message in Russian",
    body: "“Здравствуйте, можно записаться?” Koli recognises the language and replies in it, with nothing configured in advance.",
    tag: "Any language",
    tone: "text-periwinkle",
  },
  {
    time: "14:05",
    icon: HelpCircle,
    title: "A repeat question",
    body: "“How much is a whitening treatment?” Koli answers from the information you set up, without interrupting your team mid-day.",
    tag: "Answering questions",
    tone: "text-pale-iris",
  },
  {
    time: "02:18",
    icon: Siren,
    title: "An urgent case",
    body: "A customer describes sharp pain in the middle of the night. Koli recognises the urgency, flags the call and hands it to a person immediately.",
    tag: "Escalation to a person",
    tone: "text-orchid-bloom",
  },
  {
    time: "09:00",
    icon: Inbox,
    title: "The team's morning",
    body: "Every call is logged in a sheet with a summary and urgency level, every appointment is in the calendar, and a tidy email is waiting in the inbox.",
    tag: "Google Sheets · Email",
    tone: "text-cyan-signal",
  },
]

export function DayTimeline() {
  return (
    <section id="day" className="scroll-mt-24 bg-canvas-alt py-28 md:py-40">
      <div className="container-page grid grid-cols-1 gap-16 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-5 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <span className="mono-label text-muted">How it feels</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
            One day
            <br />
            with <span className="italic text-accent">Koli.</span>
          </h2>
          <p className="max-w-sm font-light text-subheading text-muted">
            Five moments from an ordinary day at a clinic. None of them required you to pick up the phone.
          </p>
        </Reveal>

        <ol className="relative flex flex-col lg:col-span-8">
          <div aria-hidden className="absolute bottom-6 top-6 left-[27px] w-px bg-line" />
          {EVENTS.map(({ time, icon: Icon, title, body, tag, tone }, i) => (
            <Reveal key={time} as="li" delay={i * 80} className="relative grid grid-cols-[56px_1fr] gap-5 py-6">
              <span className={`relative z-10 flex size-14 items-center justify-center rounded-full border border-line bg-canvas ${tone}`}>
                <Icon className="size-5" />
              </span>
              <div className="flex flex-col gap-3 rounded-tiles border border-line bg-surface p-7 transition-colors duration-200 hover:bg-surface-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="ltr font-mono text-2xl tabular-nums text-ink">{time}</span>
                  <span className="mono-label rounded-full border border-line px-3 text-muted">{tag}</span>
                </div>
                <h3 className="display-serif text-[26px] leading-tight text-ink-2">{title}</h3>
                <p className="text-body text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
