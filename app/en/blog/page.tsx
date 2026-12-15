import type { Metadata } from "next"
import { ArticlePage, Section } from "@/components/en/article-page"
import { BLOG_EN } from "@/lib/blog-en"

const TITLE = "Blog: Phone Answering, Call Forwarding and Missed Calls"
const DESCRIPTION = "Short guides on call forwarding, voicemail and calls outside business hours."

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/en/blog", languages: { he: "/blog", en: "/en/blog", "x-default": "/blog" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/blog", siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function BlogIndex() {
  const latest = BLOG_EN.reduce((a, p) => (p.updated > a ? p.updated : a), "")
  return (
    <ArticlePage
      updated={latest}
      eyebrow="Blog"
      title={TITLE}
      lead={"Short, practical guides for business owners."}
      location="blog"
      related={[{ href: "/en/pricing", label: "How much an AI virtual receptionist costs" }, { href: "/en/start", label: "How to get started" }, { href: "/en/guides/call-forwarding", label: "Forwarding your business line" }]}
    >
      <Section heading="Articles">
        <ul className="space-y-4">
          {BLOG_EN.map((p) => (
            <li key={p.slug}>
              <a href={`/en/blog/${p.slug}`} className="font-medium underline">{p.title}</a>
              <p className="text-body-sm text-muted">{p.description}</p>
            </li>
          ))}
        </ul>
      </Section>
    </ArticlePage>
  )
}
