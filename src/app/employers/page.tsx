import type { Metadata } from "next";
import { share } from "@/config/seo";
import Link from "next/link";
import { Commitment, ContactBlock, PageHero } from "@/components/site/Sections";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import { CONTACT, waLink } from "@/config/site";

export const metadata: Metadata = {
  title: "For employers",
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
            <a href="#contact"><span>04</span>Send your demand letter</a>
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
      <ContactBlock />
    </>
  );
}
