import type { Metadata } from "next";

/** Link-preview card (WhatsApp, LinkedIn, email, X) shared by every page. */
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "IPS Manpower: Nepal's workforce, recruited with integrity for the Gulf. Government of Nepal licence 424/060/061.",
};

/**
 * Next.js replaces (does not merge) a parent's openGraph object, so each page
 * builds its full card here: title, description, URL and the shared image.
 */
export function share(title: string, description: string, path = "/"): Pick<Metadata, "openGraph" | "twitter" | "alternates"> {
  return {
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "IPS Manpower",
      locale: "en_US",
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  };
}
