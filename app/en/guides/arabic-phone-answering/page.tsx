import type { Metadata } from "next"
import { ArticlePage, Dialogue, InLanguage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/arabic-phone-answering"
const TITLE = "Phone Answering in Arabic for Businesses"
const DESCRIPTION =
  "How to answer the phone and WhatsApp in Arabic: the difference between a business in the Arab community and a business with Arabic-speaking customers, spoken versus literary Arabic, and what to check before choosing a solution."
const UPDATED = guideUpdated("/guides/arabic-phone-answering")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/arabic-phone-answering", en: PATH, "x-default": "/guides/arabic-phone-answering" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function ArabicPhoneAnsweringGuide() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: TITLE,
              description: DESCRIPTION,
              path: PATH,
              section: "Guide",
              published: UPDATED,
              modified: UPDATED,
            }),
          ),
        }}
      />
      <ArticlePage
        eyebrow="Guide"
        title={TITLE}
        lead="A customer who calls in Arabic and hears an answer in their own language feels expected. A customer who hears only Hebrew won't always try again. This page explains how to answer in Arabic, and why &quot;in Arabic&quot; is only half the question."
        location="guide-arabic"
        related={[
          { href: "/en/guides/russian-phone-answering", label: "Phone answering in Russian" },
          { href: "/en/industries/medical-clinics", label: "AI reception desk for a clinic" },
          { href: "/en/compare/human-answering-service", label: "Human answering versus AI receptionist" },
        ]}
      >
        <Section heading="The short answer">
          <p>
            <strong>
              Good phone answering in Arabic is answering in the spoken Arabic your customers actually speak, not in
              literary Arabic, and with the ability to understand Hebrew mixed into the middle of a sentence.
            </strong>{" "}
            It can be provided by an Arabic-speaking employee, an answering service with Arabic-speaking agents, or an AI system
            that recognises the language and switches to it. With each option, the important check is how it sounds to a
            real customer, not how it sounds in a demo.
          </p>
        </Section>

        <Section heading="Two kinds of business, two needs">
          <ul className="flex flex-col gap-4">
            <li>
              <strong>A business in the Arab community.</strong> Most customers speak Arabic, and it is the default language.
              Hebrew is the secondary language, for Jewish customers, suppliers and offices. Here answering in Arabic is
              the service itself, and it has to be at least as good as a local receptionist.
            </li>
            <li>
              <strong>A business with Arabic-speaking customers.</strong> A clinic, a law office or a pharmacy where most
              customers speak Hebrew and some speak Arabic. Here Arabic is a service that stops a customer
              going elsewhere, and the main question is whether someone answers in Arabic at every hour, or only when the employee
              who speaks Arabic is on shift.
            </li>
          </ul>
          <p>
            It&apos;s worth knowing which of the two you belong to before you compare offers, because it changes what matters to check.
          </p>
        </Section>

        <Section heading="Spoken Arabic, not literary">
          <p>
            Almost everyone who calls a business speaks local spoken Arabic, not the literary Arabic of the news. An answer
            in fully literary Arabic sounds formal and distant, a bit like a receptionist answering in the Hebrew of a law book.
          </p>
          <p>And there are several more things that good answering has to cope with:</p>
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Hebrew inside Arabic.</strong> &quot;
              <bdi dir="rtl">بدي أحجز tor عند الدكتور</bdi>&quot; is a normal sentence. Words like appointment,
              health fund, referral and insurance often arrive in Hebrew, and they are exactly the important words in the call.
            </li>
            <li>
              <strong>Arabic in Latin letters on WhatsApp.</strong> Many people write Arabic
              in Latin letters and numbers, for example{" "}
              <bdi dir="ltr" className="font-mono">
                bdi a7jez dor
              </bdi>
              . A WhatsApp answering service that doesn&apos;t understand this will miss a large share of the written enquiries.
            </li>
            <li>
              <strong>Names.</strong> An Arabic name said on the phone has to be entered in the calendar so that the staff recognise
              the customer when they arrive.
            </li>
            <li>
              <strong>Hours and days.</strong> Different opening hours on holidays, in the month of Ramadan or on Fridays
              must be defined in advance, otherwise the answering will give the wrong hours exactly in the busy periods.
            </li>
          </ul>
        </Section>

        <Section heading="An example: what a call in spoken Arabic sounds like">
          <p>
            The difference between good and bad answering in Arabic can be heard in the first sentence. In this example the caller speaks spoken
            Arabic and mixes in Hebrew words, and the answers stay at the same register, not the Arabic of a news bulletin.
          </p>
          <Dialogue
            caption="An illustrative example that we wrote, not a recording of a real call"
            lines={[
              {
                who: "Koli",
                lang: "en",
                text: "Hello, you've reached the clinic. I'm an automated assistant and the call is recorded. How can I help?",
              },
              {
                who: "Caller",
                lang: "ar",
                text: "مرحبا، بدي أحجز tor عند الدكتور. في عندكم إشي بكرا؟",
                translation: "Hello, I want to book an appointment with the doctor. Do you have anything tomorrow?",
              },
              {
                who: "Koli",
                lang: "ar",
                text: "أهلا وسهلا. أكيد، في دور بكرا الساعة عشرة ونص أو الساعة أربعة. شو بناسبك؟",
                translation: "Welcome. Of course, there's an appointment tomorrow at ten thirty or at four. Which suits you?",
              },
              {
                who: "Caller",
                lang: "ar",
                text: "عشرة ونص منيح. ومعي hafnaya من الكوبا.",
                translation: "Ten thirty is good. And I have a referral from the health fund.",
              },
              {
                who: "Koli",
                lang: "ar",
                text: "تمام. شو الاسم الكامل لو سمحت؟",
                translation: "Great. What is your full name, please?",
              },
              {
                who: "Caller",
                lang: "ar",
                text: "محمد خطيب.",
                translation: "Mohammad Khatib.",
              },
              {
                who: "Koli",
                lang: "ar",
                text: "سجّلت لك دور بكرا الساعة عشرة ونص باسم محمد خطيب. لا تنسى تجيب التحويل معك. في إشي ثاني؟",
                translation: "I've booked you an appointment tomorrow at ten thirty in the name of Mohammad Khatib. Don't forget to bring the referral. Anything else?",
              },
            ]}
          />
          <p>
            Note that the answers use &quot;دور&quot; (the spoken word for an appointment) and &quot;شو
            بناسبك&quot; (&quot;what suits you&quot;) instead of literary phrasing. This is exactly what to check in a real trial call, with someone
            who speaks like your customers.
          </p>
        </Section>

        <Section heading="How it works at Koli, and what to check">
          <p>
            Koli recognises the caller&apos;s language from the first words and switches to it, on the phone and on WhatsApp, with no language-selection
            menu. If the customer switches between Arabic and Hebrew, Koli switches with them. The information the business defines
            (hours, address, services, what to do in an urgent case) is given in any language, and every call is logged.
          </p>
          <p>
            To be honest: spoken Arabic is where every voice system, ours included, needs the most
            testing. There are differences between regions and dialects, and the only test that matters is a call about your content with
            someone who speaks like your customers. That is why in the intro call we offer to test exactly that, before
            anything is connected to the line.
          </p>
        </Section>

        <Section heading="What to prepare before you turn on Arabic answering">
          <ul className="flex flex-col gap-2">
            <li>
              <strong>The names of the services as customers say them.</strong> Not a literal translation from Hebrew,
              but the words actually heard on the phone, sometimes in Arabic and sometimes in Hebrew.
            </li>
            <li>
              <strong>Directions using local names.</strong> Names of towns, neighbourhoods and landmarks as
              they are said in Arabic, especially if the business serves several towns.
            </li>
            <li>
              <strong>Holiday hours.</strong> Eid al-Fitr, Eid al-Adha, the month of Ramadan and Fridays,
              alongside the Israeli holidays. If the hours change, they need to be defined in advance.
            </li>
            <li>
              <strong>Who on the staff speaks Arabic, and when.</strong> When a customer asks for a person, you need to know who to
              transfer to and at what hours.
            </li>
            <li>
              <strong>A fixed wording for written messages.</strong> If you answer on WhatsApp too, decide in advance
              whether the written reply will be in easy literary Arabic or in spoken Arabic, and stay consistent.
            </li>
          </ul>
        </Section>

        <Section heading="A checklist for a trial call in Arabic">
          <p>
            Ask someone who speaks Arabic like your customers to do these checks, with any solution, human or
            automated:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Speak spoken Arabic</strong>, at a normal pace, and listen to whether the answer sounds natural or
              too formal.
            </li>
            <li>
              <strong>Mix in Hebrew words</strong> (appointment, referral, health fund) and see that they are picked up.
            </li>
            <li>
              <strong>Start in Hebrew and switch to Arabic</strong> in the middle of the call.
            </li>
            <li>
              <strong>Send a WhatsApp message in Arabic in Latin letters</strong> and see what comes back.
            </li>
            <li>
              <strong>Give a name and book an appointment</strong>, then check how the name was recorded in the calendar.
            </li>
            <li>
              <strong>Ask to speak to a person</strong> and make sure it works.
            </li>
          </ul>
          <p>
            More checks that suit any voice system are in the
            <a href="/en/guides/hebrew-voice-bot">guide to a Hebrew voice bot</a>, and if your question is
            mainly how many calls get lost, it&apos;s worth starting with
            <a href="/en/guides/missed-calls">the guide to missed calls</a>.
          </p>
        </Section>

        <Section heading="Which businesses it matters most for">
          <p>
            Any business where some of the customers speak Arabic, and especially where the call includes details that have to be
            exact:{" "}
            <a href="/en/industries/medical-clinics">clinics and medical practices</a>,{" "}
            <a href="/en/industries/dental-clinics">dental clinics</a>,{" "}
            <a href="/en/industries/pharmacies">pharmacies</a>,{" "}
            <a href="/en/industries/law-firms">law firms</a> and
            <a href="/en/industries/real-estate">real-estate offices</a>. The questions are similar in every language:
            when you&apos;re open, how much it costs, when there&apos;s an appointment. The difference is whether someone answers them in the customer&apos;s language.
          </p>
        </Section>

        <InLanguage lang="ar" heading="باختصار بالعربية">
          <p>
            <strong>كولي AI</strong> هي سكرتيرة افتراضية تعمل بالذكاء الاصطناعي للمصالح التجارية في
            إسرائيل. ترد على المكالمات الهاتفية ورسائل واتساب على مدار الساعة، وتتعرّف تلقائيًا على
            لغة المتصل — العربية أو العبرية أو الإنجليزية أو الروسية وغيرها — وتنتقل إليها بدون قائمة
            اختيار.
          </p>
          <p>
            تحجز كولي المواعيد مباشرة في التقويم، وتجيب على الأسئلة المتكررة عن ساعات العمل والعنوان
            والخدمات، وتحوّل الحالات العاجلة إلى الطاقم فورًا. لا تقدّم كولي استشارات طبية أو قانونية،
            ولا تتظاهر بأنها إنسان: كل مكالمة تبدأ بالإعلان أنها مساعدة آلية وأن المكالمة مسجّلة.
          </p>
          <p>
            مناسبة للعيادات وعيادات الأسنان والصيدليات ومكاتب المحاماة ومكاتب العقارات. للبدء،
            راسلونا عبر واتساب — الاستشارة الأولى مجانية.
          </p>
        </InLanguage>
      </ArticlePage>
    </>
  )
}
