"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  MapPin,
  CalendarDays,
  Clock,
  UtensilsCrossed,
  BedDouble,
  FileBadge,
  Users,
  Check,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import {
  demands,
  demandStatus,
  totalVacancies,
  type Demand,
  type DemandStatus,
} from "@/data/demands";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const statusStyles: Record<DemandStatus, { label: string; className: string }> = {
  open: {
    label: "Interviews open",
    className: "bg-green-100 text-green-800",
  },
  closing: {
    label: "Closing soon",
    className: "bg-amber-100 text-amber-900",
  },
  closed: {
    label: "Interviews closed",
    className: "bg-ips-neutral-200 text-ips-neutral-700",
  },
};

/**
 * Status is resolved after mount, not during render: the site is statically
 * exported, so a build-time date would freeze and a render-time date would
 * disagree with the prerendered HTML and trip a hydration mismatch.
 */
const useDemandStatus = (demand: Demand) => {
  const [status, setStatus] = useState<DemandStatus | null>(null);

  useEffect(() => {
    setStatus(demandStatus(demand, new Date()));
  }, [demand]);

  return status;
};

const StatusBadge = ({ status }: { status: DemandStatus | null }) => {
  if (!status) {
    return <span className="h-7" aria-hidden="true" />;
  }

  const { label, className } = statusStyles[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${className}`}
    >
      {label}
    </span>
  );
};

const TermItem = ({
  icon: Icon,
  value,
}: {
  icon: typeof Clock;
  value: string;
}) => (
  <span className="inline-flex items-center gap-2 text-sm text-ips-neutral-800">
    <Icon size={15} className="text-ips-blue flex-shrink-0" />
    {value}
  </span>
);

const DemandCard = ({ demand }: { demand: Demand }) => {
  const vacancies = totalVacancies(demand);
  const status = useDemandStatus(demand);
  const isClosed = status === "closed";
  const isSample = Boolean(demand.isSample);

  return (
    <article
      className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
        isClosed
          ? "border-ips-neutral-200 shadow-sm opacity-80"
          : "border-ips-neutral-200/70 shadow-card hover:shadow-elegant-lg hover:-translate-y-1"
      }`}
    >
      {/* Accent bar — colour signals the demand's state at a glance. */}
      <div
        className={
          isClosed
            ? "h-1.5 bg-ips-neutral-300"
            : "h-1.5 bg-gradient-to-r from-ips-blue-dark via-ips-blue to-ips-blue-light"
        }
      />

      {/* Header */}
      <div className="p-5 md:p-6 bg-gradient-to-br from-ips-neutral to-white border-b border-ips-neutral-200">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-ips-neutral-900">
              {demand.employer}
            </h3>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-ips-neutral-800/80">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} className="text-ips-blue" />
                {demand.city ? `${demand.city}, ${demand.country}` : demand.country}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users size={16} className="text-ips-blue" />
                {vacancies} {vacancies === 1 ? "vacancy" : "vacancies"}
              </span>
              {demand.ltNumber && (
                <span className="inline-flex items-center gap-1.5">
                  <FileBadge size={16} className="text-ips-blue" />
                  LT No. {demand.ltNumber}
                </span>
              )}
            </div>
          </div>
          {isSample ? (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-900">
              Sample listing
            </span>
          ) : (
            <StatusBadge status={status} />
          )}
        </div>
      </div>

      {isSample && (
        <p className="px-5 md:px-6 pt-4 text-sm text-amber-900 bg-amber-50/60">
          This is an example of how a vacancy is listed — not an active demand.
          Contact us to register your interest for upcoming openings.
        </p>
      )}

      {/* Positions */}
      <div className="p-5 md:p-6 pb-2">
        <h4 className="font-medium text-ips-neutral-900 mb-4">
          Positions &amp; monthly salary
        </h4>
        {/* Stacked on mobile: a scrolling table would push salary — the figure
            that matters most — off screen. */}
        <ul className="sm:hidden space-y-3">
          {demand.positions.map((position) => (
            <li
              key={position.title}
              className="p-4 rounded-lg bg-ips-neutral border border-ips-neutral-200"
            >
              <p className="text-ips-neutral-900 font-medium">
                {position.title}
              </p>
              <div className="flex items-end justify-between gap-4 mt-2">
                <span className="text-sm text-ips-neutral-800/70">
                  {position.male + position.female}{" "}
                  {position.male + position.female === 1
                    ? "vacancy"
                    : "vacancies"}
                </span>
                <span className="text-right">
                  <span className="block text-ips-blue-dark font-semibold whitespace-nowrap">
                    {demand.currency} {position.salary.toLocaleString("en-US")}
                  </span>
                  <span className="block text-sm text-ips-neutral-800/70 whitespace-nowrap">
                    NPR {position.salaryNpr.toLocaleString("en-US")}
                  </span>
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-ips-neutral-200">
                <th className="py-3 pr-4 text-sm font-medium text-ips-neutral-800/70">
                  Position
                </th>
                <th className="py-3 px-4 text-sm font-medium text-ips-neutral-800/70 text-center">
                  Vacancies
                </th>
                <th className="py-3 pl-4 text-sm font-medium text-ips-neutral-800/70 text-right">
                  Monthly salary
                </th>
              </tr>
            </thead>
            <tbody>
              {demand.positions.map((position) => (
                <tr
                  key={position.title}
                  className="border-b border-ips-neutral-100 last:border-0 transition-colors hover:bg-ips-neutral/60"
                >
                  <td className="py-2.5 pr-4 text-ips-neutral-900 font-medium">
                    {position.title}
                  </td>
                  <td className="py-2.5 px-4 text-ips-neutral-800 text-center">
                    {position.male + position.female}
                  </td>
                  <td className="py-2.5 pl-4 text-right">
                    <span className="text-ips-blue-dark font-semibold whitespace-nowrap">
                      {demand.currency} {position.salary.toLocaleString("en-US")}
                    </span>
                    <span className="block text-sm text-ips-neutral-800/70 whitespace-nowrap">
                      NPR {position.salaryNpr.toLocaleString("en-US")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm text-ips-neutral-800/70 mt-4">
          Minimum qualification: {demand.minimumQualification}
        </p>
      </div>

      {/* Terms — condensed to a single wrapping row */}
      <div className="px-5 md:px-6 pb-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2 py-3 px-4 rounded-lg bg-ips-neutral border border-ips-neutral-200/70">
          <TermItem
            icon={Clock}
            value={`${demand.hoursPerDay} hrs/day · ${demand.daysPerWeek} days/week`}
          />
          <TermItem
            icon={CalendarDays}
            value={`${demand.contractYears}-year contract`}
          />
          <TermItem
            icon={UtensilsCrossed}
            value={demand.food ? "Food provided" : "Food not provided"}
          />
          <TermItem
            icon={BedDouble}
            value={
              demand.accommodation
                ? "Accommodation provided"
                : "Accommodation not provided"
            }
          />
        </div>
      </div>

      {/* Costs — collapsed by default; the detail matters but is rarely the
          first thing scanned, and it doubles the height of every card. */}
      <div className="px-5 md:px-6 pb-5 md:pb-6">
        <details className="group/costs rounded-lg border border-ips-neutral-200 open:bg-ips-neutral/40">
          <summary className="flex items-center justify-between gap-3 cursor-pointer list-none px-4 py-3 text-sm font-medium text-ips-neutral-900 hover:text-ips-blue transition-colors">
            Costs, overtime &amp; leave
            <ChevronDown
              size={18}
              className="text-ips-blue transition-transform group-open/costs:rotate-180"
            />
          </summary>

          <div className="px-4 pb-4 pt-1">
            <p className="text-sm text-ips-neutral-800/80 mb-4">
              Overtime: {demand.overtime}. Annual leave: {demand.annualLeave}.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-ips-neutral-800/70 mb-3">
              Paid by the employer
            </p>
            <ul className="space-y-2">
              {demand.fees.employerPays.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    size={16}
                    className="text-green-600 flex-shrink-0 mt-1"
                  />
                  <span className="text-ips-neutral-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-ips-neutral-800/70 mb-3">
              Paid by the worker
            </p>
            <ul className="space-y-2">
              {demand.fees.workerPays.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-ips-neutral-400 flex-shrink-0 mt-2.5" />
                  <span className="text-ips-neutral-800">{item}</span>
                </li>
              ))}
            </ul>
              </div>
            </div>
          </div>
        </details>
      </div>

      {/* Interview + CTA */}
      <div className="px-5 md:px-6 py-4 bg-ips-neutral border-t border-ips-neutral-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-ips-neutral-800/70">
            {isSample ? "Example interview window" : "Interview"}
          </p>
          <p className="text-ips-neutral-900 font-medium">
            {formatDate(demand.interviewFrom)} – {formatDate(demand.interviewTo)}
            {demand.interviewBs && (
              <span className="text-ips-neutral-800/70 font-normal">
                {" "}
                ({demand.interviewBs} BS)
              </span>
            )}
          </p>
          <p className="text-sm text-ips-neutral-800/70">
            {demand.interviewLocation}
          </p>
        </div>
        {isSample ? (
          <Link href="/contact" className="btn-secondary inline-flex items-center gap-2">
            Register your interest
            <ArrowRight size={18} />
          </Link>
        ) : isClosed ? (
          <span
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium bg-ips-neutral-200 text-ips-neutral-500 cursor-not-allowed"
            aria-disabled="true"
          >
            Applications closed
          </span>
        ) : (
          <Link
            href="/contact"
            className="btn-primary inline-flex items-center gap-2"
          >
            Apply for this demand
            <ArrowRight size={18} />
          </Link>
        )}
      </div>
    </article>
  );
};

const ActiveDemands = () => {
  if (demands.length === 0) return null;

  return (
    <section
      className="py-16 px-4 md:px-8 bg-gradient-to-b from-white to-ips-neutral"
      aria-labelledby="active-demands-heading"
    >
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium mb-3">
            Open Vacancies
          </span>
          <h2
            id="active-demands-heading"
            className="text-3xl md:text-4xl font-display font-semibold text-ips-neutral-900 mb-4"
          >
            Current Openings
          </h2>
          <p className="text-lg text-ips-neutral-800/80">
            Government-approved demands we are recruiting for right now, with
            full salary and cost details as published.
          </p>
        </div>

        <div className="space-y-6 max-w-5xl mx-auto">
          {demands.map((demand) => (
            <DemandCard key={demand.id} demand={demand} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActiveDemands;
