import {
  FAQ_SECTION_ID,
  HOW_SECTION_ID,
  INSURANCE_SECTION_ID,
  PHONE,
  SERVICE_STATES,
  TREATMENTS_SECTION_ID,
} from "@/lib/constants";

export const PAGE = {
  title: "Treatment-Resistant Depression Care | Spravato & TMS | Headlight",
  description: `Spravato® and BrainsWay Deep TMS™ for adults whose depression hasn’t responded to standard treatment. In-network care with an average covered co-pay of about $30. Book a free consultation or call ${PHONE}.`,
  nav: [
    { label: "Treatments", href: `#${TREATMENTS_SECTION_ID}` },
    { label: "Insurance", href: `#${INSURANCE_SECTION_ID}` },
    { label: "How it works", href: `#${HOW_SECTION_ID}` },
    { label: "FAQ", href: `#${FAQ_SECTION_ID}` },
  ],
  hero: {
    eyebrow: "Spravato® and BrainsWay Deep TMS™",
    heading: "Relief is possible when depression hasn’t lifted",
    lead: "Advanced, FDA-recognized care for treatment-resistant depression. Headlight is in-network with most major insurers, and covered members pay an average co-pay of about $30.",
    note: `Available in ${SERVICE_STATES.join(", ")}. A free consultation confirms whether Spravato or TMS is a fit, and where you can be seen.`,
  },
  trust: [
    { title: "FDA-recognized options", text: "Spravato and TMS for depression that hasn’t responded" },
    { title: "In-network care", text: "Most major insurers, paperwork handled for you" },
    { title: "About $30 co-pay", text: "Average for covered members" },
    { title: "Judgment-free support", text: "Licensed clinicians, personalized plans" },
  ],
  qualify: {
    heading: "Find out if you qualify",
    lead: "Share a few details about your insurance and treatment history. We’ll review whether Spravato or TMS may be an option, and a care coordinator will follow up.",
    points: [
      "Takes a few minutes",
      "We’ll check your insurance",
      "No obligation to start treatment",
    ],
  },
  treatments: {
    heading: "Two advanced options when standard care hasn’t been enough",
    lead: "Talk therapy and medication help many people. When they don’t bring enough relief, interventional psychiatry offers a different path.",
    items: [
      {
        id: "spravato",
        kicker: "Spravato® (esketamine)",
        heading: "A nasal spray for treatment-resistant depression",
        body: "Spravato is esketamine, given as a nasal spray in a Headlight clinic. It is FDA-approved for treatment-resistant depression and for depressive symptoms in adults with major depressive disorder. Many people notice a change sooner than with traditional antidepressants.",
        points: [
          "Administered in clinic, with monitoring afterward",
          "Used alongside an oral antidepressant, as prescribed",
          "You’ll need a ride home after each session",
        ],
        href: "https://headlight.health/esketamine-treatment/",
        imageAlt: "Two people talking on a couch during a Spravato consultation",
      },
      {
        id: "tms",
        kicker: "TMS with BrainsWay Deep TMS™",
        heading: "Magnetic pulses that target mood circuits",
        body: "TMS is a non-invasive procedure for people who haven’t found relief through therapy or medication. Headlight uses BrainsWay Deep TMS, which reaches deeper and broader brain networks than figure-8 TMS. You stay awake, and you can drive yourself home.",
        points: [
          "No anesthesia or sedation",
          "Typical sessions last about 30 minutes",
          "Usually five days a week for several weeks",
        ],
        href: "https://headlight.health/tms/",
        imageAlt: "Patient seated during a BrainsWay Deep TMS session",
      },
    ],
  },
  insurance: {
    heading: "Affordable care, with insurance we already work with",
    lead: "We’re in-network with most major insurers. Covered members pay an average co-pay of about $30. We handle the paperwork so you can focus on feeling better.",
    note: "Co-pay amounts vary by plan. We’ll verify benefits before treatment so you know what to expect.",
    insurers: [
      { name: "Aetna", src: "/images/insurers/aetna.svg" },
      { name: "Blue Cross", src: "/images/insurers/blue-cross.svg" },
      { name: "Cigna", src: "/images/insurers/cigna.svg" },
      { name: "United Healthcare", src: "/images/insurers/united.svg" },
      { name: "Humana", src: "/images/insurers/humana.svg" },
      { name: "Moda Health", src: "/images/insurers/moda.svg" },
      { name: "Kaiser Permanente", src: "/images/insurers/kaiser.svg" },
    ],
  },
  how: {
    heading: "How it works",
    lead: "Three simple steps. We stay with you from the first conversation through the start of care.",
    steps: [
      {
        title: "Contact us",
        text: "Book a free consultation, send the qualify form, or call. Tell us what you’ve already tried.",
      },
      {
        title: "Get matched",
        text: "A clinician reviews your history, insurance, and goals, then recommends the path that fits.",
      },
      {
        title: "Start your journey",
        text: "If Spravato or TMS is right for you, we coordinate scheduling and benefits so treatment can begin.",
      },
    ],
  },
  proof: {
    heading: "Care that feels personal",
    quote:
      "Building a connection to my therapist has been amazing. They are always able to make time and offer the best advice.",
    name: "Michelle, 34",
    detail: "Headlight customer",
    support:
      "Every plan is built around you: licensed clinicians, clear next steps, and a team that handles insurance so you don’t have to.",
  },
  faqs: [
    {
      q: "Who is a candidate for Spravato or TMS?",
      a: "These treatments are for adults whose depression hasn’t responded well enough to standard options such as therapy or antidepressant medication. A Headlight clinician reviews your history, current medications, and overall health before recommending either treatment. Not everyone qualifies.",
    },
    {
      q: "Will insurance cover this?",
      a: "Headlight is in-network with most major insurers, including Aetna, Blue Cross, Cigna, United Healthcare, Humana, Moda, and Kaiser. Covered members pay an average co-pay of about $30. Spravato sessions are covered by most major plans, and TMS is covered by most insurance. We’ll verify your benefits before treatment begins. Coverage is not guaranteed.",
    },
    {
      q: "Where can I receive care?",
      a: "Headlight serves Alaska, California, Colorado, Oregon, Texas, and Washington. Spravato and TMS are in-person treatments at select clinics. Your care coordinator will confirm whether a location near you offers the treatment you’re considering.",
    },
    {
      q: "What should I expect with Spravato?",
      a: "Spravato is given as a nasal spray at the clinic. Afterward you may feel dissociation, dizziness, or sedation, so you’ll need someone to drive you home. A clinician monitors you during and after each session. Common side effects can include dissociation, dizziness, nausea, and increased blood pressure.",
    },
    {
      q: "What should I expect with TMS?",
      a: "You sit in a chair, awake, while the device delivers magnetic pulses. Most people feel a tapping on the scalp. Sessions average about 30 minutes, with no recovery time. Treatment usually means visiting five days a week for 6 to 9 weeks. TMS is not the same as ECT.",
    },
    {
      q: "Is the consultation really free?",
      a: "Yes. The first conversation is free and comes with no obligation. We’ll answer questions, review your history, and check insurance so you know the next step.",
    },
  ],
  book: {
    heading: "Book your free consultation",
    lead: "Choose a time that works for you, or call and we’ll help you get started. We’ll talk through Spravato, TMS, and your insurance.",
  },
  final: {
    heading: "A brighter path forward can start today",
    lead: "If depression hasn’t responded to treatment, you still have options. Book a free consultation or call our team.",
  },
} as const;
