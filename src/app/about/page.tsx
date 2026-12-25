import type { Metadata } from "next";
import { share } from "@/config/seo";
import { OfficeSection, PageHero, Trust } from "@/components/site/Sections";
import CountUp from "@/components/site/CountUp";
import { COMPANY } from "@/config/site";

export const metadata: Metadata = {
  title: "About us · Licensed recruitment agency in Kathmandu, Nepal",
  description:
    "Six established Nepali recruitment agencies merged under one Government of Nepal licence (424/060/061). A message from founder Rajan KC, our licence, and our Kathmandu office.",
  ...share("About IPS Manpower · Six agencies, one licence", "Six established Nepali recruitment agencies merged under one Government of Nepal licence (424/060/061). A message from founder Rajan KC, our licence, and our Kathmandu office.", "/about/"),
};

/**
 * The founder's message was approved by Rajan KC for publication.
 * Any change to these words is his call, not an editorial one.
 */
const MESSAGE = [
  "When we brought six established agencies together to form IPS Manpower, we were not simply combining businesses. We were pooling more than two decades of hard-won experience with a single conviction: that Nepali workers deserve to be represented honestly, and that employers deserve people who are genuinely prepared for the work ahead.",
  "That conviction still guides every decision we make. We screen carefully, we train thoroughly, and we are transparent with candidates about what awaits them abroad. Where shortcuts exist in this industry, we have chosen not to take them.",
  "Today our people work in more than 25 countries. Behind each of those placements is a family in Nepal whose future changed. That is not a statistic we take lightly, and it is the reason we hold ourselves to the standards we do.",
  "To every candidate who trusts us with their ambitions, and every employer who trusts us with their workforce: thank you. We do not take that trust for granted.",
];

export default function Page() {
  return (
    <>
      <PageHero
        kicker="About IPS Manpower"
        title={<>Six agencies, <i>one licence.</i></>}
        lede={`${COMPANY.legalName} was formed by the merger of six established Nepali recruitment agencies, bringing more than 20 years of combined experience under one Government of Nepal licence.`}
        aside={
          <dl className="ph-facts">
            <div><dt><CountUp to={6} /></dt><dd>Agencies merged</dd></div>
            <div><dt><CountUp to={20} /><sup>+</sup></dt><dd>Years of combined experience</dd></div>
            <div><dt><CountUp to={5000} /><sup>+</sup></dt><dd>Workers placed</dd></div>
            <div><dt><CountUp to={25} /><sup>+</sup></dt><dd>Countries served</dd></div>
          </dl>
        }
      />

      <section className="sec ltr" aria-labelledby="letter-title">
        <div className="wrap ltr-grid">
          <aside className="ltr-side" data-rv>
            <p className="kicker" id="letter-title">From the founder</p>
            <figure className="ltr-pt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/founder.jpg" alt={`${COMPANY.founder}, ${COMPANY.founderRole}`} width={720} height={696} />
              <figcaption><b>{COMPANY.founder}</b>{COMPANY.founderRole}</figcaption>
            </figure>
          </aside>
          <div className="ltr-body" data-rv>
            {MESSAGE.map((p, i) => <p key={p.slice(0, 24)} className={i === 0 ? "first" : undefined}>{p}</p>)}
            <p className="ltr-sig"><span className="sig-name">{COMPANY.founder}</span><span>{COMPANY.founderRole}, {COMPANY.brand}</span></p>
          </div>
        </div>
      </section>

      <Trust founder={false} />
      <OfficeSection />
    </>
  );
}
