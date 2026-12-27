/** Regional enquiries shown on the homepage. Destination details are confirmed with the employer. */
export const REGIONS = [
  { slug: "gcc", name: "GCC", full: "Gulf Cooperation Council" },
  { slug: "europe", name: "Europe", full: "Europe" },
  { slug: "apac", name: "APAC", full: "Asia Pacific" },
  { slug: "east-asia", name: "East Asia", full: "East Asia" },
  { slug: "latam", name: "LATAM", full: "Latin America" },
  { slug: "australia-new-zealand", name: "NZ / AUS", full: "New Zealand and Australia" },
] as const;

export type Region = (typeof REGIONS)[number];

export const regionHref = (region: Region) =>
  region.slug === "europe"
    ? "/hire-nepali-workers/europe/"
    : `/hire-nepali-workers/regions/${region.slug}/`;
