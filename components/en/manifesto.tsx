import { Reveal } from "@/components/reveal"

const POINTS = [
  { n: "01", title: "Always answers", body: "Even at 2 a.m., even on Friday afternoon. No call falls through to voicemail." },
  { n: "02", title: "Sounds human", body: "A natural voice, in the customer's language, with full conversation memory. Nobody repeats themselves." },
  { n: "03", title: "Leaves you in peace", body: "Your team gets only what matters: a new appointment, an urgent request, a tidy summary." },
]

export function Manifesto() {
  return (
    <section className="container-page py-28 md:py-40">
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-6 lg:col-span-7">
          <span className="mono-label text-muted">Why Koli</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
            Every unanswered call
            <br />
            is a customer who went <span className="italic text-accent">elsewhere.</span>
          </h2>
        </Reveal>
        <div className="flex flex-col divide-y divide-line lg:col-span-5 lg:pt-10">
          {POINTS.map((p, i) => (
            <Reveal key={p.n} delay={i * 120} className="grid grid-cols-[48px_1fr] gap-4 py-7 first:pt-0">
              <span className="mono-label ltr text-faint">{p.n}</span>
              <div className="flex flex-col gap-2">
                <h3 className="display-serif text-[26px] leading-tight text-ink">{p.title}</h3>
                <p className="text-body text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
