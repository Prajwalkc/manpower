import Link from "next/link";
import { COMPANY, CONTACT, DOWNLOADS, JOBS_SITE_LIVE, LICENCE, seekerHref, waLink } from "@/config/site";
import { ArrowIcon, WhatsAppIcon } from "./Icons";
import RouteMap from "./RouteMap";
import CountUp from "./CountUp";
import LicenceViewer from "./LicenceViewer";
import RequestBuilder from "./RequestBuilder";

/* Figures below come from the approved company profile in the sales kit. */

export const MARKETS: { name: string; native?: string; lang?: string; note?: string; slug?: string }[] = [
  { name: "United Arab Emirates", native: "الإمارات", lang: "ar", slug: "uae" },
  { name: "Saudi Arabia", native: "السعودية", lang: "ar", slug: "saudi-arabia" },
  { name: "Qatar", native: "قطر", lang: "ar", slug: "qatar" },
  { name: "Kuwait", native: "الكويت", lang: "ar", slug: "kuwait" },
  { name: "Oman", native: "عُمان", lang: "ar", slug: "oman" },
  { name: "Bahrain", native: "البحرين", lang: "ar", slug: "bahrain" },
  { name: "Japan", native: "日本", lang: "ja", note: "Specified Skilled Worker", slug: "japan" },
  { name: "Malaysia", note: "Intake paused" },
];

export const TRADES = [
  { title: "Construction & engineering", list: "Masons, steel fixers, shuttering carpenters, electricians, plumbers, welders, AC technicians, helpers" },
  { title: "Facilities & security", list: "Cleaners, housekeeping, security guards, maintenance helpers" },
  { title: "Hospitality & food", list: "Cooks, kitchen helpers, stewards, waiters, hotel housekeeping" },
  { title: "Factory, logistics & transport", list: "Production operators, packers, QC checkers, forklift operators, warehouse staff, light and heavy drivers" },
];

export const STEPS = [
  { t: "Demand letter & agreement", s: "You send trades, numbers and salary; we sign the agreement.", you: "Send your demand letter: trades, numbers, salary.", us: "Sign the agreement and open your file." },
  { t: "Attestation & DoFE approval", s: "Embassy attestation, then approval from Nepal’s Department of Foreign Employment.", us: "Get embassy attestation and DoFE approval." },
  { t: "Sourcing & trade tests", s: "Candidates are sourced and tested in their trade.", us: "Source candidates and test them in their trade." },
  { t: "Employer selection", s: "You interview and select in Kathmandu or by video.", you: "Interview and select, in Kathmandu or by video." },
  { t: "Medical, visa & training", s: "Medical checks, visa processing and pre-departure training.", us: "Medical checks, visa processing and pre-departure training." },
  { t: "Deployment & follow-up", s: "Workers travel, and we follow up after arrival.", us: "Workers travel; we follow up after arrival." },
] as { t: string; s: string; you?: string; us?: string }[];

export const DOCS: [string, string?][] = [
  ["Demand letter", "trades, numbers, salary"],
  ["Power of attorney to IPS Manpower"],
  ["Sample employment contract"],
  ["Trade licence / CR copy"],
  ["Visa or work-permit approvals", "when issued"],
  ["Preferred interview dates"],
];

export const ETHICS =
  "We follow Nepal’s free-visa, free-ticket policy and the employer-pays principle. Workers are never charged more than the legal limit.";

export function HomeHero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="art"><RouteMap /></div>
      <div className="wrap">
        <p className="kicker"><span>Licensed recruitment<span className="dsk"> · Government of Nepal</span></span></p>
        <h1 id="hero-title">Nepal’s workforce, recruited with <i>integrity</i> for the Gulf.</h1>
        <p className="lede">
          IPS Manpower supplies trade-tested construction, facilities, hospitality and logistics workers to
          employers across the GCC.
        </p>
        <div className="ctas">
          <Link className="btn btn-light" href="#request">Request workers <ArrowIcon /></Link>
          <a className="btn btn-gold" target="_blank"
  rel="noopener noreferrer" href={seekerHref()}><span lang="ne">काम खोज्दै हुनुहुन्छ?</span><i aria-hidden="true" className="sep" />Find work</a>
        </div>
        <p className="hero-wa"><a href={waLink()}><WhatsAppIcon />WhatsApp {CONTACT.whatsappDisplay}</a></p>
        <div className="facts">
          <div><b><CountUp to={20} /><sup>+</sup></b><span>Years of experience</span></div>
          <div><b><CountUp to={5000} /><sup>+</sup></b><span>Workers placed</span></div>
          <div><b><CountUp to={25} /><sup>+</sup></b><span>Countries served</span></div>
          <div className="lic"><LicenceViewer /></div>
        </div>
      </div>
    </section>
  );
}

