"use client";

import { useEffect, useState } from "react";
import { demands, demandStatus, totalVacancies, type Demand, type DemandStatus } from "@/data/demands";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const formatMonth = (ym: string) =>
  new Date(`${ym}-01T00:00:00`).toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const interview = (d: Demand) => {
  if (d.interviewFrom && d.interviewTo) return `${formatDate(d.interviewFrom)} – ${formatDate(d.interviewTo)}`;
  if (d.interviewMonth) return formatMonth(d.interviewMonth);
  return "To be announced";
};

const LABEL: Record<DemandStatus, string> = { open: "Open", closing: "Closing soon", closed: "Closed" };

function Card({ d, status }: { d: Demand; status: DemandStatus }) {
  const vac = totalVacancies(d);
  return (
    <article className="dm" data-status={status} aria-labelledby={`dm-${d.id}`}>
      <div className="dm-top">
        <div>
          <h3 id={`dm-${d.id}`}>{d.employer}</h3>
          <p>
            {[d.city, d.country].filter(Boolean).join(", ")} · {vac} vacanc{vac === 1 ? "y" : "ies"}
            {d.ltNumber && <> · LT no. {d.ltNumber}</>}
            {d.chalaniNumber && <> · Chalani no. {d.chalaniNumber}</>}
          </p>
        </div>
        <span className={`badge ${status}`}>{LABEL[status]}</span>
      </div>
      <div className="dm-body">
        <div className="dm-pos">
          <table>
            <thead>
              <tr><th scope="col">Position</th><th scope="col">Vacancies</th><th scope="col">Monthly salary</th></tr>
            </thead>
            <tbody>
              {d.positions.map((p) => (
                <tr key={p.title}>
                  <td>{p.title}</td>
                  <td>{p.male + p.female}{p.female > 0 && <small>{p.male} M · {p.female} F</small>}</td>
                  <td>{d.currency} {p.salary.toLocaleString("en-US")}<small>Rs {p.salaryNpr.toLocaleString("en-US")}</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="dm-terms">
          <dl>
            <div><dt>Interview</dt><dd>{interview(d)}{d.interviewBs && ` (${d.interviewBs})`}<br />{d.interviewLocation}</dd></div>
            <div><dt>Contract</dt><dd>{d.contractYears} years</dd></div>
            <div><dt>Hours</dt><dd>{d.hoursPerDay} hours a day, {d.daysPerWeek} days a week</dd></div>
            <div><dt>Food</dt><dd>{d.food ? "Provided" : "Not provided"}</dd></div>
            <div><dt>Accommodation</dt><dd>{d.accommodation ? "Provided" : "Not provided"}</dd></div>
            <div><dt>Overtime</dt><dd>{d.overtime}</dd></div>
            <div><dt>Annual leave</dt><dd>{d.annualLeave}</dd></div>
            <div><dt>Qualification</dt><dd>{d.minimumQualification}</dd></div>
          </dl>
        </div>
      </div>
      <div className="dm-fees">
        <div><h4>Employer pays</h4><ul>{d.fees.employerPays.map((f) => <li key={f}>{f}</li>)}</ul></div>
        <div><h4>Worker pays</h4><ul>{d.fees.workerPays.map((f) => <li key={f}>{f}</li>)}</ul></div>
      </div>
    </article>
  );
}

/**
 * Status is computed against the visitor's clock, so a listing stops showing
 * as open once its date passes without a redeploy. The first render uses the
 * build time passed from the server, so server and client markup match.
 */
export default function DemandList({ buildTime, country }: { buildTime: string; country?: string }) {
  const [now, setNow] = useState(() => new Date(buildTime));
  useEffect(() => setNow(new Date()), []);

  const withStatus = demands.filter((d) => !country || d.country === country).map((d) => ({ d, s: demandStatus(d, now) }));
  const current = withStatus.filter((x) => x.s !== "closed");
  const past = withStatus.filter((x) => x.s === "closed");

  return (
    <>
      {current.length ? (
        <div className="dm-list">{current.map(({ d, s }) => <Card key={d.id} d={d} status={s} />)}</div>
      ) : (
        <p className="prose">There are no open demands right now. New demands are listed here as soon as they are approved.</p>
      )}
      {past.length > 0 && (
        <details className="dm-past" style={{ marginTop: 64 }}>
          <summary>Closed demands ({past.length})</summary>
          <div className="dm-list">{past.map(({ d, s }) => <Card key={d.id} d={d} status={s} />)}</div>
        </details>
      )}
    </>
  );
}
