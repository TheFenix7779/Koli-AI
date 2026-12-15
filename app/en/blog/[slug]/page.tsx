import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticlePage, Section, articleJsonLd } from "@/components/en/article-page"
import { BLOG_EN } from "@/lib/blog-en"

type Params = { slug: string }

export function generateStaticParams() {
  return BLOG_EN.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const post = BLOG_EN.find((p) => p.slug === slug)
  if (!post) return {}
  const url = `/en/blog/${post.slug}`
  return {
    title: `${post.title} | Koli AI`,
    description: post.description,
    alternates: { canonical: url, languages: { he: `/blog/${post.slug}`, en: `/en/blog/${post.slug}`, "x-default": `/blog/${post.slug}` } },
    openGraph: { type: "article", locale: "en_US", url, siteName: "Koli AI", title: post.title, description: post.description },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const post = BLOG_EN.find((p) => p.slug === slug)
  if (!post) notFound()
  const url = `/en/blog/${post.slug}`
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: post.title, description: post.description, path: url, section: "Blog", published: post.published, modified: post.updated }),
          ),
        }}
      />
      <ArticlePage
        updated={post.updated}
        eyebrow="Blog"
        title={post.title}
        lead={post.lead}
        location={`blog-${post.slug}`}
        related={[{ href: "/en/pricing", label: "How much an AI virtual receptionist costs" }, { href: "/en/start", label: "How to get started" }, { href: "/en/guides/call-forwarding", label: "Forwarding your business line" }]}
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
