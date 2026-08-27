import type { Metadata } from "next";
import Services from "@/screens/Services";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "End-to-end manpower services: recruitment, international placement, documentation, corporate staffing, training and ethical hiring.",
};

export default function Page() {
  return <Services />;
}
