"use client";

import { useState } from "react";
import { CONTACT, JOBS_SITE_LIVE, JOBS_URL, waLink } from "@/config/site";
import { ArrowIcon, WhatsAppIcon } from "./Icons";

const WORK = [
  ["mason", "Mason"], ["carpenter", "Carpenter"], ["steel_fixer", "Steel fixer"],
  ["electrician", "Electrician"], ["plumber", "Plumber"], ["welder", "Welder"],
  ["hvac_technician", "AC / HVAC technician"], ["driver_light", "Light vehicle driver"],
  ["driver_heavy", "Heavy vehicle driver"], ["security_guard", "Security guard"],
  ["cleaner", "Cleaner"], ["housekeeper", "Housekeeper"], ["chef_cook", "Chef / cook"],
  ["kitchen_helper", "Kitchen helper"], ["factory_worker", "Factory worker"],
  ["packer", "Packer"], ["agriculture", "Agriculture"], ["nurse", "Nurse"],
  ["caregiver", "Caregiver"], ["accountant", "Accountant"], ["it_software", "IT / software"],
  ["admin", "Administration"], ["engineer", "Engineer"], ["other", "Other / not listed"],
] as const;

type Path = "new" | "returning";

function portalLink(path: string, params: Record<string, string> = {}) {
  const url = new URL(path, JOBS_URL);
  url.searchParams.set("from", "website");
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  return url.toString();
}

export default function WorkerServices() {
  const [path, setPath] = useState<Path>("new");
  const [work, setWork] = useState("");
  const [cv, setCv] = useState<"create" | "upload">("create");
  const [help, setHelp] = useState("General enquiry");
  const start = portalLink("/register/work", {
    ...(work && work !== "other" ? { job: work } : {}),
    ...(cv === "upload" ? { cv: "1" } : {}),
  });
  const message = `Hello IPS Manpower, I need help with ${help.toLowerCase()}. Please advise me on the next steps.`;
  const mail = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Worker enquiry: ${help}`)}&body=${encodeURIComponent(message)}`;

  return (
    <section className="worker-services" id="worker-services" aria-labelledby="worker-services-title">
      <div className="wrap">
        <div className="worker-services-head">
          <p className="kicker">For job seekers</p>
          <h2 id="worker-services-title">Your next step starts here.</h2>
          <p>Create your worker profile, update an existing registration, or speak with our office.</p>
          <p className="worker-ne" lang="ne">नयाँ दर्ता गर्नुहोस्, आफ्नो विवरण अद्यावधिक गर्नुहोस् वा कार्यालयमा सम्पर्क गर्नुहोस्।</p>
        </div>
        <div className="worker-services-grid">
          <div className="worker-start">
            <div className="worker-switch" aria-label="Choose your registration status">
              <button type="button" aria-pressed={path === "new"} onClick={() => setPath("new")}>New applicant <small lang="ne">नयाँ दर्ता</small></button>
              <button type="button" aria-pressed={path === "returning"} onClick={() => setPath("returning")}>Already registered <small lang="ne">पहिले नै दर्ता भएको</small></button>
            </div>
            {path === "new" ? (
              <form className="worker-form" onSubmit={(event) => {
                event.preventDefault();
                if (JOBS_SITE_LIVE) window.location.assign(start);
                else window.location.assign(waLink("Hello IPS Manpower, I would like to register for work."));
              }}>
                <div>
                  <h3>Start your worker profile</h3>
                  <p>Answer two quick questions to continue to your registration and CV.</p>
                </div>
                <div className="worker-field">
                  <label htmlFor="worker-work">What work do you do?</label>
                  <select id="worker-work" value={work} onChange={(event) => setWork(event.target.value)} required>
                    <option value="">Select a job title</option>
                    {WORK.map(([code, label]) => <option value={code} key={code}>{label}</option>)}
                  </select>
                  {work === "other" && <small>You can enter your own job title in the next form.</small>}
                </div>
                <fieldset className="worker-cv-choice">
                  <legend>How would you like to add your CV?</legend>
                  <label><input type="radio" name="worker-cv" value="create" checked={cv === "create"} onChange={() => setCv("create")} /> Create a CV from my answers</label>
                  <label><input type="radio" name="worker-cv" value="upload" checked={cv === "upload"} onChange={() => setCv("upload")} /> Upload my existing CV later</label>
                </fieldset>
                <button className="btn btn-navy worker-go" type="submit">Continue to registration <ArrowIcon /></button>
                <small>Registration is free. Your answers are completed on the jobs portal.</small>
              </form>
            ) : (
              <div className="worker-form">
                <div><h3>Access your existing profile</h3><p>Log in to update your details, download your CV, or see your application progress.</p></div>
                {JOBS_SITE_LIVE ? <a className="btn btn-navy worker-go" href={portalLink("/login")}>Log in to my profile <ArrowIcon /></a>
                  : <a className="btn btn-navy worker-go" href={waLink(message)}>Contact the office <ArrowIcon /></a>}
                <small>Use the same email you registered with. If you need help accessing your profile, contact our office.</small>
              </div>
            )}
          </div>
          <aside className="worker-contact">
            <p className="kicker">Office contact</p>
            <h3>Need an update or help?</h3>
            <p>For registration questions, application updates or help with your existing profile, contact our Kathmandu office.</p>
            <div className="worker-field">
              <label htmlFor="worker-help">What do you need help with?</label>
              <select id="worker-help" value={help} onChange={(event) => setHelp(event.target.value)}>
                {["General enquiry", "Application status", "Updating my profile", "Login help", "CV assistance"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <a className="btn btn-green worker-go" href={waLink(message)}><WhatsAppIcon /> WhatsApp the office</a>
            <a className="worker-email" href={mail}>Email the office</a>
            <a className="worker-phone" href={`tel:${CONTACT.phone}`}>Call {CONTACT.phoneDisplay}</a>
          </aside>
        </div>
      </div>
    </section>
  );
}
