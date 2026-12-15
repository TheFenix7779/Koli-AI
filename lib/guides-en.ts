import { GUIDES } from "./guides"

/** English labels for the guide pages; hrefs point at the /en twins. */
const LABELS: Record<string, string> = {
  "/ai-receptionist": "AI receptionist",
  "/about": "Who is behind Koli",
  "/pricing": "What it costs",
  "/compare/human-answering-service": "Human answering vs. AI",
  "/compare/ai-receptionist-israel": "AI receptionists compared",
  "/compare/ai-receptionist-vs-voicemail": "AI receptionist vs voicemail",
  "/compare/best-ai-receptionists-israel": "Eight AI receptionists to check",
  "/guides/ai-receptionist-checklist": "AI receptionist checklist",
  "/guides/ai-receptionist-whatsapp-and-phone": "AI receptionist for phone and WhatsApp",
  "/guides/ai-receptionist-for-clinics": "AI receptionist for clinics",
  "/faq": "Questions and answers",
  "/guides/ai-phone-answering": "AI phone answering",
  "/guides/whatsapp-ai-bot": "WhatsApp bot with AI",
  "/missed-calls-calculator": "Missed-calls calculator",
  "/guides/ai-voice-agent": "What is an AI voice agent",
  "/start": "How to get started",
  "/guides/call-forwarding": "Forwarding your business line",
  "/hebrew-ai-voice-agent": "Hebrew AI voice agent",
  "/guides/hebrew-voice-bot": "Hebrew voice bot",
  "/guides/missed-calls": "Missed calls in a business",
  "/guides/russian-phone-answering": "Phone answering in Russian",
  "/guides/arabic-phone-answering": "Phone answering in Arabic",
}

export const GUIDES_EN = GUIDES.map((g) => ({ href: `/en${g.href}`, label: LABELS[g.href], updated: g.updated }))
