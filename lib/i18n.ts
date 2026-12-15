/**
 * Hebrew paths that have an English version under /en. The language switch only
 * links to a page's English twin when it is listed here; every other page falls
 * back to the English homepage rather than a 404.
 */
export const EN_AVAILABLE: ReadonlySet<string> = new Set([
  "/",
  "/about",
  "/pricing",
  "/faq",
  "/ai-receptionist",
  "/missed-calls-calculator",
  "/compare/human-answering-service",
  "/compare/ai-receptionist-israel",
  "/compare/ai-receptionist-vs-voicemail",
  "/compare/best-ai-receptionists-israel",
  "/guides/ai-receptionist-checklist",
  "/guides/ai-receptionist-whatsapp-and-phone",
  "/guides/ai-receptionist-for-clinics",
  "/guides/ai-phone-answering",
  "/guides/ai-voice-agent",
  "/guides/arabic-phone-answering",
  "/hebrew-ai-voice-agent",
  "/start",
  "/blog",
  "/guides/call-forwarding",
  "/guides/hebrew-voice-bot",
  "/guides/missed-calls",
  "/guides/russian-phone-answering",
  "/guides/whatsapp-ai-bot",
  "/privacy",
  "/terms",
  "/industries/restaurants",
  "/industries/dental-clinics",
  "/industries/medical-clinics",
  "/industries/aesthetics-spa",
  "/industries/law-firms",
  "/industries/real-estate",
  "/industries/pharmacies",
  "/industries/leak-detection",
  "/industries/plumbers",
  "/industries/electricians",
  "/industries/veterinary",
  "/industries/auto-repair",
  "/industries/accounting",
])

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p)

export function toEnglish(path: string): string {
  const p = trim(path)
  if (!EN_AVAILABLE.has(p)) return "/en"
  return p === "/" ? "/en" : `/en${p}`
}

export function toHebrew(path: string): string {
  const p = trim(path)
  if (p === "/en") return "/"
  return p.startsWith("/en/") ? p.slice(3) : "/"
}

export const isEnglishPath = (path: string) => path === "/en" || path.startsWith("/en/")
