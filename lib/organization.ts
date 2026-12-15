import { SITE_URL } from "./site"

/**
 * Organization JSON-LD node. Koli is a digital business with no public street
 * address; meetings happen in central Israel, so the PostalAddress carries the
 * region and country only.
 */
export const organizationSchema = (description: string) => ({
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "קולי AI",
  alternateName: ["Koli AI", "Koli"],
  description,
  url: SITE_URL,
  logo: `${SITE_URL}/koli-logo-static.png`,
  // Google Business Profile, supplied by the owner (short link, not opened from the build sandbox).
  sameAs: ["https://maps.app.goo.gl/QBXgzBkBHiwXuzdq7"],
  telephone: "+972-55-564-8222",
  address: {
    "@type": "PostalAddress",
    addressRegion: "מחוז המרכז",
    addressCountry: "IL",
  },
  knowsAbout: [
    "מזכירה וירטואלית AI",
    "מענה טלפוני AI",
    "בוט WhatsApp לעסקים",
    "סוכן קולי בעברית",
    "קביעת תורים אוטומטית",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+972-55-564-8222",
      contactType: "sales",
      areaServed: "IL",
      availableLanguage: ["he", "en", "ar", "ru", "fr"],
    },
  ],
})
