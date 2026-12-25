import type { Metadata } from "next";
import { share } from "@/config/seo";
import DemandList from "@/components/site/DemandList";
import Link from "next/link";
import { PageHero } from "@/components/site/Sections";
import { ArrowIcon } from "@/components/site/Icons";
import { CONTACT, DEMANDS_CONFIRMED } from "@/config/site";

export const metadata: Metadata = {
  title: DEMANDS_CONFIRMED ? "Current job demands from Nepal" : "Example demands",
  description: "Approved overseas job demands handled by IPS Manpower, with positions, salaries, terms and which costs the employer and the worker pay.",
  ...share("Current demands · IPS Manpower", "Approved overseas job demands handled by IPS Manpower, with positions, salaries, terms and which costs the employer and the worker pay.", "/demand/"),
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Demands"
        title={DEMANDS_CONFIRMED ? "Current demands." : "Example demands."}
        lede="Each listing shows the positions, monthly salary, working terms, and which costs the employer pays and which the worker pays."
      />
      <section className="sec-tight">
        <div className="wrap">
          {!DEMANDS_CONFIRMED && (
            <p className="dm-note">
              <b>These are example listings.</b> They show how approved demands appear on this page. Before applying for any
              vacancy, confirm it with our office: {CONTACT.phoneDisplay} or {CONTACT.email}.
            </p>
          )}
          <DemandList buildTime={new Date().toISOString()} />
        </div>
      </section>
      <section className="dm-cta" aria-labelledby="dm-cta-title">
        <div className="wrap dm-cta-in" data-rv>
          <div>
            <p className="kicker">Employers</p>
            <h2 id="dm-cta-title">Have your own demand?</h2>
            <p>Tell us the trades, numbers and country. We reply within 24 hours on working days.</p>
          </div>
          <div className="dm-cta-b">
            <Link className="btn btn-light" href="/#request">Request workers <ArrowIcon /></Link>
            <Link className="btn btn-ghost" href="/employers/">How it works</Link>
          </div>
        </div>
      </section>
    </>
  );
}
