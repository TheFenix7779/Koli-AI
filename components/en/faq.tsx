import { ChevronDown } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { HOME_FAQ_EN as FAQ } from "@/lib/home-faq-en"


export function Faq() {
  return (
    <section id="faq" className="container-page scroll-mt-24 py-28 md:py-40">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <Reveal className="flex flex-col gap-4 lg:col-span-4">
          <span className="mono-label text-muted">Frequently asked questions</span>
          <h2 className="display-serif text-balance text-[40px] leading-[1.02] text-ink sm:text-5xl">
            What everyone asks
            <br />
            <span className="italic text-accent">before they start.</span>
          </h2>
        </Reveal>
        <div className="flex flex-col divide-y divide-line border-y border-line lg:col-span-8">
          {FAQ.map((f, i) => (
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
