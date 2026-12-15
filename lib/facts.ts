import { FROM_PRICE, PLANS, nis } from "./pricing"
import { PHONE_DISPLAY } from "./contact"

const prices = PLANS.map((p) => `${p.name} ${nis(p.monthly)}`).join(", ")

/** The quotable specifics about Koli, shared by the "at a glance" tables. One source for both languages. */
export const FACTS_EN: [string, string][] = [
  ["What it is", "A Hebrew-first AI receptionist that answers business phone calls and WhatsApp messages."],
  ["Hours", "24/7, including evenings, weekends and holidays."],
  ["Languages", "Hebrew, Arabic, Russian, English and French, switching to the caller's language mid-call."],
  ["Booking", "Books, moves and cancels appointments in Google Calendar or the calendar or CRM you already use. Every integration is included."],
  ["Urgent cases", "Flags urgent enquiries and passes them to your team with an alert."],
  ["Records", "Every call is logged, with a monthly report."],
  ["Pricing", `Fixed monthly price by business type, from ${nis(FROM_PRICE)} (${prices}), plus a one-off setup fee. The same full system in every plan. Two months free, or setup waived, when paid annually.`],
  ["Commitment", "None. You can end it with 30 days' notice."],
  ["Getting started", `There is no online checkout. Plan, price and setup are agreed in a short, free intro meeting (WhatsApp or phone ${PHONE_DISPLAY}), with no commitment.`],
  ["Not for", "Emergency services, medical or legal advice, outbound sales calls, or businesses outside Israel."],
]

export const FACTS_HE: [string, string][] = [
  ["מה זה", "פקידת קבלה AI בעברית שעונה לשיחות טלפון ולהודעות WhatsApp של העסק."],
  ["שעות", "24/7, כולל ערבים, סופי שבוע וחגים."],
  ["שפות", "עברית, ערבית, רוסית, אנגלית וצרפתית, ומעבר אוטומטי לשפת הפונה באמצע השיחה."],
  ["קביעת תורים", "קובעת, מזיזה ומבטלת תורים ב־Google Calendar או ביומן או ב־CRM שכבר יש לכם. כל החיבורים כלולים."],
  ["פניות דחופות", "מזהה פניות דחופות ומעבירה אותן לצוות עם התראה."],
  ["תיעוד", "כל שיחה מתועדת, ויש דוח חודשי."],
  ["מחיר", `מחיר חודשי קבוע לפי סוג העסק, מ-${nis(FROM_PRICE)} (${prices}), ודמי הקמה חד־פעמיים. אותה מערכת מלאה בכל מסלול. בתשלום שנתי: חודשיים חינם או הקמה בחינם.`],
  ["התחייבות", "אין. אפשר לסיים בהודעה של 30 יום."],
  ["איך מתחילים", `אין רכישה באתר. מסלול, מחיר והקמה מסכמים בפגישת היכרות קצרה וחינם (WhatsApp או טלפון ${PHONE_DISPLAY}), ללא התחייבות.`],
  ["לא מתאים ל", "שירותי חירום, ייעוץ רפואי או משפטי, שיחות מכירה יוצאות, ועסקים מחוץ לישראל."],
]
