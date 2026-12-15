import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/compare/best-ai-receptionists-israel"
const TITLE = "מזכירה וירטואלית AI בישראל: שמונה שירותים לבדיקה (2026)"
const DESCRIPTION =
  "רשימת שמונה שירותי מזכירה וירטואלית AI בישראל לפי מה שכל חברה מפרסמת: שפות, WhatsApp, יומן, מחיר וניסיון חינם. הרשימה אלפביתית ולא דירוג."
const UPDATED = guideUpdated("/compare/best-ai-receptionists-israel")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/compare/best-ai-receptionists-israel", en: "/en/compare/best-ai-receptionists-israel", "x-default": "/compare/best-ai-receptionists-israel" } },
  openGraph: { type: "article", locale: "he_IL", url: PATH, siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: PATH, section: "רשימה", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <ArticlePage
        updated={UPDATED}
        eyebrow="רשימה"
        title={TITLE}
        lead="שמונה שירותי מזכירה וירטואלית AI שעונים בעברית, לפי מה שכל חברה מפרסמת, עם מי מתאים למי."
        location="best-list"
        related={[
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI" },
          { href: "/guides/ai-receptionist-checklist", label: "מה לבדוק לפני שבוחרים" },
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>אין שירות אחד שהוא הטוב ביותר לכולם.</strong> אם חשוב מחיר מפורסם נמוך, בדקו את Onimli, Sinwan ו־מזכירה. אם חשוב מענה גם בטלפון וגם ב־WhatsApp באותה מערכת, ובכמה שפות, בדקו את קולי. אם חשוב ניסיון חינם בשירות עצמי, Genie ו־MR.BOT מפרסמים 7 ימי ניסיון. בכל מקרה, בדקו את מה שחשוב לכם באתר של הספק. הרשימה אלפביתית, לא דירוג.</p>
        </Section>
        <Section heading="שמונה שירותים, לפי מה שכל חברה מפרסמת">
          <p>כל שורה היא מה שהחברה עצמה כתבה באתר שלה בתאריך הבדיקה. &quot;לא מצוין&quot; אומר שלא מצאנו, לא שאין. מחירים ותכונות משתנים, ולכן בדקו באתר של כל ספק לפני החלטה. את הרשימה כותבת קולי AI, אחד מהשירותים בה.</p>
          <ol className="flex list-decimal flex-col gap-3 ps-5">
            <li><strong>Genie.</strong> עברית; מענה ללקוחות ב־WhatsApp; סנכרון יומנים וחיבור ל־CRM. תוכניות של ₪179 / ₪549 / ₪3,599 לחודש ו־7 ימי ניסיון. (נבדק 3.10.2026)</li>
            <li><strong>Inverra.</strong> תעריף לדקה של ₪0.58 עד ₪0.87 לפי החבילה, דקה מינימום לשיחה שנענתה; יומן, WhatsApp ואינטגרציות; דמו חי בעברית. (נבדק 16.12.2026)</li>
            <li><strong>MR.BOT.</strong> עברית; סיכומי שיחה לבעל העסק ב־WhatsApp; קביעת תורים ביומן. מ־₪199 לחודש, 7 ימים ו־50 דקות ניסיון בלי כרטיס אשראי. (נבדק 3.10.2026)</li>
            <li><strong>Onimli.</strong> מ־₪29 לחודש + מע״מ ל־10 דקות, שבוע ראשון ₪20 + מע״מ; אישור ותזכורת ב־WhatsApp ללקוח; Google Calendar, CRM ו־webhooks. (נבדק 16.12.2026)</li>
            <li><strong>Sinwan.</strong> תשלום לפי דקת שיחה מיתרה שנטענת מראש, חבילות מ־₪199 ובלי מנוי; עברית, אנגלית ועוד; בודקת יומן וקובעת. (נבדק 16.12.2026)</li>
            <li><strong>Toveya.</strong> עברית ואנגלית עם מעבר ביניהן באותה שיחה; קביעה ביומן וסיכום שיחה ל־WhatsApp או למייל; שיחת דמו חינם. המחיר לא מצוין בעמוד שקראנו. (נבדק 16.12.2026)</li>
            <li><strong>מזכירה.</strong> עברית, אנגלית, ספרדית, ערבית ורוסית עם זיהוי אוטומטי; Google או Outlook, CRM, Slack ו־Teams; ₪39.90 (300 דק׳) / ₪99 (1,000 דק׳) / ₪149 (3,000 דק׳) לחודש. (נבדק 3.10.2026)</li>
            <li><strong>קולי AI (אנחנו).</strong> עונה בטלפון וב־WhatsApp באותה מערכת; עברית, ערבית, רוסית, אנגלית וצרפתית; מזהה פניות דחופות; מחיר חודשי קבוע לפי סוג העסק מ־₪790 ודמי הקמה. אין ניסיון בשירות עצמי: מתחילים בפגישת היכרות חינם.</li>
          </ol>
        </Section>
        <Section heading="איך לבחור: חמש שאלות">
          <ul className="flex flex-col gap-3">
            <li><strong>מה יותר חשוב, מחיר או שירות מלא?</strong> תעריף לדקה זול כשיש מעט שיחות, וחודשי קבוע צפוי כשיש הרבה.</li>
            <li><strong>איזה ערוצים צריך?</strong> רק טלפון, או גם WhatsApp.</li>
            <li><strong>כמה שפות?</strong> אם יש לקוחות בערבית או ברוסית, בדקו שהן נתמכות בפועל ולא רק כתובות בעמוד.</li>
            <li><strong>איך קובעים תורים?</strong> איזה יומן או CRM מחובר.</li>
            <li><strong>מה קורה בפנייה דחופה או כשהמערכת לא יודעת?</strong> האם היא מעבירה לאדם.</li>
          </ul>
          <p>הצ׳קליסט המלא: <a href="/guides/ai-receptionist-checklist">מה לבדוק לפני שבוחרים מזכירה AI</a>.</p>
        </Section>
        <Section heading="פרטים נוספים">
          <p>השוואה מפורטת בטבלה: <a href="/compare/ai-receptionist-israel">השוואת מזכירות AI בישראל</a>. מחירי קולי: <a href="/pricing">כמה זה עולה</a>. איך מתחילים: <a href="/start">איך מתחילים</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
