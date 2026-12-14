"use client"

import { useState } from "react"
import { LogoMark } from "@/components/logo-mark"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LangSwitch } from "@/components/lang-switch"

const LINKS = [
  { label: "A day with Koli", href: "/en#day" },
  { label: "Capabilities", href: "/en#capabilities" },
  { label: "Who it's for", href: "/en#industries" },
  { label: "FAQ", href: "/en#faq" },
  { label: "Pricing", href: "/en/pricing" },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-line bg-canvas/70 backdrop-blur-2xl">
        <nav
          aria-label="Main navigation"
          className="container-page flex h-16 items-center justify-between gap-6"
        >
          <a href="/en" className="flex items-center gap-2.5" aria-label="Koli AI — home">
            <LogoMark />
            <span className="display-serif text-2xl text-ink">Koli AI</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3.5 py-2 text-body text-muted transition-colors duration-200 hover:bg-surface-2 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LangSwitch />
            <ThemeToggle labels={["Switch to light mode", "Switch to dark mode"]} />
            <div className="hidden md:block">
              <Button asChild>
                <a href="#contact">Book a meeting</a>
              </Button>
            </div>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-lg text-ink transition-colors duration-200 hover:bg-surface-2 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="border-t border-line md:hidden">
            <ul className="container-page flex flex-col gap-1 py-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3.5 py-3 text-subheading text-ink-2 transition-colors duration-200 hover:bg-surface-2"
                  >
                    {l.label}
                  </a>
                </li>
              ))}

              <li className="pt-2">
                <Button asChild className="w-full">
                  <a href="#contact" onClick={() => setOpen(false)}>Book a meeting</a>
                </Button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}
