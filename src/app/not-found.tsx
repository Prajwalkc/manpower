import Link from "next/link";
import { PageHero } from "@/components/site/Sections";
import { ArrowIcon } from "@/components/site/Icons";

export default function NotFound() {
  return (
    <PageHero kicker="Page not found" title="This page has moved." lede="The page you were looking for is no longer here. Start from the home page or request workers directly.">
      <div className="ctas" style={{ marginTop: 34 }}>
        <Link className="btn btn-light" href="/">Home page <ArrowIcon /></Link>
        <Link className="btn btn-ghost" href="/#request">Request workers</Link>
      </div>
    </PageHero>
  );
}
