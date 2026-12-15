import type { BlogPost } from "./blog"

export const BLOG_EN: BlogPost[] = [
  {
    slug: "cancel-call-forwarding",
    published: "2026-12-16",
    updated: "2026-12-16",
    title: "How to Cancel Call Forwarding on a Phone",
    description: "How to cancel call forwarding on a mobile: the standard cancel code, how to check it worked, and what to do on a landline or switchboard.",
    lead: "Call forwarding left switched on is a common reason customers cannot reach you. Here is how to cancel it and check it is really off.",
    sections: [
      {
        heading: "Cancelling on a mobile",
        paras: ["Most mobile lines support standard GSM codes. To cancel, dial the code and press call:"],
        steps: ["Cancel all forwarding: ##002#", "Cancel forwarding when unanswered: ##61#", "Cancel forwarding when busy: ##67#", "Cancel unconditional forwarding: ##21#"],
      },
      { heading: "How to check it is off", paras: ["Call your number from another phone and check it rings on yours. Also check with the line busy, because busy forwarding is cancelled separately."] },
      { heading: "Landline or switchboard", paras: ["On a landline or switchboard, forwarding is set with the provider or in the switchboard settings, and the codes differ. Check with your provider."] },
      { heading: "If you forwarded to an AI receptionist", paras: ["Cancelling forwarding puts the line back to normal, with no commitment. <a href=\"/en/guides/call-forwarding\">This is how forwarding to an AI receptionist works</a>."] },
    ],
  },
  {
    slug: "call-forwarding-no-answer",
    published: "2026-12-16",
    updated: "2026-12-16",
    title: "Call Forwarding When No Answer: How to Set It Up and When to Use It",
    description: "What no-answer call forwarding is, the standard mobile code to set it, and how it differs from unconditional and busy forwarding.",
    lead: "No-answer forwarding sends only the calls you did not pick up, so calls your team answers stay with the team.",
    sections: [
      { heading: "What it does", paras: ["After a few rings with no answer, the call goes to the number you set: voicemail, another mobile or an AI receptionist. The customer keeps dialling the business number they know."] },
      { heading: "How to set it on a mobile", paras: ["With the standard GSM code: <code>**61*number#</code>, then call. To check the status: <code>*#61#</code>. To cancel: <code>##61#</code>."] },
      { heading: "No answer or busy", paras: ["No-answer forwarding does not catch a call that arrives while you are already on another. For that, also set busy forwarding (<code>**67*number#</code>). Most businesses use both."] },
      { heading: "Common mistakes", paras: ["A wrong destination number, forwarding left on after a holiday, and landlines whose codes differ. Make a test call after every change."] },
    ],
  },
  {
    slug: "business-voicemail-greeting-examples",
    published: "2026-12-16",
    updated: "2026-12-16",
    title: "Business Voicemail Greeting: Examples and What to Include",
    description: "Examples of a business voicemail greeting, what it should contain, and why a long greeting lowers the chance anyone leaves a message.",
    lead: "A good voicemail greeting is short, says what to do, and promises something you can keep.",
    sections: [
      { heading: "What to include", paras: ["The business name, what the caller should leave (name, number, reason for calling) and when you will call back. Do not promise a time you cannot meet."] },
      { heading: "A short example", paras: ["&quot;Hello, you have reached [business name]. No one can take your call right now. Please leave your name, number and a brief message, and we will get back to you by the end of the next working day. Thank you.&quot;"] },
      { heading: "What to avoid", paras: ["A long greeting listing every service, or one with no clear instruction. Callers hang up before the beep."] },
      { heading: "The alternative", paras: ["Voicemail only brings back an enquiry if the caller is willing to leave a message. An AI receptionist answers the call, collects the details and books the appointment. <a href=\"/en/guides/ai-phone-answering\">This is how it works</a>."] },
    ],
  },
  {
    slug: "after-hours-calls",
    published: "2026-12-16",
    updated: "2026-12-16",
    title: "After-Hours Calls: What to Do With Them",
    description: "What happens to calls that arrive outside business hours, four ways to handle them, and when automated answering makes sense.",
    lead: "Some enquiries arrive in the evening, at the weekend or on a holiday, when no one answers. There are several ways to handle them.",
    sections: [
      { heading: "Four ways", paras: ["Voicemail, a human answering service out of hours, forwarding to the owner's mobile, and an AI receptionist. Each has trade-offs, and the choice depends on the number of calls and the type of business."] },
      { heading: "When voicemail is not enough", paras: ["When the caller needs an appointment, an answer or has an urgent matter, and will not wait until morning. In those businesses a missed call is usually a customer who went to a competitor."] },
      { heading: "What to check before choosing", paras: ["How many calls come outside hours, how many are urgent, and what each option costs. You can estimate this with the <a href=\"/en/missed-calls-calculator\">missed-calls calculator</a>."] },
    ],
  },
]
