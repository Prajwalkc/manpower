import type { Metadata } from "next";
import Script from "next/script";
import { Providers } from "./providers";
import "@/index.css";
import "@/App.css";

const GA_MEASUREMENT_ID = "G-8F8174KY55";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ipsmanpower.com"),
  title: {
    default: "IPS Manpower",
    template: "%s | IPS Manpower",
  },
  description:
    "One of the leading manpower agencies in Nepal with over 20 years of experience connecting skilled professionals with global opportunities.",
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>

        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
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
