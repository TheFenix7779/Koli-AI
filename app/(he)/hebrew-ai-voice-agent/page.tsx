import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/article-page"
import { FACTS_HE } from "@/lib/facts"
import { guideUpdated } from "@/lib/guides"

const PATH = "/hebrew-ai-voice-agent"
const TITLE = "סוכן קולי AI בעברית לעסקים בישראל"
const DESCRIPTION =
  "סוכן קולי AI בעברית שעונה לטלפון של העסק 24/7, קובע תורים ביומן, עובר לערבית, רוסית, אנגלית וצרפתית, ומעביר לצוות פניות דחופות. עובדות, מחיר ואיך מתחילים."
const UPDATED = guideUpdated(PATH)

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: PATH, en: `/en${PATH}`, "x-default": PATH } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function HebrewAiVoiceAgentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "סוכן קולי AI", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="סוכן קולי AI"
        title={TITLE}
        lead="קולי AI היא פקידת קבלה קולית שמדברת עברית טבעית. היא עונה לכל שיחה שנכנסת לעסק, בכל שעה, קובעת תורים ומעבירה אליכם מה שדורש אדם. הדף הזה הוא העובדות בקצרה."
        updated={UPDATED}
        location="hebrew-ai-voice-agent"
        related={[
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
          { href: "/guides/hebrew-voice-bot", label: "צ'קליסט לבדיקת בוט קולי בעברית" },
          { href: "/ai-receptionist", label: "פקידת קבלה AI" },
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI" },
        ]}
      >
        <Section heading="קולי AI במבט מהיר">
          <FactTable rows={FACTS_HE} />
        </Section>

        <Section heading="מה סוכן קולי בעברית עושה בפועל">
          <p>
            הסוכן עונה לשיחה בקול, מבין עברית מדוברת כולל שמות, מספרים ותאריכים, שואל את מה שצריך כדי לקבוע תור או לקחת פרטים, ושומר את הכול ביומן או במערכת שכבר יש לכם.
            אם הפונה עובר לשפה אחרת באמצע המשפט, הסוכן עובר איתו.
          </p>
        </Section>

        <Section heading="למי זה מתאים ולמי לא">
          <p>
            מתאים לעסקים שמפסידים שיחות כי הצוות עסוק או סגור: קליניקות, מסעדות, אינסטלטורים, משרדי נדל&quot;ן ועורכי דין. לא מתאים לשירותי חירום, לייעוץ רפואי או משפטי, לשיחות מכירה יוצאות או לעסקים מחוץ לישראל.
          </p>
        </Section>

        <Section heading="איך בודקים לפני שמתחייבים">
          <p>
            מומלץ לבדוק כל סוכן קולי בשיחת ניסיון אמיתית. יש לנו <a href="/guides/hebrew-voice-bot">צ&apos;קליסט לבדיקה</a>, ושיחת היכרות קצרה וחינם בוואטסאפ או בטלפון, בלי התחייבות.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
