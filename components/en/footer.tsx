import { LogoMark } from "@/components/logo-mark"
import { PhoneLink } from "@/components/contact-link"
import { PHONE_DISPLAY } from "@/lib/contact"

const COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Company",
    links: [
      { label: "AI receptionist", href: "/en/ai-receptionist" },
      { label: "Pricing", href: "/en/pricing" },
      { label: "How to get started", href: "/en/start" },
      { label: "Hebrew AI voice agent", href: "/en/hebrew-ai-voice-agent" },
      { label: "Blog", href: "/en/blog" },
      { label: "About", href: "/en/about" },
      { label: "FAQ", href: "/en/faq" },
      { label: "Missed-calls calculator", href: "/en/missed-calls-calculator" },
    ],
  },
  {
    heading: "Guides",
    links: [
      { label: "AI phone answering", href: "/en/guides/ai-phone-answering" },
      { label: "AI voice agent", href: "/en/guides/ai-voice-agent" },
      { label: "Forwarding your line", href: "/en/guides/call-forwarding" },
      { label: "WhatsApp AI bot", href: "/en/guides/whatsapp-ai-bot" },
      { label: "Hebrew voice bot", href: "/en/guides/hebrew-voice-bot" },
      { label: "Missed calls", href: "/en/guides/missed-calls" },
      { label: "Russian phone answering", href: "/en/guides/russian-phone-answering" },
      { label: "Arabic phone answering", href: "/en/guides/arabic-phone-answering" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Medical clinics", href: "/en/industries/medical-clinics" },
      { label: "Dental clinics", href: "/en/industries/dental-clinics" },
      { label: "Law firms", href: "/en/industries/law-firms" },
      { label: "Restaurants", href: "/en/industries/restaurants" },
      { label: "Real estate", href: "/en/industries/real-estate" },
      { label: "Plumbers", href: "/en/industries/plumbers" },
      { label: "Veterinary clinics", href: "/en/industries/veterinary" },
      { label: "Garages", href: "/en/industries/auto-repair" },
      { label: "Accounting firms", href: "/en/industries/accounting" },
    ],
  },
  {
    heading: "Compare & legal",
    links: [
      { label: "Human answering vs AI", href: "/en/compare/human-answering-service" },
      { label: "AI receptionists in Israel", href: "/en/compare/ai-receptionist-israel" },
      { label: "AI receptionist vs voicemail", href: "/en/compare/ai-receptionist-vs-voicemail" },
      { label: "Eight AI receptionists to check", href: "/en/compare/best-ai-receptionists-israel" },
      { label: "AI receptionist checklist", href: "/en/guides/ai-receptionist-checklist" },
      { label: "AI receptionist for phone and WhatsApp", href: "/en/guides/ai-receptionist-whatsapp-and-phone" },
      { label: "AI receptionist for clinics", href: "/en/guides/ai-receptionist-for-clinics" },
      { label: "Privacy policy", href: "/en/privacy" },
      { label: "Terms of use", href: "/en/terms" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="bg-[linear-gradient(to_bottom,#1a4788,#14386e)]">
      <div className="container-page flex flex-col gap-10 py-14">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <LogoMark />
            <div className="flex flex-col">
              <span className="display-serif text-2xl leading-none text-pure">Koli AI</span>
              <span className="text-body-sm text-cloud/70">Your business&apos;s smart receptionist</span>
            </div>
          </div>

          <nav aria-label="Contact" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-body-sm text-cloud/70">
            <PhoneLink location="footer-en" className="ltr font-mono tabular-nums transition-colors duration-200 hover:text-pure">
              {PHONE_DISPLAY}
            </PhoneLink>
          </nav>
        </div>

        <div className="grid gap-8 border-t border-cloud/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {COLUMNS.map((c) => (
            <nav key={c.heading} aria-label={c.heading} className="flex flex-col gap-3">
              <span className="mono-label text-cloud/55">{c.heading}</span>
              <ul className="flex flex-col gap-2 text-body-sm text-cloud/70">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors duration-200 hover:text-pure">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mono-label text-cloud/55">
          © <span className="ltr">2025</span> Koli AI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
