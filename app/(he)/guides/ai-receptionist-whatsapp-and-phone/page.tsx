import type { Metadata } from "next"
import { ArticlePage, FactTable, Section, articleJsonLd } from "@/components/article-page"
import { guideUpdated } from "@/lib/guides"
import { FACTS_HE } from "@/lib/facts"

const PATH = "/guides/ai-receptionist-whatsapp-and-phone"
const TITLE = "מזכירה וירטואלית AI שעונה לטלפון וגם ל־WhatsApp"
const DESCRIPTION =
  "איך מזכירה וירטואלית AI עונה גם לשיחות טלפון וגם להודעות WhatsApp באותה מערכת, מה ההבדל בין הערוצים ומה לבדוק אצל כל ספק."
const UPDATED = guideUpdated("/guides/ai-receptionist-whatsapp-and-phone")

export const metadata: Metadata = {
  title: `${TITLE} | קולי AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/ai-receptionist-whatsapp-and-phone", en: "/en/guides/ai-receptionist-whatsapp-and-phone", "x-default": "/guides/ai-receptionist-whatsapp-and-phone" } },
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
        lead="מזכירה AI אחת, שני ערוצים: שיחות טלפון והודעות WhatsApp, עם יומן ותיעוד משותפים."
        location="whatsapp-phone"
        related={[
          { href: "/guides/whatsapp-ai-bot", label: "בוט וואטסאפ עם AI" },
          { href: "/guides/ai-phone-answering", label: "מענה טלפוני AI" },
          { href: "/compare/ai-receptionist-israel", label: "השוואת מזכירות AI" },
        ]}
      >
        <Section heading="התשובה הקצרה">
          <p><strong>כן, קולי עונה גם לשיחות טלפון וגם להודעות WhatsApp, באותה מערכת.</strong> זה אומר שאותם כללים, אותו יומן ואותו תיעוד משרתים את שני הערוצים, ושפת הפונה מזוהה בשניהם.</p>
        </Section>
        <Section heading="בקצרה">
          <FactTable rows={FACTS_HE} />
        </Section>
        <Section heading="מה ההבדל בין הערוצים">
          <ul className="flex flex-col gap-3">
            <li><strong>טלפון.</strong> הלקוח מדבר, המערכת עונה בקול, קובעת תור ומעבירה לצוות מה שדורש אדם.</li>
            <li><strong>WhatsApp.</strong> הלקוח כותב, המערכת מבינה, שואלת מה שחסר ופועלת, למשל קובעת תור.</li>
            <li><strong>משותף.</strong> יומן אחד, תיעוד אחד, וזיהוי פניות דחופות בשני הערוצים.</li>
          </ul>
        </Section>
        <Section heading="למה זה חשוב">
          <p>לקוחות שונים בוחרים ערוצים שונים. חלק מתקשרים, וחלק כותבים כשנוח להם. מערכת שמטפלת רק בערוץ אחד משאירה את השני בלי מענה. לעומת זאת, <a href="/guides/whatsapp-ai-bot">בוט WhatsApp בלבד</a> לא עונה לשיחה.</p>
        </Section>
        <Section heading="מה לבדוק אצל כל ספק">
          <p>בדקו אם WhatsApp הוא מענה ללקוחות או רק סיכום שנשלח אליכם. לא כל השירותים עושים את שניהם: <a href="/compare/ai-receptionist-israel">השוואת מזכירות AI בישראל</a>.</p>
        </Section>
        <Section heading="איך מתחילים">
          <p>אין רכישה באתר. מתחילים בפגישת היכרות חינם: <a href="/start">איך מתחילים</a>, ו<a href="/pricing">המחירים</a>.</p>
        </Section>

      </ArticlePage>
    </>
  )
}
