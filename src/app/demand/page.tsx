import type { Metadata } from "next";
import Demand from "@/screens/Demand";

export const metadata: Metadata = {
  title: "Demand",
  description:
    "Submit your manpower demand across construction, hospitality, healthcare and domestic sectors.",
};

export default function Page() {
  return <Demand />;
}
