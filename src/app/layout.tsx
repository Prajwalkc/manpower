import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Albert_Sans, Gloock } from "next/font/google";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/Reveal";
import { COMPANY, CONTACT, LICENCE } from "@/config/site";
import { share } from "@/config/seo";
import "@/styles/site.css";

const GA_MEASUREMENT_ID = "G-8F8174KY55";

const gloock = Gloock({ weight: "400", subsets: ["latin"], variable: "--font-gloock", display: "swap" });
const albert = Albert_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-albert", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ipsmanpower.com"),
  title: {
    default: "IPS Manpower · Licensed manpower agency in Nepal for Gulf, Japan and European employers",
    template: "%s · IPS Manpower",
  },
  description:
    "Government of Nepal licensed agency (licence 424/060/061) supplying trade-tested Nepali construction, facilities, hospitality and logistics workers to employers in the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and Japan, with European employer enquiries welcome. We reply within 24 hours.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  ...share(
    "IPS Manpower · Licensed Nepali recruitment for Gulf, Japan and European employers",
    "Government of Nepal licensed agency (licence 424/060/061) supplying trade-tested Nepali construction, facilities, hospitality and logistics workers to employers in the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and Japan, with European employer enquiries welcome. We reply within 24 hours.",
  ),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E2F5A",
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EmploymentAgency",
  name: COMPANY.brand,
  legalName: COMPANY.legalName,
  url: "https://www.ipsmanpower.com/",
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: { "@type": "PostalAddress", streetAddress: "Kalanki 13", addressLocality: "Kathmandu", addressCountry: "NP" },
  founder: { "@type": "Person", name: COMPANY.founder },
  identifier: `DoFE licence ${LICENCE.number}`,
  description: "Government of Nepal licensed manpower agency supplying trade-tested Nepali workers to employers in the GCC and Japan, and supporting European employer enquiries.",
  logo: "https://www.ipsmanpower.com/icon-512.png",
  image: "https://www.ipsmanpower.com/office-front.jpg",
  areaServed: [...["United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "Japan"].map((name) => ({ "@type": "Country", name })), { "@type": "Place", name: "Europe" }],
  knowsAbout: ["Recruitment from Nepal", "Foreign employment", "Construction workers", "Facilities management staff", "Hospitality staff", "Logistics workers"],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "Foreign employment recruitment licence",
    identifier: LICENCE.number,
    recognizedBy: { "@type": "GovernmentOrganization", name: "Department of Foreign Employment, Government of Nepal" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gloock.variable} ${albert.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Reveal />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
      </body>
    </html>
  );
}
