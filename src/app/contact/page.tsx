import type { Metadata } from "next";
import { share } from "@/config/seo";
import { ContactBlock, OfficeSection, PageHero, RequestSection } from "@/components/site/Sections";
import { WhatsAppIcon } from "@/components/site/Icons";
import { CONTACT, waLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact · Recruitment agency in Kalanki, Kathmandu",
  description: "Send your demand letter by email or WhatsApp, or call our Kathmandu office. We reply within 24 hours on working days.",
  ...share("Contact IPS Manpower · Kathmandu, Nepal", "Send your demand letter by email or WhatsApp, or call our Kathmandu office. We reply within 24 hours on working days.", "/contact/"),
};

export default function Page() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title={<>Talk to our <i>Kathmandu office.</i></>}
        lede="Send your demand letter, ask about a trade or a market, or arrange a visit. One office, one team, and a reply within 24 hours on working days."
        aside={
          <div className="ph-quick">
            <a href={`mailto:${CONTACT.email}`}><small>Email</small>{CONTACT.email}</a>
            <a href={waLink()}><small>WhatsApp</small><span><WhatsAppIcon />{CONTACT.whatsappDisplay}</span></a>
            <a href={`tel:${CONTACT.phone}`}><small>Phone</small>{CONTACT.phoneDisplay}</a>
            <p className="ph-hours">{CONTACT.hours}</p>
          </div>
        }
      />
      <RequestSection />
      <ContactBlock id="office" />
      <OfficeSection withContactLink={false} />
    </>
  );
}
