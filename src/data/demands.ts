/**
 * Active job demands.
 *
 * HOW TO ADD A DEMAND
 * -------------------
 * Copy an entry below, change the values, and push to `main` — GitHub Actions
 * rebuilds and redeploys the site automatically. Nothing else needs editing.
 *
 * Figures here are reproduced from the approved newspaper advertisement and are
 * legally meaningful (particularly `fees`, which records who pays what). Check
 * every number against the printed ad before publishing.
 *
 * Dates are ISO `YYYY-MM-DD` (Gregorian). `interviewTo` drives the status badge
 * on the page, so a demand stops showing as open on its own once that date
 * passes — but it does NOT disappear. Remove or archive finished demands.
 */

export interface DemandPosition {
  /** Job title exactly as approved in the advertisement. */
  title: string;
  male: number;
  female: number;
  /** Monthly salary in the destination currency. */
  salary: number;
  /** Monthly salary in Nepali rupees, as printed. */
  salaryNpr: number;
}

export interface Demand {
  id: string;
  employer: string;
  country: string;
  city?: string;
  /** Labour approval / LT number from the advertisement. */
  ltNumber?: string;
  /** Chalani (dispatch) number from the advertisement. */
  chalaniNumber?: string;
  currency: string;
  positions: DemandPosition[];
  minimumQualification: string;
  hoursPerDay: number;
  daysPerWeek: number;
  contractYears: number;
  overtime: string;
  annualLeave: string;
  food: boolean;
  accommodation: boolean;
  /** Interview window, inclusive. */
  interviewFrom: string;
  interviewTo: string;
  interviewLocation: string;
  /** Nepali-calendar interview dates, shown alongside the Gregorian ones. */
  interviewBs?: string;
  fees: {
    employerPays: string[];
    workerPays: string[];
  };
}

