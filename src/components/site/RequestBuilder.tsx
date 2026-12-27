"use client";

import { useEffect, useState } from "react";
import { CONTACT, waLink } from "@/config/site";
import { REGIONS } from "@/config/regions";
import { WhatsAppIcon } from "./Icons";

/**
 * Builds a worker request and hands it to WhatsApp or the visitor's email
 * app as a pre-written message. Nothing is sent from the site itself, so
 * there is no form backend to run or secure.
 */

const ROLES = [
  "Mason", "Carpenter", "Steel fixer", "Electrician", "Plumber", "Welder", "Painter",
  "HVAC technician", "Construction helper", "Civil engineer", "Site supervisor",
  "Cleaner", "Housekeeper", "Security guard", "Maintenance technician",
  "Chef", "Cook", "Kitchen helper", "Waiter", "Barista", "Hotel receptionist",
  "Factory worker", "Production operator", "Packer", "Quality inspector", "Warehouse worker",
  "Forklift operator", "Light vehicle driver", "Heavy vehicle driver", "Delivery driver",
  "Farm worker", "Agricultural technician", "Nurse", "Caregiver", "Medical laboratory technician",
  "Retail associate", "Cashier", "Sales representative", "Accountant", "Administrative assistant",
  "HR officer", "Software developer", "IT support specialist", "Mechanical technician",
];

/** The next twelve months, starting next month. */
const nextMonths = () => {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) =>
    new Date(now.getFullYear(), now.getMonth() + 1 + i, 1).toLocaleString("en-GB", { month: "long", year: "numeric" }),
  );
};

