import Link from "next/link";
import { COMPANY, CONTACT, CV_GENERATOR_URL, EMPLOYER_TRACK_URL, EMPLOYER_URL, LICENCE, waLink } from "@/config/site";
import { WhatsAppIcon } from "./Icons";

export default function SiteFooter() {
  return (
    <>
      <footer className="ftr">
        <div className="wrap top">
          <div>
            <div className="fb">
              <img src="/brand/logo-mark-white.svg" alt="" width={32} height={32} />
              <span><b>{COMPANY.brand}</b> · {COMPANY.legalName}</span>
            </div>
            <p className="lic-line">
              Licence {LICENCE.number}, {LICENCE.authority}, Government of Nepal.
              Issued under the {LICENCE.act}.
            </p>
          </div>
          <div>
            <h4>Site</h4>
            <ul>
              <li><a href={EMPLOYER_URL} target="_blank" rel="noopener noreferrer">Request workers</a></li>
              <li><a href={EMPLOYER_TRACK_URL} target="_blank" rel="noopener noreferrer">Track request</a></li>
              <li><a href={CV_GENERATOR_URL} target="_blank" rel="noopener noreferrer">Generate CV</a></li>
              <li><Link href="/employers/">For employers</Link></li>
              <li><Link href="/demand/">Demands</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={waLink()}>WhatsApp {CONTACT.whatsappDisplay}</a></li>
              <li><a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a></li>
              <li>{CONTACT.address}</li>
            </ul>
          </div>
        </div>
        <div className="bot">
          <div className="wrap">
            <span>© {new Date().getFullYear()} {COMPANY.legalName}</span>
            <span>{CONTACT.hours}</span>
          </div>
        </div>
      </footer>
      <nav className="wa-bar" aria-label="Quick contact">
        <a href={waLink()}><WhatsAppIcon />WhatsApp us</a>
        <a href={`mailto:${CONTACT.email}`}>Email</a>
      </nav>
    </>
  );
}
