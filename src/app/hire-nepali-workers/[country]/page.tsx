import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { share } from "@/config/seo";
import { COUNTRIES, countryBySlug, countryFaq, countryWhy } from "@/config/countries";
import { demands, demandStatus } from "@/data/demands";
import { CONTACT, LICENCE, waLink } from "@/config/site";
import { Commitment, ContactBlock, PageHero, Process, TRADES } from "@/components/site/Sections";
import { ArrowIcon, WhatsAppIcon } from "@/components/site/Icons";
import DemandList from "@/components/site/DemandList";
import Faq from "@/components/site/Faq";

export const dynamicParams = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.slug }));
}

const describe = (name: string, gcc: boolean) =>
  gcc
    ? `Hire trade-tested Nepali workers for ${name} through a Government of Nepal licensed manpower agency (licence ${LICENCE.number}). Construction, facilities, hospitality and logistics. We reply within 24 hours.`
    : `Hire Specified Skilled Worker (SSW) candidates from Nepal for Japan through a Government of Nepal licensed manpower agency (licence ${LICENCE.number}). We reply within 24 hours.`;

export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const { country } = await params;
  const c = countryBySlug(country);
  if (!c) return {};
  const title = `Hire Nepali workers for ${c.name} · Licensed manpower agency in Nepal`;
  const description = describe(c.name, c.gcc);
  return {
    title: { absolute: `${title} · IPS Manpower` },
    description,
    ...share(title, description, `/hire-nepali-workers/${c.slug}/`),
  };
}

export default async function Page({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const c = countryBySlug(country);
  if (!c) notFound();

  const why = countryWhy(c);
  // Only show the section when this country has a demand still open at build time.
  const hasDemands = demands.some((d) => d.country === c.demandKey && demandStatus(d, new Date()) !== "closed");
  const lede = c.gcc
    ? `IPS Manpower supplies trade-tested construction, facilities, hospitality and logistics workers from Nepal to employers in ${c.cities}. Licensed by the Government of Nepal.`
    : "IPS Manpower recruits candidates from Nepal for Japan’s Specified Skilled Worker (SSW) programme. Licensed by the Government of Nepal.";

  return (
    <>
      <PageHero
        kicker={`Hire from Nepal · ${c.short}`}
        title={<>Nepali workers for <i>{c.name}.</i></>}
        lede={lede}
        aside={
          <nav className="ph-jump" aria-label="On this page">
            <p>On this page</p>
            <a href="#why"><span>01</span>What we handle</a>
            <a href="#trades"><span>02</span>{c.gcc ? "Trades we supply" : "SSW fields"}</a>
            <a href="#faq"><span>03</span>Questions</a>
            <a href="#contact"><span>04</span>Send your demand letter</a>
          </nav>
        }
      >
        <div className="ctas">
          <Link className="btn btn-light" href="/#request">Request workers <ArrowIcon /></Link>
          <a className="btn btn-ghost" href={waLink(`Hello, we want to hire workers from Nepal for ${c.short}.`)}><WhatsAppIcon />WhatsApp {CONTACT.whatsappDisplay}</a>
        </div>
      </PageHero>

      <section className="sec why" id="why" aria-labelledby="why-title">
        <div className="wrap">
          <div className="why-head" data-rv>
            <p className="kicker">For employers in {c.short}</p>
            <h2 id="why-title">What we handle, <em>from demand to arrival.</em></h2>
          </div>
          <ol className="why-grid">
            {why.map(([t, d], i) => (
              <li key={t} data-rv style={{ transitionDelay: `${(i % 3) * 90}ms` }}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec scope-sec" id="trades" aria-labelledby="trades-title">
        <div className="wrap">
          <div className="s-head" data-rv>
            <div>
              <p className="kicker">{c.gcc ? "Trades" : "SSW fields"}</p>
              <h2 id="trades-title">{c.gcc ? `Workers we supply to ${c.name}.` : "Specified Skilled Worker fields only."}</h2>
            </div>
            <p className="s-lede">
              {c.gcc
                ? "Four sectors of trade-tested workers, in bulk batches or small teams."
                : "Recruitment for Japan covers SSW fields such as construction, building cleaning, food service and accommodation. Tell us the field and number of workers and we will confirm what we can supply."}
            </p>
          </div>
          {c.gcc && (
            <div className="tr-grid">
              {TRADES.map((t, i) => (
                <article key={t.title} className="tr-row" data-rv style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="tr-n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{t.title}</h3>
                    <ul>{t.list.split(", ").map((x) => <li key={x}>{x.charAt(0).toUpperCase() + x.slice(1)}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Faq items={countryFaq(c)} title={<>Hiring for {c.name}, <em>answered.</em></>} />

      <Process />

      {hasDemands && (
        <section className="sec-tight" aria-labelledby="dm-title">
          <div className="wrap">
            <div className="why-head" data-rv style={{ marginBottom: "clamp(32px, 4vw, 48px)" }}>
              <p className="kicker">Current demands</p>
              <h2 id="dm-title">Demands for {c.name}.</h2>
            </div>
            <DemandList buildTime={new Date().toISOString()} country={c.demandKey} />
          </div>
        </section>
      )}

      <Commitment />
      <ContactBlock />
    </>
  );
}
