import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/config/countries";
import { REGIONS } from "@/config/regions";

export const dynamic = "force-static";

const BASE = "https://www.ipsmanpower.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page("/employers/", 0.9),
    page("/hire-nepali-workers/", 0.9),
    page("/hire-nepali-workers/europe/", 0.8),
    ...REGIONS.filter((r) => r.slug !== "europe").map((r) => page(`/hire-nepali-workers/regions/${r.slug}/`, 0.8)),
    ...COUNTRIES.map((c) => page(`/hire-nepali-workers/${c.slug}/`, 0.8)),
    page("/demand/", 0.8, "weekly"),
    page("/about/", 0.7),
    page("/contact/", 0.7),
  ];
}
