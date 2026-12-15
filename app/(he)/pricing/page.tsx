import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { PricingTable } from "@/components/pricing-table"
import { ANNUAL_PAID_MONTHS, CUSTOM_ABOVE_CALLS, EXTRA_CALL_PRICE, FROM_PRICE, PLANS, nis } from "@/lib/pricing"

const TITLE = "כמה עולה מזכירה וירטואלית AI: מחיר מ-₪790 לחודש"
const DESCRIPTION =
  "מחירון קולי AI: מחיר חודשי קבוע לפי סוג העסק מ-₪790, ודמי הקמה חד־פעמיים. כל המערכת בכל מסלול, חודשיים חינם בתשלום שנתי, בלי תקופת התחייבות. איך נקבע המחיר ואיך להשוות אותו למזכירה אנושית."

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing", languages: { he: "/pricing", en: "/en/pricing", "x-default": "/pricing" } },
  openGraph: { type: "article", locale: "he_IL", url: "/pricing", siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/pricing", section: "מחיר" }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="מחיר"
        title={TITLE}
        lead="קולי AI עולה מחיר חודשי קבוע לפי סוג העסק, מ-₪790 לחודש, ודמי הקמה חד־פעמיים. כל המערכת כלולה בכל מסלול. הדף הזה מציג את המחירים ומסביר מה קובע אותם, כדי שתוכלו להשוות בין הצעות ולא רק בין מספרים."
        location="pricing"
        related={[
          { href: "/compare/human-answering-service", label: "מענה אנושי מול מזכירה AI" },
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI בישראל" },
          { href: "/industries/dental-clinics", label: "מזכירה וירטואלית למרפאת שיניים" },
          { href: "/guides/ai-voice-agent", label: "מה זה סוכן AI קולי" },
        ]}
      >
        <Section heading="מחירי קולי AI">
          <p>
            <strong>
              מחיר חודשי קבוע לפי סוג העסק, ודמי הקמה חד־פעמיים. המחירים בשקלים, לפני מע״מ.
            </strong>{" "}
            בכל מסלול נכללת כל המערכת וכל החיבורים, בדיוק אותו דבר. המסלולים נבדלים רק במחיר
            ובמספר השיחות הכלולות.
          </p>
          <PricingTable
            lang="he"
            labels={{ plan: "מסלול", business: "סוג עסק", monthly: "לחודש", calls: "שיחות כלולות", setup: "הקמה חד־פעמית" }}
          />
          <ul className="flex flex-col gap-2">
            <li>
              <strong>שיחה</strong> היא כל פנייה שנענתה, בטלפון או ב־WhatsApp, ונספרת פעם אחת לכל פונה
              ביום. ספאם ושיחות קצרות מעשר שניות לא נספרים.
            </li>
            <li>
              <strong>מעבר לשיחות הכלולות</strong> כל שיחה נוספת עולה {nis(EXTRA_CALL_PRICE)}. מעל{" "}
              {CUSTOM_ABOVE_CALLS.toLocaleString("en-US")} שיחות בחודש המחיר נקבע בשיחה קצרה.
            </li>
            <li>
              <strong>בלי תקופת התחייבות.</strong> אפשר לסיים בהודעה של 30 יום.
            </li>
          </ul>
        </Section>

        <Section heading="תשלום שנתי">
          <p>
            <strong>משלמים שנה מראש ובוחרים אחד: חודשיים חינם, או הקמה בחינם.</strong> חודשיים חינם
            אומר ששילמתם על {ANNUAL_PAID_MONTHS} חודשים וקיבלתם 12:{" "}
            {PLANS.map((p, i) => (
              <span key={p.id}>
                {i > 0 && ", "}
                {p.name} {nis(p.monthly * ANNUAL_PAID_MONTHS)}
              </span>
            ))}{" "}
            לשנה.
          </p>
        </Section>

        <Section heading="מה כלול בכל מסלול">
          <ul className="flex flex-col gap-2">
            <li>מענה לשיחות טלפון והודעות WhatsApp, 24/7</li>
            <li>עברית, ערבית, רוסית, אנגלית וצרפתית, ומעבר אוטומטי לשפת הפונה</li>
            <li>קביעת תורים, הזזה וביטול ב־Google Calendar או ביומן או ב־CRM שכבר יש לכם, כל החיבורים כלולים</li>
            <li>זיהוי פניות דחופות והתראה לצוות</li>
            <li>תיעוד של כל שיחה ודוח חודשי</li>
            <li>שינויי תסריט כשהשעות, המחירים או השירותים משתנים</li>
            <li>ליווי בהתחלה: תסריט, בסיס ידע, חיבור יומן, כיוונון קול ושיחות בדיקה (זה מה שדמי ההקמה מכסים)</li>
          </ul>
        </Section>

        <Section heading="למה המחיר תלוי בסוג העסק">
          <p>
            המערכת זהה לכולם. מה שמשתנה הוא מה שווה שיחה: שיחה למרפאת שיניים או למשרד עורכי דין היא
            בדרך כלל מטופל או לקוח חדש, ושיחה למסעדה או לבית מרקחת שגרתית יותר. המחיר נגזר מזה ולא
            ממספר התכונות.
          </p>
          <p>
            אם העסק שלכם לא מתאים לאחד הסוגים, או שאתם צריכים כמה סניפים או קווים, המחיר נקבע בשיחה
            קצרה. המחירים מתחילים מ-{nis(FROM_PRICE)} לחודש.
          </p>
        </Section>

        <Section heading="מה יכול לשנות את המחיר">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>כמות השיחות.</strong> בכל מסלול יש תקרה של שיחות בחודש. עסק עם אלף שיחות בחודש
              צריך מסלול אחר מעסק עם מאה.
            </li>
            <li>
              <strong>כמה סניפים או קווים.</strong> לכל אחד צריך תסריט ויומן משלו.
            </li>
          </ul>
        </Section>

        <Section heading="איך להשוות לעלות של מזכירה">
          <p>
            ההשוואה הנכונה היא לא לשכר הברוטו אלא לעלות המעסיק המלאה. כדי לעשות אותה, קחו את
            המספרים של העסק שלכם וחברו:
          </p>
          <ul className="flex flex-col gap-2">
            <li>שכר ברוטו</li>
            <li>תנאים סוציאליים — פנסיה, פיצויים, הבראה</li>
            <li>ימי חופשה ומחלה, והמענה בזמן שהם נלקחים</li>
            <li>זמן ההכשרה והחפיפה, וההכשרה מחדש כשמישהו עוזב</li>
            <li>השעות שאף אחד לא מכסה — ערבים, סופי שבוע וחגים</li>
          </ul>
          <p>
            השורה האחרונה היא לרוב המפתיעה. אם רוב השיחות שלא נענות מגיעות אחרי חמש, מזכירה במשרה
            מלאה לא פותרת אותן בכלל, וההשוואה הכלכלית משתנה לגמרי.
          </p>
          <p>
            כדאי גם לחשב כמה שווה פנייה אחת שנסגרת אצלכם. בעסק שבו לקוח חדש שווה אלפי שקלים, כמה
            פניות בחודש מצדיקות את העלות.
          </p>
        </Section>

        <Section heading="דוגמה לחישוב">
          <p>
            במקום להשוות מחיר חודשי למחיר חודשי, כדאי לתרגם הכול לשאלה אחת: כמה פניות בחודש
            מצדיקות את ההוצאה. החישוב פשוט, ואפשר לעשות אותו על מפית:
          </p>
          <ul className="flex flex-col gap-2">
            <li>כמה שיחות נכנסות מגיעות אליכם בחודש?</li>
            <li>כמה מהן לא נענות היום — בעומס, אחרי שעות העבודה ובסופי שבוע?</li>
            <li>איזה אחוז מהפניות שנענות הופכות ללקוח בפועל?</li>
            <li>כמה שווה לקוח אחד לעסק, בפנייה ראשונה או לאורך זמן?</li>
          </ul>
          <p>
            הכפלה של שלושת האחרונים נותנת את ההכנסה שמתפספסת היום. אם המספר הזה גדול מהעלות
            החודשית, ההחלטה כבר לא באמת על המחיר. אם הוא קטן ממנה, עדיף לדעת את זה לפני שמתחילים,
            ואנחנו נעדיף להגיד לכם את זה בשיחה.
          </p>
          <p>
            שימו לב ששתי השאלות הראשונות הן מדידות. רוב העסקים מופתעים מהתשובה לשנייה, כי שיחה
            שלא נענתה לא משאירה זכר בשום מקום.
          </p>
        </Section>

        <Section heading="מה לשאול כל ספק לפני שחותמים">
          <ul className="flex flex-col gap-3">
            <li>
              <strong>יש עלות הקמה?</strong> ואם כן, מה היא כוללת.
            </li>
            <li>
              <strong>איך נמדד השימוש?</strong> לפי דקות, לפי שיחות או לפי חבילה — ומה קורה בחריגה.
            </li>
            <li>
              <strong>יש תקופת התחייבות?</strong> ואיך מסיימים.
            </li>
            <li>
              <strong>מה קורה למידע שלכם בסיום?</strong> שאלה שרוב הספקים לא עונים עליה מיוזמתם.
              אצלנו התשובה מפורטת ב<a href="/privacy">מדיניות הפרטיות</a>.
            </li>
            <li>
              <strong>שינוי תסריט עולה כסף?</strong> עסק משנה שעות, מחירים ושירותים כל הזמן.
            </li>
            <li>
              <strong>מה קורה כשהמערכת לא מבינה?</strong> ספק שאין לו תשובה טובה לשאלה הזאת שווה
              פחות ממה שהוא נשמע בדמו.
            </li>
          </ul>
        </Section>

        <Section heading="מה לא נכנס למחיר">
          <p>
            עלויות הטלפוניה עצמן — מספר, דקות שיחה — הן נפרדות ותלויות בספק שלכם.
          </p>
          <p>
            וכדאי לומר את זה במפורש: קולי מטפלת בשיחות, לא בטיפול עצמו. ב<a href="/terms">תנאי
            השימוש</a> מפורט מה השירות לא עושה, כולל העובדה שהוא אינו שירות חירום.
          </p>
        </Section>
      </ArticlePage>
    </>
  )
}
