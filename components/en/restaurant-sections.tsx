import Link from "next/link"
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck2,
  CalendarX2,
  ChevronDown,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  PhoneIncoming,
  PhoneMissed,
  PartyPopper,
  Siren,
  Sunrise,
  Truck,
  Users,
  UtensilsCrossed,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { LiveCall, type CallStep } from "@/components/en/live-call"
import { LanguageCycle } from "@/components/en/language-cycle"
import { PhoneLink, WhatsAppLink } from "@/components/contact-link"
import { PHONE_DISPLAY } from "@/lib/contact"
import type { Industry } from "@/lib/industries"

const LOC = "industry:restaurants"

const CALL: CallStep[] = [
  { kind: "caller", text: "Hi, can I get a table for six on Thursday at eight?" },
  { kind: "koli", text: "Sure! I have a table for six on Thursday at 8:00 pm inside, or 8:30 pm on the terrace. Which suits you?" },
  { kind: "caller", text: "Inside. And one of us is allergic to nuts." },
  { kind: "koli", text: "I've noted the allergy on the booking so the kitchen knows in advance. What name is it under?" },
  { kind: "caller", text: "Michal Avraham." },
  { kind: "koli", text: "Great, Michal. A table for six, Thursday at 8:00 pm. I've sent a confirmation on WhatsApp. Enjoy your evening!" },
  { kind: "event", text: "Booking added to the calendar", icon: "calendar" },
  { kind: "event", text: "Logged in Google Sheets · Allergy: nuts", icon: "sheet" },
  { kind: "event", text: "Update sent to the host and the kitchen", icon: "mail" },
]

export const RESTAURANT_TICKER = [
  "Table bookings 24/7",
  "Answers during the rush",
  "Allergens and kashrut",
  "Any language",
  "Events and groups",
  "Changes and cancellations",
  "Google Calendar",
  "Confirmation on WhatsApp",
  "Manager alerts",
]

/* ───────────────────────── Hero ───────────────────────── */

