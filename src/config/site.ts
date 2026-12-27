/**
 * Everything the site says about how to reach the agency, in one place.
 *
 * WHATSAPP: the Nepal number below was confirmed by Prajwal. To change it,
 * edit `whatsapp` and `whatsappDisplay` here only; every button on the site
 * reads from this file.
 */
export const CONTACT = {
  /** Digits only, country code first, for https://wa.me/<number>. */
  whatsapp: "9779826135109",
  whatsappDisplay: "+977 982 613 5109",
  email: "info@ipsmanpower.com",
  /** E.164, for tel: links. */
  phone: "+9779849300184",
  phoneDisplay: "+977 984 930 0184",
  address: "Kalanki 13, Kathmandu, Nepal",
  hours: "Sun 9:00–14:00 · Mon–Fri 9:00–18:00 (Nepal time)",
  replyNote: "We aim to reply within 24 hours on working days",
};

export const COMPANY = {
  brand: "IPS Manpower",
  legalName: "International Placement Services Pvt. Ltd.",
  founder: "Rajan KC",
  founderRole: "Founder & Managing Director",
};

/**
 * Licence details, from the certificate in /public/licence.jpg.
 * No validity or expiry date is shown: there is no renewal date to publish.
 * Do not infer one from the handwritten renewal table on the certificate.
 */
export const LICENCE = {
  number: "424/060/061",
  authority: "Department of Foreign Employment",
  authorityNepali: "वैदेशिक रोजगार विभाग",
  ministry: "Ministry of Labour, Employment and Social Security",
  act: "Foreign Employment Act, 2064",
  scan: "/licence.jpg",
};

/** Sales-kit PDFs, copied into /public/downloads. */
export const DOWNLOADS = {
  profileEn: { href: "/downloads/IPS-Manpower-company-profile-EN.pdf", label: "Company profile", meta: "EN · PDF · 4 pages" },
  profileAr: { href: "/downloads/IPS-Manpower-company-profile-AR.pdf", label: "ملف الشركة", meta: "AR · PDF · 4 pages" },
  onePageEn: { href: "/downloads/IPS-Manpower-one-page-EN.pdf", label: "One-page summary", meta: "EN · PDF · 1 page" },
  onePageAr: { href: "/downloads/IPS-Manpower-one-page-AR.pdf", label: "ملخص من صفحة واحدة", meta: "AR · PDF · 1 page" },
};

/**
 * True: Prajwal confirmed the listings in src/data/demands.ts are real, approved
 * demands. Set to false to label the Demand page as examples again.
 */
export const DEMANDS_CONFIRMED = true;

export const waLink = (text?: string) =>
  `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/**
 * The job-seekers' portal. The "Find work" button, the menu link and the phone
 * strip all open this address. Change it here only.
 */
export const JOBS_URL = process.env.NEXT_PUBLIC_JOBS_URL || "https://jobs.ipsmanpower.com";
/** Opens the candidate portal registration page. */
export const JOBS_REGISTER_URL = JOBS_URL;
/** Opens the standalone CV generator flow on the jobs portal. */
export const CV_GENERATOR_URL = `${JOBS_URL.replace(/\/$/, "")}/register/work`;

/** The employer portal for browsing anonymized workers, requesting workers, and tracking requests. */
export const EMPLOYER_URL = (process.env.NEXT_PUBLIC_EMPLOYER_URL || "https://employer.ipsmanpower.com").replace(/\/$/, "");
export const EMPLOYER_REQUEST_URL = `${EMPLOYER_URL}/request-workers`;
export const EMPLOYER_TRACK_URL = `${EMPLOYER_URL}/track`;

/**
 * THE SWITCH. false: every job-seeker link opens WhatsApp with a ready message.
 * true: they open the jobs site (JOBS_URL). Turn on only once jobs.ipsmanpower.com is online.
 * Off unless NEXT_PUBLIC_JOBS_SITE_LIVE=true is set when building. For a local test with the
 * worker app on this Mac, start the dev server with
 *   NEXT_PUBLIC_JOBS_SITE_LIVE=true NEXT_PUBLIC_JOBS_URL=http://localhost:5176 npx next dev -p 3100
 */
export const JOBS_SITE_LIVE = process.env.NEXT_PUBLIC_JOBS_SITE_LIVE === "true";

const SEEK_WA = "नमस्ते, म विदेशमा काम खोज्दै छु।\nHello, I am looking for work abroad.";

/** Where a job seeker goes. job = [code, Nepali name, English name] from the picker. */
export const seekerHref = (job?: readonly [string, string, string]) =>
  JOBS_SITE_LIVE
    ? JOBS_REGISTER_URL
    : waLink(job ? `${SEEK_WA}\nकाम / Job: ${job[1]} / ${job[2]}` : SEEK_WA);

/** Menu link and phone strip: the jobs site's home page, or WhatsApp. */
export const seekerHomeHref = JOBS_SITE_LIVE ? JOBS_URL : waLink(SEEK_WA);