/** The most requested jobs on the jobs site; each opens the CV maker with question 1 answered. */
const SEEK_JOBS: [code: string, ne: string, en: string][] = [
  ["packer", "प्याकर", "Packer"],
  ["cashier", "क्यासियर", "Cashier"],
  ["cleaner", "सफाइ", "Cleaner"],
  ["housekeeper", "हाउसकिपिङ", "Housekeeper"],
  ["factory_worker", "कारखाना", "Factory worker"],
  ["chef_cook", "कुक", "Chef / cook"],
  ["security_guard", "सुरक्षा गार्ड", "Security guard"],
  ["driver_light", "ड्राइभर", "Driver"],
];

/** Home page band for job seekers. The CV maker itself lives on the jobs site. */
export function SeekersBand() {
  return (
    <section className="seek" id="find-work" aria-labelledby="seek-title">
      <div className="wrap" data-rv>
        <div className="seek-in">
          <div>
            <p className="kicker">For job seekers</p>
            <h2 id="seek-title" lang="ne">विदेशमा काम खोज्दै हुनुहुन्छ?</h2>
            {JOBS_SITE_LIVE ? (
              <p className="seek-s">Make your free CV in a few minutes. <span lang="ne">केही मिनेटमै आफ्नो निःशुल्क CV बनाउनुहोस्।</span></p>
            ) : (
              <p className="seek-s">Send us a message on WhatsApp and our office will help you. <span lang="ne">हामीलाई WhatsApp मा सन्देश पठाउनुहोस्, हाम्रो कार्यालयले सहयोग गर्नेछ।</span></p>
            )}
          </div>
          {JOBS_SITE_LIVE ? (
            <a target="_blank" rel="noopener noreferrer" className="btn btn-navy seek-btn" href={seekerHref()}>
              <span lang="ne">निःशुल्क CV बनाउनुहोस्</span><i aria-hidden="true" className="sep" />Make my free CV <ArrowIcon />
            </a>
          ) : (
            <a target="_blank" rel="noopener noreferrer" className="btn btn-navy seek-btn" href={seekerHref()}>
              <span className="seek-ne"><WhatsAppIcon /><span lang="ne">WhatsApp मा सन्देश पठाउनुहोस्</span></span><i aria-hidden="true" className="sep" />Message us
            </a>
          )}
        </div>
        <div className="seek-jobs">
          <p><span lang="ne">तपाईंको काम छान्नुहोस्</span> · Pick your work</p>
          <ul>
            {SEEK_JOBS.map(([code, ne, en]) => (
              <li key={code}><a target="_blank" rel="noopener noreferrer" href={seekerHref([code, ne, en])}><span lang="ne">{ne}</span><small>{en}</small></a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function RequestSection() {
  return (
    <section className="req" id="request" aria-labelledby="request-title">
      <div className="wrap">
        <div className="req-head" data-rv>
          <p className="kicker">Request workers</p>
          <h2 id="request-title">Tell us what you need. <em>We reply within 24 hours.</em></h2>
          <p className="s">Pick trades and numbers, then send the request to our Kathmandu office by WhatsApp or email. No account needed.</p>
        </div>
        <div data-rv><RequestBuilder /></div>
      </div>
    </section>
  );
}

const COMMITMENTS = [
  ["Free visa, free ticket", "We follow Nepal’s free-visa, free-ticket policy for the GCC and Malaysia."],
  ["Employer pays", "We support the employer-pays principle for recruitment costs."],
  ["Legal limit", "Workers are never charged more than the legal limit."],
  ["Written contracts", "Terms are explained to every worker before departure. No contract substitution."],
  ["Fair selection", "Non-discriminatory selection, and a grievance channel for workers abroad."],
  ["Full compliance", "Nepal’s Foreign Employment Act 2064 and destination-country labour law."],
];

export function Commitment() {
  return (
    <section className="sec commit" id="commitment" aria-labelledby="commit-title">
      <div className="wrap cm-grid">
        <div className="c-side" data-rv>
          <p className="kicker">Our commitment</p>
          <h2 id="commit-title">Fair to workers. <em>Clear for employers.</em></h2>
          <p className="c-lede">
            Workers who understand their contract before they fly arrive prepared. These six commitments come from our
            company profile and apply to every demand we take.
          </p>
          <p className="c-sub">
            Formed by the merger of six established Nepali agencies, we are one licensed partner from demand letter to
            arrival, and we stay in touch after deployment.
          </p>
        </div>
        <div className="cert" data-rv>
          <div className="cert-top">
            <span className="seal" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <defs><path id="seal-arc" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" /></defs>
                <circle cx="50" cy="50" r="47" />
                <circle cx="50" cy="50" r="29" />
                <text><textPath href="#seal-arc" startOffset="0">ETHICAL RECRUITMENT · LICENCE {LICENCE.number} · </textPath></text>
              </svg>
              <img src="/brand/logo-mark.svg" alt="" width={34} height={34} />
            </span>
            <div>
              <p className="cert-k">Commitment</p>
              <h3>Ethical recruitment, in writing.</h3>
            </div>
          </div>
          <ol className="cert-list">
            {COMMITMENTS.map(([t, d], i) => (
              <li key={t} style={{ ["--i" as string]: i } as React.CSSProperties}>
                <span className="tick" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg></span>
                <div><b>{t}</b><span>{d}</span></div>
              </li>
            ))}
          </ol>
          <p className="cert-foot">
            <span>{COMPANY.legalName}</span>
            <span>Licence {LICENCE.number} · {LICENCE.act}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Scope() {
  return (
    <section className="sec scope-sec" id="scope" aria-labelledby="scope-title">
      <div className="wrap">
        <div className="s-head" data-rv>
          <div>
            <p className="kicker">Scope</p>
            <h2 id="scope-title">Where we place, and whom.</h2>
          </div>
          <p className="s-lede">Six GCC markets and Japan, across four sectors of trade-tested workers.</p>
        </div>

        <p className="h-lab" data-rv>Markets · GCC and Japan</p>
        <ul className="mk-row" data-rv>
          {MARKETS.map((m) => (
            <li key={m.name} className={m.note?.includes("paused") ? "paused" : undefined}>
              {m.slug ? <Link href={`/hire-nepali-workers/${m.slug}/`}><b>{m.name}</b></Link> : <b>{m.name}</b>}
              {m.native && <span className="mk-nat" lang={m.lang} dir={m.lang === "ar" ? "rtl" : undefined}>{m.native}</span>}
              {m.note && <em>{m.note}</em>}
            </li>
          ))}
        </ul>

        <p className="h-lab" data-rv>Trades</p>
        <div className="tr-grid">
          {TRADES.map((t, i) => (
            <article key={t.title} className="tr-row" data-rv style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="tr-n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{t.title}</h3>
                <ul>{t.list.split(", ").map((x) => <li key={x}>{((y) => y.charAt(0).toUpperCase() + y.slice(1))(x.replace(/^and /, ""))}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process({ withLink = true }: { withLink?: boolean }) {
  const pad = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <section className="sec process" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="p-head" data-rv>
          <div><p className="kicker">How we work</p><h2 id="process-title">From demand letter to deployment.</h2></div>
          <p className="p-lede">Six steps. <b>You</b> do two of them. <b>We</b> handle the rest, in Nepal.</p>
        </div>

        <div className="lanes" data-rv role="table" aria-label="Who does each step">
          <div role="row" className="ln-row ln-hd">
            <span role="columnheader" className="lh"><span className="sr">Lane</span></span>
            {STEPS.map((x, i) => (
              <span role="columnheader" key={x.t} className="num">{pad(i)}<small>{x.t}</small></span>
            ))}
          </div>
          {(["you", "us"] as const).map((lane) => (
            <div role="row" className="ln-row" key={lane}>
              <span role="rowheader" className={`lh ${lane}`}>{lane === "you" ? "You" : "IPS Manpower"}</span>
              {STEPS.map((x) => (
                <span role="cell" key={x.t} className="col">
                  {x[lane] ? <span className={`card ${lane}`}><b>{lane === "you" ? "You" : "We"}</b>{x[lane]}</span> : <span className="empty" aria-label="Nothing for this lane">·</span>}
                </span>
              ))}
            </div>
          ))}
        </div>

        <ol className="lanes-m">
          {STEPS.map((x, i) => (
            <li key={x.t} data-rv>
              <span className="n">{pad(i)}</span>
              <div>
                <h3>{x.t}</h3>
                {x.you && <span className="card you"><b>You</b>{x.you}</span>}
                {x.us && <span className="card us"><b>We</b>{x.us}</span>}
              </div>
            </li>
          ))}
        </ol>

        {withLink && (
          <p className="more"><Link className="btn btn-ghost" href="/employers/">The full process for employers <ArrowIcon /></Link></p>
        )}
      </div>
    </section>
  );
}

export function Trust({ founder = true }: { founder?: boolean }) {
  return (
    <section className="sec trust" id="trust" aria-labelledby="trust-title">
      <div className="wrap">
        <div className="t-head2" data-rv>
          <div>
            <p className="kicker">Accountability</p>
            <h2 id="trust-title">{founder ? "A licensed agency, led by a name you can call." : "Licensed, and on the record."}</h2>
          </div>
          <p className="t-lede">{founder ? "Two things you should be able to check before you sign: who licenses us, and who answers for us." : "The licence every employer should see before signing, with the details you can check."}</p>
        </div>

        <div className="t-grid">
          {founder && <article className="fd-card" data-rv aria-labelledby="fd-name">
            <div className="fd-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/founder.jpg" alt={`${COMPANY.founder}, ${COMPANY.founderRole}`} width={720} height={696} />
              <p className="fd-merge"><b>6</b><span>established Nepali agencies merged to form IPS Manpower, with more than 20 years of combined experience.</span></p>
            </div>
            <div className="fd-body">
              <p className="fd-k">The founder</p>
              <span className="fd-q" aria-hidden="true">“</span>
              <blockquote>
                Nepali workers deserve to be represented honestly, and employers deserve people who are genuinely prepared for the work ahead.
              </blockquote>
              <p className="fd-who"><b id="fd-name">{COMPANY.founder}</b><span>{COMPANY.founderRole}</span></p>
              <div className="fd-ctas">
                <Link className="btn btn-light" href="/about/">Read his message <ArrowIcon /></Link>
                <a className="btn btn-ghost" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phoneDisplay}</a>
              </div>
            </div>
          </article>}

          <article className="lc-card" data-rv aria-labelledby="lc-title">
            <div className="lc-doc"><LicenceViewer variant="scan" /></div>
            <div className="lc-txt">
            <p className="fd-k dark">The licence</p>
            <h3 id="lc-title">Licensed by the Government of Nepal.</h3>
            <p className="lc-p">Recruitment from Nepal for work abroad needs a licence from the Department of Foreign Employment. Ours is renewed every year, and a copy can be sent with any agreement.</p>
            <dl className="lc-dl">
              <div><dt>Licence no.</dt><dd>{LICENCE.number}</dd></div>
              <div><dt>Issued by</dt><dd>{LICENCE.authority}</dd></div>
              <div><dt>Issued under</dt><dd>{LICENCE.act}</dd></div>
              <div><dt>Renewal</dt><dd>Annually</dd></div>
              <div><dt>Legal name</dt><dd>{COMPANY.legalName}</dd></div>
            </dl>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const FILES = [
  { title: "Company profile", pages: "4 pages", en: DOWNLOADS.profileEn.href, ar: DOWNLOADS.profileAr.href },
  { title: "One-page summary", pages: "1 page", en: DOWNLOADS.onePageEn.href, ar: DOWNLOADS.onePageAr.href },
];

export function Downloads({ light = false }: { light?: boolean }) {
  return (
    <div className={`files${light ? " files-light" : ""}`}>
      <p className="files-h">Downloads · PDF</p>
      <div className="files-grid">
        {FILES.map((f) => (
          <div className="file" key={f.title}>
            <span className="file-ic" aria-hidden="true">
              <svg viewBox="0 0 32 40"><path d="M2 2h20l8 8v28H2z" /><path d="M22 2v8h8" /><path d="M8 18h16M8 23h16M8 28h10" /></svg>
            </span>
            <div className="file-t"><b>{f.title}</b><span>{f.pages}</span></div>
            <div className="file-l">
              <a href={f.en} target="_blank" rel="noopener" aria-label={`${f.title}, English PDF`}>EN</a>
              <a href={f.ar} target="_blank" rel="noopener" lang="ar" aria-label={`${f.title}, Arabic PDF`}>العربية</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const MAIL_SUBJECT = encodeURIComponent("Demand letter – workers from Nepal");

export function ContactBlock({ id = "contact" }: { id?: string }) {
  return (
    <section className="sec ct" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="ct-head" data-rv>
          <div>
            <p className="kicker">Start a requirement</p>
            <h2 id={`${id}-title`}>Send your demand letter.</h2>
          </div>
          <div className="ct-act">
            <p>Email the documents below. We reply within 24 hours on working days with candidate availability and next steps.</p>
            <div className="ct-btns">
              <a className="btn btn-light" href={`mailto:${CONTACT.email}?subject=${MAIL_SUBJECT}`}>Email your demand letter <ArrowIcon /></a>
              <a className="btn btn-wa" href={waLink()}><WhatsAppIcon />WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="ct-grid">
          <div className="ct-card ct-docs" data-rv>
            <p className="ct-k">What to send</p>
            <ul>
              {DOCS.map(([d, n]) => (
                <li key={d}>
                  <span className="box" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" /></svg></span>
                  <span>{d}{n && <small>{n}</small>}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ct-card ct-ways" data-rv style={{ transitionDelay: "90ms" }}>
            <p className="ct-k">Reach the office</p>
            <a href={`mailto:${CONTACT.email}`}>
              <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="M3.5 6l8.5 7 8.5-7" /></svg></span>
              <span><small>Email</small><strong>{CONTACT.email}</strong></span>
            </a>
            <a href={waLink()}>
              <span className="ic" aria-hidden="true"><WhatsAppIcon /></span>
              <span><small>WhatsApp</small><strong>{CONTACT.whatsappDisplay}</strong></span>
            </a>
            <a href={`tel:${CONTACT.phone}`}>
              <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z" /></svg></span>
              <span><small>Phone</small><strong>{CONTACT.phoneDisplay}</strong></span>
            </a>
            <div className="ct-office">
              <span className="ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg></span>
              <span><small>Office</small><p>{CONTACT.address}<br />{CONTACT.hours}</p></span>
            </div>
          </div>

          <div className="ct-card ct-dl" data-rv style={{ transitionDelay: "180ms" }}>
            <Downloads />
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ kicker, title, lede, children, aside }: { kicker: string; title: React.ReactNode; lede?: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className={`phero${aside ? " has-aside" : ""}`}>
      <div className="wrap">
        <div className="ph-main">
          <p className="kicker">{kicker}</p>
          <h1>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
        {aside && <div className="ph-aside">{aside}</div>}
      </div>
    </section>
  );
}

/** Office photo, address, hours and directions. Used on About and Contact. */
export function OfficeSection({ withContactLink = true }: { withContactLink?: boolean }) {
  return (
    <section className="sec of" aria-labelledby="office-title">
      <div className="wrap of-grid">
        <figure className="of-fig" data-rv>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/office-front.jpg" alt="The IPS Manpower office building in Kalanki, Kathmandu" width={1024} height={700} />
          <figcaption>Our office in Kalanki, Kathmandu</figcaption>
        </figure>
        <div className="of-txt" data-rv>
          <p className="kicker">Visit us</p>
          <h2 id="office-title">Kalanki 13, Kathmandu.</h2>
          <p className="of-p">Employers can visit and interview candidates here, or interview by video.</p>
          <dl className="of-dl">
            <div><dt>Address</dt><dd>{CONTACT.address}</dd></div>
            <div><dt>Hours</dt><dd>{CONTACT.hours}</dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a></dd></div>
          </dl>
          <div className="of-ctas">
            <a className="btn btn-navy" href="https://www.google.com/maps/search/?api=1&query=Kalanki%2013%2C%20Kathmandu%2C%20Nepal" target="_blank" rel="noopener">Open in Google Maps <ArrowIcon /></a>
            {withContactLink && <Link className="btn btn-line" href="/contact/">Contact the office</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

