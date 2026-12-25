import type { Metadata } from "next";
import { share } from "@/config/seo";
import Link from "next/link";
import { Commitment, ContactBlock, PageHero } from "@/components/site/Sections";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import Faq from "@/components/site/Faq";
import { CONTACT, LICENCE, waLink } from "@/config/site";

export const metadata: Metadata = {
  title: "How to hire workers from Nepal · Recruitment agency in Kathmandu",
  description:
    "The six steps from your demand letter to your workers' arrival, who does what, and our ethical recruitment commitment. Government of Nepal licence 424/060/061.",
  ...share("Hiring Nepali workers · How it works with IPS Manpower", "The six steps from your demand letter to your workers' arrival, who does what, and our ethical recruitment commitment. Government of Nepal licence 424/060/061.", "/employers/"),
};

/* Wording below follows the approved company profile in the sales kit. */

const WHY = [
  ["Volume", "Bulk batches for projects and facilities-management contracts."],
  ["Speed", "Usually about 30 days from your demand letter, depending on visa processing."],
  ["Quality", "Skill tests, interviews and reference checks."],
  ["Preparation", "Language basics, safety and workplace conduct."],
  ["Compliance", "Full documentation handled in Nepal."],
  ["Accountability", "One licensed agency, one point of contact."],
];

const STEPS: { t: string; when: string; who: "you" | "us" | "both"; d: string }[] = [
  { t: "Demand & agreement", when: "Day 0", who: "both", d: "You send the demand letter, power of attorney and job terms; we agree recruitment terms in writing." },
  { t: "Attestation & approval", when: "Embassy · DoFE", who: "us", d: "Attestation by the Embassy of Nepal and approval by the Department of Foreign Employment." },
  { t: "Sourcing & trade tests", when: "Kathmandu", who: "us", d: "We advertise the approved demand, shortlist and trade-test candidates." },
  { t: "Your selection", when: "In person or video", who: "you", d: "Your team selects in Kathmandu or by video interview." },
  { t: "Medical, visa & training", when: "Before departure", who: "us", d: "Medicals, visa and work permit, plus mandatory orientation and pre-departure training." },
  { t: "Deployment & follow-up", when: "Travel & arrival", who: "us", d: "Labour approval, travel and arrival, with follow-up after workers start." },
];
const WHO = { you: "Your part", us: "We handle it", both: "You + us" };

const FAQ: [string, string][] = [
  ["Is IPS Manpower a licensed agency?", `Yes. International Placement Services Pvt. Ltd. holds licence ${LICENCE.number} from Nepal’s Department of Foreign Employment, issued under the ${LICENCE.act}. It is renewed every year, and a copy can be sent with any agreement.`],
  ["How long does it take to get workers from Nepal?", "Usually about 30 days from your demand letter, depending on visa processing in your country."],
  ["What documents do I need to send?", "A demand letter with trades, numbers and salary; a power of attorney to IPS Manpower; a sample employment contract; your trade licence or CR copy; visa or work-permit approvals when issued; and your preferred interview dates."],
  ["Who pays the visa and air ticket?", "Under Nepal’s free-visa, free-ticket policy for the GCC and Malaysia, the employer pays the visa and air ticket. We support the employer-pays principle, and workers are never charged more than the legal limit."],
  ["Can we interview candidates before they travel?", "Yes. Your team can interview and select candidates in person at our office in Kalanki, Kathmandu, or by video."],
  ["How are workers tested?", "Candidates are skill-tested in their trade, interviewed and reference-checked before you see them. Selected workers then complete medical checks and mandatory pre-departure orientation."],
  ["Which countries and trades do you recruit for?", "The UAE, Saudi Arabia, Qatar, Kuwait, Oman and Bahrain, plus Japan under the Specified Skilled Worker programme. Trades cover construction and engineering, facilities and security, hospitality and food, and factory, logistics and transport."],
  ["Can you supply workers in bulk?", "Yes. We supply bulk batches for construction projects and facilities-management contracts, as well as small teams."],
  ["What happens after the workers arrive?", "We follow up after deployment, and workers abroad have a grievance channel. You keep one point of contact at our Kathmandu office."],
  ["How do I start?", `Email your demand letter to ${CONTACT.email} or send it on WhatsApp to ${CONTACT.whatsappDisplay}. We reply within 24 hours on working days.`],
];

export default function Page() {
  return (
    <>
      <PageHero
        kicker="For employers"
        title={<>Hiring from Nepal, <i>step by step.</i></>}
        lede="What happens between your demand letter and your workers’ first day on site, who does what, and the standards we hold ourselves to."
        aside={
          <nav className="ph-jump" aria-label="On this page">
            <p>On this page</p>
            <a href="#why"><span>01</span>Why employers choose us</a>
            <a href="#steps"><span>02</span>The six steps</a>
            <a href="#commitment"><span>03</span>Our commitment</a>
            <a href="#faq"><span>04</span>Questions</a>
            <a href="#contact"><span>05</span>Send your demand letter</a>
          </nav>
        }
      >
        <div className="ctas">
          <Link className="btn btn-light" href="/#request">Request workers <ArrowIcon /></Link>
          <a className="btn btn-ghost" href={waLink()}><WhatsAppIcon />WhatsApp {CONTACT.whatsappDisplay}</a>
        </div>
      </PageHero>

      <section className="sec why" id="why" aria-labelledby="why-title">
        <div className="wrap">
          <div className="why-head" data-rv>
            <p className="kicker">Why employers choose us</p>
            <h2 id="why-title">One licensed partner, <em>from demand to arrival.</em></h2>
          </div>
          <ol className="why-grid">
            {WHY.map(([t, d], i) => (
              <li key={t} data-rv style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec stp" id="steps" aria-labelledby="steps-title">
        <div className="wrap stp-grid">
          <div className="stp-side" data-rv>
            <p className="kicker">How it works</p>
            <h2 id="steps-title">The six steps.</h2>
            <p className="stp-lede">You do two of them. We handle the rest in Nepal.</p>
            <ul className="stp-key" aria-label="Key">
              <li><i className="you" />Your part</li>
              <li><i className="us" />We handle it</li>
            </ul>
          </div>
          <ol className="stp-list">
            {STEPS.map((x, i) => (
              <li key={x.t} data-rv>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div className="stp-b">
                  <div className="stp-t">
                    <h3>{x.t}</h3>
                    <span className={`who ${x.who}`}>{WHO[x.who]}</span>
                  </div>
                  <p className="when">{x.when}</p>
                  <p>{x.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Commitment />
      <Faq items={FAQ} title={<>Hiring from Nepal, <em>answered.</em></>} />
      <ContactBlock />
    </>
  );
}