export default function RequestBuilder() {
  // Filled on the client: the page is prerendered at build time, and the
  // month list must follow the visitor's date, not the build date.
  const [months, setMonths] = useState<string[]>([]);
  useEffect(() => setMonths(nextMonths()), []);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [country, setCountry] = useState("");
  const [destinationCountry, setDestinationCountry] = useState("");
  const [start, setStart] = useState("");
  const [role, setRole] = useState("");
  const [customRole, setCustomRole] = useState("");
  const [count, setCount] = useState("1");

  const roleName = role === "other" ? customRole : role;
  const addRole = () => {
    const name = roleName.trim().replace(/\s+/g, " ").slice(0, 100);
    if (!name) return;
    if (!Object.keys(qty).some((item) => item.toLowerCase() === name.toLowerCase())) {
      setQty((q) => ({ ...q, [name]: Math.max(1, Math.min(999, Number(count) || 1)) }));
    }
    setRole("");
    setCustomRole("");
    setCount("1");
  };
  const set = (t: string, v: number) => setQty((q) => ({ ...q, [t]: Math.max(1, Math.min(999, v || 1)) }));
  const remove = (t: string) => setQty((q) => { const n = { ...q }; delete n[t]; return n; });

  const sel = Object.entries(qty);
  const total = sel.reduce((a, [, n]) => a + n, 0);
  const destination = destinationCountry.trim();
  const ready = sel.length > 0 && country !== "" && destination !== "";

  const msg = [
    "Hello IPS Manpower,",
    "",
    "We would like to request workers:",
    ...sel.map(([t, n]) => `- ${t}: ${n}`),
    `Total: ${total}`,
    `Region: ${country || "-"}`,
    `Country: ${destination || "-"}`,
    `Start: ${start || "-"}`,
    "",
    "Please advise next steps.",
  ].join("\n");
  const subject = `Worker request: ${total} workers${destination ? ` for ${destination}` : ""}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;

  return (
    <div className="rb">
      <form className="rb-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset className="fld">
          <legend className="fl"><span className="sn">1</span><span className="st">Worker requirements<small>Select a role and the number of workers needed</small></span></legend>
          <div className="rb-role-entry">
            <div className="fld">
              <label htmlFor="rb-role">Job title</label>
              <select className="inp" id="rb-role" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="">Select a job title</option>
                {ROLES.map((item) => <option key={item} value={item}>{item}</option>)}
                <option value="other">Other</option>
              </select>
              {role === "other" && (
                <div className="fld">
                  <label htmlFor="rb-custom-role">Enter job title</label>
                  <input className="inp" id="rb-custom-role" value={customRole} maxLength={100}
                    placeholder="Type your own job title" onChange={(e) => setCustomRole(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addRole(); } }} />
                </div>
              )}
            </div>
            <div className="fld">
              <label htmlFor="rb-count">Workers</label>
              <input className="inp" id="rb-count" type="number" min={1} max={999} value={count}
                onChange={(e) => setCount(e.target.value.replace(/\D/g, "").slice(0, 3))}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addRole(); } }} />
            </div>
            <button className="btn btn-ghost" type="button" disabled={!roleName.trim()} onClick={addRole}>Add role</button>
          </div>
          <div className="rb-added-label">Added roles</div>
          <div className="qty">
            {sel.length ? (
              sel.map(([t, n]) => (
                <div className="qty-row" key={t}>
                  <span><b>{t}</b></span>
                  <span className="step">
                    <button type="button" aria-label={`Fewer ${t}`} onClick={() => set(t, n - 1)}>−</button>
                    <input inputMode="numeric" aria-label={`Number of ${t}`} value={n} onChange={(e) => set(t, parseInt(e.target.value.replace(/\D/g, ""), 10))} />
                    <button type="button" aria-label={`More ${t}`} onClick={() => set(t, n + 1)}>+</button>
                  </span>
                  <button type="button" className="rm" aria-label={`Remove ${t}`} onClick={() => remove(t)}>×</button>
                </div>
              ))
            ) : (
              <p className="qty-empty">Your added roles will appear here.</p>
            )}
          </div>
          <div className="qty-total"><span>Total workers</span><b>{total}</b></div>
        </fieldset>

        <fieldset className="fld">
          <legend className="fl"><span className="sn">2</span><span className="st">Destination region<small>Select a region</small></span></legend>
          <select className="inp" aria-label="Destination region" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Select a region</option>
            {REGIONS.map((region) => <option key={region.slug} value={region.name}>{region.name}</option>)}
          </select>
          {country && (
            <div className="fld">
              <label htmlFor="rb-destination">Destination country or territory</label>
              <input className="inp" id="rb-destination" value={destinationCountry} onChange={(e) => setDestinationCountry(e.target.value)} placeholder="Enter destination" />
            </div>
          )}
        </fieldset>

        <div className="fld">
          <label className="fl" htmlFor="rb-start"><span className="sn">3</span><span className="st">Start month<small>Optional</small></span></label>
          <select className="inp" id="rb-start" value={start} onChange={(e) => setStart(e.target.value)}>
            <option value="">Flexible</option>
            {months.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
      </form>

      <aside className="rb-sum" aria-live="polite">
        <div className="stk">
          <div className="fl"><span>Your request</span><b>{total} worker{total === 1 ? "" : "s"}</b></div>
          <h3>
            {sel.length
              ? `${sel.map(([t, n]) => `${n} ${t.toLowerCase()}`).join(", ")}${destination ? ` → ${destination}` : ""}`
              : "Add a role to begin"}
          </h3>
          <dl>
            <div><dt>Region</dt><dd>{country || "–"}</dd></div>
            <div><dt>Destination</dt><dd>{destination || "–"}</dd></div>
            <div><dt>Start</dt><dd>{start || "Flexible"}</dd></div>
          </dl>
          <a className="btn btn-green" href={ready ? waLink(msg) : undefined} aria-disabled={!ready}>
            <WhatsAppIcon />Send on WhatsApp
          </a>
          <a className="btn btn-ghost" href={ready ? mail : undefined} aria-disabled={!ready}>Send by email</a>
          <p className="hint">
            {ready
              ? "Opens WhatsApp or your email app with the request written for you. Nothing is sent until you press send there."
              : "Add a role and enter the destination to send."}{" "}
            Then email us your demand letter and documents.
          </p>
        </div>
      </aside>
    </div>
  );
}
