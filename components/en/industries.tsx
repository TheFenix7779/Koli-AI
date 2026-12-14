"use client"

import { useState } from "react"
import { Smile, Stethoscope, Sparkles, Scale, Building2, Pill, Droplets, Wrench, Zap, UtensilsCrossed, Mic } from "lucide-react"
import { cn } from "@/lib/utils"
import { Reveal } from "@/components/reveal"

const INDUSTRIES = [
  {
    id: "dental",
    slug: "dental-clinics",
    icon: Smile,
    name: "Dental clinics",
    tagline: "Appointments, reminders and treatment questions, without taking your gloves off.",
    asks: ["I'd like to book a cleaning", "How much is whitening?", "I'm in pain, what should I do?"],
    reply: "I have a cleaning available on Tuesday at 2:30 pm. Shall I book you in?",
  },
  {
    id: "clinic",
    slug: "medical-clinics",
    icon: Stethoscope,
    name: "Medical clinics",
    tagline: "Triage, booking and routing to the right doctor, from the very first call.",
    asks: ["An appointment with a dermatologist", "Do you work with my health fund?", "Можно записаться?"],
    reply: "I'll book you with Dr. Cohen. The next opening is Wednesday at 11:00 am. Does that suit you?",
  },
  {
    id: "restaurant",
    slug: "restaurants",
    icon: UtensilsCrossed,
    name: "Restaurants and cafés",
    tagline: "Table bookings, menu and allergen questions and event enquiries: a host who never gets caught up in the rush.",
    asks: ["A table for four tonight at eight", "Any vegan dishes? I'm allergic to nuts", "Do you have a table for two?"],
    reply: "I have a table for four tonight at 8:00 pm inside. I've noted the nut allergy. What name should I book it under?",
  },
  {
    id: "spa",
    slug: "aesthetics-spa",
    icon: Sparkles,
    name: "Aesthetics and spa",
    tagline: "Treatment bookings, price list and availability, in a calm tone even when it isn't calm.",
    asks: ["I'd like to book a facial", "What does the couples package include?", "Is there space today?"],
    reply: "A classic facial takes about an hour. I have space today at 5:00 pm or tomorrow at 10:30 am.",
  },
  {
    id: "law",
    slug: "law-firms",
    icon: Scale,
    name: "Law firms",
    tagline: "Lead screening and first-meeting booking: discreet, accurate, documented.",
    asks: ["Advice on employment law", "How much is a consultation?", "Can I speak to a lawyer?"],
    reply: "I'd be glad to set up an intro meeting with a lawyer who specialises in employment law. Is Thursday at 1:00 pm convenient?",
  },
  {
    id: "realestate",
    slug: "real-estate",
    icon: Building2,
    name: "Real-estate agencies",
    tagline: "An instant reply to incoming leads and viewing bookings, before they call a competitor.",
    asks: ["Is the apartment on Herzl Street still available?", "Can I schedule a viewing?", "What's the asking price?"],
    reply: "The property is still available. I can set up a viewing tomorrow at 4:00 pm with the agent in charge. Shall I book it?",
  },
  {
    id: "pharmacy",
    slug: "pharmacies",
    icon: Pill,
    name: "Pharmacies",
    tagline: "Opening hours, medication availability and repeat questions, without stopping the queue at the counter.",
    asks: ["Until when are you open?", "Do you have the medication in stock?", "Can I order ahead?"],
    reply: "We're open today until 10:00 pm. I'll check availability and message you back within minutes.",
  },
  {
    id: "leaks",
    slug: "leak-detection",
    icon: Droplets,
    name: "Leak detection",
    tagline: "Service calls, inspection booking and price questions, even when you're on the roof with a thermal camera.",
    asks: ["I have a wet stain on the ceiling", "How much is a leak inspection?", "Do you provide a report for insurance?"],
    reply: "I can book an inspection tomorrow at 9:00 am. What's the address, and which room is the stain in?",
  },
  {
    id: "plumber",
    slug: "plumbers",
    icon: Wrench,
    name: "Plumbers",
    tagline: "Blockages, water heaters and arrival scheduling, without wiping your hands to answer the phone.",
    asks: ["My kitchen drain is blocked", "The water heater isn't heating", "How much to come out today?"],
    reply: "I have a window today between 4:00 and 6:00 pm. What's the address, and is there water on the floor?",
  },
  {
    id: "electrician",
    slug: "electricians",
    icon: Zap,
    name: "Electricians",
    tagline: "Faults, installations and quote visits: an orderly reply even when your hands are inside the panel.",
    asks: ["The circuit breaker keeps tripping", "I need an extra socket in the kitchen", "There's a burning smell from the panel"],
    reply: "If there's a burning smell, please switch off the main breaker. I'm marking this urgent and passing it to the electrician now.",
  },
]

export function Industries() {
  const [active, setActive] = useState(INDUSTRIES[0].id)
  const current = INDUSTRIES.find((i) => i.id === active)!

  return (
    <section id="industries" className="scroll-mt-24 py-28 md:py-40">
      <div className="container-page">
        <Reveal className="mb-14 flex flex-col gap-4">
          <span className="mono-label text-muted">Who it's for</span>
          <h2 className="display-serif max-w-3xl text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl">
            For businesses whose phone
            <br />
            <span className="italic text-accent">never stops ringing.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Tabs */}
          <div role="tablist" aria-label="Industries" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {INDUSTRIES.map(({ id, icon: Icon, name }) => {
              const selected = id === active
              return (
                <button
                  key={id}
                  role="tab"
                  id={`tab-${id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${id}`}
                  onClick={() => setActive(id)}
                  className={cn(
                    "flex min-h-14 shrink-0 cursor-pointer items-center gap-3 rounded-cards border px-5 text-start text-body transition-colors duration-200",
                    selected
                      ? "border-transparent bg-action text-action-ink"
                      : "border-line bg-surface text-ink-2 hover:border-line-2 hover:bg-surface-2"
                  )}
                >
                  <Icon className="size-5 shrink-0" />
                  <span className="whitespace-nowrap">{name}</span>
                </button>
              )
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            key={current.id}
            className="animate-msg-in flex flex-col gap-10 rounded-tiles border border-line bg-surface p-8 opacity-0 md:p-12 lg:col-span-8"
          >
            <div className="flex flex-col gap-3">
              <h3 className="display-serif text-[32px] leading-tight text-ink md:text-heading-lg">{current.name}</h3>
              <p className="max-w-xl font-light text-subheading text-muted">{current.tagline}</p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-4">
                <span className="mono-label text-faint">What customers ask</span>
                <ul className="flex flex-col gap-2">
                  {current.asks.map((a) => (
                    <li
                      key={a}
                      dir="auto"
                      className="w-fit rounded-2xl rounded-tl-md bg-surface-3 px-4 py-2.5 text-body-sm text-ink-2"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <span className="mono-label text-faint">How Koli replies</span>
                <div className="ms-auto w-fit rounded-2xl rounded-tr-md bg-action px-5 py-4 text-body text-action-ink">
                  <span className="mb-1.5 flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.15em] opacity-55">
                    <Mic className="size-3" /> Koli
                  </span>
                  {current.reply}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
