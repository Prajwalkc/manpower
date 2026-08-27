"use client";

import { ShieldCheck, FileCheck, Landmark, ExternalLink } from "lucide-react";

/**
 * Government licence details, taken from the certificate in /public/licence.jpg.
 *
 * Deliberately omits any validity/expiry date: the renewal table on the
 * certificate is handwritten and should not be transcribed into a public claim.
 * Add `validUntil` here only once the current renewal date is confirmed.
 */
export const LICENCE = {
  number: "424/060/061",
  authority: "Department of Foreign Employment",
  authorityNepali: "वैदेशिक रोजगार विभाग",
  ministry: "Ministry of Labour, Employment and Social Security",
  act: "Foreign Employment Act, 2064",
  scan: "/licence.jpg",
};

const facts = [
  {
    icon: Landmark,
    label: "Issuing authority",
    value: `${LICENCE.authority} (${LICENCE.authorityNepali}), ${LICENCE.ministry}, Government of Nepal`,
  },
  {
    icon: FileCheck,
    label: "Issued under",
    value: `${LICENCE.act}, and the accompanying Foreign Employment Regulations`,
  },
  {
    icon: ShieldCheck,
    label: "Recorded merger",
    value:
      "The certificate formally records the merger of the agencies that became IPS Manpower.",
  },
];

const LicenceSection = () => {
  return (
    <section className="py-20 bg-ips-neutral" aria-labelledby="licence-heading">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-ips-blue-light text-ips-blue-dark text-sm font-medium mb-3">
            Credentials
          </span>
          <h2 id="licence-heading" className="section-title">
            Licensed &amp; Regulated
          </h2>
          <p className="section-subtitle">
            IPS Manpower operates under a licence issued by the Government of
            Nepal, and is subject to its oversight and renewal requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Certificate */}
          <div className="lg:col-span-2">
            <a
              href={LICENCE.scan}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative max-w-md mx-auto lg:max-w-none rounded-lg overflow-hidden shadow-elegant transition-shadow hover:shadow-elegant-lg focus:outline-none focus:ring-2 focus:ring-ips-blue/50 focus:ring-offset-2"
            >
              <img
                src={LICENCE.scan}
                alt={`Foreign employment licence number ${LICENCE.number}, issued to IPS Manpower by the ${LICENCE.authority}, Government of Nepal`}
                className="w-full bg-white transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-ips-neutral-900 text-sm font-medium px-3 py-1.5 rounded-md shadow-sm">
                View full certificate
                <ExternalLink size={14} className="text-ips-blue" />
              </span>
            </a>
          </div>

          {/* Details */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white rounded-xl p-8 shadow-elegant">
              <p className="text-sm text-ips-neutral-800/70 mb-1">
                Government Licence Number
              </p>
              <p className="font-display text-4xl md:text-5xl font-semibold text-ips-neutral-900 tracking-tight">
                {LICENCE.number}
              </p>
              <p className="text-ips-neutral-800/80 mt-3">
                Issued by the {LICENCE.authority}, Government of Nepal.
              </p>
            </div>

            <div className="space-y-5">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-ips-blue/10 flex items-center justify-center mr-4">
                    <Icon size={20} className="text-ips-blue" />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-ips-neutral-900 mb-1">
                      {label}
                    </h3>
                    <p className="text-ips-neutral-800/80">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LicenceSection;
