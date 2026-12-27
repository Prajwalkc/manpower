"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COMPANY, CV_GENERATOR_URL, DOWNLOADS, EMPLOYER_URL, seekerHomeHref, waLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

/** Job seekers' link: the jobs portal, or WhatsApp until it is online (see JOBS_SITE_LIVE). */
const SEEK = { label: "काम खोज्दै?", full: "काम खोज्दै हुनुहुन्छ?", en: "Find work" };

/** Phones only: a thin gold strip for job seekers on these pages (not on Demands, employer pages or the home page). */
const STRIP_PAGES = ["/about/", "/contact/"];

const NAV = [
  { href: "/employers/", label: "For employers" },
  { href: "/demand/", label: "Demands" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

/**
 * Transparent over the navy hero, solid once the page scrolls. Every page
 * opens on a navy hero, so the light text is always readable at the top.
 */
export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  // Close the mobile menu when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string): "page" | undefined => (pathname === href ? "page" : undefined);

  return (
    <header className={`hdr${solid ? " solid" : ""}${open ? " open" : ""}`}>
      <a className="skip" href="#main">Skip to content</a>
      {STRIP_PAGES.includes(pathname) && (
        <a target="_blank" rel="noopener noreferrer" className="seek-strip" href={seekerHomeHref}>
          <span className="ss-q"><span lang="ne">विदेशमा काम खोज्दै हुनुहुन्छ?</span><small>For job seekers</small></span>
          <span className="ss-go" lang="ne">यहाँ थिच्नुहोस् →</span>
        </a>
      )}
      <div className="wrap">
        <Link className="brand" href="/" aria-label={`${COMPANY.brand} home`}>
          <img className="lm-w" src="/brand/logo-mark-white.svg" alt="" width={36} height={36} />
          <img className="lm-c" src="/brand/logo-mark.svg" alt="" width={36} height={36} />
          <span>
            <b>{COMPANY.brand}</b>
            <small>{COMPANY.legalName}</small>
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          <a href={seekerHomeHref} lang="ne" title="Find work: for job seekers">{SEEK.label}</a>
          <a href={CV_GENERATOR_URL} target="_blank" rel="noopener noreferrer" title="Generate a free PDF CV">Free CV</a>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="tools">
          <a className="ar" href={DOWNLOADS.profileAr.href} lang="ar" dir="rtl" title="Company profile in Arabic (PDF)">
            العربية
          </a>
          <a className="hdr-cta" href={EMPLOYER_URL} target="_blank" rel="noopener noreferrer">Request workers</a>
          <button
            className="menu"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen((o) => !o)}
          >
            <i /><i /><i />
          </button>
        </div>
      </div>
      <div className="drawer" id="drawer" hidden={!open}>
        <a href={EMPLOYER_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Request workers</a>
        <a className="dr-seek" href={seekerHomeHref}><span lang="ne">{SEEK.full}</span><small>{SEEK.en}</small></a>
        <a href={CV_GENERATOR_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Generate free CV</a>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
        <a className="btn btn-green" href={waLink()}>
          <WhatsAppIcon />
          WhatsApp us
        </a>
      </div>
    </header>
  );
}
