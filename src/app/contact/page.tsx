import type { Metadata } from "next";
import Contact from "@/screens/Contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with IPS Manpower in Kathmandu, Nepal.",
};

export default function Page() {
  return <Contact />;
}
