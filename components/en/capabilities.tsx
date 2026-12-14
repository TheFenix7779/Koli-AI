import { CalendarCheck2, Phone, MessageCircle, AlertTriangle, Mic, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { LanguageCycle } from "@/components/en/language-cycle"

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const SLOTS = ["09:00", "10:30", "12:00", "14:30", "16:00"]
const BOOKED: Record<string, string> = {
  "0-1": "Check-up",
  "1-0": "Veneer",
  "1-3": "Cleaning",
  "2-0": "Implant",
  "3-2": "Check-up",
  "3-4": "Extraction",
  "4-4": "Whitening",
}
const NEW_SLOT = "2-3"

const LOG = [
  { initials: "DL", name: "Dana Levi", topic: "Scale cleaning", urgent: false },
  { initials: "MR", name: "Michael R.", topic: "Availability", urgent: false },
  { initials: "YB", name: "Yossi Barak", topic: "Sharp pain", urgent: true },
]

export function Capabilities() {
  return (
    <section id="capabilities" className="container-page scroll-mt-24 py-28 md:py-40">
      <Reveal className="mb-16 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <span className="mono-label text-muted">Capabilities</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
            Not just another bot.
            <br />
            <span className="italic text-accent">A virtual receptionist.</span>
          </h2>
        </div>
        <p className="max-w-sm font-light text-subheading text-muted">
          Everything that repeats on the phone, with no breaks and no holidays, so your team is free for what really needs a person.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Calendar — quiet card, detailed UI */}
        <Reveal className="flex flex-col gap-7 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Real-time booking</h3>
            <p className="max-w-md text-body text-muted">
              Koli sees your calendar, offers only free times and confirms at once. Sync with Google Calendar is two-way, and you can connect another calendar or CRM you already use.
            </p>
          </div>

          <div className="rounded-cards border border-line bg-canvas p-4" aria-hidden>
            <div className="mb-3 flex items-center justify-between">
              <span className="mono-label text-faint">This week</span>
              <span className="flex items-center gap-1.5 text-[11px] text-cyan-signal">
                <CalendarCheck2 className="size-3.5" />
                New appointment added
              </span>
            </div>

            <div className="grid grid-cols-[38px_repeat(5,1fr)] gap-1.5">
              <span />
              {DAYS.map((d) => (
                <span key={d} className="pb-1 text-center text-[11px] text-faint">
                  {d}
                </span>
              ))}

              {SLOTS.map((slot, r) => (
                <div key={slot} className="contents">
                  <span className="ltr self-center text-start font-mono text-[10px] text-faint">{slot}</span>
                  {DAYS.map((_, c) => {
                    const key = `${c}-${r}`
                    if (key === NEW_SLOT) {
                      return (
                        <span
                          key={key}
                          className="flex h-8 items-center justify-center rounded-md bg-iris-gleam text-[11px] font-medium text-void ring-4 ring-iris-gleam/20"
                        >
                          D. Levi
                        </span>
                      )
                    }
                    const label = BOOKED[key]
                    return (
                      <span
                        key={key}
                        className={`flex h-8 items-center justify-center rounded-md text-[10px] ${
                          label ? "bg-slot-busy text-muted" : "bg-slot"
                        }`}
                      >
                        {label ?? ""}
                      </span>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Language — the greeting sits in a circular voice orb */}
        <Reveal delay={80} className="flex flex-col justify-between gap-8 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Any language your customer speaks</h3>
            <p className="text-body text-muted">
              Koli recognises the language from the first word and switches to it, with no menus, no settings and no asking the customer to try again.
            </p>
          </div>
          <LanguageCycle />
        </Reveal>

        {/* Call log */}
        <Reveal delay={80} className="flex flex-col gap-7 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Every call is logged</h3>
            <p className="text-body text-muted">
              Name, topic, summary and urgency level are written to Google Sheets in real time, and your team gets an email for each one.
            </p>
          </div>

          <div className="flex flex-col" aria-hidden>
            <div className="flex items-center justify-between border-b border-line pb-2">
              <span className="mono-label text-faint">Customer</span>
              <span className="mono-label text-faint">Urgency</span>
            </div>
            {LOG.map((r) => (
              <div key={r.name} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-0">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-surface-3 text-[11px] font-medium text-ink-2">
                    {r.initials}
                  </span>
                  <div className="flex min-w-0 flex-col leading-tight">
                    <span dir="auto" className="truncate text-body-sm text-ink-2">{r.name}</span>
                    <span dir="auto" className="truncate text-[13px] text-faint">{r.topic}</span>
                  </div>
                </div>
                {r.urgent ? (
                  <span className="flex shrink-0 items-center gap-1 rounded-full bg-orchid-bloom px-2.5 py-1 text-[11px] font-medium text-void">
                    <AlertTriangle className="size-3" />
                    Urgent
                  </span>
                ) : (
                  <span className="shrink-0 text-[11px] text-faint">Normal</span>
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Channels */}
        <Reveal delay={160} className="flex flex-col justify-between gap-8 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-4">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Two channels, one brain</h3>
            <p className="text-body text-muted">A voice call or a message: the same receptionist, the same memory.</p>
          </div>

          <div className="flex items-center" aria-hidden>
            <div className="flex flex-col">
              {[
                { icon: Phone, label: "Phone" },
                { icon: MessageCircle, label: "WhatsApp" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex h-12 items-center gap-2.5">
                  <span className="flex size-10 items-center justify-center rounded-full border border-line bg-surface-2 text-ink">
                    <Icon className="size-4" />
                  </span>
                  <span className="text-body-sm text-muted">{label}</span>
                </div>
              ))}
            </div>

            <svg viewBox="0 0 48 96" className="h-24 w-12 shrink-0 -scale-x-100 text-line-2" fill="none" aria-hidden>
              <path
                d="M48 24 H32 Q24 24 24 32 V64 Q24 72 32 72 H48"
                stroke="currentColor"
                strokeWidth="1.25"
              />
              <path d="M24 48 H4" stroke="currentColor" strokeWidth="1.25" />
            </svg>

            <span className="relative flex size-[68px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full bg-action text-action-ink">
              <span className="absolute -inset-2.5 rounded-full border border-iris-gleam/25" />
              <Mic className="size-3.5" />
              <span className="text-[12px] font-medium">Koli</span>
            </span>
          </div>
        </Reveal>

        {/* Emergency — an urgent call pings outward in rings */}
        <Reveal delay={240} className="flex flex-col justify-between gap-8 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-3">
          <div className="flex justify-center pt-2" aria-hidden>
            <div className="relative flex size-36 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-orchid-bloom/25" />
              <span className="absolute inset-0 animate-ping rounded-full border border-orchid-bloom/50 [animation-duration:3s]" />
              <span className="absolute inset-6 rounded-full border border-orchid-bloom/40" />
              <span className="absolute inset-6 rounded-full bg-orchid-bloom/20 blur-xl" />
              <span className="relative flex size-16 items-center justify-center rounded-full bg-orchid-bloom text-void shadow-[inset_0_-12px_28px_rgba(0,0,0,0.14),inset_0_10px_22px_rgba(255,255,255,0.32)]">
                <AlertTriangle className="size-6" />
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Detects emergencies</h3>
            <p className="text-body text-muted">
              An urgent call doesn't wait for morning. Koli recognises it, flags it and passes it on.
            </p>
            <span className="flex w-fit items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] text-ink-2">
              Handed to a person, immediately
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
