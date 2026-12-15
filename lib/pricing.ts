/** Public price list. Prices are in NIS per month, before VAT. One place for both languages. */
export const PLANS = [
  {
    id: "essential",
    name: "Essential",
    he: "מסעדות, בתי מרקחת ועסקי שירות",
    en: "Restaurants, pharmacies and general service businesses",
    monthly: 790,
    calls: 400,
    setup: 1500,
  },
  {
    id: "pro",
    name: "Pro",
    he: "אינסטלטורים, חשמלאים, איתור נזילות, נדל״ן ומוסכים",
    en: "Plumbers, electricians, leak detection, real estate and garages",
    monthly: 1190,
    calls: 600,
    setup: 2500,
  },
  {
    id: "premium",
    name: "Premium",
    he: "מרפאות, אסתטיקה, עורכי דין, וטרינרים ורואי חשבון",
    en: "Clinics, aesthetics, law firms, veterinary clinics and accounting firms",
    monthly: 1690,
    calls: 800,
    setup: 3900,
  },
] as const

/** Price per call beyond the plan's included calls. */
export const EXTRA_CALL_PRICE = 2.5

/** Above this many calls a month the price is set case by case. */
export const CUSTOM_ABOVE_CALLS = 1500

/** Months paid for in a year when paying annually up front: two months free. */
export const ANNUAL_PAID_MONTHS = 10

export const FROM_PRICE = PLANS[0].monthly

export const nis = (n: number) => `₪${n.toLocaleString("en-US")}`

/**
 * Service + Offer structured data for the pricing pages. Prices only: the site has no
 * checkout (plans are agreed in an intro meeting), so there is deliberately no purchase action.
 */
export function pricingJsonLd(url: string, serviceName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    description,
    url,
    serviceType: "AI receptionist",
    areaServed: { "@type": "Country", name: "Israel" },
    provider: { "@type": "Organization", name: "Koli AI", url: "https://koli-ai.com" },
    offers: PLANS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.monthly,
        priceCurrency: "ILS",
        unitText: "MON",
        valueAddedTaxIncluded: false,
      },
      description: `Up to ${p.calls} calls a month. One-off setup fee ${nis(p.setup)}.`,
    })),
  }
}
