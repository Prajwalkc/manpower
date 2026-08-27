import type { Metadata } from "next";
import Candidates from "@/screens/Candidates";

export const metadata: Metadata = {
  title: "Candidates",
  description:
    "Browse available candidates by trade and skill category.",
};

export default function Page() {
  return <Candidates />;
}
