import type { Metadata } from "next";
import CorporateStaffing from "@/screens/CorporateStaffing";

export const metadata: Metadata = {
  title: "Corporate Staffing",
  description:
    "Business workforce solutions tailored to your staffing requirements.",
};

export default function Page() {
  return <CorporateStaffing />;
}
