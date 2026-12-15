import type { MetadataRoute } from "next"
import { INDUSTRIES } from "@/lib/industries"
import { UPDATED_ISO } from "@/lib/legal"
import { GUIDES } from "@/lib/guides"
import { BLOG_HE } from "@/lib/blog"
import { EN_AVAILABLE } from "@/lib/i18n"
import { HOME_UPDATED } from "@/lib/site"

// Dates are hand-maintained in lib/site.ts and lib/guides.ts. Google only trusts <lastmod> when
// it tracks real content changes, and `new Date()` would mark every page as
// modified on every deploy.

// changefreq and priority are deliberately omitted: Google ignores both.

/**
 * Public marketing pages only. /tools is internal and already carries
 * `robots: { index: false }`, so it is deliberately left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, string][] = [
    ...INDUSTRIES.map((i): [string, string] => [`/industries/${i.slug}`, i.updated]),
    ...GUIDES.map((g): [string, string] => [g.href, g.updated]),
    ["/blog", BLOG_HE.reduce((a, p) => (p.updated > a ? p.updated : a), "")],
    ["/privacy", UPDATED_ISO],
    ["/terms", UPDATED_ISO],
  ]
  const posts = BLOG_HE.flatMap((p) => {
    const he = `https://koli-ai.com/blog/${p.slug}`
    const en = `https://koli-ai.com/en/blog/${p.slug}`
    const alternates = { languages: { he, en } }
    return [{ url: he, lastModified: p.updated, alternates }, { url: en, lastModified: p.updated, alternates }]
  })
  return [
    {
      url: "https://koli-ai.com",
      lastModified: HOME_UPDATED,
      alternates: { languages: { he: "https://koli-ai.com", en: "https://koli-ai.com/en" } },
    },
    {
      url: "https://koli-ai.com/en",
      lastModified: HOME_UPDATED,
      alternates: { languages: { he: "https://koli-ai.com", en: "https://koli-ai.com/en" } },
    },
    ...posts,
    ...pages.flatMap(([path, lastModified]) => {
      const he = `https://koli-ai.com${path}`
      const en = `https://koli-ai.com/en${path}`
      const alternates = { languages: { he, en } }
      return [
        { url: he, lastModified, alternates },
        ...(EN_AVAILABLE.has(path) ? [{ url: en, lastModified, alternates }] : []),
      ]
    }),
  ]
}
