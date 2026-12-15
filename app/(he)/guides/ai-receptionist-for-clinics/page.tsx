import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"
import { FACTS_HE } from "@/lib/facts"

const PATH = "/guides/ai-receptionist-for-clinics"
const TITLE = "מזכירה וירטואלית AI למרפאות: תורים ופניות דחופות"
const DESCRIPTION =
  "מה מזכירה וירטואלית AI עושה במרפאה: קביעת תורים, זיהוי פניות דחופות והעברה לצוות, ומה היא לא עושה. מידע על מחיר ועל איך מתחילים."
const UPDATED = guideUpdated("/guides/ai-receptionist-for-clinics")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-for-clinics", en: "/en/guides/ai-receptionist-for-clinics", "x-default": "/guides/ai-receptionist-for-clinics" } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "מדריך", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="מדריך"
        title={TITLE}
        lead="מזכירה AI למרפאה: מענה לשיחות, קביעת תורים וזיהוי פניות דחופות, ומה היא לא יכולה לעשות."
        location="clinics-guide"
        related={[
          { href: "/industries/dental-clinics", label: "מרפאות שיניים" },
          { href: "/industries/medical-clinics", label: "מרפאות רפואיות" },
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>מזכירה AI למרפאה עונה לשיחות, קובעת ומזיזה תורים, ומסמנת פניות דחופות ומעבירה אותן לצוות עם התראה.</strong> היא לא נותנת ייעוץ רפואי ולא מחליפה שירותי חירום.</p>
        </Section>
        <Section heading="בקצרה">
          <FactTable rows={FACTS_HE} />
        </Section>
        <Section heading="מה היא עושה במרפאה">
          <ul className="flex flex-col gap-3">
            <li>קובעת, מזיזה ומבטלת תורים ביומן המרפאה.</li>
            <li>עונה על שאלות בסיסיות: שעות, כתובת וסוגי טיפולים שמוגדרים לה.</li>
            <li>מזהה פנייה דחופה, מסמנת אותה ושולחת לצוות התראה.</li>
            <li>מתעדת כל שיחה, עם דוח חודשי.</li>
          </ul>
        </Section>
        <Section heading="מה היא לא עושה">
          <p>לא נותנת ייעוץ רפואי, לא מאבחנת ולא מטפלת במצב חירום. במצב חירום יש לפנות למוקד החירום. אין לה מידע על מחירים או טיפולים שלא הוגדרו לה, ולכן נכון שתעביר פנייה כזו לצוות.</p>
        </Section>
        <Section heading="דוגמה מהשטח">
          <p>מרפאת שיניים באזור המרכז ענתה בחודש הראשון עם קולי לכ־29 שיחות יותר מאשר בחודש שלפניו. מרפאה אחת, חודש אחד, דיווח עצמי: לא מדגם ולא מחקר מבוקר.</p>
        </Section>
        <Section heading="איך ממשיכים">
          <p><a href="/industries/dental-clinics">מרפאות שיניים</a>, <a href="/industries/medical-clinics">מרפאות רפואיות</a>, <a href="/pricing">המחירים</a> ו<a href="/start">איך מתחילים</a> (פגישת היכרות חינם).</p>
        </Section>

      </ArticlePage>
    </>
  )
}
