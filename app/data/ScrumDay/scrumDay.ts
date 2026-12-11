// Content for /scrum-day-nigeria. This page is about ValueHut Consulting's role in
// Scrum Day Nigeria and its impact; tickets, speakers and the programme live
// on the official event site, which every event link points to.

export const SCRUM_DAY_SITE = "https://www.scrumday.ng";
export const SCRUM_DAY_PLAYLIST =
  "https://www.youtube.com/playlist?list=PLs9gs6GduVHVVMITXpiA0lKBVK7H8bbb4";
export const SCRUM_DAY_PLAYLIST_COUNT = 18;

export const heroData = {
  pill: "Our community work · Scrum Day Nigeria",
  title: "Helping African teams build better products, together",
  subtitle:
    "Since 2025, ValueHut Consulting has convened Scrum Day Nigeria, a yearly practitioner-led conference where engineering, product and agile leaders share what is really working in African organisations.",
  buttonText: "Visit scrumday.ng ↗",
  buttonLink: SCRUM_DAY_SITE,
  backgroundImage: "/images/scrum-day/hero-ballroom.jpg",
};

export const whyWeStarted = {
  eyebrow: "Why we started it",
  title: "Africa has stories about better ways of working. Too few get told.",
  paragraphs: [
    "Agile methods have existed for decades, but case studies from our continent remain limited. Many African organisations still work in rigid structures that slow delivery down.",
    "Scrum Day Nigeria gives practitioners a stage to share how their teams deliver, and gives leaders a room to learn from peers facing the same market. It is an event supported by Scrum.org, convened by Sam Adesoga, Professional Scrum Trainer and Managing Partner at ValueHut Consulting.",
  ],
};

export interface ImpactStat {
  value: string;
  label: string;
}

export const impactStats: ImpactStat[] = [
  { value: "500", label: "Attendees across two editions, 150 in 2025 and 350 in 2026" },
  { value: "2.3×", label: "Growth in attendance from the first edition to the second" },
  { value: "72%", label: "Of attendees make or influence technology decisions" },
  { value: "4", label: "National outlets covered the 2026 edition" },
];

export interface AttendanceYear {
  year: string;
  label: string;
  /** Share of the bar track, 0–100. Omitted for a year still to come. */
  percent?: number;
}

export const attendance: AttendanceYear[] = [
  { year: "2025", label: "150", percent: 30 },
  { year: "2026", label: "350", percent: 70 },
  { year: "2027", label: "500+ expected" },
];

export const speakerOrganisations: string[] = [
  "MTN Nigeria",
  "Sterling Bank",
  "Interswitch",
  "GoPaddi",
  "DKO Consulting",
  "Scrum.org",
  "Toyota",
  "KPMG",
  "Tenth Consulting",
  "Kuda",
  "Wakanow",
];

export const discussionTopics: string[] = [
  "Getting leadership to back Scrum adoption",
  "Quality as a shared responsibility, not a QA hand-off",
  "Using AI responsibly in product development",
  "Validating innovation with consumer insight",
  "Culture and collaboration across delivery teams",
];

export interface Edition {
  year: string;
  theme: string;
  when: string;
  summary?: string;
  upcoming?: boolean;
}

export const editions: Edition[] = [
  {
    year: "2025",
    theme: "Innovation and Products for Better Outcomes",
    when: "March 2025 · The Civic Centre, Lagos",
    summary: "Our first edition, with 150 attendees",
  },
  {
    year: "2026",
    theme: "Building Better Products: Sooner, Safer, Happier",
    when: "24 March 2026 · Lagos Oriental Hotel",
    summary: "350 attendees and 15 speakers, in partnership with MTN Nigeria",
  },
  {
    year: "2027",
    theme: "Flow and Value in the Agentic Enterprise",
    when: "15 April 2027 · Lagos Oriental Hotel",
    upcoming: true,
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
}

export const gallery: GalleryImage[] = [
  {
    src: "/images/scrum-day/panel-ai.jpg",
    alt: "Panel on the impact of AI on product delivery at Scrum Day Nigeria 2026",
  },
  {
    src: "/images/scrum-day/speaker-stage.jpg",
    alt: "A speaker addressing the audience at Scrum Day Nigeria 2026",
  },
  {
    src: "/images/scrum-day/audience.jpg",
    alt: "Attendees listening to a session at Scrum Day Nigeria 2026",
  },
];

export interface Talk {
  id: string;
  title: string;
  speaker: string;
  duration: string;
}

// The featured talks; the rest are on the YouTube playlist. The first is shown
// as the wide lead card.
export const featuredTalks: Talk[] = [
  { id: "XJbT_nlIQcs", title: "Welcome speech", speaker: "Sam Adesoga, Convener", duration: "12:16" },
  { id: "uqXHKqNnt6A", title: "Leading Transformation from the Top", speaker: "Keynote, Bukola Ajayi", duration: "9:10" },
  { id: "39v_GZGA4lA", title: "How FMCG Innovates at Scale", speaker: "Keynote, Dolapo Kuye Otegbayi", duration: "31:55" },
  { id: "LURnojskVLw", title: "The AI-Augmented Sprint", speaker: "Ebuka Ezewuzie", duration: "21:05" },
  { id: "TsEvsZrJQro", title: "Scrum Master: Team Facilitator to Product Enabler", speaker: "Tunde Daranijo", duration: "28:30" },
  { id: "WNrNiFeN6co", title: "Quality is Not Just a Phase: QA in Professional Scrum", speaker: "Abimbola Babalola", duration: "22:03" },
  { id: "kqtoWSv3Va0", title: "Playing the Product Game Right", speaker: "Sam Adesoga", duration: "27:57" },
];

export const closingCta = {
  title: "Be part of the next chapter",
  text: "Scrum Day Nigeria 2027 is on 15 April in Lagos. Tickets, speakers, the programme and partnership options are all on the official site.",
  buttonText: "Visit scrumday.ng ↗",
};
