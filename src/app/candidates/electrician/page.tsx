import type { Metadata } from "next";
import Electrician from "@/screens/candidates/Electrician";

export const metadata: Metadata = {
  title: "Electrician Candidates",
  description:
    "Certified electricians available for international placement.",
};

export default function Page() {
  return <Electrician />;
}
