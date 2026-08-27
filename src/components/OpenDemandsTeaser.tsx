"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Users, CalendarDays, ArrowRight } from "lucide-react";
import {
  demands,
  demandStatus,
  totalVacancies,
  type Demand,
} from "@/data/demands";

const formatRange = (from: string, to: string) => {
  const opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  const f = new Date(`${from}T00:00:00`).toLocaleDateString("en-GB", opts);
  const t = new Date(`${to}T00:00:00`).toLocaleDateString("en-GB", {
    ...opts,
    year: "numeric",
  });
  return `${f} – ${t}`;
};

/** Lowest advertised salary across a demand's positions. */
const salaryFrom = (demand: Demand) =>
  Math.min(...demand.positions.map((p) => p.salary));

/**
 * Homepage teaser for demands that are still open.
 *
 * Renders nothing at all when none are — an expired vacancy on the homepage is
 * worse than no vacancy section, since it is the first thing a visitor sees and
 * suggests the agency is inactive.
 *
 * The filter runs after mount rather than at build time: this site is statically
 * exported, so a build-time date would freeze at deploy and keep showing closed
 * demands until someone happened to redeploy.
 */
const OpenDemandsTeaser = () => {
  const [open, setOpen] = useState<Demand[] | null>(null);

  useEffect(() => {
    const now = new Date();
    setOpen(demands.filter((d) => demandStatus(d, now) !== "closed"));
  }, []);

  // Before hydration `open` is null; render the evergreen version so the
  // section is present in the prerendered HTML rather than popping in.
  if (!open || open.length === 0) {
    return (
      <section
        className="py-16 bg-white border-y border-ips-neutral-200"
        aria-labelledby="open-demands-heading"
      >
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium mb-3">
                Recruiting now
              </span>
              <h2
                id="open-demands-heading"
                className="text-3xl md:text-4xl font-display font-semibold text-ips-neutral-900 mb-3"
              >
                Looking for work abroad?
              </h2>
              <p className="text-lg text-ips-neutral-800/80 max-w-2xl">
                We recruit year-round for construction, hospitality, healthcare
                and domestic roles across the Gulf and beyond. Register your
                interest and we will contact you when a matching demand opens.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Register your interest
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/demand"
                className="btn-secondary inline-flex items-center gap-2"
              >
                See past demands
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Only genuine vacancies may be counted as open positions.
  const real = open.filter((d) => !d.isSample);
  const totalRoles = real.reduce((sum, d) => sum + totalVacancies(d), 0);

  return (
    <section
      className="py-16 bg-white border-y border-ips-neutral-200"
      aria-labelledby="open-demands-heading"
    >
      <div className="section-container">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium mb-3 ${
              totalRoles > 0
                ? "bg-green-100 text-green-800"
                : "bg-ips-blue-light text-ips-blue-dark"
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
              </span>
              {totalRoles > 0 ? "Now hiring" : "Recruiting"}
            </span>
            <h2
              id="open-demands-heading"
              className="text-3xl md:text-4xl font-display font-semibold text-ips-neutral-900"
            >
              {totalRoles > 0
                ? `${totalRoles} ${totalRoles === 1 ? "position" : "positions"} open right now`
                : "Openings we are recruiting for"}
            </h2>
          </div>

          <Link
            href="/demand"
            className="inline-flex items-center gap-2 text-ips-blue font-medium hover:text-ips-blue-dark transition-colors"
          >
            View all demands
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {open.slice(0, 3).map((demand) => (
            <Link
              key={demand.id}
              href="/demand"
              className="group block p-6 rounded-xl bg-ips-neutral border border-ips-neutral-200 transition-all hover:shadow-elegant hover:border-ips-blue/30"
            >
              <h3 className="font-display text-xl font-medium text-ips-neutral-900 mb-1 group-hover:text-ips-blue transition-colors">
                {demand.employer}
              </h3>
              {demand.isSample && (
                <p className="text-xs font-medium text-amber-800 mb-2">
                  Sample listing — not an active vacancy
                </p>
              )}

              <div className="space-y-2 text-sm text-ips-neutral-800/80">
                <p className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-ips-blue flex-shrink-0" />
                  {demand.city
                    ? `${demand.city}, ${demand.country}`
                    : demand.country}
                </p>
                <p className="flex items-center gap-2">
                  <Users size={15} className="text-ips-blue flex-shrink-0" />
                  {totalVacancies(demand)} vacancies
                </p>
                <p className="flex items-center gap-2">
                  <CalendarDays
                    size={15}
                    className="text-ips-blue flex-shrink-0"
                  />
                  Interviews {formatRange(demand.interviewFrom, demand.interviewTo)}
                </p>
              </div>

              <p className="mt-4 pt-4 border-t border-ips-neutral-200 text-ips-neutral-900">
                <span className="text-sm text-ips-neutral-800/70">From </span>
                <span className="font-display text-2xl font-semibold">
                  {demand.currency} {salaryFrom(demand).toLocaleString("en-US")}
                </span>
                <span className="text-sm text-ips-neutral-800/70"> /month</span>
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OpenDemandsTeaser;
