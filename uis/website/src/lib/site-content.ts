export type Service = {
  title: string;
  items: string[];
};

export type Clinic = {
  name: string;
  city: string;
  state: string;
  phone: string;
  hours: string;
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Locations", href: "#locations" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  title: "Healthcare that adapts to your life",
  subtitle:
    "12 outpatient clinics in the US and UK offering same-day appointments, extended hours and bilingual care.",
  cta: "Request an appointment",
  ctaHref: "/application",
};

export const services: Service[] = [
  {
    title: "Primary Care and Chronic Disease",
    items: [
      "Same-day appointments with primary care physicians",
      "Continuous management of diabetes, hypertension and asthma",
    ],
  },
  {
    title: "Specialist Consultations",
    items: [
      "Cardiology, endocrinology, pulmonology and women's health",
      "Coordinated referrals within the HealthCore network",
    ],
  },
  {
    title: "Preventive Health and Wellness",
    items: [
      "Check-ups, vaccination and annual screenings",
      "Mental health counselling and psychiatry referrals",
    ],
  },
];

export const whyHealthCore = [
  "Same-day appointments in most locations",
  "Extended hours: weekdays up to 7pm or 8pm, Saturdays available",
  "Bilingual staff in English and Spanish in US locations",
  "12 clinics across Texas, Florida, Georgia and the UK",
];

export const clinics: Clinic[] = [
  {
    name: "HealthCore Austin Central",
    city: "Austin",
    state: "TX",
    phone: "(512) 340-8800",
    hours: "Mon-Fri 7am-8pm · Sat 9am-3pm",
  },
  {
    name: "HealthCore Austin North",
    city: "Austin",
    state: "TX",
    phone: "(512) 340-8810",
    hours: "Mon-Fri 8am-7pm",
  },
  {
    name: "HealthCore San Antonio",
    city: "San Antonio",
    state: "TX",
    phone: "(210) 720-4400",
    hours: "Mon-Fri 8am-6pm · Sat 9am-1pm",
  },
  {
    name: "HealthCore Miami",
    city: "Miami",
    state: "FL",
    phone: "(305) 510-7700",
    hours: "Mon-Fri 7am-8pm · Sat 9am-4pm",
  },
  {
    name: "HealthCore Orlando",
    city: "Orlando",
    state: "FL",
    phone: "(407) 892-6600",
    hours: "Mon-Fri 8am-6pm",
  },
  {
    name: "HealthCore Atlanta",
    city: "Atlanta",
    state: "GA",
    phone: "(404) 330-9900",
    hours: "Mon-Fri 8am-7pm",
  },
];

export const contact = {
  email: "info@healthcore.com",
  hqPhone: "(512) 340-8800",
  miamiPhone: "(305) 510-7700",
  ukPhone: "+44 20 7946 0100",
};
