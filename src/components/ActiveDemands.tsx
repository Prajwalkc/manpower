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

const formatMonth = (ym: string) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });

/** Interview timing as published: exact days when fixed, otherwise the month. */
const interviewText = (demand: Demand) => {
  if (demand.interviewFrom && demand.interviewTo) {
    return `${formatDate(demand.interviewFrom)} – ${formatDate(demand.interviewTo)}`;
  }
  if (demand.interviewMonth) return formatMonth(demand.interviewMonth);
  return "Dates to be announced";
};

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
          <StatusBadge status={status} />
        </div>
      </div>

      {/* Positions */}
      <div className="p-5 md:p-6 pb-2">
        <h4 className="font-medium text-ips-neutral-900 mb-2">
          Positions &amp; monthly salary
        </h4>
        {/* Two columns from md up: with six positions a single-column table was
            the tallest block on the card. Salary sits on one line. */}
        <ul className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
          {demand.positions.map((position) => (
            <li
              key={position.title}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3 py-2.5 border-t border-ips-neutral-200"
            >
              <span className="text-ips-neutral-900 font-medium min-w-0">
                {position.title}
                <span className="text-ips-neutral-800/60 font-normal">
                  {" "}
                  ×{position.male + position.female}
                </span>
              </span>
              <span className="text-left sm:text-right whitespace-nowrap flex-shrink-0">
                <span className="text-ips-blue-dark font-semibold">
                  {demand.currency} {position.salary.toLocaleString("en-US")}
                </span>
                <span className="text-sm text-ips-neutral-800/60">
                  {" "}
                  · Rs {position.salaryNpr.toLocaleString("en-US")}
                </span>
              </span>
            </li>
          ))}
        </ul>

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
          <p className="text-sm text-ips-neutral-800/70">Interview</p>
          <p className="text-ips-neutral-900 font-medium">
            {interviewText(demand)}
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
        {isClosed ? (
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
