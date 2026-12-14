import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "../globals.css"
import { frank, heebo, robotoMono, THEME_SCRIPT } from "@/lib/fonts"
import { SITE_URL } from "@/lib/site"
import { organizationSchema } from "@/lib/organization"

const TITLE = "AI Virtual Receptionist, Answers 24/7 | Koli AI"
const DESCRIPTION =
  "Koli AI is a virtual receptionist that answers your phone and WhatsApp 24/7 in any language, books appointments into your calendar and logs every call. For clinics, restaurants and service businesses in Israel."

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema(DESCRIPTION),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/en#website`,
      url: `${SITE_URL}/en`,
      name: "Koli AI",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/en#service`,
      name: "AI digital receptionist",
      serviceType: "AI digital receptionist",
      description: DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Israel" },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/en", languages: { he: "/", en: "/en", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/en`,
    siteName: "Koli AI",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
}

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="dark"
      suppressHydrationWarning
      className={`${frank.variable} ${heebo.variable} ${robotoMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body className="min-h-dvh">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
