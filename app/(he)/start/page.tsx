import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/start"
const TITLE = "איך מתחילים עם פקידת קבלה AI: פגישת היכרות, הקמה ועלייה"
const DESCRIPTION =
  "איך מתחילים עם קולי AI: פגישת היכרות, מסלול ומחיר, הקמה, הפניית קו ועלייה. אין רכישה באתר, ההסכם נסגר בפגישה."
const UPDATED = guideUpdated("/start")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/start", en: "/en/start", "x-default": "/start" } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "איך מתחילים", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="איך מתחילים"
        title={TITLE}
        lead="הדרך מהפגישה הראשונה ועד שקולי עונה לשיחות של העסק, בחמישה שלבים."
        location="start"
        related={[
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
          { href: "/guides/call-forwarding", label: "איך מפנים את הקו" },
          { href: "/hebrew-ai-voice-agent", label: "סוכן קולי AI בעברית" },
        ]}
      >
        <Section heading="איך מתחילים">
          <p><strong>אין רכישה באתר. מתחילים בפגישת היכרות, ושם מסכמים מסלול, מחיר והקמה.</strong> האתר מציג את המחירים כדי שתדעו למה לצפות, אבל ההסכם נסגר בפגישה.</p>
        </Section>
        <Section heading="השלבים">
          <p></p>
          <ol className="mt-4 list-decimal space-y-2 ps-6">
            <li>פגישת היכרות קצרה וחינם בוואטסאפ, בטלפון או בפגישה: בודקים שהעסק מתאים, ועוברים על המערכות שלכם.</li>
            <li>מסכמים מסלול ומחיר לפי סוג העסק.</li>
            <li>הקמה: תסריט, בסיס ידע, חיבור יומן, כיוונון קול ושיחות בדיקה.</li>
            <li>מפנים את הקו ובודקים שקולי עונה.</li>
            <li>עולים, ומקבלים תיעוד של כל שיחה ודוח חודשי.</li>
          </ol>
        </Section>
        <Section heading="מה אנחנו צריכים מכם">
          <p>שעות פתיחה, שירותים ומחירים שמותר לומר, מה נחשב דחוף ולמי מעבירים אותו, והגישה ליומן שבו משתמשים. את השאר אנחנו מקימים.</p>
        </Section>
        <Section heading="בלי התחייבות">
          <p>אין תקופת התחייבות, ואפשר לסיים בהודעה של 30 יום. <a href="/pricing">המחירים כאן</a>, ו<a href="/guides/call-forwarding">כך מפנים את הקו</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
