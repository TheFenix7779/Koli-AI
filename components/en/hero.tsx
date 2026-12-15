import { ArrowRight, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppLink } from "@/components/contact-link"
import { AudioDemo } from "@/components/en/audio-demo"
import { LiveCall } from "@/components/en/live-call"


export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Grid BG */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 h-[720px] opacity-70
        bg-[linear-gradient(to_right,var(--c-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--c-grid)_1px,transparent_1px)]
        bg-[size:6rem_5rem]
        [mask-image:radial-gradient(ellipse_70%_55%_at_50%_0%,#000_50%,transparent_100%)]"
      />
      {/* Iris glow behind the call card */}
      <div
        aria-hidden
        className="absolute right-[-10%] top-[20%] -z-10 h-[620px] w-[620px] rounded-full bg-[var(--c-glow)] blur-[140px]"
      />

      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Copy */}
        <div className="flex flex-col items-start gap-8 lg:col-span-7">
          <span className="animate-fade-in mono-label flex items-center gap-3 text-muted opacity-0">
            <span aria-hidden className="animate-pulse-dot size-2 rounded-full bg-cyan-signal" />
            Koli AI · AI virtual receptionist
          </span>

          <h1
            className="animate-fade-in delay-100 display-serif text-balance
            bg-gradient-to-bl from-ink from-45% to-ink/40 bg-clip-text
            text-[48px] leading-[1.02] text-transparent opacity-0 sm:text-6xl lg:text-[68px] xl:text-[76px]"
          >
            The phone rings.
            <br />
            <span className="italic">Koli</span> already answered.
          </h1>

          <p className="animate-fade-in delay-200 max-w-xl text-balance font-light text-subheading text-muted opacity-0 md:text-xl">
            An AI virtual receptionist that speaks any language, books appointments straight into your
            calendar, spots urgent cases and updates your team, around the clock. Not a replacement for
            your team, but for the calls nobody has time to answer.
          </p>

          <p className="animate-fade-in delay-200 -mt-4 max-w-xl text-body-sm text-muted opacity-0">
            Koli AI, koli-ai.com, is an AI-based virtual receptionist for businesses in Israel.
          </p>

          <div className="animate-fade-in delay-300 flex w-full flex-col gap-3 opacity-0 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <WhatsAppLink location="hero">
                <MessageCircle />
                Hear a demo on WhatsApp
              </WhatsAppLink>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <a href="#day">
                One day with Koli
                <ArrowRight />
              </a>
            </Button>
          </div>

          <AudioDemo location="hero" className="animate-fade-in delay-400 opacity-0" />

          {/* The only first-party proof we have — it belongs above the fold, not on /about. */}
          <p className="animate-fade-in delay-400 text-body-sm text-muted opacity-0">
            A dental clinic in central Israel answered about <strong className="text-ink-2">29 more calls</strong>{" "}
            with Koli in its first month than in the month before. One clinic, one month, self-reported:
            not a study.
          </p>

          <ul className="animate-fade-in delay-500 flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-faint opacity-0">
            <li>No commitment</li>
            <li>Free initial consultation</li>
            <li>Reply within minutes</li>
          </ul>
        </div>

        {/* Live demo */}
        <div className="animate-fade-up delay-300 flex justify-center opacity-0 lg:col-span-5 lg:justify-end">
          <LiveCall />
        </div>
      </div>
    </section>
  )
}
