import { CONTENT_UPDATED } from "./site"

/**
 * Content pages, shared by the nav dropdown and the sitemap. `updated` is the
 * date that page's copy last changed — bump it when you edit the page.
 */
export const GUIDES = [
  { href: "/ai-receptionist", label: "פקידת קבלה AI", updated: "2026-12-15" },
  { href: "/about", label: "מי עומד מאחורי קולי", updated: "2026-11-14" },
  { href: "/pricing", label: "כמה זה עולה", updated: "2026-12-17" },
  { href: "/compare/human-answering-service", label: "מענה אנושי מול AI", updated: CONTENT_UPDATED },
  { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI", updated: "2026-12-16" },
  { href: "/compare/ai-receptionist-vs-voicemail", label: "AI מול תא קולי", updated: "2026-12-17" },
  { href: "/compare/best-ai-receptionists-israel", label: "שמונה שירותי מזכירה AI", updated: "2026-12-15" },
  { href: "/guides/ai-receptionist-checklist", label: "צ׳קליסט לבחירת מזכירה AI", updated: "2026-12-15" },
  { href: "/guides/ai-receptionist-whatsapp-and-phone", label: "מזכירה AI לטלפון ול־WhatsApp", updated: "2026-12-15" },
  { href: "/guides/ai-receptionist-for-clinics", label: "מזכירה AI למרפאות", updated: "2026-12-15" },
  { href: "/faq", label: "שאלות ותשובות", updated: "2026-11-14" },
  { href: "/guides/ai-phone-answering", label: "מענה טלפוני AI", updated: "2026-12-15" },
  { href: "/guides/whatsapp-ai-bot", label: "בוט וואטסאפ עם AI", updated: "2026-11-14" },
  { href: "/missed-calls-calculator", label: "מחשבון שיחות שלא נענו", updated: "2026-11-14" },
  { href: "/guides/ai-voice-agent", label: "מה זה סוכן AI קולי", updated: "2026-11-14" },
  { href: "/start", label: "איך מתחילים", updated: "2026-12-16" },
  { href: "/guides/call-forwarding", label: "הפניית קו לפקידת קבלה AI", updated: "2026-12-16" },
  { href: "/hebrew-ai-voice-agent", label: "סוכן קולי AI בעברית", updated: "2026-12-15" },
  { href: "/guides/hebrew-voice-bot", label: "בוט קולי בעברית", updated: "2026-12-15" },
  { href: "/guides/missed-calls", label: "שיחות שלא נענו בעסק", updated: "2026-10-03" },
  { href: "/guides/russian-phone-answering", label: "מענה טלפוני ברוסית", updated: "2026-10-03" },
  { href: "/guides/arabic-phone-answering", label: "מענה טלפוני בערבית", updated: "2026-10-03" },
] as const

export type GuidePath = (typeof GUIDES)[number]["href"]

/** A guide's last-changed date, for its Article JSON-LD. */
export const guideUpdated = (href: GuidePath) => GUIDES.find((g) => g.href === href)!.updated
