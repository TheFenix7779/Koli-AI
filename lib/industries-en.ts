export type Industry = {
  slug: string
  /** Date this page's content last changed. Bump it when you edit the copy. */
  updated: string
  name: string
  /** Short noun used in titles, e.g. "Virtual receptionist for a dental clinic" */
  forPhrase: string
  tagline: string
  metaDescription: string
  intro: string
  pains: { title: string; body: string }[]
  helps: { title: string; body: string }[]
  /** What the business defines before Koli goes live on its line. */
  setup: string[]
  /** Lead-in for the setup list when "at" + name reads badly, e.g. "At an electrician's" */
  inPhrase?: string
  asks: string[]
  reply: string
  faq: { q: string; a: string }[]
}

export const INDUSTRIES_EN: Industry[] = [
  {
    slug: "dental-clinics",
    updated: "2026-09-19",
    name: "Dental clinics",
    forPhrase: "Virtual receptionist for a dental clinic",
    tagline: "Appointments, reminders and treatment questions, without taking your gloves off.",
    metaDescription:
      "Koli AI is a virtual receptionist for dental clinics: answers the phone and WhatsApp 24/7, books appointments straight into the calendar, detects acute pain and logs every call.",
    intro:
      "In a dental clinic the team's hands are almost always busy. The dentist is mid-treatment, the assistant is holding an instrument, and the phone rings. Koli answers in their place, in a natural voice, and handles the call like an experienced receptionist who knows the clinic. A dental clinic in central Israel answered about 29 more calls in its first month than in the month before.",
    pains: [
      {
        title: "Calls that go unanswered during treatment",
        body: "A new patient looking for a dentist usually calls several clinics and stays with the first one that answers. An unanswered call is usually an appointment that went somewhere else.",
      },
      {
        title: "Cancellations and empty slots",
        body: "An appointment cancelled at the last minute is an empty chair-hour. Without someone following up, it's hard to fill it in time.",
      },
      {
        title: "The same questions again and again",
        body: "How much is whitening, do you work with my health fund, where do I park. The questions repeat every day and take up the team's time.",
      },
    ],
    helps: [
      {
        title: "Real-time booking",
        body: "Koli checks your calendar, Google Calendar or any other calendar and CRM you work with, offers free times and books the appointment during the call.",
      },
      {
        title: "Detecting acute pain",
        body: "When a patient describes strong pain, swelling or bleeding, Koli flags the enquiry as urgent and sends an alert to the team at that moment.",
      },
      {
        title: "Answers from fixed information",
        body: "Opening hours, address, directions, treatment types and price ranges, according to the information the clinic defines in advance.",
      },
      {
        title: "Patients in any language",
        body: "Koli recognises the patient's language and switches to it, including Hebrew, English, Arabic and Russian.",
      },
    ],
    setup: [
      "The list of treatments and how long each takes, so the calendar blocks correctly",
      "Price ranges for the treatments people most often ask about on the phone",
      "What counts as urgent for you: strong pain, swelling, a fracture, trauma",
      "Each dentist's hours, if there is more than one",
      "What to do with a new patient versus an existing one",
    ],
    asks: ["I'd like to book a cleaning", "How much is whitening?", "I'm in pain, what should I do?"],
    reply: "I have a cleaning available on Tuesday at 2:30 pm. Shall I book you in?",
    faq: [
      {
        q: "Can Koli give medical advice?",
        a: "No. Koli manages appointments and answers with information the clinic has defined. When a question is clinical or urgent she doesn't improvise but passes the enquiry to the team with a summary of the call.",
      },
      {
        q: "What happens with a patient who calls when the clinic is closed?",
        a: "Koli answers at night and on weekends, books an appointment for the nearest free time or leaves a logged enquiry for the morning.",
      },
      {
        q: "Can this connect to our clinic-management software?",
        a: "The default is Google Calendar and Google Sheets, but Koli also connects to a calendar or CRM you already have. We'll go over your systems in the intro call.",
      },
    ],
  },
  {
    slug: "medical-clinics",
    updated: "2026-09-19",
    name: "Medical clinics",
    forPhrase: "Digital reception desk for a medical clinic",
    tagline: "Triage, booking and routing to the right doctor, from the very first call.",
    metaDescription:
      "An AI reception desk for medical clinics: Koli answers enquiries by phone and WhatsApp, sorts by doctor and urgency, books appointments and passes urgent cases to the team.",
    intro:
      "In a medical clinic every enquiry has to reach the right doctor at the right time. Koli takes the call, understands what it is about, routes by specialty and urgency and books an appointment, so the secretaries are free for the patients arriving at the desk.",
    pains: [
      {
        title: "Rush-hour load",
        body: "In the morning and afternoon the phone never stops, and patients wait on the line or give up.",
      },
      {
        title: "Imprecise routing",
        body: "An enquiry that reaches the wrong doctor or the wrong appointment wastes the patient's time and the clinic's.",
      },
      {
        title: "Urgent enquiries that get buried",
        body: "Among dozens of routine calls it's hard to spot immediately the one that needs a quick response.",
      },
    ],
    helps: [
      {
        title: "Routing by specialty",
        body: "Koli asks the questions the clinic has defined and directs the patient to the right doctor or visit type.",
      },
      {
        title: "Booking and logging",
        body: "The appointment is entered in your calendar, Google Calendar or another system, and the patient's details, the enquiry summary and the urgency level are saved in a sheet or CRM.",
      },
      {
        title: "Alerts on urgent cases",
        body: "An enquiry flagged as urgent is sent to the team by email immediately, along with a short summary of what was said.",
      },
      {
        title: "Two channels, one place",
        body: "Phone calls and WhatsApp messages are handled the same way and logged in the same place.",
      },
    ],
    setup: [
      "The list of doctors and each one's specialty",
      "The visit types and how much calendar time each takes",
      "Which health funds and insurers you work with",
      "What you define as an urgent enquiry, and who it goes to",
      "Which questions Koli doesn't answer and passes on",
    ],
    asks: ["An appointment with a dermatologist", "Do you work with my health fund?", "Можно записаться?"],
    reply: "I'll book you with Dr. Cohen. The next opening is Wednesday at 11:00 am. Does that suit you?",
    faq: [
      {
        q: "Does Koli replace the receptionist?",
        a: "No, she complements her. Koli takes the repetitive calls and the hours when nobody would answer, and the team keeps handling everything that needs presence and judgement.",
      },
      {
        q: "How are patients who speak other languages handled?",
        a: "Koli recognises the patient's language from the first words and switches to it automatically, with no language menu.",
      },
      {
        q: "What about patients' sensitive information?",
        a: "It's recommended to define in advance what information Koli collects (for example name, phone and reason for the enquiry only). We'll go through the setup details and data handling together in the intro call.",
      },
    ],
  },
  {
    slug: "aesthetics-spa",
    updated: "2026-09-19",
    name: "Aesthetics and spa",
    forPhrase: "Virtual receptionist for an aesthetics clinic and spa",
    tagline: "Treatment bookings, price list and availability, in a calm tone even when it isn't calm.",
    metaDescription:
      "Koli AI answers customers of aesthetics clinics and spas by phone and WhatsApp: books treatments, answers about the price list and availability and manages the calendar 24/7.",
    intro:
      "In an aesthetics clinic or a spa, the therapist mid-treatment can't answer the phone, and customers looking for an appointment want an immediate answer. Koli answers in a calm, respectful tone and books treatments according to the calendar.",
    pains: [
      {
        title: "Messages left without an answer",
        body: "Customers write on WhatsApp in the evening and get no reply until morning, and in the meantime turn to another place.",
      },
      {
        title: "Repeated explanations about treatments",
        body: "What a facial includes, how long it takes, what the difference between packages is. The same questions over and over.",
      },
      {
        title: "A calendar nobody manages at the end of the day",
        body: "After working hours and on weekends nobody is there to book, even when customers are in fact free to schedule.",
      },
    ],
    helps: [
      {
        title: "Booking treatments",
        body: "Koli offers free times according to the length of the treatment and enters them in the calendar.",
      },
      {
        title: "Price list and treatment explanations",
        body: "She answers according to the descriptions and prices the clinic defines, without inventing new information.",
      },
      {
        title: "Couples treatments and packages",
        body: "You can define a separate script for booking a couples treatment, a gift voucher or a package.",
      },
      {
        title: "Answers at any hour",
        body: "Customers who write in the evening or on Saturday get an answer and an appointment, and the team starts the morning with an updated calendar.",
      },
    ],
    setup: [
      "The treatment catalogue with duration and price, including packages and couples treatments",
      "Cancellation and change policy: how far in advance",
      "Which treatments need a consultation or suitability check before they are booked",
      "The tone you want Koli to speak in",
      "Gift vouchers: if you sell them, and how they are redeemed",
    ],
    asks: ["I'd like to book a facial", "What does the couples package include?", "Is there space today?"],
    reply: "A classic facial takes about an hour. I have space today at 5:00 pm or tomorrow at 10:30 am.",
    faq: [
      {
        q: "Can the tone of Koli be defined?",
        a: "Yes. We define the speaking style together, so it fits the character of the clinic, for example calm and premium or light and informal.",
      },
      {
        q: "What happens if a customer asks about medical suitability for a treatment?",
        a: "Koli doesn't give medical recommendations. She passes the question to the therapist or doctor with a short summary.",
      },
      {
        q: "Can cancellations and changes be managed too?",
        a: "Yes, Koli can take a cancellation or change request and update the calendar according to rules you define, for example a minimum notice period.",
      },
    ],
  },
  {
    slug: "law-firms",
    updated: "2026-09-19",
    name: "Law firms",
    forPhrase: "AI reception desk for a law firm",
    tagline: "Lead screening and first-meeting booking: discreet, accurate, documented.",
    metaDescription:
      "Koli AI answers enquiries at law firms: sorts leads by practice area, books intro meetings and logs every call, discreetly and 24/7.",
    intro:
      "At a law firm, the first enquiry is often the moment a person decides whom to contact. The lawyer in a hearing or a meeting can't answer, and Koli makes sure the caller gets a professional response and a meeting in the calendar.",
    pains: [
      {
        title: "Leads that go cold",
        body: "Someone looking for a lawyer usually calls several firms. A firm that calls back after a few hours loses its edge.",
      },
      {
        title: "Time spent on unsuitable enquiries",
        body: "Some enquiries are outside the firm's specialties, and sorting them manually takes valuable time.",
      },
      {
        title: "Missing details in the first call",
        body: "Without consistent records, the lawyer calls back without knowing what the client said.",
      },
    ],
    helps: [
      {
        title: "Sorting by practice area",
        body: "Koli asks short questions to identify the area, for example employment, real estate or family law, and records the answers.",
      },
      {
        title: "Booking an intro meeting",
        body: "She books a meeting in the calendar of the suitable lawyer according to the availability defined.",
      },
      {
        title: "Orderly records",
        body: "For every enquiry a summary, contact details and urgency level are saved, so the lawyer arrives prepared for the conversation.",
      },
      {
        title: "Care with legal content",
        body: "Koli doesn't give legal advice. She collects information and books a meeting, and says so to the caller.",
      },
    ],
    setup: [
      "The firm's practice areas and who handles each one",
      "Whether the first consultation is paid, and if so at what price",
      "Which questions are never answered on the phone",
      "Which details to collect in a first enquiry, and what to leave for the meeting",
      "Types of enquiries you don't take, to save time for both sides",
    ],
    asks: ["Advice on employment law", "How much is a consultation?", "Can I speak to a lawyer?"],
    reply: "I'd be glad to set up an intro meeting with a lawyer who specialises in employment law. Is Thursday at 1:00 pm convenient?",
    faq: [
      {
        q: "Are the calls kept confidential?",
        a: "We recommend defining which details are collected in the first call and leaving sensitive details for the meeting itself. We'll go through the privacy and retention settings together in the intro call.",
      },
      {
        q: "Does Koli present herself as a person?",
        a: "No. Koli answers on behalf of the firm in a natural voice, and the firm decides how she opens and what she presents. She doesn't pose as a lawyer.",
      },
      {
        q: "Can a price be set for a consultation?",
        a: "Yes. If the firm wants the price shown, it goes into the script. If not, Koli explains that a representative will get back with the details.",
      },
    ],
  },
  {
    slug: "real-estate",
    updated: "2026-09-19",
    name: "Real-estate agencies",
    forPhrase: "AI answering desk for a real-estate agency",
    tagline: "An instant reply to incoming leads and viewing bookings, before they call a competitor.",
    metaDescription:
      "Koli AI answers leads of real-estate agencies by phone and WhatsApp, checks property details, books viewings and logs every enquiry, even at hours when nobody answers.",
    intro:
      "In real estate, whoever answers first has the advantage. Agents are in the field, at viewings and in negotiations, and new leads arrive at every hour. Koli answers immediately, gives property details and books a viewing.",
    pains: [
      {
        title: "A lead that doesn't wait",
        body: "Someone who saw an ad and enquired wants an answer now. After an hour they're already talking to another agent.",
      },
      {
        title: "Agents in the field, nobody in the office",
        body: "When the whole team is at viewings, the office phone goes unanswered.",
      },
      {
        title: "The same questions on every property",
        body: "Is the property still available, what's the asking price, when can I see it. The same questions repeat across dozens of properties.",
      },
    ],
    helps: [
      {
        title: "Answers on active properties",
        body: "Koli answers from the list of properties and details the agency keeps updated, and doesn't invent information that isn't on the list.",
      },
      {
        title: "Scheduling viewings",
        body: "She books a visit in the calendar of the agent in charge according to their availability.",
      },
      {
        title: "Capturing lead details",
        body: "Name, phone, the type of property sought and budget are recorded and reach the team as a tidy summary.",
      },
      {
        title: "International customers",
        body: "Koli switches to English, Russian, French and more, for someone looking for a property from abroad or a new immigrant.",
      },
    ],
    setup: [
      "The list of active properties and the details that may be given on each one",
      "Who the agent in charge of each property is and when they are free for viewings",
      "What is given over the phone and what isn't: asking price, owner details, legal status",
      "Which details to collect from a new lead: budget, area, property type",
      "What to answer about a property that has already been sold",
    ],
    asks: ["Is the apartment on Herzl Street still available?", "Can I schedule a viewing?", "What's the asking price?"],
    reply: "The property is still available. I can set up a viewing tomorrow at 4:00 pm with the agent in charge. Shall I book it?",
    faq: [
      {
        q: "How does Koli know which properties are available?",
        a: "She works from a list that the agency defines and updates. When she has no information on a property she doesn't guess but passes the question to the agent.",
      },
      {
        q: "Can she be connected to ads and advertising?",
        a: "She answers enquiries that reach the agency's phone and WhatsApp, including those that come from ads pointing to that number.",
      },
      {
        q: "What about price negotiation?",
        a: "Koli doesn't negotiate. She gives the asking price and passes any request beyond that to the agent.",
      },
    ],
  },
  {
    slug: "pharmacies",
    updated: "2026-09-19",
    name: "Pharmacies",
    forPhrase: "Automatic phone answering for a pharmacy",
    tagline: "Opening hours, medication availability and repeat questions, without stopping the queue at the counter.",
    metaDescription:
      "Koli AI answers the phone at a pharmacy: opening hours, availability checks and pre-ordering, so the team stays at the counter and not on the line. Answers in any language.",
    intro:
      "At a pharmacy the team serves whoever is standing in front of them, while the phone rings. Koli answers the repeat questions, collects pre-order requests and passes to the pharmacist everything that needs a professional.",
    pains: [
      {
        title: "Phone versus the queue at the counter",
        body: "Every call interrupts the service of someone already in line, and someone waiting on the line gets annoyed.",
      },
      {
        title: "The same question all day",
        body: "Until when are you open, is there a night shift, can I order ahead. Most calls are routine.",
      },
      {
        title: "Enquiries that need a pharmacist",
        body: "You have to tell a routine question from one that needs professional knowledge or is urgent.",
      },
    ],
    helps: [
      {
        title: "Fixed information",
        body: "Opening hours, address, parking, deliveries and services, according to what the pharmacy defines.",
      },
      {
        title: "Pre-order requests",
        body: "Koli collects name, phone and the details of the request and passes them to the team, who check stock and get back to the customer.",
      },
      {
        title: "Handover to the pharmacist",
        body: "Questions about dosage, interactions or side effects are not answered by Koli. She passes them to the pharmacist.",
      },
      {
        title: "Answers in any language",
        body: "A diverse public gets service in their own language, without the team needing to speak it.",
      },
    ],
    setup: [
      "Opening hours, including night shifts and holidays",
      "Whether there are deliveries, to which areas and on what terms",
      "Which questions always go to the pharmacist and are not answered by Koli",
      "Which details to collect in a pre-order request",
      "Other services you provide that people ask about",
    ],
    asks: ["Until when are you open?", "Do you have the medication in stock?", "Can I order ahead?"],
    reply: "We're open today until 10:00 pm. I'll check availability and message you back within minutes.",
    faq: [
      {
        q: "Does Koli check stock in real time?",
        a: "Currently she collects the request and passes it to the team, who check the stock. We don't promise a connection to a stock system, and we'll check in the intro call what suits you.",
      },
      {
        q: "Does she give information about medication?",
        a: "No. Questions about the use of medication are passed to the pharmacist. Koli handles only operational information and collecting requests.",
      },
      {
        q: "What happens when the pharmacy is closed?",
        a: "Koli answers then too, gives opening hours and collects pre-order requests, and the team handles them when the day starts.",
      },
    ],
  },
  {
    slug: "leak-detection",
    updated: "2026-10-04",
    name: "Leak detection",
    forPhrase: "AI call desk for leak-detection specialists",
    tagline: "Service calls, inspection booking and price questions, even when you're on the roof with a thermal camera.",
    metaDescription:
      "Koli AI answers the phone and WhatsApp of leak-detection specialists 24/7: collects leak details and address, books an inspection in the calendar, flags urgent cases and logs every call.",
    intro:
      "A leak-detection specialist works in the field: inside an apartment with a moisture meter, on a roof or under a sink. Exactly then a tenant calls with a wet stain on the ceiling, or a building committee with a leak in the stairwell. Koli answers on your behalf, asks what you would ask (where is the leak visible, since when, is there insurance) and books an inspection in the calendar.",
    pains: [
      {
        title: "The customer calls the next one in line",
        body: "Someone who discovers a leak calls several specialists and picks the first one who answered and gave a date. A call that dropped during an inspection is usually a job that went to someone else.",
      },
      {
        title: "Enquiries that don't suit an inspection",
        body: "Some callers are really looking for a plumber, waterproofing or an assessor. Without screening questions, half a call is wasted, and sometimes a trip.",
      },
      {
        title: "Missing details before heading out",
        body: "Address, floor, where the dampness is visible and who is ordering: a tenant, an owner, a building committee or an insurance company. When this isn't collected in advance, you arrive at the inspection not knowing what awaits.",
      },
    ],
    helps: [
      {
        title: "Booking an inspection by area",
        body: "Koli offers dates according to the calendar and the work areas you defined, and enters the inspection during the call.",
      },
      {
        title: "Fixed screening questions",
        body: "Where is the leak visible, since when has it existed, is there dampness at the neighbour's too, is it an insurance claim. The answers are saved in the call summary.",
      },
      {
        title: "Flagging urgent cases",
        body: "Water flowing right now, a swelling ceiling or water near an electrical panel: Koli flags the call as urgent and sends you an alert at that moment.",
      },
      {
        title: "The inspection price and what it includes",
        body: "Koli gives the inspection price and what it includes, for example a report for the insurance company, according to what you defined in advance.",
      },
    ],
    setup: [
      "The service areas, and on which days you go to each area",
      "The price of a leak inspection and what is included: equipment, report, repair",
      "What counts as urgent for you, and what the customer is told until you arrive, for example to close the main water valve",
      "Whether you work with insurance companies, and which details to collect for a claim",
      "Types of jobs you don't take, so you can refer them on during the call",
    ],
    inPhrase: "At a leak-detection specialist's",
    asks: ["I have a wet stain on the ceiling", "How much is a leak inspection?", "Do you provide a report for insurance?"],
    reply: "I can book an inspection tomorrow at 9:00 am. What's the address, and which room is the stain in?",
    faq: [
      {
        q: "Can Koli diagnose where the leak comes from?",
        a: "No. Koli collects the customer's description and records it, but diagnosis stays with you at the inspection. A professional question she passes to you with the call summary.",
      },
      {
        q: "What happens when someone calls at night with a flood?",
        a: "Koli answers at night too, flags the call as urgent and sends you an alert. What she tells the customer until you get back to them, for example to close the main water valve, is set in advance according to your instructions.",
      },
      {
        q: "Can I get calls through her from building committees and management companies?",
        a: "Yes. You can define a separate track for a business customer, with the questions and details they need to provide, such as the property address, contact person and claim number.",
      },
    ],
  },
  {
    slug: "plumbers",
    updated: "2026-10-04",
    name: "Plumbers",
    forPhrase: "Virtual receptionist for a plumber",
    tagline: "Blockages, water heaters and arrival scheduling, without wiping your hands to answer the phone.",
    metaDescription:
      "Koli AI answers the phone and WhatsApp of plumbers 24/7: finds out what the fault is, books arrival in the calendar, flags emergency calls and logs every call.",
    intro:
      "A plumber hears the phone while lying under a sink or standing inside a dismantled bathroom. Most calls are routine: a blockage, a water heater that isn't heating, a dripping tap. But each one is a job. Koli answers for you, finds out what the fault is and where, and books an arrival according to the calendar.",
    pains: [
      {
        title: "An unanswered call is a job that walks away",
        body: "Someone with a blockage or a leaking water heater doesn't wait for a callback. They call the next plumber on the list.",
      },
      {
        title: "Emergency and routine on the same line",
        body: "A flood in an apartment and a dripping tap reach the same phone. When nobody screens, it's hard to know what needs handling now and what can wait until tomorrow.",
      },
      {
        title: "Endless price questions",
        body: "How much to clear a blockage, how much to replace a water heater, is there a night surcharge? The same questions every day, mid-job.",
      },
    ],
    helps: [
      {
        title: "Finding out the fault",
        body: "Koli asks what happened, in which room, since when and whether there is water on the floor, and sends you a summary before you leave.",
      },
      {
        title: "Booking arrival in the calendar",
        body: "She offers a time window according to your calendar and work area, and records the full address.",
      },
      {
        title: "Emergency calls",
        body: "A flood, a burst pipe or sewage backing up are flagged as urgent, and you get an alert at that moment.",
      },
      {
        title: "Price list and surcharges",
        body: "Koli gives price ranges, call-out fees and a night or Saturday surcharge, only according to what you defined.",
      },
    ],
    setup: [
      "The types of jobs you do and how long each takes in the calendar",
      "Call-out fee, price ranges and surcharges for night, Saturday and holidays",
      "What counts as an emergency call, and what the customer is told until you arrive, for example to close the main valve",
      "The service areas and working hours, including whether there is a night on-call rota",
      "Jobs you don't take, and where you refer them",
    ],
    inPhrase: "At a plumber's",
    asks: ["My kitchen drain is blocked", "The water heater isn't heating", "How much to come out today?"],
    reply: "I have a window today between 4:00 and 6:00 pm. What's the address, and is there water on the floor?",
    faq: [
      {
        q: "Can Koli give the customer a quote?",
        a: "She gives the price ranges and call-out fees you defined. An exact quote stays with you, after you've seen the fault.",
      },
      {
        q: "Is this suitable for a self-employed plumber too?",
        a: "Yes. A tradesperson who works alone is exactly who can't answer mid-job. Koli answers, books and logs, and you see the calls when you finish.",
      },
      {
        q: "Can this connect to a calendar I already use?",
        a: "The default is Google Calendar and Google Sheets, but Koli also connects to a calendar or CRM you already have. We'll go over your systems in the intro call.",
      },
    ],
  },
  {
    slug: "electricians",
    updated: "2026-10-04",
    name: "Electricians",
    forPhrase: "AI phone answering for an electrician",
    tagline: "Faults, installations and quote visits: an orderly reply even when your hands are inside the panel.",
    metaDescription:
      "Koli AI answers the phone and WhatsApp of electricians 24/7: finds out the fault, books a visit in the calendar, flags dangerous situations as urgent and logs every call.",
    intro:
      "An electrician doesn't answer the phone when their hands are inside an electrical panel, and that's as it should be. But a customer whose breaker keeps tripping doesn't know that, and keeps looking. Koli answers on your behalf, finds out what is happening, tells an urgent fault from planned work and books a visit.",
    pains: [
      {
        title: "Calls that drop mid-job",
        body: "Someone left without power calls the first electrician who answers. If you didn't answer, the job went to someone else.",
      },
      {
        title: "Urgent or planned?",
        body: "A tripping breaker, a burning smell or an overheated socket reach the same line as adding a point or upgrading a connection. You need to quickly identify what can't wait.",
      },
      {
        title: "Quotes that get stuck",
        body: "A big job starts with a call and an inspection visit. When nobody books the visit, the customer gets a quote from someone else.",
      },
    ],
    helps: [
      {
        title: "Finding out before the visit",
        body: "Koli asks what happened, whether there's no power in the whole house or only part of it, and whether it's an apartment, a business or a building, and passes you a summary.",
      },
      {
        title: "Flagging a dangerous situation",
        body: "When a customer describes a burning smell, sparks or smoke, Koli flags the call as urgent, gives the safety instructions you defined and sends you an alert immediately.",
      },
      {
        title: "Visits by type of work",
        body: "A repair, an installation, a system check or a quote visit are entered in the calendar according to how much time each takes.",
      },
      {
        title: "Customers in any language",
        body: "Koli recognises the customer's language and switches to it, including Hebrew, English, Arabic and Russian.",
      },
    ],
    setup: [
      "The types of work you do (repairs, installations, inspections, connection upgrades) and the duration of each",
      "Visit fee, price ranges and surcharges for unusual hours",
      "What counts as a dangerous situation, and what the customer is told: switch off the main breaker, dial 102 if there is a fire, or contact the electric company when the fault is in the grid",
      "The service areas, and whether you also work with businesses and buildings",
      "Jobs you don't take, and where you refer them",
    ],
    inPhrase: "At an electrician's",
    asks: ["The circuit breaker keeps tripping", "I need an extra socket in the kitchen", "There's a burning smell from the panel"],
    reply: "If there's a burning smell, please switch off the main breaker. I'm marking this urgent and passing it to the electrician now.",
    faq: [
      {
        q: "Does Koli explain to the customer how to fix the fault?",
        a: "No. Beyond the safety instructions you defined in advance, such as switching off the main breaker, Koli doesn't guide customers to work on electricity. She collects details and books a visit.",
      },
      {
        q: "Is Koli an emergency service?",
        a: "No. She flags urgent calls and alerts you immediately, but when there is a fire or a danger to life she refers the customer to the fire service (102) or Magen David Adom (101), according to what you defined.",
      },
      {
        q: "Can a quote visit be booked through her?",
        a: "Yes. A quote visit is defined as a separate type of work in the calendar. Koli books it and passes you what the customer said about the job.",
      },
    ],
  },
  {
    slug: "restaurants",
    updated: "2026-11-17",
    name: "Restaurants and cafés",
    forPhrase: "A digital host for a restaurant",
    tagline: "Table bookings, menu and allergen questions and event enquiries: a host who never gets caught up in the rush.",
    metaDescription:
      "A digital host for restaurants and cafés: answers the phone and WhatsApp 24/7 in any language, books table reservations in the calendar and answers questions about the menu and allergens.",
    intro:
      "During the rush the host is at the entrance, the waiters are on the floor and the kitchen is under pressure, and someone calling to book a table gets a ringing tone with no answer. Koli answers in their place: finds out how many diners, when and where, enters the booking in the calendar, and answers the questions that come up every day about the menu, hours and parking.",
    pains: [
      {
        title: "Calls that drop during the rush",
        body: "Someone looking for a place for the evening usually calls several restaurants and holds a table at whoever answered. An unanswered call is usually a table that went to another restaurant.",
      },
      {
        title: "Allergies and special requests that don't reach the kitchen",
        body: "Information given on the phone and written on a note reaches the kitchen late, or not at all.",
      },
      {
        title: "Bookings when the restaurant is closed",
        body: "Many decisions about where to go out are made in the morning or at night, when nobody is there to answer. Without an answer, the enquiry stays unanswered.",
      },
    ],
    helps: [
      {
        title: "Real-time table booking",
        body: "Koli checks your calendar, Google Calendar or any other calendar you work with, offers free times and enters the booking during the call, including inside or outside seating.",
      },
      {
        title: "Changes and cancellations",
        body: "A diner who calls to postpone, change the number of guests or cancel updates the calendar, and the table is freed for the next booking.",
      },
      {
        title: "Menu, allergens and kashrut",
        body: "Koli answers according to the information the restaurant defined in advance. A question she can't answer she doesn't invent an answer to: she records it and passes it to the team, and an allergy is flagged on the booking.",
      },
      {
        title: "Events and large groups",
        body: "Birthdays, company dinners and large tables are collected as an orderly enquiry with a date, number of diners and type of event, and passed to the manager with an email alert.",
      },
      {
        title: "Diners in any language",
        body: "Koli recognises the diner's language and switches to it, including Hebrew, English, Arabic and Russian. Especially useful in tourist areas.",
      },
    ],
    setup: [
      "Opening hours, and at which hours bookings are taken",
      "How many tables there are, what size and where: inside, outside, bar",
      "The maximum number of diners per phone booking, and when to pass to the manager instead of confirming",
      "Menu information: allergens, vegetarian and vegan dishes and kashrut",
      "What to do with event bookings, and with special requests such as a birthday dessert",
      "What counts as urgent: a severe allergy, a complaint about a dish or a diner running late",
    ],
    inPhrase: "At a restaurant",
    asks: ["A table for four tonight at eight", "Any vegan dishes? I'm allergic to nuts", "Do you have a table for two?"],
    reply: "I have a table for four tonight at 8:00 pm inside. I've noted the nut allergy. What name should I book it under?",
    faq: [
      {
        q: "What is a digital host for a restaurant?",
        a: "A digital host is a virtual receptionist that answers the restaurant's phone and WhatsApp messages, books table reservations, answers questions about the menu and hours and passes to the team any enquiry that needs a human decision. Koli does this 24/7 and in any language.",
      },
      {
        q: "How does Koli know which tables are free?",
        a: "She works from the calendar and the rules the restaurant defines at setup: number of tables, size and the maximum number of diners per booking. A booking that goes beyond the rules, such as a large group, is passed to the manager.",
      },
      {
        q: "What happens with a question about allergens?",
        a: "Koli answers only according to the information the restaurant defined. When she isn't sure she doesn't guess but passes the question to the team. An allergy mentioned in the call is recorded on the booking, but responsibility for the actual check stays in the kitchen.",
      },
      {
        q: "Can this connect to our reservation system?",
        a: "The default is Google Calendar and Google Sheets, but Koli also connects to a calendar or CRM you already have. We'll go over your systems in the intro call.",
      },
    ],
  },
  {
    slug: "veterinary",
    updated: "2026-12-16",
    name: "Veterinary clinics",
    forPhrase: "Virtual receptionist for a veterinary clinic",
    tagline: "Appointments, vaccinations and urgent calls about an injured animal, without the team leaving the treatment room.",
    metaDescription:
      "A virtual receptionist for veterinary clinics: answers the phone and WhatsApp 24/7, books appointments, flags urgent cases to your team and logs every call.",
    intro:
      "In a veterinary clinic the team is mid-exam or mid-surgery when the phone rings. Koli answers for them in a natural voice: books an appointment or a vaccination, collects details about the animal, and flags when a pet needs immediate attention and passes it to the team with an alert.",
    pains: [
      { title: "Calls missed during treatment", body: "A pet owner looking for a vet usually calls several clinics. A missed call is often a client who went elsewhere." },
      { title: "Urgent calls buried among routine ones", body: "A call about an injured animal sounds like any other at first. Without triage it waits in line behind vaccination questions." },
      { title: "Follow-ups that never get booked", body: "Vaccinations and check-ups are easy to postpone, and without a reminder some are never booked." },
    ],
    helps: [
      { title: "Booking appointments and vaccinations", body: "Koli checks your calendar, offers free slots and records the booking, including the type of animal, the owner's name and the reason for the visit." },
      { title: "Flagging urgent cases", body: "Using the rules your clinic defines, Koli recognises descriptions that need immediate attention and passes them to your team with an alert. It does not give veterinary advice or diagnose." },
      { title: "Recurring questions", body: "Opening hours, address, parking, which animals you treat and a basic price list: whatever your clinic defined in advance." },
      { title: "The client's language", body: "Koli switches to the caller's language, including Arabic, Russian, English and French." },
      { title: "A record of every call", body: "Every call is logged and every enquiry is saved with the contact details given." },
    ],
    setup: [
      "Opening hours, and how out-of-hours calls are handled",
      "Which animals the clinic treats, and which it does not",
      "What counts as urgent, and who it goes to",
      "Which appointment types are booked by phone, and how long they are",
      "What to say when asked about prices",
      "How to handle an enquiry that needs a vet and cannot wait",
    ],
    inPhrase: "At a veterinary clinic",
    asks: ["My dog needs a vaccination, any appointment this week?", "My cat hasn't eaten in two days", "Do you treat rabbits?"],
    reply: "I have Wednesday at 4:30 pm. What is the dog's name and age?",
    faq: [
      { q: "Does Koli give veterinary advice?", a: "No. Koli does not diagnose or recommend treatment. It books appointments, answers what the clinic defined, and passes every enquiry that needs a vet to your team." },
      { q: "What happens in an emergency?", a: "Koli recognises cases by rules the clinic sets and passes them to your team with an immediate alert. It is not a replacement for an emergency service and does not claim to be one." },
      { q: "Can it connect to our calendar or management system?", a: "The default is Google Calendar, but it can also connect to another calendar or CRM. We go through your systems in the intro meeting." },
    ],
  },
  {
    slug: "auto-repair",
    updated: "2026-12-16",
    name: "Auto repair shops",
    forPhrase: "Virtual receptionist for a garage",
    tagline: "Service appointments, price questions and status updates, without leaving the car on the lift.",
    metaDescription:
      "A virtual receptionist for garages and auto repair shops: answers the phone and WhatsApp 24/7, books service and inspection appointments, collects vehicle details and flags urgent calls.",
    intro:
      "In a garage the hands are busy with a car and the phone keeps ringing. Koli answers instead of the mechanic: collects the vehicle details and a description of the problem, books an appointment and passes on whatever needs a decision.",
    pains: [
      { title: "Calls missed while working", body: "Someone with a broken car calls several garages and goes with the first that answers." },
      { title: "Details missing from the call", body: "Model, year and a description of the fault get written on a note or remembered. When they arrive incomplete, someone has to call back." },
      { title: "Status questions", body: "Customers call to ask whether the car is ready. Each call interrupts work." },
    ],
    helps: [
      { title: "Booking appointments", body: "Koli checks the calendar, offers free slots and books a service, a check or a test appointment." },
      { title: "Collecting vehicle details", body: "Make, model, year and a description of the fault are collected in the call and reach the garage in order." },
      { title: "Urgent calls", body: "A car that broke down on the road or a safety fault is flagged as urgent and passed on with an alert." },
      { title: "Recurring questions", body: "Hours, address, the services you offer and the vehicles you work on." },
      { title: "A record of every call", body: "Every call is logged and saved with the contact details." },
    ],
    setup: [
      "Opening hours, and how out-of-hours calls are handled",
      "Which vehicles and services the garage takes",
      "What to say when asked about prices",
      "What counts as urgent, and who it goes to",
      "Which appointments are booked directly and which are passed on for approval",
      "How to update a customer who calls to ask about status",
    ],
    inPhrase: "At a garage",
    asks: ["I need the annual service for a 2018 Corolla", "There's a noise from the brakes, can I come tomorrow?", "Do you do the annual inspection?"],
    reply: "I have tomorrow at 9:00. What is the licence plate, and how many kilometres are on it?",
    faq: [
      { q: "Does Koli give price quotes?", a: "Only from a price list the garage defined in advance. When no price is defined it does not make one up, and passes the enquiry to the garage." },
      { q: "What happens with a safety fault?", a: "Koli flags the call as urgent and passes it to your team with an alert, following the rules the garage set." },
      { q: "Can it connect to the system we use?", a: "The default is Google Calendar, and it can also connect to another calendar or CRM. We go through it in the intro meeting." },
    ],
  },
  {
    slug: "accounting",
    updated: "2026-12-16",
    name: "Accounting and bookkeeping firms",
    forPhrase: "Virtual receptionist for an accounting firm",
    tagline: "Enquiries from new and existing clients, document requests and meeting scheduling, even in tax season.",
    metaDescription:
      "A virtual receptionist for accounting firms and tax advisers: answers the phone and WhatsApp 24/7, books meetings, collects enquiry details and passes on what needs an accountant.",
    intro:
      "In tax season the firm's phone never stops, and the team is busy with the work itself. Koli answers every enquiry, finds out what the client needs, books a meeting and passes to your team whatever needs an accountant.",
    pains: [
      { title: "Tax-season overload", body: "Calls from existing and new clients arrive at once, and most are repeat questions." },
      { title: "New clients who get no answer", body: "Someone looking for an accountant calls several firms and chooses whoever answers." },
      { title: "Enquiries that never get recorded", body: "Details given in a call and written on a note get lost." },
    ],
    helps: [
      { title: "Booking meetings", body: "Koli checks the calendar, offers times and books a meeting with the client's details and the subject." },
      { title: "Sorting enquiries", body: "New client, existing client, a document request or an urgent question: each enquiry is recorded and passed to the right person." },
      { title: "Recurring questions", body: "Hours, address, the services the firm offers and what to bring to a first meeting." },
      { title: "The client's language", body: "Koli switches to the caller's language, including Arabic, Russian, English and French." },
      { title: "A record of every call", body: "Every call is logged and the details are saved." },
    ],
    setup: [
      "Opening hours, and what happens out of hours",
      "Which services the firm offers and to which clients",
      "Which meetings are booked directly and which are passed on for approval",
      "What counts as urgent, for example a nearby filing deadline",
      "What must not be answered in a call, such as tax advice",
      "Who each type of enquiry goes to",
    ],
    inPhrase: "At an accounting firm",
    asks: ["I need an accountant for a new business", "What do I need to bring to the meeting?", "I need help with my tax return."],
    reply: "I'd be glad to book you a meeting. Is it for a new business or an existing one?",
    faq: [
      { q: "Does Koli give tax advice?", a: "No. It books meetings, answers general questions the firm defined and passes every professional question to the accountant." },
      { q: "What about sensitive information?", a: "Koli collects only the details needed for scheduling and does not ask for documents or account numbers in the call." },
      { q: "Can it connect to the firm's calendar?", a: "Yes, Google Calendar or another calendar you work with. We go through it in the intro meeting." },
    ],
  },
]

export function getIndustryEn(slug: string) {
  return INDUSTRIES_EN.find((i) => i.slug === slug)
}
