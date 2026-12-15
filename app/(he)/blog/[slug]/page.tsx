import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { BLOG_HE } from "@/lib/blog"

type Params = { slug: string }

export function generateStaticParams() {
  return BLOG_HE.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_HE.find((p) => p.slug === slug)
  if (!post) return {}
  const url = `/blog/${post.slug}`
  return {
    title: `${post.title} | קולי AI`,
    description: post.description,
    alternates: { canonical: url, languages: { he: `/blog/${post.slug}`, en: `/en/blog/${post.slug}`, "x-default": `/blog/${post.slug}` } },
    openGraph: { type: "article", locale: "he_IL", url, siteName: "קולי AI", title: post.title, description: post.description },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = BLOG_HE.find((p) => p.slug === slug)
  if (!post) notFound()
  const url = `/blog/${post.slug}`
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: post.title, description: post.description, path: url, section: "בלוג", published: post.published, modified: post.updated }),
          ),
        }}
      />
      <ArticlePage
        updated={post.updated}
        eyebrow="בלוג"
        title={post.title}
        lead={post.lead}
        location={`blog-${post.slug}`}
        related={[{ href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" }, { href: "/start", label: "איך מתחילים" }, { href: "/guides/call-forwarding", label: "הפניית קו לפקידת קבלה AI" }]}
      >
        {post.sections.map((s) => (
          <Section key={s.heading} heading={s.heading}>
            {s.paras.map((t) => (
              <p key={t} dangerouslySetInnerHTML={{ __html: t }} />
            ))}
            {s.steps && (
              <ul className="mt-4 list-disc space-y-2 ps-6">
                {s.steps.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </Section>
        ))}
      </ArticlePage>
    </>
  )
}
