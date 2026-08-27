import type { Metadata } from "next";
import Mason from "@/screens/candidates/Mason";

export const metadata: Metadata = {
  title: "Mason Candidates",
  description:
    "Experienced masons available for international placement.",
};

export default function Page() {
  return <Mason />;
}