const liveDemands: Demand[] = [
  {
    id: "vilvam-technical-uae-2026-06",
    // Printed on the advertisement as "SERCES" — verify the legal spelling.
    employer: "Vilvam Technical Serces LLC",
    country: "UAE",
    ltNumber: "341633",
    chalaniNumber: "60255067",
    currency: "AED",
    positions: [
      { title: "Assistant Stone Mason", male: 2, female: 0, salary: 1200, salaryNpr: 45645 },
      { title: "Carpenter Assistant", male: 2, female: 0, salary: 1200, salaryNpr: 45645 },
      { title: "Electrician Assistant", male: 2, female: 0, salary: 1200, salaryNpr: 45645 },
      { title: "Plumber Assistant", male: 1, female: 0, salary: 1200, salaryNpr: 45645 },
      { title: "Reinforce Fitter Assistant", male: 1, female: 0, salary: 1200, salaryNpr: 45645 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: true,
    accommodation: true,
    interviewFrom: "2026-06-09",
    interviewTo: "2026-06-12",
    interviewBs: "2083 Jestha 26–29",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: [
        "Medical examination abroad",
        "Insurance and premium during employment",
        "Air ticket",
        "Visa fee",
        "Visa stamping fee",
      ],
      workerPays: [
        "Medical examination in Nepal",
        "Term life insurance in Nepal",
        "Social Security Fund (SSF) — Rs. 2,596",
        "Orientation training — Rs. 700",
        "Welfare Fund — Rs. 1,500",
      ],
    },
  },
];

/**
 * PREVIEW ONLY — not real vacancies.
 *
 * These exist so the "open demand" states (homepage teaser, green status badge,
 * live Apply button) can be seen before a real open demand exists. They are NOT
 * real jobs: the employer, salaries, vacancy counts and LT number are invented.
 *
 * Never let these reach the public site. A fabricated vacancy can send someone
 * to Kathmandu and through a paid medical for a job that does not exist, and an
 * unapproved posting is a licensing risk for a DoFE-licensed agency.
 *
 * They deliberately carry no `ltNumber`: an LT number is a real government
 * approval issued per demand, so inventing a plausible one would make a fake
 * vacancy look officially sanctioned. The card simply omits the line.
 *
 * Delete this array once a real open demand exists.
 */
const previewDemands: Demand[] = [
  {
    id: "PREVIEW-MOCK-MALAYSIA",
    employer: "Seri Pacific Manufacturing Sdn Bhd",
    country: "Malaysia",
    city: "Kuala Lumpur",
    currency: "MYR",
    positions: [
      { title: "Production Operator", male: 10, female: 5, salary: 1700, salaryNpr: 52700 },
      { title: "Forklift Operator", male: 3, female: 0, salary: 1900, salaryNpr: 58900 },
      { title: "Quality Checker", male: 2, female: 2, salary: 1800, salaryNpr: 55800 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 3,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: false,
    accommodation: true,
    interviewFrom: "2026-09-22",
    interviewTo: "2026-09-24",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: ["Medical examination abroad", "Air ticket", "Visa fee", "Work permit"],
      workerPays: ["Medical examination in Nepal", "Welfare Fund — Rs. 1,500"],
    },
  },
  {
    id: "PREVIEW-MOCK-DUBAI",
    employer: "Grand Horizon Hospitality LLC",
    country: "UAE",
    city: "Dubai",
    currency: "AED",
    positions: [
      { title: "Housekeeping Attendant", male: 4, female: 4, salary: 1500, salaryNpr: 57000 },
      { title: "Waiter / Waitress", male: 3, female: 3, salary: 1600, salaryNpr: 60800 },
      { title: "Commis Chef", male: 2, female: 0, salary: 2200, salaryNpr: 83600 },
    ],
    minimumQualification: "Relevant hospitality experience",
    hoursPerDay: 9,
    daysPerWeek: 6,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "30 days after 2 years",
    food: true,
    accommodation: true,
    interviewFrom: "2026-10-06",
    interviewTo: "2026-10-09",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: ["Medical examination abroad", "Air ticket", "Visa fee", "Visa stamping fee"],
      workerPays: [
        "Medical examination in Nepal",
        "Social Security Fund (SSF) — Rs. 2,596",
        "Orientation training — Rs. 700",
      ],
    },
  },
  {
    id: "PREVIEW-MOCK-ROMANIA",
    employer: "Carpathia Construct SRL",
    country: "Romania",
    city: "Bucharest",
    currency: "EUR",
    positions: [
      { title: "Welder (6G)", male: 5, female: 0, salary: 850, salaryNpr: 131700 },
      { title: "Steel Fixer", male: 6, female: 0, salary: 750, salaryNpr: 116200 },
      { title: "Mason", male: 4, female: 0, salary: 780, salaryNpr: 120900 },
    ],
    minimumQualification: "Trade certificate and relevant experience",
    hoursPerDay: 8,
    daysPerWeek: 5,
    contractYears: 2,
    overtime: "Paid as per Romanian labour law",
    annualLeave: "21 days per year",
    food: false,
    accommodation: true,
    interviewFrom: "2026-10-20",
    interviewTo: "2026-10-23",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: ["Air ticket", "Work permit", "Residence permit"],
      workerPays: [
        "Medical examination in Nepal",
        "Visa fee",
        "Welfare Fund — Rs. 1,500",
      ],
    },
  },
  {
    id: "PREVIEW-MOCK-DO-NOT-PUBLISH",
    employer: "Al Nakheel Contracting LLC",
    country: "Qatar",
    city: "Doha",
    currency: "QAR",
    positions: [
      { title: "Steel Fixer", male: 6, female: 0, salary: 1400, salaryNpr: 51200 },
      { title: "Shuttering Carpenter", male: 4, female: 0, salary: 1500, salaryNpr: 54900 },
      { title: "Scaffolder", male: 2, female: 0, salary: 1300, salaryNpr: 47500 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: true,
    accommodation: true,
    interviewFrom: "2026-09-15",
    interviewTo: "2026-09-18",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: ["Medical examination abroad", "Air ticket", "Visa fee"],
      workerPays: ["Medical examination in Nepal", "Welfare Fund — Rs. 1,500"],
    },
  },
];

/**
 * Preview demands appear in `next dev`, and in a production build only when
 * NEXT_PUBLIC_SHOW_PREVIEW_DEMANDS=1 is set explicitly:
 *
 *   NEXT_PUBLIC_SHOW_PREVIEW_DEMANDS=1 npm run build && npx serve out
 *
 * That renders exactly what production renders, locally. The deploy workflow
 * never sets the variable, so the site GitHub Pages serves stays free of them.
 */
const showPreviewDemands =
  process.env.NODE_ENV === "development" ||
  process.env.NEXT_PUBLIC_SHOW_PREVIEW_DEMANDS === "1";

export const demands: Demand[] = showPreviewDemands
  ? [...previewDemands, ...liveDemands]
  : liveDemands;

/** Total vacancies across every position in a demand. */
export const totalVacancies = (demand: Demand) =>
  demand.positions.reduce((sum, p) => sum + p.male + p.female, 0);

export type DemandStatus = "open" | "closing" | "closed";

/**
 * Status of a demand relative to `now`.
 *
 * Computed at view time rather than build time so a demand does not keep
 * claiming to be open after its interview window passes without a redeploy.
 */
export const demandStatus = (demand: Demand, now: Date): DemandStatus => {
  const end = new Date(`${demand.interviewTo}T23:59:59`);
  if (now > end) return "closed";
  const daysLeft = (end.getTime() - now.getTime()) / 86_400_000;
  return daysLeft <= 7 ? "closing" : "open";
};
