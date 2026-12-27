"use client";

import { useEffect, useState } from "react";
import { CONTACT, waLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

/**
 * Builds a worker request and hands it to WhatsApp or the visitor's email
 * app as a pre-written message. Nothing is sent from the site itself, so
 * there is no form backend to run or secure.
 */

export const SECTORS: Record<string, string[]> = {
  "Construction & engineering": ["Masons", "Steel fixers", "Shuttering carpenters", "Electricians", "Plumbers", "Welders", "AC technicians", "Helpers"],
  "Facilities & security": ["Cleaners", "Housekeeping", "Security guards", "Maintenance helpers"],
  "Hospitality & food": ["Cooks", "Kitchen helpers", "Stewards", "Waiters", "Hotel housekeeping"],
  "Factory, logistics & transport": ["Production operators", "Packers", "QC checkers", "Forklift operators", "Warehouse staff", "Light drivers", "Heavy drivers"],
};

const COUNTRIES: { name: string; note?: string }[] = [
  { name: "UAE" }, { name: "Saudi Arabia" }, { name: "Qatar" }, { name: "Kuwait" },
  { name: "Oman" }, { name: "Bahrain" }, { name: "Japan (SSW)" }, { name: "Europe" },
  { name: "Malaysia", note: "intake paused" },
];

const sectorOf = (t: string) => Object.keys(SECTORS).find((k) => SECTORS[k].includes(t)) ?? "";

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
  const [europeCountry, setEuropeCountry] = useState("");
  const [start, setStart] = useState("");
  const [company, setCompany] = useState("");

  const toggle = (t: string) =>
    setQty((q) => {
      const n = { ...q };
      if (t in n) delete n[t];
      else n[t] = 1;
      return n;
    });
  const set = (t: string, v: number) => setQty((q) => ({ ...q, [t]: Math.max(1, Math.min(999, v || 1)) }));
  const remove = (t: string) => setQty((q) => { const n = { ...q }; delete n[t]; return n; });

  const sel = Object.entries(qty);
  const total = sel.reduce((a, [, n]) => a + n, 0);
  const destination = country === "Europe" ? europeCountry.trim() : country;
  const ready = sel.length > 0 && destination !== "";

  const msg = [
    "Hello IPS Manpower,",
    "",
    "We would like to request workers:",
    ...sel.map(([t, n]) => `- ${t}: ${n}`),
    `Total: ${total}`,
    `Country: ${destination || "-"}`,
    `Start: ${start || "-"}`,
    `Company: ${company.trim() || "-"}`,
    "",
    "Please advise next steps.",
  ].join("\n");
  const subject = `Worker request: ${total} workers${destination ? ` for ${destination}` : ""}`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;

  return (
    <div className="rb">
      <form className="rb-form" onSubmit={(e) => e.preventDefault()}>
        <fieldset className="fld">
          <legend className="fl"><span className="sn">1</span><span className="st">Choose trades<small>Tap all that apply</small></span><em>{sel.length ? `${sel.length} selected` : ""}</em></legend>
          {Object.entries(SECTORS).map(([k, list]) => (
            <div className="grp" key={k}>
              <h4>{k}</h4>
              <div className="chips">
                {list.map((t) => (
                  <button key={t} type="button" className="chip" aria-pressed={t in qty} onClick={() => toggle(t)}>
                    <span className="ic" aria-hidden="true">{t in qty ? "✓" : "+"}</span>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </fieldset>

        <fieldset className="fld">
          <legend className="fl"><span className="sn">2</span><span className="st">How many workers<small>Use − and + or type a number</small></span></legend>
          <div className="qty">
            {sel.length ? (
              sel.map(([t, n]) => (
                <div className="qty-row" key={t}>
                  <span><b>{t}</b><small>{sectorOf(t)}</small></span>
                  <span className="step">
                    <button type="button" aria-label={`Fewer ${t}`} onClick={() => set(t, n - 1)}>−</button>
                    <input inputMode="numeric" aria-label={`Number of ${t}`} value={n} onChange={(e) => set(t, parseInt(e.target.value.replace(/\D/g, ""), 10))} />
                    <button type="button" aria-label={`More ${t}`} onClick={() => set(t, n + 1)}>+</button>
                  </span>
                  <button type="button" className="rm" aria-label={`Remove ${t}`} onClick={() => remove(t)}>×</button>
                </div>
              ))
            ) : (
              <p className="qty-empty">Tap a trade above to add it here.</p>
            )}
          </div>
          <div className="qty-total"><span>Total workers</span><b>{total}</b></div>
        </fieldset>

        <fieldset className="fld">
          <legend className="fl"><span className="sn">3</span><span className="st">Destination country<small>Tap one</small></span></legend>
          <div className="chips">
            {COUNTRIES.map((c) => (
              <button key={c.name} type="button" className="chip chip-radio" disabled={!!c.note} aria-pressed={country === c.name} onClick={() => setCountry(c.name)}>
                <span className="ic" aria-hidden="true" />
                {c.name}
                {c.note && <small>{c.note}</small>}
              </button>
            ))}
          </div>
          {country === "Europe" && (
            <div className="fld">
              <label htmlFor="rb-europe">European destination country</label>
              <input className="inp" id="rb-europe" value={europeCountry} onChange={(e) => setEuropeCountry(e.target.value)} placeholder="Enter country" />
            </div>
          )}
        </fieldset>

        <div className="row2">
          <div className="fld">
            <label className="fl" htmlFor="rb-start"><span className="sn">4</span><span className="st">Start month<small>Optional</small></span></label>
            <select className="inp" id="rb-start" value={start} onChange={(e) => setStart(e.target.value)}>
              <option value="">Flexible</option>
              {months.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="fld">
            <label className="fl" htmlFor="rb-co"><span className="sn">5</span><span className="st">Company name<small>Optional</small></span></label>
            <input className="inp" id="rb-co" placeholder="Company name" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
        </div>
      </form>

      <aside className="rb-sum" aria-live="polite">
        <div className="stk">
          <div className="fl"><span>Your request</span><b>{total} worker{total === 1 ? "" : "s"}</b></div>
          <h3>
            {sel.length
              ? `${sel.map(([t, n]) => `${n} ${t.toLowerCase()}`).join(", ")}${destination ? ` → ${destination}` : ""}`
              : "Choose trades to begin"}
          </h3>
          <dl>
            <div><dt>Country</dt><dd>{destination || "–"}</dd></div>
            <div><dt>Start</dt><dd>{start || "Flexible"}</dd></div>
            <div><dt>Company</dt><dd>{company.trim() || "Not added"}</dd></div>
          </dl>
          <a className="btn btn-green" href={ready ? waLink(msg) : undefined} aria-disabled={!ready}>
            <WhatsAppIcon />Send on WhatsApp
          </a>
          <a className="btn btn-ghost" href={ready ? mail : undefined} aria-disabled={!ready}>Send by email</a>
          <p className="hint">
            {ready
              ? "Opens WhatsApp or your email app with the request written for you. Nothing is sent until you press send there."
              : "Choose at least one trade and a country to send."}{" "}
            Then email us your demand letter and documents.
          </p>
        </div>
      </aside>
    </div>
  );
}
