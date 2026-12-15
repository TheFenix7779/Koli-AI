import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/compare/ai-receptionist-vs-voicemail"
const TITLE = "פקידת קבלה AI מול תא קולי: מה ההבדל ומה מתאים לעסק"
const DESCRIPTION =
  "השוואה בין פקידת קבלה AI לתא קולי: מה כל אחד עושה בשיחה שלא נענתה, מה הלקוח חווה, וכמה פניות הולכות לאיבוד."
const UPDATED = guideUpdated("/compare/ai-receptionist-vs-voicemail")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/compare/ai-receptionist-vs-voicemail", en: "/en/compare/ai-receptionist-vs-voicemail", "x-default": "/compare/ai-receptionist-vs-voicemail" } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "השוואה", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="השוואה"
        title={TITLE}
        lead="תא קולי מקליט הודעה. פקידת קבלה AI עונה לשיחה. ההבדל הזה קובע כמה פניות הופכות ללקוחות."
        location="compare-voicemail"
        related={[
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
          { href: "/start", label: "איך מתחילים" },
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>תא קולי שומר הודעה. פקידת קבלה AI מטפלת בפנייה.</strong> תא קולי מחזיר פנייה רק אם הלקוח מוכן לחכות ולהשאיר הודעה. פקידת קבלה AI עונה בשיחה, קובעת תור ומעבירה לצוות מה שדורש אדם.</p>
        </Section>

        <Section heading="טבלת השוואה">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-body-sm">
              <thead>
                <tr className="border-b border-line-2 text-ink">
                  <th scope="col" className="py-3 pe-4 text-start font-medium"> </th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">תא קולי</th>
                  <th scope="col" className="py-3 pe-4 text-start font-medium">פקידת קבלה AI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">מה קורה בשיחה</td>
                  <td className="py-3 pe-4 text-muted">הלקוח שומע הודעה ומשאיר הודעה אם הוא רוצה</td>
                  <td className="py-3 pe-4 text-muted">הלקוח מנהל שיחה, מקבל תשובות ונקבע לו תור</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">קביעת תור</td>
                  <td className="py-3 pe-4 text-muted">לא, מישהו צריך לחזור אליו</td>
                  <td className="py-3 pe-4 text-muted">כן, ישירות ביומן, בזמן השיחה</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">פנייה דחופה</td>
                  <td className="py-3 pe-4 text-muted">לא מזוהה, מחכה עד שמישהו שומע את ההודעה</td>
                  <td className="py-3 pe-4 text-muted">מזוהה ומועברת לצוות עם התראה</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">שפות</td>
                  <td className="py-3 pe-4 text-muted">השפה של ההודעה המוקלטת</td>
                  <td className="py-3 pe-4 text-muted">עברית, ערבית, רוסית, אנגלית וצרפתית</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">תיעוד</td>
                  <td className="py-3 pe-4 text-muted">הקלטה אחת לכל הודעה</td>
                  <td className="py-3 pe-4 text-muted">כל שיחה מתועדת, עם דוח חודשי</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">מה נדרש מהעסק</td>
                  <td className="py-3 pe-4 text-muted">אחרי השיחה: להקשיב ולחזור ללקוח</td>
                  <td className="py-3 pe-4 text-muted">הקמה חד־פעמית; אחר כך מקבלים סיכום</td>
                </tr>
                <tr className="border-b border-line align-top">
                  <td className="py-3 pe-4 text-muted">עלות</td>
                  <td className="py-3 pe-4 text-muted">בדרך כלל כלול בקו</td>
                  <td className="py-3 pe-4 text-muted">מחיר חודשי קבוע מ-₪790, ודמי הקמה חד־פעמיים</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        <Section heading="מתי תא קולי מספיק">
          <p>אם מגיעות מעט שיחות מחוץ לשעות, ורובן הודעות שאפשר לחזור אליהן למחרת בלי להפסיד לקוח. בכמה עסקים זה מספיק.</p>
        </Section>

        <Section heading="מתי כדאי פקידת קבלה AI">
          <p>כשהלקוח צריך תור או תשובה עכשיו ולא יחכה, כשיש פניות דחופות, או כשחלק מהלקוחות מדברים בשפה אחרת. לחישוב לפי המספרים שלכם: <a href="/missed-calls-calculator">מחשבון השיחות שלא נענו</a>.</p>
        </Section>

        <Section heading="איך ממשיכים">
          <p>אין רכישה באתר. מתחילים בפגישת היכרות חינם: <a href="/start">איך מתחילים</a>, ו<a href="/pricing">המחירים</a>.</p>
        </Section>
      </ArticlePage>
    </>
  )
}
