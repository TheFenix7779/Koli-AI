import type { Metadata } from "next"
import { ArticlePage, Section } from "@/components/article-page"
import { BLOG_HE } from "@/lib/blog"

const TITLE = "בלוג: מענה טלפוני, הפניית שיחות ושיחות שלא נענות"
const DESCRIPTION = "מדריכים קצרים על הפניית שיחות, תא קולי ושיחות מחוץ לשעות העבודה."

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/blog", languages: { he: "/blog", en: "/en/blog", "x-default": "/blog" } },
  openGraph: { type: "website", locale: "he_IL", url: "/blog", siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function BlogIndex() {
  const latest = BLOG_HE.reduce((a, p) => (p.updated > a ? p.updated : a), "")
  return (
    <ArticlePage
      updated={latest}
      eyebrow="בלוג"
      title={TITLE}
      lead={"מדריכים קצרים וענייניים לבעלי עסקים."}
      location="blog"
      related={[{ href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" }, { href: "/start", label: "איך מתחילים" }, { href: "/guides/call-forwarding", label: "הפניית קו לפקידת קבלה AI" }]}
    >
      <Section heading="מאמרים">
        <ul className="space-y-4">
          {BLOG_HE.map((p) => (
            <li key={p.slug}>
              <a href={`/blog/${p.slug}`} className="font-medium underline">{p.title}</a>
              <p className="text-body-sm text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </ArticlePage>
  )
}
