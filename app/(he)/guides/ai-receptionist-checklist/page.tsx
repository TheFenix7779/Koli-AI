import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/guides/ai-receptionist-checklist"
const TITLE = "מה לבדוק לפני שבוחרים מזכירה וירטואלית AI: צ׳קליסט"
const DESCRIPTION =
  "עשר בדיקות לפני שבוחרים מזכירה וירטואלית AI לעסק: שיחה אמיתית, יומן, WhatsApp, שפות, פניות דחופות, מחיר, התחייבות ופרטיות."
const UPDATED = guideUpdated("/guides/ai-receptionist-checklist")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-checklist", en: "/en/guides/ai-receptionist-checklist", "x-default": "/guides/ai-receptionist-checklist" } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "צ׳קליסט", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="צ׳קליסט"
        title={TITLE}
        lead="עשר בדיקות קצרות שחושפות אם מזכירה AI מתאימה לעסק שלכם, לפני שמתחייבים."
        location="checklist"
        related={[
          { href: "/compare/best-ai-receptionists-israel", label: "שמונה שירותים לבדיקה" },
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI" },
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>עשר בדיקות לפני שבוחרים מזכירה AI.</strong> רוב הכשלים נחשפים בשיחה אמיתית אחת ובשאלה אחת על המחיר, ולכן כדאי לבדוק לפני שמתחייבים.</p>
        </Section>
        <Section heading="הצ׳קליסט">
          <ol className="flex list-decimal flex-col gap-3 ps-5">
            <li><strong>שמעו שיחה אמיתית בעברית.</strong> לא הקלטת הדגמה: בקשו להתקשר ולשאול שאלה שלא תוכננה מראש.</li>
            <li><strong>בדקו איזה יומן מחובר.</strong> Google, Outlook או CRM, והאם התור נכנס בזמן השיחה.</li>
            <li><strong>בדקו WhatsApp.</strong> האם המערכת עונה ללקוחות בו, או רק שולחת לכם סיכומים.</li>
            <li><strong>שפות.</strong> אם יש לכם לקוחות בערבית או ברוסית, בקשו לשמוע אותן.</li>
            <li><strong>פניות דחופות.</strong> איך המערכת מזהה אותן, ומי מקבל התראה ובאיזה ערוץ.</li>
            <li><strong>מה קורה כשהיא לא יודעת.</strong> האם היא מודה בכך ומעבירה, או ממציאה תשובה.</li>
            <li><strong>מבנה המחיר.</strong> חודשי קבוע או לפי דקה, מה כלול, האם יש דמי הקמה ומה קורה בחריגה.</li>
            <li><strong>התחייבות.</strong> תקופת מינימום ומשך הודעה מוקדמת לביטול.</li>
            <li><strong>תיעוד ופרטיות.</strong> אילו הקלטות נשמרות, כמה זמן, ומי רואה אותן.</li>
            <li><strong>דוחות.</strong> האם מקבלים סיכום של שיחות, תורים ופניות שלא טופלו.</li>
          </ol>
        </Section>
        <Section heading="איפה אנחנו">
          <p>בקולי המחיר חודשי קבוע לפי סוג העסק, מ־₪790, ללא התחייבות עם הודעה של 30 יום. לפני שמחליטים תוכלו לשמוע דמו בפגישת היכרות חינם: <a href="/start">איך מתחילים</a>. להשוואה בין שירותים: <a href="/compare/best-ai-receptionists-israel">שמונה שירותים לבדיקה</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
