import type { Metadata } from "next";
import Link from "next/link";
import { share } from "@/config/seo";
import { LICENCE } from "@/config/site";
import { Commitment, ContactBlock, PageHero, Scope, Trust } from "@/components/site/Sections";
import { ArrowIcon } from "@/components/site/Icons";
import { COUNTRIES } from "@/config/countries";

const title = "Hire Nepali workers for the Gulf, Japan and Europe · Manpower agency in Nepal";
const description = `Hire trade-tested Nepali workers for the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and Japan, with enquiries from Europe, through a Government of Nepal licensed manpower agency (licence ${LICENCE.number}).`;

export const metadata: Metadata = {
  title: { absolute: `${title} · IPS Manpower` },
  description,
  ...share(title, description, "/hire-nepali-workers/"),
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Hire from Nepal"
        title={<>Nepali workers, <i>by country.</i></>}
        lede="Choose your country to see what we handle, the trades we supply and the documents you need."
        aside={
          <nav className="ph-jump" aria-label="Countries">
            <p>Countries</p>
            {COUNTRIES.map((c, i) => (
              <Link key={c.slug} href={`/hire-nepali-workers/${c.slug}/`}><span>{String(i + 1).padStart(2, "0")}</span>{c.short}</Link>
            ))}
            <Link href="/hire-nepali-workers/europe/"><span>{String(COUNTRIES.length + 1).padStart(2, "0")}</span>Europe</Link>
          </nav>
        }
      >
        <div className="ctas">
          <Link className="btn btn-light" href="/#request">Request workers <ArrowIcon /></Link>
        </div>
      </PageHero>
      <Commitment />
      <Scope />
      <Trust founder={false} />
      <ContactBlock />
    </>
  );
}
