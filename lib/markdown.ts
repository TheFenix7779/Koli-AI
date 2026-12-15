import { EN_AVAILABLE } from "@/lib/i18n"
import { GUIDES } from "./guides"
import { BLOG_HE } from "./blog"
import { HOME_FAQ } from "./home-faq"
import { INDUSTRIES } from "./industries"
import { PHONE_DISPLAY, WHATSAPP_URL } from "./contact"
import { SITE_URL } from "./site"

/** Every path the site serves. Anything else gets the Markdown 404 for agents. */
export const KNOWN_PATHS: readonly string[] = [
  "/",
  "/en",
  ...INDUSTRIES.map((i) => `/industries/${i.slug}`),
  "/industries/restaurants",
  ...GUIDES.map((g) => g.href),
  "/privacy",
  "/terms",
  ...[...EN_AVAILABLE].filter((p) => p !== "/").map((p) => `/en${p}`),
  "/blog",
  ...BLOG_HE.flatMap((p) => [`/blog/${p.slug}`, `/en/blog/${p.slug}`]),
  "/tools",
  "/llms.txt",
  "/robots.txt",
  "/sitemap.xml",
  "/opengraph-image",
]

export function isKnownPath(pathname: string): boolean {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname
  return KNOWN_PATHS.includes(p)
}

/**
 * True when the Accept header asks for text/markdown at least as strongly as
 * for text/html. Browsers (text/html first, then star/star) stay on HTML.
 */
export function prefersMarkdown(accept: string | null): boolean {
  if (!accept) return false
  let md = -1
  let html = -1
  for (const part of accept.split(",")) {
    const [type, ...params] = part.trim().toLowerCase().split(";")
    const qParam = params.map((s) => s.trim()).find((s) => s.startsWith("q="))
    const q = qParam ? Number.parseFloat(qParam.slice(2)) : 1
    if (Number.isNaN(q)) continue
    if (type.trim() === "text/markdown") md = Math.max(md, q)
    else if (type.trim() === "text/html") html = Math.max(html, q)
  }
  return md > 0 && md >= html
}

export function homeMarkdown(): string {
  const industries = INDUSTRIES.map((i) => `- [${i.name}](${SITE_URL}/industries/${i.slug}): ${i.tagline}`).join("\n")
  const guides = GUIDES.map((g) => `- [${g.label}](${SITE_URL}${g.href})`).join("\n")
  const faq = HOME_FAQ.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")
  return `# קולי AI (Koli AI) — מזכירה וירטואלית מבוססת AI

מוקד קבלה דיגיטלי מבוסס AI שעונה לטלפון וב-WhatsApp 24/7 בכל שפה, מזמן תורים ליומן (Google Calendar או CRM קיים) ומתעד כל שיחה. מיועד למרפאות, קליניקות, מסעדות, עסקי שירות ובעלי מקצוע בישראל.

## מה קולי עושה

- עונה לשיחות טלפון ולהודעות WhatsApp בכל שעה, בעברית, אנגלית, ערבית, רוסית, צרפתית ושפות נוספות.
- קובעת, מזיזה ומבטלת תורים ביומן של העסק.
- מזהה פניות דחופות, מסמנת אותן ומעבירה אותן לטיפול אנושי.
- מתעדת כל שיחה ושולחת עדכון לצוות.

## תחומים

${industries}

## שאלות נפוצות

${faq}

## מדריכים ועמודים נוספים

${guides}

מידע מלא לסוכנים: [llms.txt](${SITE_URL}/llms.txt) · [מפת אתר](${SITE_URL}/sitemap.xml)

## יצירת קשר

- WhatsApp: ${WHATSAPP_URL}
- טלפון: ${PHONE_DISPLAY}
`
}

export function notFoundMarkdown(pathname: string): string {
  const safe = pathname.replace(/[^\w\-./~%]/g, "").slice(0, 200)
  return `# 404 — העמוד לא נמצא

הנתיב \`${safe}\` לא קיים באתר koli-ai.com. ייתכן שהכתובת שגויה או שהעמוד הוזז.

## לאן להמשיך

- [דף הבית](${SITE_URL}/)
- [llms.txt — סקירה לסוכנים](${SITE_URL}/llms.txt)
- [מפת אתר (sitemap.xml)](${SITE_URL}/sitemap.xml)
`
}
