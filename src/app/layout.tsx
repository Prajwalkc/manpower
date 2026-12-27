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
    default: "IPS Manpower · Licensed manpower agency in Nepal for international employers",
    template: "%s · IPS Manpower",
  },
  description:
    "Government of Nepal licensed agency (licence 424/060/061) supplying trade-tested Nepali construction, facilities, hospitality and logistics workers for employers across the GCC, Europe, Asia Pacific, East Asia, Latin America, Australia and New Zealand. We reply within 24 hours.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  ...share(
    "IPS Manpower · Licensed Nepali recruitment for international employers",
    "Government of Nepal licensed agency (licence 424/060/061) supplying trade-tested Nepali construction, facilities, hospitality and logistics workers for employers across the GCC, Europe, Asia Pacific, East Asia, Latin America, Australia and New Zealand. We reply within 24 hours.",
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
  description: "Government of Nepal licensed manpower agency supplying trade-tested Nepali workers to employers across the GCC, Europe, Asia Pacific, East Asia, Latin America, Australia and New Zealand.",
  logo: "https://www.ipsmanpower.com/icon-512.png",
  image: "https://www.ipsmanpower.com/office-front.jpg",
  areaServed: ["GCC", "Europe", "Asia Pacific", "East Asia", "Latin America", "New Zealand and Australia"].map((name) => ({ "@type": "Place", name })),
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
