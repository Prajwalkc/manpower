import type { Metadata } from "next";
import MovedPage from "@/components/site/MovedPage";

export const metadata: Metadata = { title: "Moved", robots: { index: false } };

export default function Page() {
  return <MovedPage to="/employers/" label="Our services for employers" />;
}
