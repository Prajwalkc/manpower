/**
 * One page per destination country, at /hire-nepali-workers/<slug>/.
 *
 * Keep every line here checkable: embassy locations, Nepal's free-visa,
 * free-ticket policy for the GCC, and Japan's Specified Skilled Worker (SSW)
 * rules are public facts. Do not add client names, numbers placed per country
 * or salary figures unless the office confirms them.
 */

export type Country = {
  slug: string;
  /** Name as used in a sentence: "the UAE", "Saudi Arabia". */
  name: string;
  /** Name for headings and lists. */
  short: string;
  native: string;
  lang: "ar" | "ja";
  /** Matches `country` in src/data/demands.ts. */
  demandKey: string;
  /** Cities named in the intro. */
  cities: string;
  /** Where the employer's documents are attested. */
  embassy: string;
  gcc: boolean;
};

export const COUNTRIES: Country[] = [
  {
    slug: "uae",
    name: "the UAE",
    short: "UAE",
    native: "الإمارات",
    lang: "ar",
    demandKey: "UAE",
    cities: "Dubai, Abu Dhabi, Sharjah and the other emirates",
    embassy: "the Embassy of Nepal in Abu Dhabi or the Consulate General of Nepal in Dubai",
    gcc: true,
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    short: "Saudi Arabia",
    native: "السعودية",
    lang: "ar",
    demandKey: "Saudi Arabia",
    cities: "Riyadh, Jeddah, Dammam and across the Kingdom",
    embassy: "the Embassy of Nepal in Riyadh or the Consulate General of Nepal in Jeddah",
    gcc: true,
  },
  {
    slug: "qatar",
    name: "Qatar",
    short: "Qatar",
    native: "قطر",
    lang: "ar",
    demandKey: "Qatar",
    cities: "Doha and across Qatar",
    embassy: "the Embassy of Nepal in Doha",
    gcc: true,
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    short: "Kuwait",
    native: "الكويت",
    lang: "ar",
    demandKey: "Kuwait",
    cities: "Kuwait City and across Kuwait",
    embassy: "the Embassy of Nepal in Kuwait City",
    gcc: true,
  },
  {
    slug: "oman",
    name: "Oman",
    short: "Oman",
    native: "عُمان",
    lang: "ar",
    demandKey: "Oman",
    cities: "Muscat, Sohar, Salalah and across Oman",
    embassy: "the Embassy of Nepal in Muscat",
    gcc: true,
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    short: "Bahrain",
    native: "البحرين",
    lang: "ar",
    demandKey: "Bahrain",
    cities: "Manama and across Bahrain",
    embassy: "the Embassy of Nepal in Manama",
    gcc: true,
  },
  {
    slug: "japan",
    name: "Japan",
    short: "Japan",
    native: "日本",
    lang: "ja",
    demandKey: "Japan",
    cities: "Japan",
    embassy: "",
    gcc: false,
  },
];

export const countryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug);

/** What we handle for an employer in this country. Six tiles, like /employers/. */
export function countryWhy(c: Country): [string, string][] {
  if (!c.gcc) {
    return [
      ["SSW route", "Recruitment for Japan runs through the Specified Skilled Worker programme, under the 2019 Nepal–Japan memorandum of cooperation."],
      ["Tests first", "SSW candidates must pass a skills test for the field and a Japanese-language test (JFT-Basic or JLPT N4) before they can apply."],
      ["Your selection", "You interview and select candidates in Kathmandu or by video."],
      ["DoFE approval", "Every placement is approved by Nepal’s Department of Foreign Employment."],
      ["Preparation", "Mandatory orientation and pre-departure training in Nepal."],
      ["Accountability", "One licensed agency and one point of contact, with follow-up after arrival."],
    ];
  }
  return [
    ["Attestation", `Your demand letter and power of attorney are attested by ${c.embassy}. We guide you through it.`],
    ["DoFE approval", "We get approval from Nepal’s Department of Foreign Employment before recruiting."],
    ["Trade tests", "Candidates are skill-tested, interviewed and reference-checked in Kathmandu."],
    ["Your selection", "You interview and select in Kathmandu or by video."],
    ["Medical & visa", "Medical checks at a GCC-approved centre, visa processing and pre-departure training."],
    ["Free visa, free ticket", `Nepal’s free-visa, free-ticket policy applies to ${c.name}: the employer pays the visa and air ticket.`],
  ];
}

/** Short FAQ for the country page. Answers repeat facts stated elsewhere on the site. */
export function countryFaq(c: Country): [string, string][] {
  const start: [string, string] = [
    `How do I hire Nepali workers for ${c.name}?`,
    `Send us your demand letter with the trades, numbers and salary. We get it attested${c.gcc ? ` by ${c.embassy}` : ""} and approved by Nepal’s Department of Foreign Employment, then source, test and present candidates for you to select.`,
  ];
  const time: [string, string] = [
    "How long does it take?",
    c.gcc
      ? "Usually about 30 days from your demand letter, depending on visa processing."
      : "It depends on test dates and visa processing. Candidates must pass the SSW skills and Japanese-language tests first, so tell us your start date and we will plan backwards from it.",
  ];
  const licence: [string, string] = [
    "Is IPS Manpower licensed?",
    "Yes. We hold licence 424/060/061 from the Department of Foreign Employment, Government of Nepal, issued under the Foreign Employment Act, 2064 and renewed every year. A copy can be sent with any agreement.",
  ];
  const costs: [string, string] = c.gcc
    ? [
        "Who pays the visa and air ticket?",
        `Under Nepal’s free-visa, free-ticket policy for ${c.name}, the employer pays the visa and air ticket. We support the employer-pays principle, and workers are never charged more than the legal limit.`,
      ]
    : [
        "Which jobs can be filled in Japan?",
        "Only jobs in Specified Skilled Worker fields, such as construction, building cleaning, food service and accommodation. Tell us the field and number of workers and we will confirm what we can supply.",
      ];
  return [start, time, costs, licence];
}
