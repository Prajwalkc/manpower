import type { Metadata } from "next";
import Link from "next/link";
import { share } from "@/config/seo";
import { LICENCE, waLink } from "@/config/site";
import { Commitment, ContactBlock, PageHero, Process } from "@/components/site/Sections";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import Faq from "@/components/site/Faq";

const title = "Recruit Nepali workers for Europe · IPS Manpower";
const description = `European employers can discuss recruitment from Nepal with IPS Manpower, a Government of Nepal licensed agency (licence ${LICENCE.number}). Request a country specific assessment.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...share(title, description, "/hire-nepali-workers/europe/"),
};

const STEPS: [string, string][] = [
  ["Name your destination", "Tell us the European country, work location and employer details so we can assess the applicable recruitment route."],
  ["Share the roles", "Send job descriptions, headcount, proposed pay, working conditions and your preferred start dates."],
  ["Review the requirements", "Our office will review the documents and discuss the steps required for your destination before recruitment proceeds."],
  ["Plan selection", "We can discuss candidate sourcing, interviews and trade assessments once the scope is agreed."],
];

export default function EuropePage() {
  return (
    <>
      <PageHero
        kicker="Hire from Nepal · Europe"
        title={<>Recruitment enquiries for <i>Europe.</i></>}
        lede="Employers in Europe can discuss sourcing Nepali workers with IPS Manpower. Share your destination and requirements for a country specific assessment."
        aside={
          <nav className="ph-jump" aria-label="On this page">
            <p>On this page</p>
            <a href="#planning"><span>01</span>Plan your request</a>
            <a href="#faq"><span>02</span>Questions</a>
            <a href="#contact"><span>03</span>Contact IPS</a>
          </nav>
        }
      >
        <div className="ctas">
          <Link className="btn btn-light" href="/#request">Request workers <ArrowIcon /></Link>
          <a className="btn btn-ghost" href={waLink("Hello, we would like to discuss hiring workers from Nepal for a European destination.")}><WhatsAppIcon />WhatsApp IPS</a>
        </div>
      </PageHero>
      <section className="sec why" id="planning" aria-labelledby="planning-title">
        <div className="wrap">
          <div className="why-head" data-rv>
            <p className="kicker">For European employers</p>
            <h2 id="planning-title">Plan your <em>recruitment request.</em></h2>
          </div>
          <ol className="why-grid">
            {STEPS.map(([heading, detail], i) => (
              <li key={heading} data-rv>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{heading}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Faq title={<>European recruitment, <em>answered.</em></>} items={[
        ["Which European countries can you support?", "Tell us the country and roles you have in mind. Our office will confirm whether we can support the proposed recruitment route."],
        ["What should an employer send first?", "Send the destination, job descriptions, number of workers, proposed pay and conditions, and expected start dates."],
        ["How long will recruitment take?", "Timing depends on the destination, documentation and selection process. We can discuss a schedule after reviewing your request."],
        ["Is IPS Manpower licensed?", `IPS Manpower holds Government of Nepal Department of Foreign Employment licence ${LICENCE.number}.`],
      ]} />
      <Process />
      <Commitment />
      <ContactBlock />
    </>
  );
}
