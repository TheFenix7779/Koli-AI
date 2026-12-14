import type { Metadata } from "next"
import { ArticlePage, Dialogue, InLanguage, Section, articleJsonLd } from "@/components/en/article-page"
import { guideUpdated } from "@/lib/guides"

const PATH = "/en/guides/russian-phone-answering"
const TITLE = "Phone Answering in Russian for Businesses"
const DESCRIPTION =
  "How to answer the phone in Russian for customers and patients: the three options, what is special about calls with Russian speakers in Israel, and what to check before you connect a system to your business line."
const UPDATED = guideUpdated("/guides/russian-phone-answering")

export const metadata: Metadata = {
  title: `${TITLE} | Koli AI`,
  description: DESCRIPTION,
  alternates: { canonical: PATH, languages: { he: "/guides/russian-phone-answering", en: PATH, "x-default": "/guides/russian-phone-answering" } },
  openGraph: { type: "article", locale: "en_US", url: PATH, siteName: "Koli AI", title: TITLE, description: DESCRIPTION },
}

export default function RussianPhoneAnsweringGuide() {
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
        lead="There are hundreds of thousands of Russian speakers in Israel, and many of them, especially older people, prefer to sort things out on the phone in their own language. This page explains the options for answering them, and what to check so that the answering really works."
        location="guide-russian"
        related={[
          { href: "/en/guides/arabic-phone-answering", label: "Phone answering in Arabic" },
          { href: "/en/industries/medical-clinics", label: "AI reception desk for a clinic" },
          { href: "/en/guides/missed-calls", label: "Missed calls in a business" },
        ]}
      >
        <Section heading="The short answer">
          <p>
            <strong>
              There are three ways to answer the phone in Russian: a Russian-speaking employee, an answering service with Russian-speaking agents,
              or an AI system that recognises the language and switches to it on its own.
            </strong>{" "}
            The difference between them is mainly availability: an employee answers only on their shift, a call centre answers when a
            Russian-speaking agent is free, and a system answers at any hour, but you need to check that it really copes with the way
            Russian is spoken in Israel.
          </p>
        </Section>

        <Section heading="The three options">
          <ul className="flex flex-col gap-4">
            <li>
              <strong>A Russian-speaking employee.</strong> The natural solution, and in sensitive cases the best.
              The limit is coverage: one employee doesn&apos;t answer during a break, on holiday, in the evening or when already on
              another line. And if they leave, the Russian-language service leaves with them.
            </li>
            <li>
              <strong>A human answering service with Russian-speaking agents.</strong> Several answering services in Israel
              offer a service in Russian. It&apos;s worth asking whether there is a Russian-speaking agent on every shift or only some of them, and what
              happens when a Russian call comes in while they&apos;re busy. Usually the service takes a message and doesn&apos;t book an appointment itself.
              A general comparison is on the <a href="/en/compare/human-answering-service">human answering versus
              AI receptionist page</a>.
            </li>
            <li>
              <strong>An AI virtual receptionist.</strong> A system that recognises from the first words that the customer is speaking
              Russian and switches to Russian, with no &quot;<bdi dir="ltr">для русского языка нажмите 2</bdi>&quot; menu. It answers
              24/7 and books appointments directly in the calendar. The limit: it is good at repetitive calls, and less so at anything
              that needs judgement or sensitivity, and there it has to hand over to a person.
            </li>
          </ul>
        </Section>

        <Section heading="What is special about a call in Russian in Israel">
          <p>
            Russian on the phone of an Israeli business is not the Russian of the textbook. Anyone choosing a solution, a person or
            a system, has to cope with several things:
          </p>
          <ul className="flex flex-col gap-3">
            <li>
              <strong>Hebrew words inside a Russian sentence.</strong> &quot;<bdi dir="ltr">Мне нужен тор к врачу, у меня есть хафная от купат холим</bdi>&quot; is a perfectly normal sentence. Someone who understands only &quot;clean&quot; Russian
              will get confused precisely on the most important words in the call.
            </li>
            <li>
              <strong>Names and addresses.</strong> A Russian surname said over the phone has to be entered in the calendar so
              that the staff will recognise it. A Hebrew street name said with a Russian accent has to be captured correctly. This is where most
              mistakes happen.
            </li>
            <li>
              <strong>Polite address.</strong> Many older people expect to be addressed with Вы and not ты. An answer that uses
              the informal second person sounds disrespectful, even if everything else is right.
            </li>
            <li>
              <strong>Confirmation read back.</strong> Older patients want to hear the day, the time and the address again
              before they hang up. An answer that rushes to end the call leaves them unsure, and they will call again.
            </li>
            <li>
              <strong>Switching between languages.</strong> A customer can start in Hebrew, get stuck, and switch to Russian.
              Or the reverse: a young family member who starts in Russian and switches to Hebrew. The answering has to switch with them.
            </li>
          </ul>
        </Section>

        <Section heading="An example: what such a call sounds like">
          <p>
            This is a typical call at a dental clinic. Note three moments: the switch to Russian after the first
            sentence, the Hebrew words the caller mixes in, and the repeat of the appointment details at the end.
          </p>
          <Dialogue
            caption="An illustrative example that we wrote, not a recording of a real call"
            lines={[
              {
                who: "Koli",
                lang: "en",
                text: "Hello, you've reached the dental clinic. I'm an automated assistant and the call is recorded. How can I help?",
              },
              {
                who: "Caller",
                lang: "ru",
                text: "Здравствуйте, мне удобнее по-русски. Мне нужен тор, у меня уже два дня болит зуб.",
                translation: "Hello, I'm more comfortable in Russian. I need an appointment, my tooth has been hurting for two days.",
              },
              {
                who: "Koli",
                lang: "ru",
                text: "Конечно, давайте по-русски. Скажите, боль сильная? Есть отёк или температура?",
                translation: "Of course, let's speak Russian. Tell me, is the pain strong? Is there any swelling or fever?",
              },
              {
                who: "Caller",
                lang: "ru",
                text: "Небольшой отёк есть.",
                translation: "There's a little swelling.",
              },
              {
                who: "Koli",
                lang: "ru",
                text: "Понятно. Я отмечу обращение как срочное и передам его врачу. Есть свободное время завтра в 9:30 — вам подходит?",
                translation: "I see. I'll mark the enquiry as urgent and pass it to the doctor. There's a free time tomorrow at 9:30. Does that suit you?",
              },
              {
                who: "Caller",
                lang: "ru",
                text: "Да. Фамилия Кузнецова, и у меня есть хафная от Маккаби.",
                translation: "Yes. The surname is Kuznetsova, and I have a referral from Maccabi.",
              },
              {
                who: "Koli",
                lang: "ru",
                text: "Записала: Кузнецова, завтра в 9:30. Возьмите, пожалуйста, хафная с собой. Повторить адрес?",
                translation: "I've noted: Kuznetsova, tomorrow at 9:30. Please bring your referral with you. Shall I repeat the address?",
              },
            ]}
          />
          <p>
            Three things happened here that a simple system would have missed: it didn&apos;t lock onto the Hebrew of the opening, it
            understood &quot;appointment&quot;, &quot;referral&quot; and &quot;Maccabi&quot; inside a Russian sentence, and it
            recognised that pain with swelling is a reason to mark the enquiry as urgent.
          </p>
        </Section>

        <Section heading="How it works at Koli">
          <p>
            Koli recognises the caller&apos;s language from the first words and switches to it, on the phone and on WhatsApp. There is no
            language-selection menu and nothing to set up in advance. If the customer switches language midway, Koli switches with them.
          </p>
          <p>
            What you do set up in advance is the information: hours, address, types of service and what to do in an urgent case.
            Koli gives this information in whatever language she is spoken to in, so there is no need to write a separate script in Russian.
            Every call is logged, and urgent enquiries are flagged and passed to the staff at that moment.
          </p>
          <p>
            What Koli doesn&apos;t do: she doesn&apos;t replace a Russian-speaking member of staff in a sensitive call, and she doesn&apos;t give medical
            or legal advice. Questions like that go to a person.
          </p>
        </Section>

        <Section heading="What to prepare before you turn on Russian answering">
          <p>
            Most problems with Russian answering don&apos;t come from the language itself but from information nobody thought to prepare. Before
            you turn it on, whether an employee, a service or a system, it&apos;s worth writing down:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>How the business name and staff names are said in Russian.</strong> &quot;Dr. Cohen&quot;
              has to sound the way patients say it, not like a literal translation.
            </li>
            <li>
              <strong>The terms your customers actually use.</strong> The names of the health funds, the types of insurance,
              the names of treatments. Russian speakers in Israel usually say them in Hebrew, and that&apos;s fine.
            </li>
            <li>
              <strong>Directions in words.</strong> A landmark, parking, the floor. Many older people ask
              this on the phone rather than look at a map.
            </li>
            <li>
              <strong>Who on the staff speaks Russian, and when.</strong> When a customer asks to speak to a Russian-speaking person, you need
              to know who to transfer to and at what hours.
            </li>
            <li>
              <strong>What counts as urgent.</strong> The same definition as in Hebrew, but it&apos;s worth making sure the Russian
              words describing pain, bleeding or swelling appear in the test.
            </li>
          </ul>
        </Section>

        <Section heading="Five checks before you connect to the line">
          <p>
            It doesn&apos;t matter which solution you choose, these checks can be done in one trial call. If you
            don&apos;t speak Russian, ask a customer or a family member to do them:
          </p>
          <ul className="flex flex-col gap-2">
            <li>
              <strong>Start in Hebrew and switch to Russian</strong> in the middle of a sentence. Does the answering switch with you?
            </li>
            <li>
              <strong>Use Hebrew words inside Russian</strong>: appointment, referral, health fund, insurance.
            </li>
            <li>
              <strong>Say a surname and a street name</strong>, then check how they were recorded in the calendar.
            </li>
            <li>
              <strong>Ask it to repeat the appointment</strong>: day, time, address. Listen to whether it sounds natural.
            </li>
            <li>
              <strong>Ask to speak to a person.</strong> There must be a clear way, and it&apos;s worth testing that it
              works.
            </li>
          </ul>
          <p>
            A full checklist for testing a voice system, which is relevant to Russian too, is in the
            <a href="/en/guides/hebrew-voice-bot">guide to a Hebrew voice bot</a>.
          </p>
        </Section>

        <Section heading="Which businesses it matters most for">
          <p>
            Any business where some of the customers are Russian speakers, and especially where the customers are older and the call
            matters to them:{" "}
            <a href="/en/industries/medical-clinics">clinics and medical practices</a>,{" "}
            <a href="/en/industries/dental-clinics">dental clinics</a>,{" "}
            <a href="/en/industries/pharmacies">pharmacies</a> and{" "}
            <a href="/en/industries/law-firms">law firms</a>. In each of them, a customer who couldn&apos;t
            explain themselves on the phone usually doesn&apos;t call again; they simply go to a place where they are understood.
          </p>
        </Section>

        <InLanguage lang="ru" heading="Коротко по-русски">
          <p>
            <strong>Koli AI</strong> — виртуальный секретарь на основе искусственного интеллекта для
            бизнеса в Израиле. Koli отвечает на телефонные звонки и сообщения в WhatsApp круглосуточно,
            сама определяет язык собеседника — иврит, русский, английский, арабский и другие — и
            переходит на него без голосового меню.
          </p>
          <p>
            Koli записывает клиентов на приём прямо в календарь, отвечает на частые вопросы о часах
            работы, адресе и услугах и сразу передаёт срочные обращения сотрудникам. Она не даёт
            медицинских или юридических консультаций и не выдаёт себя за человека: каждый разговор
            начинается с сообщения, что это автоматический помощник и разговор записывается.
          </p>
          <p>
            Подходит клиникам, стоматологиям, аптекам, адвокатским конторам и агентствам
            недвижимости. Чтобы начать, напишите нам в WhatsApp — первая консультация бесплатная.
          </p>
        </InLanguage>
      </ArticlePage>
    </>
  )
}
