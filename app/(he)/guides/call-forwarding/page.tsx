import type { Metadata } from "next"
import { ArticlePage, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/guides/call-forwarding"
const TITLE = "איך מפנים את קו העסק לפקידת קבלה AI"
const DESCRIPTION =
  "איך מפנים שיחות של העסק לפקידת קבלה AI: סוגי הפניה, קודי GSM סטנדרטיים, קו נייח, בדיקה וביטול."
const UPDATED = guideUpdated("/guides/call-forwarding")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/call-forwarding", en: "/en/guides/call-forwarding", "x-default": "/guides/call-forwarding" } },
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
        lead="הפניית קו היא כל מה שצריך כדי שקולי תענה לשיחות שלכם. המדריך הזה מסביר את האפשרויות ואיך בודקים שזה עובד."
        location="guide-call-forwarding"
        related={[
          { href: "/pricing", label: "כמה עולה מזכירה וירטואלית AI" },
          { href: "/start", label: "איך מתחילים" },
          { href: "/guides/ai-phone-answering", label: "מענה טלפוני AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>כדי שקולי תענה לשיחות העסק, מפנים אליה את הקו: כל שיחה, שיחה שלא נענתה או שיחה כשהקו תפוס. ההפניה נקבעת אצל חברת הטלפון או במכשיר, והיא לא משנה את המספר שהלקוחות מכירים.</strong></p>
        </Section>
        <Section heading="שלושה סוגי הפניה">
          <p>הפניה מלאה מעבירה כל שיחה. הפניה כשאין מענה מעבירה רק שיחה שלא נענתה אחרי כמה צלצולים. הפניה כשהקו תפוס מעבירה שיחה שמגיעה כשאתם כבר בשיחה. רוב העסקים בוחרים הפניה כשאין מענה וכשהקו תפוס, כך ששיחות שהצוות עונה עליו נשארות אצלו.</p>
        </Section>
        <Section heading="קודי הפניה סטנדרטיים בסלולר">
          <p>במרבית הקווים הסלולריים עובדים קודי GSM סטנדרטיים. מקלידים את הקוד, את מספר היעד ו־# ולוחצים חיוג:</p>
          <ol className="mt-4 list-decimal space-y-2 ps-6">
            <li>הפניה מלאה: <code>**21*מספר#</code></li>
            <li>הפניה כשאין מענה: <code>**61*מספר#</code></li>
            <li>הפניה כשהקו תפוס: <code>**67*מספר#</code></li>
            <li>ביטול כל ההפניות: <code>##002#</code></li>
          </ol>
        </Section>
        <Section heading="קו נייח או מרכזייה">
          <p>בקו נייח או במרכזיה, ההפניה מוגדרת בדרך כלל אצל הספק או בהגדרות המרכזייה, והקודים שונים. כדאי לבדוק מול הספק שלכם. אנחנו נעבור על זה איתכם בפגישת ההיכרות ונוודא שההפניה עובדת לפני שעולים.</p>
        </Section>
        <Section heading="איך בודקים שזה עובד">
          <p>מתקשרים למספר העסק ממכשיר אחר, לא עונים, ובודקים שקולי עונה. עושים את זה גם כשהקו תפוס. בודקים גם שביטול ההפניה עובד, כדי שתמיד תוכלו לחזור לקו הרגיל.</p>
        </Section>
        <Section heading="שאלות נפוצות">
          <p>האם ההפניה עולה כסף? זה תלוי בחבילה ובספק. בחלק מהחבילות שיחה מופנית נחשבת שיחה יוצאת, ולכן כדאי לבדוק. האם הלקוח רואה מספר אחר? בדרך כלל לא, הוא מתקשר למספר העסק שהוא מכיר. מה אם רוצים לבטל? מבטלים את ההפניה והקו חוזר לעבוד כרגיל, בלי התחייבות.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
