import { LogoMark } from "@/components/logo-mark"
import { PhoneLink } from "@/components/contact-link"
import { PHONE_DISPLAY } from "@/lib/contact"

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

        <p className="mono-label text-cloud/55">
          © <span className="ltr">2025</span> Koli AI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
