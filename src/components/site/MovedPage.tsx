import Link from "next/link";
import { PageHero } from "./Sections";
import { ArrowIcon } from "./Icons";

/**
 * Old URLs from the previous site. A static export cannot send HTTP
 * redirects, so these pages refresh to their new home and link to it.
 */
export default function MovedPage({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <meta name="robots" content="noindex" />
      <PageHero kicker="This page has moved" title={label} lede="Taking you to the new page.">
        <div className="ctas" style={{ marginTop: 34 }}>
          <Link className="btn btn-light" href={to}>Continue <ArrowIcon /></Link>
        </div>
      </PageHero>
    </>
  );
}
