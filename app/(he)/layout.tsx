import type { Metadata } from "next"
import { frank, heebo, robotoMono, THEME_SCRIPT } from "@/lib/fonts"
import { Analytics } from "@vercel/analytics/next"
import "../globals.css"
import { SITE_URL } from "@/lib/site"
import { organizationSchema } from "@/lib/organization"


const TITLE = "מזכירה וירטואלית AI שעונה 24/7 | קולי AI"
const DESCRIPTION =
  "מזכירה וירטואלית AI שעונה לטלפון ול-WhatsApp בכל שפה 24/7, קובעת תורים ביומן ומתעדת כל שיחה. למרפאות, מסעדות ועסקי שירות."


const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema(DESCRIPTION),
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "קולי AI",
      alternateName: "Koli AI",
      inLanguage: "he-IL",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "מוקד קבלה דיגיטלי מבוסס AI",
      serviceType: "AI digital receptionist",
      description: DESCRIPTION,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Israel" },
    },
  ],
}

export const metadata: Metadata = {
  // The site is reachable on four domains; this pins every generated URL to the
  // canonical one so Google indexes koli-ai.com and treats the rest as aliases.
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: SITE_URL,
    siteName: "קולי AI",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="he"
      dir="rtl"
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
