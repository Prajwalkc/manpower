import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { REGIONS } from "@/config/regions";
import { share } from "@/config/seo";
import { LICENCE, waLink } from "@/config/site";
import { Commitment, ContactBlock, PageHero, Process } from "@/components/site/Sections";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import Faq from "@/components/site/Faq";

const regions = REGIONS.filter((region) => region.slug !== "europe");
const findRegion = (slug: string) => regions.find((region) => region.slug === slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return regions.map(({ slug }) => ({ region: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ region: string }> }): Promise<Metadata> {
  const { region } = await params;
  const destination = findRegion(region);
  if (!destination) return {};
  const title = `Recruit Nepali workers for ${destination.full} · IPS Manpower`;
  const description = `Discuss recruitment from Nepal for ${destination.full} with IPS Manpower, a Government of Nepal licensed agency. Request an assessment for your destination.`;
  return { title: { absolute: title }, description, ...share(title, description, `/hire-nepali-workers/regions/${region}/`) };
}

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const destination = findRegion(region);
  if (!destination) notFound();

  return (
    <>
      <PageHero
        kicker={`Hire from Nepal · ${destination.name}`}
        title={<>Recruitment enquiries for <i>{destination.full}.</i></>}
        lede={`Employers in ${destination.full} can discuss sourcing workers from Nepal with IPS Manpower. Share your destination and requirements so our office can assess the proposed route.`}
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
          <a className="btn btn-ghost" href={waLink(`Hello, we would like to discuss hiring workers from Nepal for ${destination.full}.`)}><WhatsAppIcon />WhatsApp IPS</a>
        </div>
      </PageHero>
      <section className="sec why" id="planning" aria-labelledby="planning-title">
        <div className="wrap">
          <div className="why-head" data-rv>
            <p className="kicker">For employers</p>
            <h2 id="planning-title">Plan your <em>recruitment request.</em></h2>
          </div>
          <ol className="why-grid">
            {[
              ["Destination", "Share the country, work location and employer details."],
              ["Roles and numbers", "Send job descriptions, headcount, proposed pay and working conditions."],
              ["Requirements", "Our office will review your request and discuss the documents and steps for the destination."],
              ["Selection", "Discuss candidate sourcing, interviews and trade assessments once the scope is agreed."],
            ].map(([heading, detail], i) => (
              <li key={heading} data-rv><span className="n">{String(i + 1).padStart(2, "0")}</span><h3>{heading}</h3><p>{detail}</p></li>
            ))}
          </ol>
        </div>
      </section>
      <Faq title={<>Recruitment questions <em>answered.</em></>} items={[
        ["Can IPS support my destination?", "Send the country and roles you have in mind. Our office will confirm whether we can support the proposed recruitment route."],
        ["What should I send first?", "Share the destination, job descriptions, number of workers, proposed pay and conditions, and expected start dates."],
        ["How long will recruitment take?", "Timing depends on the destination, documentation and selection process. We can discuss a schedule after reviewing your request."],
        ["Is IPS Manpower licensed?", `IPS Manpower holds Government of Nepal Department of Foreign Employment licence ${LICENCE.number}.`],
      ]} />
      <Process />
      <Commitment />
      <ContactBlock />
    </>
  );
}
