import type { Metadata } from "next"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { FinalCta } from "@/components/final-cta"
import { PricingView, type PricingCopy } from "@/components/pricing-view"
import { articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"
import { CUSTOM_ABOVE_CALLS, EXTRA_CALL_PRICE, FROM_PRICE, nis, pricingJsonLd } from "@/lib/pricing"

const TITLE = "כמה עולה מזכירה וירטואלית AI: מחיר מ-₪790 לחודש"
const DESCRIPTION =
  "מחירון קולי AI: מחיר חודשי קבוע לפי סוג העסק מ-₪790, ודמי הקמה חד־פעמיים. כל המערכת בכל מסלול, חודשיים חינם בתשלום שנתי, בלי תקופת התחייבות. איך נקבע המחיר ואיך להשוות אותו למזכירה אנושית."
const UPDATED = guideUpdated("/pricing")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing", languages: { he: "/pricing", en: "/en/pricing", "x-default": "/pricing" } },
  openGraph: { type: "article", locale: "he_IL", url: "/pricing", siteName: "קולי AI", title: TITLE, description: DESCRIPTION },
}

const COPY: PricingCopy = {
  lang: "he",
  eyebrow: "מחיר",
  title: (
    <>
      מחיר אחד ברור.
      <br />
      <span className="italic text-accent">כל המערכת כלולה.</span>
    </>
  ),
  lead: `מחיר חודשי קבוע לפי סוג העסק, מ-${nis(FROM_PRICE)} לחודש, ודמי הקמה חד־פעמיים. בכל מסלול אותה מערכת בדיוק ואותם חיבורים. ההבדל הוא רק במחיר ובמספר השיחות הכלולות.`,
  updated: (
    <>
      עודכן <time dateTime={UPDATED}>{new Date(`${UPDATED}T00:00:00Z`).toLocaleDateString("he-IL", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time>
    </>
  ),
  chips: ["בלי תקופת התחייבות", "המחירים לפני מע״מ", "מענה 24/7 בטלפון וב־WhatsApp"],
  plansEyebrow: "מסלולים",
  perMonth: "לחודש",
  callsLabel: "שיחות כלולות בחודש",
  setupLabel: "הקמה חד־פעמית",
  setupNote: "ההקמה כוללת תסריט, בסיס ידע, חיבור יומן, כיוונון קול ושיחות בדיקה.",
  planCta: "דברו איתנו ב־WhatsApp",
  planFootnote: `שיחה נוספת מעבר לשיחות הכלולות עולה ${nis(EXTRA_CALL_PRICE)}. מעל ${CUSTOM_ABOVE_CALLS.toLocaleString("en-US")} שיחות בחודש, או כמה סניפים וקווים, המחיר נקבע בשיחה קצרה.`,
  annual: {
    eyebrow: "תשלום שנתי",
    title: "שנה מראש, ובוחרים הטבה",
    lead: "בתשלום שנתי מראש אפשר לבחור אחת משתי ההטבות.",
    optionA: "חודשיים חינם: משלמים על 10 חודשים ומקבלים 12",
    optionB: "הקמה בחינם",
    perYear: "לשנה",
    plan: "חודשיים חינם",
  },
  included: {
    eyebrow: "מה כלול",
    title: "בכל מסלול, הכול כלול.",
    items: [
      { icon: "phone", title: "מענה 24/7", text: "שיחות טלפון והודעות WhatsApp, גם בערבים, בסופי שבוע ובחגים." },
      { icon: "languages", title: "חמש שפות", text: "עברית, ערבית, רוסית, אנגלית וצרפתית, ומעבר אוטומטי לשפת הפונה." },
      { icon: "calendar", title: "יומן וחיבורים", text: "קביעת תורים, הזזה וביטול ב־Google Calendar או ביומן או ב־CRM שכבר יש לכם. כל החיבורים כלולים." },
      { icon: "urgent", title: "פניות דחופות", text: "זיהוי מקרים דחופים והתראה לצוות." },
      { icon: "log", title: "תיעוד ודוח", text: "תיעוד של כל שיחה ודוח חודשי." },
      { icon: "script", title: "שינויי תסריט", text: "כשהשעות, המחירים או השירותים משתנים." },
      { icon: "onboarding", title: "ליווי בהתחלה", text: "תסריט, בסיס ידע, חיבור יומן, כיוונון קול ושיחות בדיקה. זה מה שדמי ההקמה מכסים." },
      { icon: "whatsapp", title: "WhatsApp באותה מערכת", text: "טלפון והודעות באותו מקום, באותו תיעוד." },
    ],
  },
  counted: {
    eyebrow: "איך סופרים",
    title: "פשוט לספור, פשוט להבין.",
    items: [
      {
        title: "מהי שיחה",
        text: "כל פנייה שנענתה, בטלפון או ב־WhatsApp, פעם אחת לכל פונה ביום. ספאם ושיחות קצרות מעשר שניות לא נספרים.",
      },
      {
        title: "מעבר לשיחות הכלולות",
        text: `כל שיחה נוספת עולה ${nis(EXTRA_CALL_PRICE)}. מעל ${CUSTOM_ABOVE_CALLS.toLocaleString("en-US")} שיחות בחודש המחיר נקבע בשיחה קצרה.`,
      },
      { title: "בלי התחייבות", text: "אפשר לסיים בהודעה של 30 יום." },
    ],
  },
  why: {
    eyebrow: "למה לפי סוג עסק",
    title: "המערכת זהה. מה ששווה שיחה, לא.",
    paragraphs: [
      "המערכת זהה לכולם. מה שמשתנה הוא מה שווה שיחה: שיחה למרפאת שיניים או למשרד עורכי דין היא בדרך כלל מטופל או לקוח חדש, ושיחה למסעדה או לבית מרקחת שגרתית יותר. המחיר נגזר מזה ולא ממספר התכונות.",
      `אם העסק שלכם לא מתאים לאחד הסוגים, או שאתם צריכים כמה סניפים או קווים, המחיר נקבע בשיחה קצרה. המחירים מתחילים מ-${nis(FROM_PRICE)} לחודש.`,
    ],
  },
  compare: {
    eyebrow: "השוואה",
    title: "איך להשוות למזכירה",
    intro: "ההשוואה הנכונה היא לא לשכר הברוטו אלא לעלות המעסיק המלאה. קחו את המספרים של העסק שלכם וחברו:",
    items: [
      "שכר ברוטו",
      "תנאים סוציאליים: פנסיה, פיצויים, הבראה",
      "ימי חופשה ומחלה, והמענה בזמן שהם נלקחים",
      "זמן ההכשרה והחפיפה, וההכשרה מחדש כשמישהו עוזב",
      "השעות שאף אחד לא מכסה: ערבים, סופי שבוע וחגים",
    ],
    outro:
      "השורה האחרונה היא לרוב המפתיעה. אם רוב השיחות שלא נענות מגיעות אחרי חמש, מזכירה במשרה מלאה לא פותרת אותן בכלל, וההשוואה הכלכלית משתנה לגמרי.",
    exampleTitle: "דוגמה לחישוב",
    exampleIntro: "במקום להשוות מחיר חודשי למחיר חודשי, תרגמו הכול לשאלה אחת: כמה פניות בחודש מצדיקות את ההוצאה.",
    questions: [
      "כמה שיחות נכנסות מגיעות אליכם בחודש?",
      "כמה מהן לא נענות היום: בעומס, אחרי שעות העבודה ובסופי שבוע?",
      "איזה אחוז מהפניות שנענות הופכות ללקוח בפועל?",
      "כמה שווה לקוח אחד לעסק, בפנייה ראשונה או לאורך זמן?",
    ],
    exampleOutro:
      "הכפלה של שלושת האחרונים נותנת את ההכנסה שמתפספסת היום. אם המספר הזה גדול מהעלות החודשית, ההחלטה כבר לא באמת על המחיר. אם הוא קטן ממנה, עדיף לדעת את זה לפני שמתחילים, ואנחנו נעדיף להגיד לכם את זה בשיחה.",
  },
  ask: {
    eyebrow: "לפני שחותמים",
    title: "מה לשאול כל ספק.",
    items: [
      { q: "יש עלות הקמה?", a: "ואם כן, מה היא כוללת. אצלנו ההקמה חד־פעמית ומפורטת למעלה, ובתשלום שנתי אפשר לבחור להקמה בחינם." },
      { q: "איך נמדד השימוש?", a: `לפי דקות, לפי שיחות או לפי חבילה, ומה קורה בחריגה. אצלנו לפי שיחות, וכל שיחה נוספת עולה ${nis(EXTRA_CALL_PRICE)}.` },
      { q: "יש תקופת התחייבות?", a: "ואיך מסיימים. אצלנו אין תקופת התחייבות, ואפשר לסיים בהודעה של 30 יום." },
      {
        q: "מה קורה למידע שלכם בסיום?",
        a: (
          <>
            שאלה שרוב הספקים לא עונים עליה מיוזמתם. אצלנו התשובה מפורטת ב<a href="/privacy" className="text-accent underline-offset-4 hover:underline">מדיניות הפרטיות</a>.
          </>
        ),
      },
      { q: "שינוי תסריט עולה כסף?", a: "עסק משנה שעות, מחירים ושירותים כל הזמן. אצלנו שינויי תסריט כלולים בכל מסלול." },
      { q: "מה קורה כשהמערכת לא מבינה?", a: "ספק שאין לו תשובה טובה לשאלה הזאת שווה פחות ממה שהוא נשמע בדמו. כדאי לבדוק את זה בשיחת ניסיון." },
    ],
  },
  notIncluded: {
    title: "מה לא נכנס למחיר",
    text: (
      <>
        <p>עלויות הטלפוניה עצמן, מספר ודקות שיחה, הן נפרדות ותלויות בספק שלכם.</p>
        <p>
          וכדאי לומר את זה במפורש: קולי מטפלת בשיחות, לא בטיפול עצמו. ב<a href="/terms">תנאי השימוש</a> מפורט מה השירות
          לא עושה, כולל העובדה שהוא אינו שירות חירום.
        </p>
      </>
    ),
  },
}

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({ title: TITLE, description: DESCRIPTION, path: "/pricing", section: "מחיר", published: UPDATED, modified: UPDATED }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingJsonLd("https://koli-ai.com/pricing", "Koli AI virtual receptionist", "Fixed monthly price by business type, plus a one-off setup fee. The same full system in every plan.")) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:rounded-lg focus:bg-pure focus:px-4 focus:py-2 focus:text-void"
      >
        דלג לתוכן הראשי
      </a>
      <Nav />
      <main id="main">
        <PricingView c={COPY} />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