export function RestaurantHero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 h-[720px] opacity-70
        bg-[linear-gradient(to_right,var(--c-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--c-grid)_1px,transparent_1px)]
        bg-[size:6rem_5rem]
        [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden
        className="absolute right-[-10%] top-[20%] -z-10 h-[620px] w-[620px] rounded-full bg-[var(--c-glow)] blur-[140px]"
      />

      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col items-start gap-8 lg:col-span-7">
          <nav aria-label="Breadcrumb" className="animate-fade-in mono-label text-faint opacity-0">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/en" className="transition-colors duration-200 hover:text-ink">Koli AI</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-muted">Restaurants and cafés</li>
            </ol>
          </nav>

          <span className="animate-fade-in mono-label flex items-center gap-3 text-muted opacity-0">
            <span aria-hidden className="animate-pulse-dot size-2 rounded-full bg-cyan-signal" />
            AI Hostess · a digital host for restaurants
          </span>

          <h1
            className="animate-fade-in delay-100 display-serif text-balance
            bg-gradient-to-bl from-ink from-45% to-ink/40 bg-clip-text
            text-[48px] leading-[1.0] text-transparent opacity-0 sm:text-7xl lg:text-[84px]"
          >
            The tables are full.
            <br />
            <span className="italic">Koli</span> is on the phone.
          </h1>

          <p className="animate-fade-in delay-200 max-w-xl text-balance font-light text-subheading text-muted opacity-0 md:text-xl">
            A digital host that answers every call and every WhatsApp message of the restaurant, in any language. Books reservations straight
            into the calendar, answers questions about the menu and allergens, and passes events to the manager, even in the middle of
            the evening service, and after closing.
          </p>

          <div className="animate-fade-in delay-300 flex w-full flex-col gap-3 opacity-0 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <WhatsAppLink location={`${LOC}:hero`}>
                <MessageCircle />
                Hear a demo for restaurants
              </WhatsAppLink>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#evening">
                One evening with Koli
                <ArrowRight />
              </a>
            </Button>
          </div>

          <ul className="animate-fade-in delay-500 flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-faint opacity-0">
            <li>No commitment</li>
            <li>Free initial consultation</li>
            <li>Set up in 1–3 working days</li>
          </ul>
        </div>

        <div className="animate-fade-up delay-300 flex justify-center opacity-0 lg:col-span-5 lg:justify-start">
          <LiveCall script={CALL} callerLabel="Restaurant" />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────── Statement ─────────────────────── */

export function RestaurantStatement() {
  return (
    <section className="container-page py-28 md:py-40">
      <Reveal className="flex flex-col gap-8">
        <span className="mono-label text-muted">The problem</span>
        <p className="display-serif max-w-5xl text-balance text-[34px] leading-[1.15] text-ink sm:text-5xl lg:text-6xl">
          At eight in the evening, when the restaurant is fullest, <span className="italic text-accent">the phone is least answered.</span>{" "}
          <span className="text-muted">
            And someone who got no answer doesn&apos;t wait. They call the next restaurant on the list.
          </span>
        </p>
      </Reveal>
    </section>
  )
}

/* ─────────────────────── Evening timeline ─────────────────────── */

const EVENING = [
  {
    time: "10:40",
    icon: Sunrise,
    title: "The morning's bookings",
    body: "Three weekend bookings came in before anyone arrived at the restaurant. All in the calendar, with a confirmation sent to the diners.",
    tag: "Google Calendar",
    tone: "text-iris-gleam",
  },
  {
    time: "17:15",
    icon: Leaf,
    title: "A question about the menu",
    body: "“Do you have vegan dishes? And is the kitchen kosher?” Koli answers from the information you defined, without pulling the chef out of the kitchen.",
    tag: "Menu and allergens",
    tone: "text-pale-iris",
  },
  {
    time: "20:05",
    icon: PhoneIncoming,
    title: "The rush hour",
    body: "Three calls come in at once, and the host is seating a couple at the entrance. Koli answers them all, and the bookings are recorded.",
    tag: "Simultaneous calls",
    tone: "text-cyan-signal",
  },
  {
    time: "20:40",
    icon: Siren,
    title: "A late diner and a severe allergy",
    body: "A group of eight says they're running late, and a diner mentions a severe allergy. Koli flags it and passes it to the shift manager immediately.",
    tag: "Escalation to a person",
    tone: "text-orchid-bloom",
  },
  {
    time: "23:50",
    icon: Moon,
    title: "After closing",
    body: "“Hi, do you have a table for two tomorrow?” A tourist writes on WhatsApp in the middle of the night. Koli answers in English and books it.",
    tag: "24/7 · Any language",
    tone: "text-periwinkle",
  },
]

export function RestaurantEvening() {
  return (
    <section id="evening" className="scroll-mt-24 bg-canvas-alt py-28 md:py-40">
      <div className="container-page grid grid-cols-1 gap-16 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-5 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <span className="mono-label text-muted">How it feels</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
            One day
            <br />
            at a restaurant, with <span className="italic text-accent">Koli.</span>
          </h2>
          <p className="max-w-sm font-light text-subheading text-muted">
            Five moments from an ordinary working day. In none of them did the team have to leave the floor to answer the phone.
          </p>
        </Reveal>

        <ol className="relative flex flex-col lg:col-span-8">
          <div aria-hidden className="absolute bottom-6 top-6 left-[27px] w-px bg-line" />
          {EVENING.map(({ time, icon: Icon, title, body, tag, tone }, i) => (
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
                <p dir="auto" className="text-body text-muted">{body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ─────────────────────── Capabilities bento ─────────────────────── */

const BOOK = [
  { time: "19:00", name: "Cohen", party: 2, area: "Inside", note: null as string | null, isNew: false },
  { time: "19:30", name: "Smith", party: 4, area: "Terrace", note: null, isNew: false },
  { time: "20:00", name: "Michal Avraham", party: 6, area: "Inside", note: "Allergy: nuts", isNew: true },
  { time: "20:00", name: "Levi", party: 2, area: "Bar", note: "Anniversary", isNew: false },
  { time: "20:30", name: "Петров", party: 3, area: "Inside", note: null, isNew: false },
]

const TABLES = [
  { n: 1, seats: 2, state: "busy" },
  { n: 2, seats: 2, state: "free" },
  { n: 3, seats: 4, state: "busy" },
  { n: 4, seats: 4, state: "busy" },
  { n: 5, seats: 6, state: "new" },
  { n: 6, seats: 4, state: "free" },
  { n: 7, seats: 2, state: "busy" },
  { n: 8, seats: 8, state: "free" },
] as const

export function RestaurantCapabilities() {
  return (
    <section id="capabilities" className="container-page scroll-mt-24 py-28 md:py-40">
      <Reveal className="mb-16 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <span className="mono-label text-muted">Capabilities</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
            Everything a host does
            <br />
            <span className="italic text-accent">on the phone. And a bit more.</span>
          </h2>
        </div>
        <p className="max-w-sm font-light text-subheading text-muted">
          Your team stays with the diners on the floor. Koli takes the line.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* Reservation book */}
        <Reveal className="flex flex-col gap-7 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">A reservation book that fills itself</h3>
            <p className="max-w-md text-body text-muted">
              Koli sees the calendar, offers only free times and records the booking during the call, with the number of diners,
              the area and special requests. Google Calendar, or the calendar you already work with.
            </p>
          </div>

          <div className="rounded-cards border border-line bg-canvas p-4" aria-hidden>
            <div className="mb-3 flex items-center justify-between">
              <span className="mono-label text-faint">Tonight · Thursday</span>
              <span className="flex items-center gap-1.5 text-[11px] text-cyan-signal">
                <CalendarCheck2 className="size-3.5" />
                New booking added
              </span>
            </div>
            <div className="flex flex-col">
              {BOOK.map((r, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[48px_1fr_auto] items-center gap-3 rounded-md px-2 py-2.5 ${
                    r.isNew ? "bg-iris-gleam text-void ring-4 ring-iris-gleam/20" : "border-b border-line last:border-0"
                  }`}
                >
                  <span className={`ltr font-mono text-[12px] tabular-nums ${r.isNew ? "" : "text-faint"}`}>{r.time}</span>
                  <div className="flex min-w-0 flex-col leading-tight">
                    <span dir="auto" className={`truncate text-body-sm ${r.isNew ? "font-medium" : "text-ink-2"}`}>{r.name}</span>
                    {r.note && (
                      <span className={`truncate text-[12px] ${r.isNew ? "text-void/70" : "text-faint"}`}>{r.note}</span>
                    )}
                  </div>
                  <span className={`flex items-center gap-1.5 text-[12px] ${r.isNew ? "" : "text-muted"}`}>
                    <Users className="size-3.5" />
                    {r.party} · {r.area}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Floor */}
        <Reveal delay={80} className="flex flex-col justify-between gap-8 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Knows how much room there is</h3>
            <p className="text-body text-muted">
              You define in advance how many tables there are and what size. A group that doesn&apos;t fit the rules goes to the manager and isn&apos;t turned away.
            </p>
          </div>
          <div className="mx-auto grid w-full max-w-sm grid-cols-4 gap-2.5" aria-hidden>
            {TABLES.map((t) => (
              <div
                key={t.n}
                className={`flex aspect-square flex-col items-center justify-center gap-0.5 rounded-full text-[11px] ${
                  t.state === "new"
                    ? "bg-iris-gleam font-medium text-void ring-4 ring-iris-gleam/20"
                    : t.state === "busy"
                      ? "bg-slot-busy text-muted"
                      : "border border-line bg-slot text-faint"
                }`}
              >
                <span className="font-mono text-[13px]">{t.n}</span>
                <span>{t.seats} seats</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-[12px] text-faint" aria-hidden>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-slot-busy" />Taken</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full border border-line bg-slot" />Free</span>
            <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-iris-gleam" />Just booked</span>
          </div>
        </Reveal>

        {/* Languages */}
        <Reveal delay={80} className="flex flex-col justify-between gap-8 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Tourists? No problem.</h3>
            <p className="text-body text-muted">
              Koli recognises the diner&apos;s language from the first word and switches to it: Hebrew, English, Arabic, Russian, French and more.
            </p>
          </div>
          <LanguageCycle />
        </Reveal>

        {/* Menu & allergens */}
        <Reveal delay={160} className="flex flex-col gap-7 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-7">
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[28px] leading-tight text-ink">Menu, allergens and kashrut</h3>
            <p className="max-w-md text-body text-muted">
              Koli answers only according to what you defined. What she doesn&apos;t know she doesn&apos;t invent: she passes it to the team.
              And an allergy mentioned in the call is recorded on the booking, so the kitchen knows before the diners arrive.
            </p>
          </div>
          <div className="flex flex-col gap-2.5" aria-hidden>
            <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-md bg-surface-3 px-4 py-2.5 text-body-sm text-ink-2">
              Do you have vegan dishes? And are you kosher?
            </div>
            <div className="ms-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-action px-4 py-3 text-body-sm text-action-ink">
              Yes, there are four vegan main courses, and the kitchen is under the local Rabbinate&apos;s supervision. Shall I hold you a table?
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {["Vegan", "Gluten-free", "Nuts", "Kashrut", "Kids' dishes"].map((t) => (
                <span key={t} className="rounded-full border border-line px-3 py-1 text-[12px] text-muted">{t}</span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Events */}
        <Reveal delay={80} className="flex flex-col justify-between gap-6 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-surface-3 text-pale-iris">
            <PartyPopper className="size-5" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[26px] leading-tight text-ink">Events and groups</h3>
            <p className="text-body text-muted">
              Birthdays, company dinners and large tables are collected as an orderly enquiry (date, number and type of event) and passed to the manager.
            </p>
          </div>
        </Reveal>

        {/* Changes */}
        <Reveal delay={160} className="flex flex-col justify-between gap-6 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-surface-3 text-iris-gleam">
            <CalendarX2 className="size-5" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[26px] leading-tight text-ink">Changes and cancellations</h3>
            <p className="text-body text-muted">
              A diner who cancels or changes the number updates the calendar, and the table is freed immediately for the next booking.
            </p>
          </div>
        </Reveal>

        {/* Urgent */}
        <Reveal delay={240} className="flex flex-col justify-between gap-6 rounded-tiles border border-line bg-surface p-8 md:p-10 lg:col-span-4">
          <span className="relative flex size-12 items-center justify-center rounded-full bg-orchid-bloom text-void">
            <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-orchid-bloom/60 [animation-duration:3s]" />
            <AlertTriangle className="size-5" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="display-serif text-[26px] leading-tight text-ink">What&apos;s urgent reaches the manager</h3>
            <p className="text-body text-muted">
              A severe allergy, a complaint about a dish or a forgotten item: flagged as urgent and sent to the shift manager at that moment.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────── More hostess tasks ─────────────────────── */

const QUICK = [
  { icon: Clock, title: "Opening hours", body: "Until when it's open, when the kitchen closes, and what happens on holidays." },
  { icon: MapPin, title: "Getting here and parking", body: "Address, parking, accessibility, and whether you can come with a dog." },
  { icon: Truck, title: "Delivery and pickup", body: "Delivery areas, preparation times, and passing orders to the team for approval." },
  { icon: UtensilsCrossed, title: "Special requests", body: "A baby chair, a birthday dessert, a quiet corner table." },
]

export function RestaurantQuick() {
  return (
    <section className="border-y border-line bg-canvas-alt py-20 md:py-24">
      <div className="container-page flex flex-col gap-12">
        <Reveal className="flex max-w-xl flex-col gap-3">
          <span className="mono-label text-muted">And the questions that repeat every day</span>
          <h2 className="display-serif text-[32px] leading-tight text-ink sm:text-5xl">
            Dozens of calls a week that the team no longer has to answer.
          </h2>
        </Reveal>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK.map(({ icon: Icon, title, body }, i) => (
            <Reveal key={title} as="li" delay={i * 60} className="flex flex-col gap-3 border-t border-line pt-5">
              <Icon className="size-5 text-accent" />
              <h3 className="text-subheading text-ink">{title}</h3>
              <p className="text-body-sm text-muted">{body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ─────────────────────── Before / after ─────────────────────── */

const WITHOUT = [
  "The phone rings at the peak and nobody is free to pick it up",
  "Bookings are written on a note by the till",
  "An allergy mentioned on the phone doesn't reach the kitchen",
  "Calls outside opening hours get lost",
  "Tourists who don't speak Hebrew give up",
]
const WITH = [
  "Every call is answered within a second, even several at once",
  "Every booking enters the calendar with all the details",
  "Allergies and requests are flagged on the booking itself",
  "Bookings come in 24/7, including at night and on Saturday",
  "Every diner gets an answer in their own language",
]

export function RestaurantCompare() {
  return (
    <section className="container-page py-28 md:py-40">
      <Reveal className="mb-14 flex flex-col gap-4">
        <span className="mono-label text-muted">Before and after</span>
        <h2 className="display-serif max-w-3xl text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
          The same restaurant,
          <br />
          <span className="italic text-accent">a completely different phone.</span>
        </h2>
      </Reveal>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Reveal className="flex flex-col gap-6 rounded-tiles border border-line bg-surface p-8 md:p-10">
          <span className="flex items-center gap-2 text-subheading text-muted">
            <PhoneMissed className="size-5 text-orchid-bloom" />
            Without Koli
          </span>
          <ul className="flex flex-col gap-4">
            {WITHOUT.map((t) => (
              <li key={t} className="flex gap-3 text-body text-muted">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-orchid-bloom" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="flex flex-col gap-6 rounded-tiles bg-action p-8 text-action-ink md:p-10">
          <span className="flex items-center gap-2 text-subheading">
            <Phone className="size-5" />
            With Koli
          </span>
          <ul className="flex flex-col gap-4">
            {WITH.map((t) => (
              <li key={t} className="flex gap-3 text-body">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-current opacity-60" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* ─────────────────────── Setup ─────────────────────── */

export function RestaurantSetup({ industry }: { industry: Industry }) {
  return (
    <section className="border-y border-line bg-canvas-alt py-28 md:py-36">
      <div className="container-page grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-5">
          <span className="mono-label text-muted">Setup</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-5xl">
            1–3 working days,
            <br />
            <span className="italic text-accent">and you&apos;re live.</span>
          </h2>
          <p className="max-w-md text-body text-muted">
            The quality of the answers is determined almost entirely by the information Koli is given in advance. You go through this list together in the intro call,
            and it can be updated at any stage.
          </p>
        </Reveal>
        <ol className="flex flex-col gap-3 lg:col-span-7">
          {industry.setup.map((s, i) => (
            <Reveal
              key={s}
              as="li"
              delay={i * 50}
              className="flex items-center gap-5 rounded-tiles border border-line bg-surface p-5"
            >
              <span className="ltr shrink-0 font-mono text-[13px] text-faint">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-body text-ink-2">{s}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ─────────────────────── FAQ ─────────────────────── */

export function RestaurantFaq({ industry }: { industry: Industry }) {
  return (
    <section id="faq" className="container-page scroll-mt-24 py-28 md:py-40">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-4">
          <span className="mono-label text-muted">Restaurant owners&apos; questions</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-5xl">
            Before you bring in
            <br />
            <span className="italic text-accent">an AI host.</span>
          </h2>
        </Reveal>
        <div className="flex flex-col divide-y divide-line border-y border-line lg:col-span-8">
          {industry.faq.map((f, i) => (
            <Reveal key={f.q} delay={i * 60}>
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-6 text-start text-subheading text-ink-2 transition-colors duration-200 hover:text-ink">
                  <h3 className="font-sans text-subheading font-normal">{f.q}</h3>
                  <ChevronDown className="faq-chevron size-5 shrink-0 text-muted transition-transform duration-300" />
                </summary>
                <p className="max-w-2xl pb-7 text-body text-muted">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────── CTA ─────────────────────── */

export function RestaurantCta() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-32 md:py-48">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,#0f1011,#131d27_45%,#1a4788_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_60%_45%_at_50%_38%,rgba(64,138,193,0.5),transparent)]"
      />
      <Reveal className="container-page flex flex-col items-center gap-10 text-center">
        <span className="mono-label text-cloud/70">For your restaurant</span>
        <h2 className="display-serif max-w-4xl text-balance text-[44px] leading-[1.0] text-pure sm:text-7xl lg:text-[88px]">
          Come hear how
          <br />
          <span className="italic">Koli</span> hosts.
        </h2>
        <p className="max-w-lg text-balance font-light text-subheading text-cloud/75">
          A short intro chat on WhatsApp. We&apos;ll build a demo together on your menu and hours, with no commitment, and the first consultation is on us.
        </p>
        <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="w-full bg-pure text-void hover:bg-cloud sm:w-auto">
            <WhatsAppLink location={`${LOC}:cta`}>
              <MessageCircle />
              Open WhatsApp
            </WhatsAppLink>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="w-full border-pure/60 text-pure hover:bg-pure/10 sm:w-auto"
          >
            <PhoneLink location={`${LOC}:cta`}>
              <Phone />
              <span className="ltr font-mono tabular-nums">{PHONE_DISPLAY}</span>
            </PhoneLink>
          </Button>
        </div>
        <p className="text-body-sm text-cloud/70">
          Want to understand what it costs first?{" "}
          <Link href="/en/pricing" className="text-pure underline-offset-4 hover:underline">
            What makes up the price
          </Link>
        </p>
      </Reveal>
    </section>
  )
}
