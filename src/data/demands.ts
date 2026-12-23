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
  /** Pre-approval date from the advertisement, in Bikram Sambat. */
  approvalDateBs?: string;
  /**
   * Date the demand closes, if known. Drives the status badge, so setting it
   * means a demand stops showing as open on its own once it passes.
   */
  validUntil?: string;
  /** Interview month as `YYYY-MM`, when only the month is known. */
  interviewMonth?: string;
  /** Exact interview window, inclusive, when the days are fixed. */
  interviewFrom?: string;
  interviewTo?: string;
  interviewLocation: string;
  /** Nepali-calendar interview dates, shown alongside the Gregorian ones. */
  interviewBs?: string;
  fees: {
    employerPays: string[];
    workerPays: string[];
  };
  /** Force the listing to show as closed, whatever its dates say. */
  closed?: boolean;
}

const liveDemands: Demand[] = [
  {
    id: "sri-murni-electronics-malaysia",
    // Malaysia intake is paused: never show this one as open.
    closed: true,
    employer: "Sri Murni Electronics Sdn. Bhd.",
    country: "Malaysia",
    city: "Selangor",
    ltNumber: "348921",
    chalaniNumber: "60312845",
    approvalDateBs: "२०८३/०४/१२",
    currency: "MYR",
    positions: [
      { title: "Production Operator", male: 30, female: 0, salary: 1700, salaryNpr: 56100 },
      { title: "General Worker (Factory)", male: 13, female: 0, salary: 1700, salaryNpr: 56100 },
      { title: "Packing Helper", male: 13, female: 0, salary: 1700, salaryNpr: 56100 },
      { title: "Forklift Operator", male: 3, female: 0, salary: 1900, salaryNpr: 62700 },
      { title: "Quality Checker", male: 5, female: 0, salary: 1750, salaryNpr: 57750 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 3,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: true,
    accommodation: true,
    // Only the interview month is fixed so far; validUntil closes the listing
    // at month end without needing a redeploy.
    interviewMonth: "2026-11",
    validUntil: "2026-11-30",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: [
        "Medical examination abroad",
        "Insurance and premium during employment",
        "Air ticket",
        "Language fee",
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
  {
    id: "al-rayyan-contracting-qatar",
    employer: "Al Rayyan Contracting & Trading W.L.L.",
    country: "Qatar",
    city: "Doha",
    ltNumber: "346502",
    chalaniNumber: "60298711",
    approvalDateBs: "२०८३/०४/०८",
    currency: "QAR",
    positions: [
      { title: "Mason", male: 8, female: 0, salary: 1200, salaryNpr: 46080 },
      { title: "Steel Fixer", male: 5, female: 0, salary: 1200, salaryNpr: 46080 },
      { title: "Shuttering Carpenter", male: 5, female: 0, salary: 1200, salaryNpr: 46080 },
      { title: "Construction Helper", male: 18, female: 0, salary: 1000, salaryNpr: 38400 },
      { title: "Light Driver", male: 2, female: 0, salary: 1500, salaryNpr: 57600 },
      { title: "Cleaner", male: 5, female: 0, salary: 1000, salaryNpr: 38400 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: true,
    accommodation: true,
    // Only the interview month is fixed so far; validUntil closes the listing
    // at month end without needing a redeploy.
    interviewMonth: "2026-12",
    validUntil: "2026-12-31",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: [
        "Medical examination abroad",
        "Insurance and premium during employment",
        "Air ticket",
        "Language fee",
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
  {
    id: "emirates-gulf-facilities-uae",
    employer: "Emirates Gulf Facilities Management LLC",
    country: "UAE",
    city: "Dubai",
    ltNumber: "344117",
    chalaniNumber: "60284402",
    approvalDateBs: "२०८३/०३/२९",
    currency: "AED",
    positions: [
      { title: "AC Technician", male: 2, female: 0, salary: 1500, salaryNpr: 57060 },
      { title: "Electrician", male: 2, female: 0, salary: 1400, salaryNpr: 53256 },
      { title: "Plumber", male: 2, female: 0, salary: 1300, salaryNpr: 49452 },
      { title: "Security Guard", male: 4, female: 0, salary: 1200, salaryNpr: 45648 },
      { title: "Cleaner", male: 10, female: 0, salary: 1000, salaryNpr: 38040 },
      { title: "General Helper", male: 8, female: 0, salary: 1000, salaryNpr: 38040 },
    ],
    minimumQualification: "Skilled in the relevant trade",
    hoursPerDay: 8,
    daysPerWeek: 6,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "As per company rules",
    food: true,
    accommodation: true,
    // Only the interview month is fixed so far; validUntil closes the listing
    // at month end without needing a redeploy.
    interviewMonth: "2026-10",
    validUntil: "2026-10-31",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: [
        "Medical examination abroad",
        "Insurance and premium during employment",
        "Air ticket",
        "Language fee",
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
  {
    id: "construct-nord-romania",
    // Romania is not a current market: never show this one as open.
    closed: true,
    employer: "Construct Nord S.R.L.",
    country: "Romania",
    city: "Bucharest",
    ltNumber: "345880",
    chalaniNumber: "60291563",
    approvalDateBs: "२०८३/०४/०५",
    currency: "EUR",
    positions: [
      { title: "Welder (6G / ARC)", male: 4, female: 0, salary: 750, salaryNpr: 121500 },
      { title: "Structural Fitter", male: 3, female: 0, salary: 700, salaryNpr: 113400 },
      { title: "Shuttering Carpenter", male: 3, female: 0, salary: 700, salaryNpr: 113400 },
      { title: "Construction Helper", male: 5, female: 0, salary: 650, salaryNpr: 105300 },
      { title: "Warehouse Packer", male: 5, female: 0, salary: 650, salaryNpr: 105300 },
    ],
    minimumQualification: "Skilled in the relevant trade, able to understand English",
    hoursPerDay: 8,
    daysPerWeek: 5,
    contractYears: 2,
    overtime: "As per company rules",
    annualLeave: "21 days per year",
    food: false,
    accommodation: true,
    // Only the interview month is fixed so far; validUntil closes the listing
    // at month end without needing a redeploy.
    interviewMonth: "2026-11",
    validUntil: "2026-11-30",
    interviewLocation: "Manpower office, Kathmandu",
    fees: {
      employerPays: [
        "Medical examination abroad",
        "Insurance and premium during employment",
        "Air ticket",
        "Language fee",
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

/** Everything publishes; samples are labelled rather than hidden. */
export const demands: Demand[] = liveDemands;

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
  if (demand.closed) return "closed";
  const closesOn = demand.validUntil ?? demand.interviewTo;
  // No closing date published — treat as open until one is added.
  if (!closesOn) return "open";
  const end = new Date(`${closesOn}T23:59:59`);
  if (now > end) return "closed";
  const daysLeft = (end.getTime() - now.getTime()) / 86_400_000;
  return daysLeft <= 7 ? "closing" : "open";
};

