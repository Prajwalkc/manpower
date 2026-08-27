import type { Metadata } from "next";
import OfficeStaff from "@/screens/candidates/OfficeStaff";

export const metadata: Metadata = {
  title: "Office Staff Candidates",
  description:
    "Qualified office and administrative staff available for placement.",
};

export default function Page() {
  return <OfficeStaff />;
}
