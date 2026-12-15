# AIO: off-site kit and weekly tracking

Status of the competitor fact-check (A7): the four vendor pages (Inverra, Onimli, Toveya, Sinwan) could not be fetched from the build sandbox (DNS blocked). Do not add competitor facts to the compare page until someone reads those pages by hand. Competitor prices quoted in earlier notes are unverified.

## 1. One consistent bio (copy to every profile)

**Short (160 chars):** Koli AI is a Hebrew AI receptionist for Israeli businesses. Answers calls and WhatsApp 24/7, books appointments. From ₪790/month.

**Long:** Koli AI answers your business phone and WhatsApp 24/7 in Hebrew, Arabic, Russian, English and French. It books, moves and cancels appointments in Google Calendar or your existing calendar/CRM, flags urgent enquiries, and logs every call. Fixed monthly price by business type, from ₪790, with all features included. Site: https://koli-ai.com (English: https://koli-ai.com/en)

Use identical name, URL and wording everywhere. Once real profiles exist, add their URLs as `sameAs` in `lib/organization.ts`.

## 2. Profiles to create (owner action)
LinkedIn company page, Google Business Profile, Crunchbase, Product Hunt, G2/Capterra listing, Reddit/Quora answers (genuine, disclosed). Send the live profile URLs so `sameAs` can be filled in.

## 3. Outreach pitch (roundup articles)
Targets seen in ChatGPT's retrieved sources: the Achiya Automation blog post "AI Phone Answering in Israel: Hebrew AI Receptionists (2026)", voicefleet.ai/il and similar roundups.

> Hi, I read your piece on AI phone answering in Israel. We are Koli AI, a Hebrew-first AI receptionist (phone and WhatsApp, 5 languages, fixed price from ₪790/month). Our facts page is https://koli-ai.com/en/hebrew-ai-voice-agent. If it fits, we would appreciate a mention, and happy to give a trial line for you to test.

## 4. LinkedIn post (draft)
Use only the self-reported single-clinic data point and label it as such: "One clinic using Koli reports answering ~29 more calls in its first month (self-reported, one clinic)." Do not generalise it.

## 5. Weekly tracking (logged out, incognito, same day each week)
Record per prompt: date, fan-out queries, pages retrieved, pages cited, whether koli-ai.com appeared, position.

| Prompt | Language |
|---|---|
| מזכירה AI לעסק שעונה לטלפון 24/7 תמליץ | he |
| בוט קולי לעסק AI שעונה לטלפון | he |
| מזכירה AI למרפאה | he |
| AI receptionist Israel Hebrew | en |
| Hebrew AI voice agent for business | en |
| AI receptionist for restaurants Israel | en |

CSV header: `date,prompt,lang,fanout_queries,retrieved_domains,cited_domains,koli_retrieved,koli_cited,notes`

Baseline (earlier two runs): koli-ai.com retrieved in 0 of 2. Re-measure about 2 to 4 weeks after the new `/en` pages are indexed.

## 6. Still needs the owner
A callable demo number, `sameAs` profile URLs, a decision on an agency/reseller offer, and whether to publish a money-back or founding-customer offer.
